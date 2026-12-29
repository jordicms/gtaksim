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
// Milisegundos por cuadro para levantar sectores: con tiempo por delante, y si ya
// deberían verse. `pasos=no` en la dirección los levanta de una vez, como antes.
const CALMA=2.1,PRISA=5
const enteros=()=>new URLSearchParams(globalThis.location?.search).get('pasos')==='no'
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
   // Quitar la raíz de la escena no separa a sus hijos. El acabado escucha
   // el evento removed de cada malla para soltar sus índices y posiciones.
   c.root.clear()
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
       const c=medios.get(id)??{id,group,x:i*SIZE,z:j*SIZE,left:i*SIZE,right:(i+1)*SIZE,top:j*SIZE,bottom:(j+1)*SIZE}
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
   for(const c of medios.values())if(!queue.includes(c)){medios.delete(c.id);retire(c);released--}
 }
 // Un sector se levanta a ratos, para no gastar un cuadro entero en él. `build`
 // puede ser una función corriente o una que va cediendo el paso (function*).
 const medios=new Map(),deUna=enteros()
 function levanta(c,hasta){
   if(!c.root){
     c.root=new Group()
     c.root.name='Sector '+c.id
     medios.set(c.id,c)
     const p=build(c.root,c.group,c.x,c.z,SIZE)
     c.pasos=p?.next?p:null
   }
   while(c.pasos){
     if(c.pasos.next().done)c.pasos=null
     else if(!deUna&&performance.now()>=hasta)return false
   }
   return c.hecho=true
 }
 function mount(c){
   levanta(c,Infinity)
   medios.delete(c.id)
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
 function update(x,z,high,time=0,inFlight=false,profile,speed=0,angle=0,turnos){
   const config=inFlight?airborne:ranges
   const r=profile??(high?config.high:config.eco)
   const avance=Math.hypot(x-lastX,z-lastZ)
   if(r!==quality||avance>24){
     schedule(x,z,r,speed,angle)
     lastX=x;lastZ=z;quality=r
   }
   if(queue.length){
     // La primera vista y los saltos mantienen su primer plano completo.
     // En marcha se avisa a 175 m, con margen para ceder antes de los 105 m
     // a los que residencia necesita la pared. El resto comparte los turnos.
     const d=distance(x,z,queue[0])
     if(!turnos||deUna||avance>120)montar(x,z,r,PRISA,CERCA)
     else turnos.trabaja('sectores',PRISA,ms=>montar(x,z,r,ms,105),d<=CERCA,d<=r.draw)
   }
   actualizar(x,z,time,r)
 }
 function montar(x,z,r,ms,obligatorio){
   const empieza=performance.now()
   let count=0
   while(queue.length){
     const c=queue[0]
     const lejos=distance(x,z,c)>obligatorio
     const hasta=empieza+Math.min(ms,c.d<=r.draw?PRISA:CALMA)
     if(lejos&&count&&(count>=6||performance.now()>=hasta))break
     count++
     if(lejos&&!c.hecho){if(levanta(c,hasta))continue;break}
     queue.shift();mount(c)
   }
 }
 function actualizar(x,z,time,r){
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
 function dispose(){for(const c of medios.values())retire(c);medios.clear();for(const c of live.values())retire(c);queue=[];lastX=Infinity;zones?.dispose()}
 // Lo levantado se tira y se pide otra vez: las mallas que han soltado su copia no
 // pueden volver solas a la gráfica.
 function rehace(){
   for(const c of [...medios.values(),...live.values()])retire(c)
   medios.clear();queue=[];lastX=Infinity
 }
 const shown=id=>{
   const cell=live.get(id)
   return !!cell?.root.visible&&!!cell.work?.installed()
 }
 return {update,approach,stats,reflections,dispose,rehace,shown}
}
