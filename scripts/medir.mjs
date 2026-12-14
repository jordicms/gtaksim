// Geometry-only measurement. Canvas drawing is stubbed for Node.
import {readFileSync as read} from 'node:fs'
import {Scene} from 'three'
import {trips,jump} from '../src/trips.js'
let ctx=new Proxy({createImageData:(x,y)=>({data:new Uint8ClampedArray(x*y*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>ctx,createRadialGradient:()=>ctx},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx})}
const [geo,models,game,world]=await Promise.all(['geo','litoral','sim','world'].map(k=>import(process.cwd()+'/src/'+k+'.js')))
const map=JSON.parse(read('data/benicassim.json'))
map.street=(await import('../src/survey.js')).survey(map)
const {props}=await models.litoral(...['Litoral','Paseo'].map(name=>Uint8Array.from(read('assets/'+name+'.glb')).buffer))
const scene=new Scene(),s=game.simulation(map)
const t0=performance.now(),w=world.buildWorld(scene,map,geo.elevation(map),props)
function report(k){
 const a=new Set()
 let meshes=0,tris=0
 scene.traverse(m=>{
   if(!m.geometry)return
   meshes++
   for(const v of [...Object.values(m.geometry.attributes),m.geometry.index,m.instanceMatrix,m.instanceColor])if(v)a.add(v.array.buffer)
   tris+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3*(m.count||1)
 })
 console.log(k,{ms:Math.round(performance.now()-t0),meshes,mb:(Array.from(a).reduce((n,b)=>n+b.byteLength,0)/1048576).toFixed(2),triangles:Math.round(tris),...w.stream?.stats()})
}
if(!w.stream)report('original')
else{
 const frame=(high=true)=>w.stream.update(...s.car,high)
 frame();report('arranque')
 for(let i of [9,3,7,10,'mohino','bassot','tasio',20,21,17,9]){
  if(typeof i==='string')jump(s,trips.find(t=>t.id===i))
  else s.travel(i)
  for(let n=0;n<100;n++)frame()
  report('viaje '+i)
 }
 for(let n=0;n<100;n++)frame(false)
 report('eco')
}
