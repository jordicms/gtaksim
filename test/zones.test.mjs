import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {localFiles,MAX_FILES} from '../src/files.js'
import {compressedGrain,surfaceMap} from '../src/texture.js'
import {details,recipe,shell,skyline,STRIDE} from '../src/blocks.js'
import {indexBlocks,SIZE} from '../src/stream.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {elevation,lineX} from '../src/geo.js'
import {jobs} from '../src/jobs.js'
import {residency} from '../src/residency.js'
import {Group,BoxGeometry} from 'three'

const html=read('web/index.html','utf8'),offline=read('Brisa.html','utf8')
const zones=JSON.parse(html.match(/window\.zones=(\{[^}]+\})/)[1])
const city=JSON.parse(read('data/benicassim.json','utf8')),height=elevation(city),edge=z=>lineX(city.shore,z)
const {fronts,buildings}=cityBlocks(city),{cells}=indexBlocks(buildings)
const first='-1,5'
const sample=recipe(cells.get(first),-180,900,height,edge)
const file=id=>read('web/zones/'+zones[id]+'.gz')
test('Los sectores preparados y la generación local coinciden byte a byte',()=>{
 assert.ok(Object.keys(zones).length>200)
 for(const [id,group] of cells){
   const [x,z]=id.split(',').map(Number)
   const records=details(recipe(group,x*SIZE,z*SIZE,height,edge,fronts))
   if(!records.length){assert.equal(zones[id],undefined);continue}
   const data=file(id)
   assert.equal(createHash('sha256').update(data).digest('hex'),zones[id])
   assert.ok(gunzipSync(data).equals(Buffer.from(records.buffer)),id)
   assert.equal(records.length%STRIDE,0)
   assert.ok(records.every(Number.isFinite))
 }
})
test('Las dos ediciones comparten la textura KTX2 y sus diez niveles',async()=>{
 const bytes=read('web/detalle.ktx2')
 assert.ok(bytes.equals(gunzipSync(Buffer.from(offline.match(/window\.ktx="([^"]+)"/)[1],'base64'))))
 assert.ok(!offline.includes('window.zones={'))
 const texture=compressedGrain(bytes)
 assert.equal(texture.mipmaps.length,10)
 assert.equal(texture.mipmaps.at(-1).width,1)
 assert.equal(texture.mipmaps.reduce((n,m)=>n+m.data.length,0),174776)
 assert.equal(await surfaceMap({getExtension:()=>null},()=>assert.fail()),null)
 assert.equal(await surfaceMap({getExtension:()=>true},()=>new Uint8Array(8)),null)
})
test('La silueta lejana reduce los triángulos y conserva la altura de las azoteas',()=>{
 const full=shell(sample),low=skyline(sample)
 assert.ok(low.tops.position.length<full.tops.position.length+full.skin.position.length)
 const max=data=>data.position.reduce((h,v,i)=>i%3===1?Math.max(h,v):h,-Infinity)
 assert.equal(max(low.tops),max(full.tops))
})
function storage(){
 const files=new Map()
 const cache={
   match:async key=>files.get(key)?.clone(),
   put:async(k,v)=>files.set(k,v),
   keys:async()=>[...files.keys()],delete:async key=>files.delete(key)
 }
 return {open:async()=>cache,files}
}
test('Caché limitada, reuso y recuperación de un paquete alterado',async()=>{
 const cache=storage()
 const loader=localFiles(zones,'http://127.0.0.1:5198/',cache,async url=>new Response(read('web/'+new URL(url).pathname.slice(1))))
 await loader.load(first)
 await loader.flush()
 await loader.load(first)
 assert.equal(loader.counters.hits,1)
 cache.files.set([...cache.files.keys()][0],new Response('incompleto'))
 await loader.load(first)
 assert.equal(loader.counters.downloads,2)
 for(const id of Object.keys(zones).slice(0,MAX_FILES+2))await loader.load(id)
 await loader.flush()
 assert.equal(cache.files.size,MAX_FILES)
})
test('Los archivos incorrectos se rechazan antes de almacenarlos',async()=>{
 const cache=storage()
 const loader=localFiles(zones,'http://localhost/',cache,async()=>new Response('error'))
 await assert.rejects(loader.load(first),/incorrecto/)
 assert.equal(cache.files.size,0)
})
test('El worker descarta tareas antiguas y recupera una tarea si se interrumpe',()=>{
 const w={postMessage:msg=>w.message=msg,terminate(){}}
 const pool=jobs('test',()=>w),a=new AbortController(),b=new AbortController()
 let result
 pool.run('shell',sample,a.signal,()=>assert.fail('Respuesta tardía'))
 pool.run('details',sample,b.signal,v=>result=v)
 a.abort()
 w.onmessage({data:{id:w.message.id,value:{}}})
 assert.equal(w.message.op,'details')
 w.onerror()
 assert.deepEqual(result,details(sample))
 assert.equal(pool.counters.fallback,1);assert.equal(pool.counters.urgent,0)
 pool.run('shell',sample,b.signal,v=>result=v,true)
 assert.deepEqual(result,shell(sample))
 assert.equal(pool.counters.fallback,1);assert.equal(pool.counters.urgent,1)
 assert.equal(pool.counters.worker,0)
 assert.equal(pool.pending(),0)
 pool.dispose()
})
test('Transiciones de detalle y descarga de instancias al alejarse',()=>{
 const pool=residency({props:{Balcon:new BoxGeometry()},height,edge,wallMap:null,materials:{}})
 const root=new Group(),zone=pool.sector(root,cells.get(first),-180,900,first)
 const r={draw:450,detail:165}
 zone.update(400,r)
 assert.deepEqual(pool.stats().lod,[0,0,1])
 zone.update(265,r)
 assert.deepEqual(pool.stats().lod,[0,1,0])
 zone.update(50,r)
 assert.deepEqual(pool.stats().lod,[1,0,0])
 assert.ok(root.children.some(m=>m.isInstancedMesh))
 zone.update(400,r)
 assert.equal(root.children.length,1)
 zone.retire();pool.dispose()
})
