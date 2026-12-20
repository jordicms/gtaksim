import {readFileSync as read} from 'node:fs'
import {Scene} from 'three'
import {jump,trips} from '../src/trips.js'
import {Session} from 'node:inspector/promises'
import assert from 'node:assert/strict'
import {litoral} from '../src/litoral.js'
import {linkAirport} from '../src/airfield.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildWorld} from '../src/world.js'
import {neutralSurfaces} from '../src/surfaceMaps.js'
import {geometryBytes} from '../src/graphics/diagnostics/metrics.js'
const mb=n=>+(n/1048576).toFixed(2),canvases=[]
// Node allocation probe, no real canvas storage, GPU, renderer or gameplay.
// Keep the scene and simulation reachable across the last GC.
if(!global.gc)throw Error('node --expose-gc scripts/auditar-movil.mjs')
globalThis.document={createElement(){
 const c={getContext:()=>new Proxy({canvas:c,measureText:()=>({width:30}),createPattern:()=>({setTransform(){}}),createImageData:()=>({data:{set(){}}}),getImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(t,k)=>t[k]??(()=>{})})}
 canvases.push(c)
 return c
}}
globalThis.window={}
const prefix=process.argv.find(arg=>arg.startsWith('--capturas='))?.slice(11)
const capture=prefix?(await import('./captura-geometria.mjs')).capture:null
const minutes=Number(process.argv.find(arg=>arg.startsWith('--minutos='))?.slice(10))
const laps=!!prefix||minutes>0||process.argv.includes('--vueltas')
const inspector=new Session()
if(!laps){
 inspector.connect()
 await inspector.post('HeapProfiler.enable')
 await inspector.post('HeapProfiler.startSampling',{samplingInterval:32768})
}
const heap={}
function show(stage){global.gc();heap[stage]=mb(process.memoryUsage().heapUsed)}
const map=JSON.parse(read('data/benicassim.json'))
show('map');linkAirport(map);map.street=survey(map);show('survey')
const s=simulation(map),models=await litoral(...['Litoral','Paseo'].map(n=>read('assets/'+n+'.glb').buffer))
show('simulation');const scene=new Scene()
const w=buildWorld(scene,map,map.street.height,models.props,{small:true,furniture:s.furniture,surfaces:neutralSurfaces()})

show('scene')
if(!laps){
 const {profile}=await inspector.post('HeapProfiler.stopSampling')
 const sizes=new Map()
 function measure(node,chain){
  const f=node.callFrame,name=f.url.split('/src/').pop()
  const desc=(name.length<80?name.split('/').pop():'')+':'+(f.lineNumber+1)+' '+f.functionName
  if(node.selfSize){
    const key=[desc,...chain].slice(0,4).join(' <-- ')
    sizes.set(key,node.selfSize+(sizes.get(key)??0))
  }
  for(const child of node.children)measure(child,[desc,...chain])
 }
 measure(profile.head,[])
 for(const [k,v] of [...sizes].sort((a,b)=>b[1]-a[1]).slice(0,30))console.log(mb(v),k)
 inspector.disconnect()
}
const initial={heap,children:scene.children.length,sectors:w.stream.stats().blocks,
 geometryMiB:mb(geometryBytes(scene)),canvases:canvases.length,
 rgbaMiB:mb(canvases.reduce((n,c)=>n+c.width*c.height*4,0))}
canvases.length=0
const rows=[]
if(minutes>0){
 const {tour}=await import('./recorrido-sectores.mjs')
 await tour(minutes,s,w,scene,canvases)
}else if(laps){
 const ids=['centro','torreon','gran-avinguda-217','voramar']
 for(let i=0;i<ids.length*(capture?1:3);i++){
   const id=ids[i%ids.length]
   jump(s,trips.find(t=>t.id===id))
   w.signs?.update(...s.player(),260)
   w.updateBulbs?.(...s.player(),260)
   for(let j=0;j<90;j++){
     w.stream.update(...s.player(),false)
     if(!w.stream.stats().queued)break
   }
   const {created,released,blocks,pending,queued,waiting}=w.stream.stats()
   assert.equal(created-released,blocks)
   assert.equal(pending+queued+waiting,0)
   canvases.length=0
   if(capture)capture(scene,s,map.street.height,prefix+id+".png")
   const materials=new Set()
   scene.traverse(m=>{if(m.material)materials.add(m.material)})
   const record={id,blocks,created,released,materials:materials.size,
     geometryMiB:mb(geometryBytes(scene)),cachedSigns:w.signs?.stats().maps}
   if(i>=ids.length){
     const prior=rows[i-ids.length]
     for(const k of ['blocks','materials','geometryMiB'])assert.equal(record[k],prior[k],k+' / '+id)
   }
   global.gc()
   rows.push({...record,heapMiB:mb(process.memoryUsage().heapUsed)})
 }
 w.stream.dispose()
 const q=w.stream.stats()
 assert.equal(q.released,q.created)
}
if(!(minutes>0))console.log(JSON.stringify({initial,rows},null,2))
