import {readFileSync as read} from 'node:fs'
import {Scene} from 'three'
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
import {Session} from 'node:inspector/promises'
const inspector=new Session()
inspector.connect()
await inspector.post('HeapProfiler.enable')
await inspector.post('HeapProfiler.startSampling',{samplingInterval:32768})
function show(stage){global.gc();console.log(stage,mb(process.memoryUsage().heapUsed))}
const map=JSON.parse(read('data/benicassim.json'))
show('map');linkAirport(map);map.street=survey(map);show('survey')
const s=simulation(map),models=await litoral(...['Litoral','Paseo'].map(n=>read('assets/'+n+'.glb').buffer))
show('simulation');const scene=new Scene()
const w=buildWorld(scene,map,map.street.height,models.props,{small:true,furniture:s.furniture,surfaces:neutralSurfaces()})

show('scene')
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
console.log({time:s.time,children:scene.children.length,sectors:w.stream.stats().blocks,
 geometryMiB:mb(geometryBytes(scene)),canvases:canvases.length,
 rgbaMiB:mb(canvases.reduce((n,c)=>n+c.width*c.height*4,0))})
