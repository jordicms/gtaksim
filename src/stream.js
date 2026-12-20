import {Group} from 'three'

// The player moves at up to 42 m/s. A buffer between loading, drawing and
// eviction keeps a turning car from rebuilding the same blocks repeatedly.
export const SIZE=180
export const ranges={
 high:{draw:450,load:545,keep:645,detail:165},
 eco:{draw:260,load:335,keep:415,detail:95}
}
export const airborne={high:{draw:628,load:727,keep:790,detail:56},eco:{draw:425,load:519,keep:568,detail:37}}
const key=(x,z)=>x+','+z
export function indexBlocks(buildings){
 const cells=new Map()
 let reach=0
 for(const b of buildings){
   const [x,z]=b.p[0],id=key(Math.floor(x/SIZE),Math.floor(z/SIZE))
   if(!cells.has(id))cells.set(id,[])
   cells.get(id).push(b)
   for(const [u,v] of b.p)reach=Math.max(reach,Math.abs(x-u),Math.abs(z-v))
 }
 return {cells,reach}
}
export function blockStream(scene,buildings,build,zones,south=false){
 const {cells,reach}=indexBlocks(buildings)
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
 function schedule(x,z,r){
   for(const c of live.values())if(distance(x,z,c)>r.keep)retire(c)
   queue=[]
   const span=r.load+reach
   for(let i=Math.floor((x-span)/SIZE);i<=Math.floor((x+span)/SIZE);i++){
     for(let j=Math.floor((z-span)/SIZE);j<=Math.floor((z+span)/SIZE);j++){
       const id=key(i,j)
       if(live.has(id))continue
       const group=cells.get(id)||[]
       const c={id,group,x:i*SIZE,z:j*SIZE,left:i*SIZE,right:(i+1)*SIZE,top:j*SIZE,bottom:(j+1)*SIZE}
       if(!group.length&&(c.right<=-6210||c.left>(south?3060:1710)||c.bottom<=-4230||c.top>=(south?8100:5670)))continue
       for(const b of group)for(const [u,v] of b.p){
         c.left=Math.min(c.left,u);c.top=Math.min(c.top,v)
         c.right=Math.max(c.right,u);c.bottom=Math.max(c.bottom,v)
       }
       c.d=distance(x,z,c)
       if(c.d<=r.load)queue.push(c)
     }
   }
   queue.sort((a,b)=>a.d-b.d)
 }
 function update(x,z,high,time=0,inFlight=false,profile){
   const config=inFlight?airborne:ranges
   const r=profile??(high?config.high:config.eco)
   if(r!==quality||Math.hypot(x-lastX,z-lastZ)>24){
     schedule(x,z,r)
     lastX=x;lastZ=z;quality=r
   }
   // Spawn and fast travel need a complete foreground on the first frame.
   const deadline=performance.now()+2.1
   let count=0
   while(queue.length){
     const c=queue[0]
     if(distance(x,z,c)>175&&count&&(count>=3||performance.now()>=deadline))break
     queue.shift()
     c.root=new Group()
     c.root.name='Sector '+c.id
     build(c.root,c.group,c.x,c.z,SIZE)
     c.root.traverse(m=>{
       if(!m.isMesh)return
       if(m.isInstancedMesh)m.computeBoundingSphere()
       else m.geometry.computeBoundingSphere()
     })
     if(zones&&c.group.length)c.work=zones.sector(c.root,c.group,c.x,c.z,c.id)
     if(c.work||c.root.children.length)scene.add(c.root)
     live.set(c.id,c);created++;count++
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
       const q=m.boundingSphere
       m.visible=m.count>0&&Math.hypot(q.center.x-x,q.center.z-z)<q.radius+r.detail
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
 function dispose(){for(const c of live.values())retire(c);queue=[];lastX=Infinity;zones?.dispose()}
 const shown=id=>{
   const cell=live.get(id)
   return !!cell?.root.visible&&!!cell.work?.installed()
 }
 return {update,stats,reflections,dispose,shown}
}
