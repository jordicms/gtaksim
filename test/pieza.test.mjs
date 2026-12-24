import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {adelantar,pieza} from '../src/acabado/pieza.js'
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
