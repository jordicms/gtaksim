// node --expose-gc scripts/parcelas-a/memoria.mjs, desde la raíz.
// Extiende la vuelta de scripts/auditar-movil.mjs con los cuatro centros
// de observación de B3, Consum y Tamarindos. Con --b4 se recorren las
// ocho casillas de B4 en su lugar. Se mide geometría, sin GPU.
import {readFileSync as read} from 'node:fs'
import {Scene} from 'three'
import {jump,trips} from '../../src/trips.js'
import assert from 'node:assert/strict'
import {litoral} from '../../src/litoral.js'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {buildWorld} from '../../src/world.js'
import {neutralSurfaces} from '../../src/surfaceMaps.js'
import {geometryBytes} from '../../src/graphics/diagnostics/metrics.js'

if(!global.gc)throw Error('node --expose-gc scripts/parcelas-a/memoria.mjs')
const mb=n=>+(n/1048576).toFixed(2),canvases=[]
globalThis.document={createElement(){
 const c={getContext:()=>new Proxy({
   canvas:c,measureText:()=>({width:30}),createPattern:()=>({setTransform(){}}),
   createImageData:()=>({data:{set(){}}}),getImageData:()=>({data:[]}),
   createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})
 },{get:(t,k)=>t[k]??(()=>{})})}
 canvases.push(c)
 return c
}}
globalThis.window={}
const map=JSON.parse(read('data/benicassim.json'))
linkAirport(map)
map.street=survey(map)
const s=simulation(map),models=await litoral(...['Litoral','Paseo'].map(n=>read('assets/'+n+'.glb').buffer))
const scene=new Scene()
const w=buildWorld(scene,map,map.street.height,models.props,{small:true,furniture:s.furniture,surfaces:neutralSurfaces()})
const probes=process.argv.includes('--b4')?{
 'B4.1':[-810.88,90.05],'B4.2':[-639.65,102.95],'B4.3':[-450.97,90.03],'B4.4':[-270.44,96.22],
 'B4.5':[-803.04,270.29],'B4.6':[-630.72,288.97],'B4.7':[-445.10,269.77],'B4.8':[-268.44,286.62]
}:{
 'B3.1':[-831,-248],'B3.2':[-631,-261],'B3.3':[-458,-251],'B3.4':[-295,-250],
 Consum:[-392,-69],Tamarindos:[-29,-177]
}
const initial={geometryMiB:mb(geometryBytes(scene)),canvases:canvases.length,
 rgbaMiB:mb(canvases.reduce((n,c)=>n+c.width*c.height*4,0))}
const first=new Map(),finishes=new Map()
for(let lap=0;lap<2;lap++)for(const id of ['centro','torreon','gran-avinguda-217','voramar',...Object.keys(probes)]){
 if(probes[id])s.foot=probes[id]
 else jump(s,trips.find(t=>t.id===id))
 w.signs?.update(...s.player(),260)
 w.updateBulbs?.(...s.player(),260)
 for(let j=0;j<90;j++){
   w.stream.update(...s.player(),false)
   if(!w.stream.stats().queued)break
 }
 const {created,released,blocks,pending,queued,waiting}=w.stream.stats()
 assert.equal(created-released,blocks)
 assert.equal(pending+queued+waiting,0)
 const materials=new Set(),parts={}
 scene.traverse(m=>{
   if(m.material)materials.add(m.material)
   if(!m.geometry||!m.name?.startsWith('Fincas'))return
   if(process.argv.includes('--compartidos')){
     const name=m.name
     if(!finishes.has(name)){
       assert.ok(m.material.userData.sharedBlock,name)
       m.material.addEventListener('dispose',()=>assert.fail('Se retiró un material compartido de '+name))
       finishes.set(name,m.material)
     }
     assert.ok(m.material===finishes.get(name),name)
   }
   const g=m.geometry
   const size=Object.values(g.attributes).reduce((s,a)=>s+a.array.byteLength,0)+(g.index?.array.byteLength??0)
   parts[m.name]=(parts[m.name]??0)+size
 })
 const record={id,blocks,materials:materials.size,geometryMiB:mb(geometryBytes(scene)),parts}
 if(lap)assert.deepEqual(record,first.get(id),id)
 else first.set(id,record)
 canvases.length=0
 global.gc()
}
w.stream.dispose()
const {created,released}=w.stream.stats()
assert.equal(created,released)
if(process.argv.includes('--compartidos')){
 assert.equal(finishes.size,3)
 assert.equal(new Set(finishes.values()).size,3)
 assert.deepEqual([...finishes.values()].map(m=>m.alphaTest).sort(),[0,.2,.321])
}
console.log(JSON.stringify({initial,rows:[...first.values()],created,released},null,2))
