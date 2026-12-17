// Geometry-only measurement. Canvas drawing is stubbed for Node.
import {readFileSync as read} from 'node:fs'
import {move} from '../src/geo.js'
import {Frustum,MathUtils,Matrix4,PerspectiveCamera,Scene} from 'three'
import {trips,jump,tripGroups} from '../src/trips.js'
let ctx=new Proxy({measureText:s=>({width:String(s).length*6}),createImageData:(x,y)=>({data:new Uint8ClampedArray(x*y*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const [models,game,world]=await Promise.all(['litoral','sim','world'].map(k=>import(process.cwd()+'/src/'+k+'.js')))
const map=JSON.parse(read('data/benicassim.json'))
map.street=(await import('../src/survey.js')).survey(map)
const {props}=await models.litoral(...['Litoral','Paseo'].map(name=>Uint8Array.from(read('assets/'+name+'.glb')).buffer))
const scene=new Scene(),s=game.simulation(map)
const t0=performance.now(),w=world.buildWorld(scene,map,map.street.height,props)
function report(k){
 const a=new Set()
 let meshes=0,tris=0
 scene.traverse(m=>{
   if(!m.geometry)return
   meshes++
   for(const v of [...Object.values(m.geometry.attributes),m.geometry.index,m.instanceMatrix,m.instanceColor])if(v)a.add(v.array.buffer)
   tris+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3*(m.count??1)
 })
 console.log(k,{ms:Math.round(performance.now()-t0),meshes,mb:(Array.from(a).reduce((n,b)=>n+b.byteLength,0)/1048576).toFixed(2),triangles:Math.round(tris),...w.stream?.stats()})
}
function gardens(views){
 // Same landscape walking lenses, draw ranges and static bounds as
 // render.js. This counts the base scene, without reflections or shadows.
 const first=tripGroups.Casas.indexOf('nueve-portales-de-abril')
 const names=views??[...tripGroups.Casas.slice(first,first+20),
   'las-casas-de-cremaller','los-toldos-de-sarasate','las-parejas-de-delibes',
   'la-otra-hilera-de-turina','balcones-entre-los-pinos','las-casas-de-doctor-fleming']
 for(const id of names)if(!trips.some(t=>t.id===id&&t.walk&&Number.isFinite(t.look)))throw Error('Falta una vista a pie para '+id)
 const camera=new PerspectiveCamera(69,16/9,.12,11500),clip=new Frustum()
 const fixed=[...w.buildings]
 for(const m of scene.children)if(m.isInstancedMesh&&m.frustumCulled){
   m.computeBoundingSphere()
   if(m.boundingSphere.radius<540)fixed.push(m)
 }
 for(const high of [false,true]){
   const quality=high?'Alta':'Eco',range=high?450:260
   let triangles=0,meshes=0
   for(const name of names){
     const {walk:[x,z],look,lift=0,overlook}=trips.find(t=>t.id===name)
     do{w.stream.update(x,z,high)}while(w.stream.stats().queued)
     for(const m of fixed){
       const q=m.boundingSphere||m.geometry.boundingSphere
       m.visible=Math.hypot(q.center.x-x,q.center.z-z)<q.radius+(m.userData.detail?(high?149:88):range)
     }
     const ground=map.street.height(x,z)
     camera.fov=overlook?59:69
     camera.updateProjectionMatrix()
     if(overlook){
       // Match the high camera at rest on a residential street. The
       // wall behind the walker may shorten the intended camera arm.
       const raised=MathUtils.smoothstep(lift,1.35,6)
       let back=14+raised*4,h=ground+10+raised*15+lift
       for(let d=1.5;d<back;d+=.6)if(s.blocked(...move([x,z],look,-d),.4)){
         back=d-.55;h+=2.6;break
       }
       const [a,b]=move([x,z],look,-back),[u,v]=move([x,z],look,4+10*raised)
       camera.position.set(a,Math.max(h,map.street.height(a,b)+1.04),b)
       camera.lookAt(u,ground+2.4*raised,v)
     }else{
       camera.position.set(x,ground+1.66,z)
       camera.lookAt(x+Math.sin(look)*5,ground+2.21+lift,z-Math.cos(look)*5)
     }
     camera.updateMatrixWorld()
     scene.updateMatrixWorld(true)
     clip.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
     let n=0,calls=0
     scene.traverseVisible(m=>{
       if(!m.geometry||m.count===0||m.frustumCulled&&!clip.intersectsObject(m))return
       const g=m.geometry
       n+=(g.index?.count||g.attributes.position.count)/3*(m.count??1)
       calls++
     })
     console.log(quality,name,calls,Math.round(n))
     triangles+=n;meshes+=calls
   }
   console.log(quality,'media',names.length,{meshes:Math.round(meshes/names.length),triangles:Math.round(triangles/names.length)})
 }
}
const selection=process.argv.find(t=>t.startsWith('--vistas='))
if(selection)gardens(selection.slice('--vistas='.length).split(','))
else if(process.argv.includes('--jardines'))gardens()
else if(!w.stream)report('original')
else{
 const frame=(high=true)=>w.stream.update(...s.player(),high)
 frame();report('arranque')
 for(const i of [9,3,7,'botavara','mirador','eurosol','palmeral','senia','fondo','anden',10,'mohino','bassot','tasio','balaguer','parada-curva','playa-senillar','piruli','la-corte','paso-torreon','farcha','tarima','bernat-artola','canyis','villa-ana','faroles','villa-elisa','voramar','centro','plaza','teatre','ajuntament','moll','calle-carrer-el-trinquet','la-pau','estacion',20,'horquilla','pista-bartolo','cima',21,17,'amanecer','centro-noche',9]){
  if(typeof i==='string')jump(s,trips.find(t=>t.id===i))
  else s.travel(i)
  for(let n=0;n<100;n++)frame()
  report('viaje '+i)
 }
 for(let n=0;n<100;n++)frame(false)
 report('eco')
}
