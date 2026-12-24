import {Group} from 'three'

// The player moves at up to 42 m/s. A buffer between loading, drawing and
// eviction keeps a turning car from rebuilding the same blocks repeatedly.
export const SIZE=180
export const ranges={
 high:{draw:450,load:545,keep:645,detail:165},
 eco:{draw:260,load:335,keep:415,detail:95}
}
export const airborne={high:{draw:628,load:727,keep:790,detail:56},eco:{draw:425,load:519,keep:568,detail:37}}
// Lo que tiene que estar siempre en el primer cuadro, en metros.
const CERCA=175
const key=(x,z)=>x+','+z
export function indexBlocks(buildings){
 const cells=new Map(),bounds=new Map()
 let reach=0
 for(const b of buildings){
   const [x,z]=b.p[0],id=key(Math.floor(x/SIZE),Math.floor(z/SIZE))
   if(!cells.has(id)){
     const left=Math.floor(x/SIZE)*SIZE,top=Math.floor(z/SIZE)*SIZE
     cells.set(id,[])
     bounds.set(id,{left,top,right:left+SIZE,bottom:top+SIZE})
   }
   cells.get(id).push(b)
   const c=bounds.get(id)
   for(const [u,v] of b.p){
     reach=Math.max(reach,Math.abs(x-u),Math.abs(z-v))
     c.left=Math.min(c.left,u);c.top=Math.min(c.top,v)
     c.right=Math.max(c.right,u);c.bottom=Math.max(c.bottom,v)
   }
 }
 return {cells,reach,bounds}
}
export function blockStream(scene,buildings,build,zones,south=false){
 const {cells,reach,bounds}=indexBlocks(buildings)
 const live=new Map()
 let lastX=Infinity,lastZ=Infinity,quality,queue=[],created=0,released=0
 const distance=(x,z,c)=>Math.hypot(Math.max(0,c.left-x,x-c.right),Math.max(0,c.top-z,z-c.bottom))
 function retire(c){
   c.work?.retire()
   scene.remove(c.root)
   c.root.traverse(m=>{
     if(!m.isMesh)return
     // Instances share the original shapes. Wall/roof/terrain buffers belong to this block.
     if(m.isInstancedMesh)m.dispose()
     else m.geometry.dispose()
     // The parcel canvas belongs solely to this sector. Release its
     // backing store immediately, including when a render list survives.
     const cover=m.material.userData.cover
     if(cover){
       cover.dispose()
       if(cover.isCanvasTexture)cover.image.width=cover.image.height=1
     }
     if(!m.material.userData.sharedBlock)m.material.dispose()
   })
   live.delete(c.id);released++
 }
 function schedule(x,z,r,speed,angle){
   const lead=Math.max(-36,Math.min(72,speed*1.35))
   const nextX=x+Math.sin(angle)*lead,nextZ=z-Math.cos(angle)*lead
   for(const c of live.values())if(distance(x,z,c)>r.keep)retire(c)
   queue=[]
   const span=r.load+reach
   for(let i=Math.floor((x-span)/SIZE);i<=Math.floor((x+span)/SIZE);i++){
     for(let j=Math.floor((z-span)/SIZE);j<=Math.floor((z+span)/SIZE);j++){
       const id=key(i,j)
       if(live.has(id))continue
       const group=cells.get(id)||[]
       const c=medio?.id===id?medio:{id,group,x:i*SIZE,z:j*SIZE,left:i*SIZE,right:(i+1)*SIZE,top:j*SIZE,bottom:(j+1)*SIZE}
       if(!group.length&&(c.right<=-6210||c.left>(south?3060:1710)||c.bottom<=-4230||c.top>=(south?8100:5670)))continue
       if(group.length)Object.assign(c,bounds.get(id))
       c.d=distance(x,z,c)
       if(c.d<=r.load){
         // Never let speculative work overtake the spawn foreground.
         c.priority=c.d<=CERCA?c.d:CERCA+1+distance(nextX,nextZ,c)+c.d*.25
         queue.push(c)
       }
     }
   }
   queue.sort((a,b)=>a.priority-b.priority)
   // Se empezó y ya no hace falta.
   if(medio&&!queue.includes(medio)){const c=medio;medio=null;retire(c);released--}
 }
 // Un sector se levanta en dos veces, para no gastar un cuadro entero en él.
 let medio=null
 function empieza(c){
   c.root=new Group()
   c.root.name='Sector '+c.id
   build(c.root,c.group,c.x,c.z,SIZE)
   medio=c
 }
 function mount(c){
   if(!c.root)empieza(c)
   medio=null
   c.root.traverse(m=>{
     if(!m.isMesh)return
     if(m.isInstancedMesh)m.computeBoundingSphere()
     else m.geometry.computeBoundingSphere()
   })
   if(zones&&c.group.length)c.work=zones.sector(c.root,c.group,c.x,c.z,c.id)
   if(c.work||c.root.children.length)scene.add(c.root)
   live.set(c.id,c);created++
 }
 // En un viaje de golpe el sitio se monta antes de dibujarlo, de sector en
 // sector y con las paredes en el trabajador. Devuelve si está lo de cerca y,
 // con `todo`, también lo demás.
 function approach(x,z,high,profile,until,todo){
   const r=profile??(high?ranges.high:ranges.eco)
   if(r!==quality||Math.hypot(x-lastX,z-lastZ)>24){
     schedule(x,z,r,0,0)
     lastX=x;lastZ=z;quality=r
   }
   while(queue.length&&(todo||queue[0].d<=CERCA)){mount(queue.shift());if(performance.now()>=until)break}
   let ready=!queue.length||!todo&&queue[0].d>CERCA
   for(const c of live.values()){
     const d=distance(x,z,c)
     c.work?.update(d,r,true)
     if(d<=CERCA&&c.work&&!c.work.ready(d<r.detail))ready=false
   }
   return ready
 }
 function update(x,z,high,time=0,inFlight=false,profile,speed=0,angle=0){
   const config=inFlight?airborne:ranges
   const r=profile??(high?config.high:config.eco)
   if(r!==quality||Math.hypot(x-lastX,z-lastZ)>24){
     schedule(x,z,r,speed,angle)
     lastX=x;lastZ=z;quality=r
   }
   // Spawn and fast travel need a complete foreground on the first frame.
   const deadline=performance.now()+2.1
   let count=0
   while(queue.length){
     const c=queue[0]
     const lejos=distance(x,z,c)>CERCA
     if(lejos&&count&&(count>=6||performance.now()>=deadline))break
     count++
     if(lejos&&!c.root){empieza(c);continue}
     queue.shift();mount(c)
   }
   for(const c of live.values()){
     const d=distance(x,z,c)
     c.work?.update(d,r)
     c.root.visible=d<=r.draw
     if(!c.root.visible)continue
     c.root.userData.setMinute?.(time)
     c.root.userData.updateTrees?.(x,z,r.detail,r.draw)
     c.root.userData.updateFences?.(x,z,r.detail)
     for(const m of c.root.children){
       if(!m.isInstancedMesh)continue
       const flora=m.userData.vegetation
       if(flora){
         if(flora==='managed'){m.visible=m.count>0;continue}
         const near=d<r.detail
         m.visible=flora==='all'||(flora==='near'?near:!near)
         continue
       }
       if(!m.boundingSphere)m.computeBoundingSphere()
       const q=m.boundingSphere
       m.visible=m.count>0&&(q.center.x-x)**2+(q.center.z-z)**2<(q.radius+r.detail)**2
     }
   }
 }
 function reflections(pos){
   for(const c of live.values())for(const m of c.root.children){
     const q=m.boundingSphere||m.geometry.boundingSphere
     if(q.center.distanceTo(pos)<q.radius+65)m.layers.enable(1)
     else m.layers.disable(1)
   }
 }
 function stats(){
   let resident=0
   for(const c of live.values())resident+=c.group.length
   return {resident,blocks:live.size,queued:queue.length,created,released,...zones?.stats()}
 }
 function dispose(){if(medio)retire(medio);medio=null;for(const c of live.values())retire(c);queue=[];lastX=Infinity;zones?.dispose()}
 const shown=id=>{
   const cell=live.get(id)
   return !!cell?.root.visible&&!!cell.work?.installed()
 }
 return {update,approach,stats,reflections,dispose,shown}
}
