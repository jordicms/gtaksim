import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {adelantar,pieza,FalloCarga} from '../src/acabado/pieza.js'
const read=p=>readFileSync(new URL('../'+p,import.meta.url)),nombres=['coches','lamina-coches','gente']
test('Coches y gente van dentro del archivo suelto y aparte en la web',()=>{
 const web=read('web/index.html').toString(),suelto=read('Brisa.html').toString()
 const zones=JSON.parse(web.match(/window\.zones=(\{[^}]+\})/)[1]),pack=JSON.parse(suelto.match(/window\.modelosPack=(\{[^}]+\})/)[1])
 for(const n of nombres){
   const b=read('assets/acabado/'+n+'.gz')
   assert.equal(createHash('sha256').update(b).digest('hex'),zones[n]);assert.ok(read('web/zones/'+zones[n]+'.gz').equals(b))
   assert.equal(pack[n],b.toString('base64'));assert.ok(!web.includes(pack[n].slice(0,400)))
 }
})
test('Si falla la red se vuelve a pedir, y lo adelantado no se pide dos veces',async t=>{
 t.mock.timers.enable({apis:['setTimeout']})
 const b=read('assets/acabado/lamina-coches.gz');let veces=0
 globalThis.document={baseURI:'http://localhost/'};globalThis.zones={'lamina-coches':'f'.repeat(64)}
 t.mock.method(globalThis,'fetch',async url=>{assert.equal(url.pathname,'/zones/'+'f'.repeat(64)+'.gz');return ++veces<2?new Response('',{status:503}):new Response(b)})
 adelantar('lamina-coches');const una=pieza('lamina-coches')
 while(veces<2){t.mock.timers.tick(2000);await new Promise(setImmediate)}
 assert.ok(Buffer.from(await una).equals(gunzipSync(b)));assert.equal(veces,2)
})

function arranque(t){
 t.mock.timers.enable({apis:['setTimeout']})
 globalThis.document={baseURI:'http://localhost/'}
 globalThis.zones={pack:'a'.repeat(64),caras:'b'.repeat(64),trazado:'c'.repeat(64)}
 globalThis.adelanto={}
 t.after(()=>{delete globalThis.adelanto;delete globalThis.zones;delete globalThis.document})
 return async ms=>{await new Promise(setImmediate);t.mock.timers.tick(ms);await new Promise(setImmediate)}
}
test('Un mapa ausente muestra el reintento sin volver a pedir la misma huella',async t=>{
 arranque(t)
 const red=t.mock.method(globalThis,'fetch',async()=>new Response('',{status:404}))
 await assert.rejects(pieza('pack'),e=>e instanceof FalloCarga&&e.cause.status===404&&e.aviso.includes('versión'))
 globalThis.adelanto.caras={control:new AbortController(),respuesta:Promise.resolve(new Response('',{status:410}))}
 await assert.rejects(pieza('caras'),FalloCarga)
 assert.equal(red.mock.callCount(),1)
 assert.deepEqual(globalThis.adelanto,{})
})
test('El arranque reintenta un fallo temporal dos veces y conserva la misma versión',async t=>{
 const avanza=arranque(t)
 const red=t.mock.method(globalThis,'fetch',async()=>new Response('',{status:503}))
 const falla=assert.rejects(pieza('pack'),e=>e instanceof FalloCarga&&e.aviso.includes('conexión'))
 await avanza(499);assert.equal(red.mock.callCount(),1)
 await avanza(1);assert.equal(red.mock.callCount(),2)
 await avanza(1500);await falla
 assert.equal(red.mock.callCount(),3)
 for(const {arguments:[url]} of red.mock.calls)assert.equal(url.pathname,'/zones/'+globalThis.zones.pack+'.gz')
})
test('Una descarga adelantada bloqueada se cancela y el trazado puede calcularse sin red',async t=>{
 const avanza=arranque(t),control=new AbortController()
 const respuesta=new Promise((_,no)=>control.signal.addEventListener('abort',()=>no(control.signal.reason)))
 globalThis.adelanto.pack={control,respuesta}
 const red=t.mock.method(globalThis,'fetch',async()=>{throw Error('sin conexión')})
 const falla=assert.rejects(pieza('pack'),FalloCarga)
 await avanza(59999);assert.equal(control.signal.aborted,false)
 await avanza(1);await falla
 assert.equal(control.signal.aborted,true)
 assert.equal(red.mock.callCount(),0)
 await assert.rejects(pieza('trazado'),/sin conexión/)
 assert.equal(red.mock.callCount(),1)
})
test('El primer reintento de un paquete obligatorio puede completar el arranque',async t=>{
 const avanza=arranque(t),b=read('assets/acabado/lamina-coches.gz')
 globalThis.adelanto.pack={control:new AbortController(),respuesta:Promise.resolve(new Response('',{status:503}))}
 const red=t.mock.method(globalThis,'fetch',async()=>new Response(b))
 const mapa=pieza('pack')
 await avanza(500)
 assert.ok(Buffer.from(await mapa).equals(gunzipSync(b)))
 assert.equal(red.mock.callCount(),1)
})
