import test from 'node:test'
import {chicas as tamanos} from '../scripts/imagenes.mjs'
import assert from 'node:assert/strict'
import {frameLoop,validCheckpoint,checkpoint} from '../src/mobileSession.js'
import {qualityController,settings} from '../src/mobileQuality.js'
import {loadQueue} from '../src/loadQueue.js'
import {signCache} from '../src/signCache.js'
import {cadence,classify} from '../src/mobileDiagnostics.js'
import {jobs} from '../src/jobs.js'
import {readFileSync as read} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {createHash} from 'node:crypto'
import {setImmediate as tick} from 'node:timers/promises'

test('Los fotogramas lentos cuentan y una sesión abierta no atribuye la causa del cierre',()=>{
 const data=cadence([...Array(94).fill(16),40,40,40,40,70,630])
 assert.deepEqual([data.p50,data.p95,data.p99,data.max],[16,40,70,630])
 assert.match(classify({closed:true},'navigate'),/Navegación/)
 assert.match(classify({},'reload'),/posible/)
 assert.match(classify({lost:true},'navigate'),/Contexto/)
 assert.match(classify({request:'manual'},'reload'),/solicitada/)
 assert.match(classify({closed:true},'reload'),/sin petición/)
 assert.match(classify(null,'navigate',true),/Descarte/)
})

test('Un solo RAF tras visibilidad, pageshow y restauraciones repetidas',()=>{
 const pending=new Map()
 let id=0,frames=0
 const clock=frameLoop(()=>frames++,fn=>{pending.set(++id,fn);return id},n=>pending.delete(n))
 for(let i=0;i<100;i++){
   clock.start();clock.start();clock.start()
   assert.equal(pending.size,1)
   const fn=pending.get(id);pending.delete(id);fn(i)
   assert.equal(pending.size,1)
   clock.stop();clock.stop();assert.equal(pending.size,0)
 }
 assert.equal(frames,100)
})

test('Un cuadro que falla deja constancia, pero el siguiente se pide igual',()=>{
 let pide=null,n=0
 const clock=frameLoop(()=>{if(++n===1)throw Error('uno')},fn=>{pide=fn;return n},()=>{pide=null})
 clock.start();let fn=pide;pide=null;assert.throws(()=>fn(0),/uno/)
 fn=pide;assert.ok(fn);pide=null;fn(1);assert.equal(n,2);assert.ok(pide)
 // Si el fallo lo para, no vuelve a pedirse.
 clock.stop();assert.equal(pide,null)
})

test('La recuperación valida coordenadas, antigüedad y cámara y parte con velocidad cero',()=>{
 const data={car:[12,10],foot:[1,2],at:Date.now(),cam:3,time:410,angle:0,parkAngle:1.2}
 assert.ok(validCheckpoint(data,data.at))
 for(const invalid of [{foot:[1,NaN]},{car:[0,Infinity]},{at:data.at-86400000},{cam:4}]){
   assert.ok(!validCheckpoint({...data,...invalid},data.at))
 }
 const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
 try{
   Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>JSON.stringify(data)}})
   const s={free(){},travel(){this.speed=0},net:{snap:()=>({e:{},d:1})},player(){return this.foot},
     safe:()=>true,walkable:()=>true,tick(){}}
   assert.equal(checkpoint().recover(s),3)
   assert.deepEqual(s.foot,data.foot)
   assert.deepEqual(s.car,data.car)
   assert.equal(s.speed,0)
 }finally{
   if(old)Object.defineProperty(globalThis,'localStorage',old)
   else delete globalThis.localStorage
 }
})

test('Presupuesto de rótulos, reuso y expulsión sin invalidar otra copia visible',()=>{
 const cache=signCache(10),mesh=x=>({position:{x,z:0},material:{}})
 let disposed=0,created=0
 const paint=()=>({image:{width:512,height:128},dispose(){disposed++},id:++created})
 const a=mesh(0),b=mesh(155)
 cache.add(a,'igual',paint);cache.add(b,'igual',paint)
 cache.update(80,0,100)
 assert.equal(a.material.map,b.material.map)
 cache.update(155,0,100)
 assert.equal(a.material.map,null);assert.equal(b.material.map.id,1)
 assert.equal(disposed,0)
 cache.update(800,0,100)
 assert.equal(disposed,1);assert.equal(cache.stats().bytes,0)
 cache.update(0,0,100);assert.equal(a.material.map.id,2)
 cache.dispose();assert.equal(disposed,2)
})

test('Automático ignora pausas y 30 Hz, baja con carga sostenida y tarda más en recuperar',()=>{
 const c=qualityController(true)
 let now=1
 const advance=(dt,n)=>{for(let i=0;i<n;i++)c.sample(now+=dt,true)}
 advance(33.33,900);assert.equal(c.stage,4)
 c.sample(now+=9000,false);advance(60,40);assert.equal(c.stage,4)
 advance(60,110);assert.equal(c.stage,5)
 advance(16,1900);assert.equal(c.stage,5)
 advance(16,1300);assert.equal(c.stage,4)
 advance(16,6000);assert.equal(c.stage,3)
 assert.equal(settings(5,true).ground.detail,95)
 assert.equal(settings(0,false).samples,4)
 assert.equal(settings(1,false).post,false)
 assert.equal(settings(2,false).shadows,1024)
})

test('Las tareas de sectores se limitan y se retiran antes de adquirir memoria',async()=>{
 const q=loadQueue(1),cancel=new AbortController()
 let finish
 const first=q.submit(null,()=>new Promise(r=>finish=r))
 const queued=q.submit(cancel.signal,()=>assert.fail('generación cancelada'))
 const last=q.submit(null,()=>42)
 cancel.abort()
 await assert.rejects(queued,{name:'AbortError'})
 assert.equal(q.stats().backlog,1)
 finish('ok')
 assert.deepEqual(await Promise.all([first,last]),['ok',42])
 assert.equal(q.stats().peak,1)
 const worker={postMessage(){},terminate(){}},pool=jobs('test',()=>worker)
 pool.run('shell',{},new AbortController().signal,()=>{})
 for(let n=0;n<100;n++){
   const controller=new AbortController()
   pool.run('shell',{},controller.signal,()=>assert.fail())
   controller.abort()
 }
 assert.equal(pool.pending(),1)
 assert.equal(pool.counters.cancelled,100)
 pool.dispose()
})

test('PWA sin descarga masiva al visitar, caché verificada, sin duplicados y navegación sin red',async()=>{
 const handlers={},storage=new Map(),scope='https://example.test/brisa/'
 const bytes=new TextEncoder().encode('sector')
 const hash=createHash('sha256').update(bytes).digest('hex')
 const url=scope+'zones/'+hash+'.gz'
 let downloads=0,offline=false,result
 const self={registration:{scope},addEventListener:(k,fn)=>handlers[k]=fn}
 const cache={keys:async()=>[...storage.keys()].map(url=>({url})),delete:async k=>storage.delete(k),
   put:async(k,v)=>storage.set(k,v),match:async k=>storage.get(k)?.clone()}
 runInNewContext(read('src/sw.js','utf8'),{self,URLSearchParams,crypto,caches:{open:async()=>cache},URL,Response,
   setTimeout,clearTimeout,fetch:async()=>{if(offline)throw Error('offline');downloads++;return new Response(bytes)}})
 const send=async data=>{
   const pending=[]
   handlers.message({data,source:{postMessage:v=>result=v.brisa},waitUntil:p=>pending.push(p)})
   await Promise.all(pending)
 }
 storage.set('obsolete',new Response('old'))
 await send({prune:[hash]})
 assert.equal(downloads,0);assert.equal(storage.size,0)
 await send({sectors:[hash]})
 assert.equal(result.stored,1);assert.equal(downloads,1)
 await send({sectors:[hash]})
 assert.equal(downloads,1);assert.ok(storage.has(url))
 offline=true
 storage.set(scope+'index.html',new Response('juego'))
 function get(url,mode){
   let promise
   handlers.fetch({request:{url,method:'GET',mode,headers:new Headers()},respondWith:p=>promise=p,waitUntil(){}})
   return promise
 }
 assert.equal(await (await get(scope+'?diagnostico','navigate')).text(),'juego')
 assert.equal(await (await get(url)).text(),'sector')
 await tick()
})

import {sectorDetails,detailMaterials} from '../src/sectorDetails.js'
import {Batch,box} from '../src/art.js'
import {BoxGeometry,Group} from 'three'
import {STRIDE} from '../src/blocks.js'
test('La ruta directa de detalle conserva matrices, colores, orden y partición de Batch',()=>{
 const balcony=new BoxGeometry(),data=new Float32Array(221*STRIDE)
 const old=new Group(),fresh=new Group(),batch=new Batch(old,64)
 for(let i=0;i<221;i++){
   const k=i*STRIDE
   data.set([i%2,(i*178477)%0xffffff,3*i-220,3.8,25-i,1.3,1,.04,.123,i*.4,-.17],k)
   batch.add(i%2?balcony:box,...data.subarray(k+1,k+STRIDE))
 }
 batch.flush()
 sectorDetails(data,balcony,detailMaterials(),m=>fresh.add(m))
 assert.equal(fresh.children.length,old.children.length)
 for(const [i,m] of old.children.entries()){
   const actual=fresh.children[i]
   assert.equal(actual.geometry,m.geometry)
   assert.deepEqual(actual.instanceMatrix.array,m.instanceMatrix.array)
   assert.deepEqual(actual.instanceColor.array,m.instanceColor.array)
 }
})

import {localBulbs} from '../src/localLights.js'
import {InstancedMesh,Matrix4} from 'three'
test('Las luces se reagrupan sin cambiar las transformaciones y vuelven con el jugador',()=>{
 const p=[[-400,1,0],[1,2,-1],[415,2,50],[800,5,-21]]
 const mesh=new InstancedMesh(box,undefined,p.length)
 p.forEach((v,i)=>mesh.setMatrixAt(i,new Matrix4().makeScale(.1,.2,.3).setPosition(...v)))
 const all=mesh.instanceMatrix.array.slice(),update=localBulbs(mesh,p)
 for(const i of [1,3,0,2,1]){
   update(p[i][0],p[i][2],260)
   assert.equal(mesh.count,1)
   assert.deepEqual(mesh.instanceMatrix.array.slice(0,16),all.slice(16*i,16*i+16))
 }
 update(0,0,1250)
 assert.equal(mesh.count,4)
})

import {bindProp} from '../src/impactView.js'
import {Object3D,Vector3} from 'three'
test('Dos impactos consecutivos conservan escalas, orientación y reinicio independientes',()=>{
 const mesh=new InstancedMesh(box,undefined,2)
 const draw=[],released=[]
 const registro={
   apunta:(kind,x,z,a,fn,i)=>{draw.push(o=>fn({kind,i,...o}));return x},
   suelta:x=>released.push(x)
 }
 const pose=new Object3D(),axis=new Vector3()
 for(let i=0;i<2;i++){
   pose.position.set(i,5,7);pose.scale.set(i+1,2.2,3)
   pose.rotation.set(.11*i,.125,.2);pose.updateMatrix()
   mesh.setMatrixAt(i,pose.matrix)
   bindProp(mesh,i,pose.matrix.clone(),registro)
 }
 const before=mesh.instanceMatrix.array.slice()
 for(let i=0;i<2;i++){
   draw[i]({hit:true,p:[i,6],tilt:.4,dir:.55})
   const original=new Matrix4().fromArray(before,16*i)
   original.decompose(pose.position,pose.quaternion,pose.scale)
   pose.position.set(i,5+.235*Math.sin(.4),6)
   pose.rotateOnWorldAxis(axis.set(-Math.cos(.55),0,-Math.sin(.55)),.4)
   pose.updateMatrix()
   pose.matrix.elements.forEach((v,j)=>assert.ok(Math.abs(mesh.instanceMatrix.array[i*16+j]-v)<1e-6))
 }
 draw[1]({hit:false});draw[0]({hit:false})
 assert.deepEqual(mesh.instanceMatrix.array,before)
 mesh.dispose();assert.deepEqual(released,[0,1])
})

import {touchControls} from '../src/touch.js'
test('Dos pulgares, cancelación parcial y giro de pantalla liberan el control correcto',()=>{
 const captured=new Set()
 const el=()=>({
   classList:{add(){},remove(){}},querySelector:()=>({style:{}}),querySelectorAll:()=>[],
   getBoundingClientRect:()=>({x:0,y:0,width:120}),
   setPointerCapture:id=>captured.add(id),hasPointerCapture:id=>captured.has(id),
   releasePointerCapture:id=>captured.delete(id)
 })
 const nodes={moveStick:el(),lookStick:el(),touch:el(),view:el(),aerial:el()}
 const ordenes=[]
 const touch=touchControls(name=>nodes[name],{active:()=>true,depart(){},look(){},entrada:t=>ordenes.push(t)})
 const event=(pointerId,clientX=60,clientY=60)=>({pointerId,clientX,clientY,timeStamp:300+pointerId,button:0,preventDefault(){}})
 for(let i=0;i<20;i++){
   nodes.moveStick.onpointerdown(event(1))
   nodes.lookStick.onpointerdown(event(2))
   nodes.moveStick.onpointerdown(event(3))
   nodes.moveStick.onpointermove(event(1,60,0))
   nodes.lookStick.onpointermove(event(2,120))
   const drive=touch.input({},false)
   assert.equal(drive.up,1);assert.ok(drive.lookX>2)
   assert.equal(touch.input({},true).stick.value,1)
   captured.delete(2);nodes.lookStick.onpointercancel(event(2))
   assert.equal(touch.looking,false)
   assert.equal(touch.input({},false).up,1)
   touch.clear();touch.clear()
   assert.deepEqual(touch.input({},false),{})
   assert.equal(captured.size,0)
 }
 assert.deepEqual(ordenes,Array(20).fill(301),'solo cuenta el dedo que ha dado una orden de movimiento')
})

test('SW entrega el HTML antes de terminar de guardarlo y soporta una cuota agotada',async()=>{
 const handlers={},scope='https://example.test/brisa/'
 const self={registration:{scope},addEventListener:(k,fn)=>handlers[k]=fn}
 let rejectWrite,finished=false
 const cache={match:async()=>null,put:()=>new Promise((resolve,reject)=>{rejectWrite=reject})}
 runInNewContext(read('src/sw.js','utf8'),{self,URLSearchParams,caches:{open:async()=>cache},URL,Response,
   setTimeout,clearTimeout,fetch:async()=>new Response('lista')})
 let reply,pending
 handlers.fetch({request:{url:scope,method:'GET',mode:'navigate',headers:new Headers()},
   waitUntil:p=>pending=p.then(()=>finished=true),respondWith:p=>reply=p})
 assert.ok(pending)
 assert.equal(await (await reply).text(),'lista')
 assert.equal(finished,false)
 rejectWrite(Error('QuotaExceededError'))
 await pending
 assert.equal(finished,true)
})

test('SW aprovecha lo que la página ya se ha bajado, sin otra descarga',async()=>{
 const handlers={},scope='https://example.test/brisa/',pedidos=[],guardado=new Map(),bytes=new TextEncoder().encode('mapa')
 const hash=createHash('sha256').update(bytes).digest('hex'),pieza=scope+'zones/'+hash+'.gz'
 const self={registration:{scope},location:{search:'?movil&v=BRISA_VERSION'},skipWaiting(){},addEventListener:(k,fn)=>handlers[k]=fn,clients:{matchAll:async()=>[{url:scope+'?coche=gt#x'}]}}
 const cache={match:async k=>guardado.get(k),put:async(k,v)=>guardado.set(k,v),add:async()=>{},keys:async()=>[],delete:async()=>{}}
 runInNewContext(read('src/sw.js','utf8'),{self,URLSearchParams,crypto,caches:{open:async()=>cache},URL,Response,setTimeout,clearTimeout,
   fetch:async(url,{cache}={})=>{pedidos.push([url,cache]);return new Response(url===pieza?bytes:'juego')}})
 let pasa;const waitUntil=p=>pasa=p
 handlers.install({waitUntil});await pasa
 assert.deepEqual(pedidos,[[scope+'?coche=gt','force-cache']]);assert.equal(await guardado.get(scope+'index.html').text(),'juego')
 handlers.message({data:{prune:[hash],keep:[hash]},waitUntil});await pasa
 assert.deepEqual(pedidos[1],[pieza,'force-cache']);assert.ok(guardado.has(pieza))
 // Si la página abierta es de otra versión, se guarda la nueva y no la suya.
 self.location.search='?movil&v=otra'
 runInNewContext(read('src/sw.js','utf8'),{self,crypto,URLSearchParams,caches:{open:async()=>cache},URL,Response,setTimeout,clearTimeout,
   fetch:async(url,{cache}={})=>{pedidos.push([url,cache]);return new Response('nueva')}})
 handlers.install({waitUntil});await pasa
 assert.equal(pedidos.at(-1)[1],'reload');assert.equal(await guardado.get(scope+'index.html').text(),'nueva')
})

test('El móvil guarda las fotos a su tamaño y suelta las grandes',async()=>{
 const scope='https://example.test/brisa/',grandes=['relieve.webp','cubiertas.webp','huerta.webp'],chicas=Object.keys(tamanos).map(n=>n+'-movil.webp')
 for(const [search,si,no] of [['?movil',chicas,grandes],['',grandes,chicas]]){
   const handlers={},guardado=new Set(no.map(n=>scope+n))
   const self={registration:{scope},location:{search},skipWaiting(){},addEventListener:(k,fn)=>handlers[k]=fn,clients:{claim:async()=>{},matchAll:async()=>[]}}
   const cache={put:async()=>{},add:async url=>guardado.add(url),delete:async url=>guardado.delete(url)}
   runInNewContext(read('src/sw.js','utf8'),{self,URLSearchParams,caches:{open:async()=>cache},URL,Response,fetch:async()=>new Response('juego')})
   for(const paso of ['install','activate']){let pasa;handlers[paso]({waitUntil:p=>pasa=p});await pasa}
   for(const n of si)assert.ok(guardado.has(scope+n),n)
   for(const n of no)assert.ok(!guardado.has(scope+n),n)
 }
 // Lo que pide la página, lo que se publica y el tamaño de cada una.
 for(const [n,[ancho,alto]] of Object.entries(tamanos)){
   const b=read('assets/'+n+'-movil.webp'),x=b.toString('latin1',12,16)==='VP8X'
   assert.deepEqual(x?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1]:[b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383],[ancho,alto],n)
 }
})

test('Un reinicio que no sale del punto inicial conserva el último paseo útil',()=>{
 const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
 const saved={at:Date.now(),cam:0,car:[123,4],angle:0,parkAngle:0,time:340}
 let writes=0
 try{
   Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
     getItem:()=>JSON.stringify(saved),setItem:()=>writes++}})
   const slot=checkpoint(),s={car:[0,0],photos:{},vehicle:{id:'gt'},net:{snap(){throw Error('sin acceso')}}}
   slot.write(s,0);slot.write(s,0,true)
   assert.equal(writes,0)
   assert.equal(slot.recover(s),undefined)
   s.car[0]+=10
   slot.write(s,0);slot.write(s,0,true)
   assert.equal(writes,1)
 }finally{
   if(old)Object.defineProperty(globalThis,'localStorage',old)
   else delete globalThis.localStorage
 }
})

import {decodeBase64} from '../src/base64.js'
test('Los paquetes autónomos conservan los 256 valores de byte sin arrays de caracteres',()=>{
 const bytes=Buffer.alloc(65537)
 for(let i=0;i<bytes.length;i++)bytes[i]=i%256
 assert.deepEqual(decodeBase64(bytes.toString('base64')),new Uint8Array(bytes))
})
