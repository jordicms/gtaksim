import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {gunzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {listas} from '../scripts/listas.mjs'
import {abreJunta} from '../src/acabado/vista/junta.js'
import {lee} from '../src/acabado/vista/lista.js'
import {recorte} from '../src/acabado/vista/oculto.js'
import {calles} from '../src/acabado/calles/indice.js'

const con=calles.filter(c=>c.vista),gz=await listas()

test('el archivo único dice lo mismo que los vista.js, calle por calle',()=>{
 const una=abreJunta(gunzipSync(gz)),vistas=new Set()
 assert.deepEqual([una.lado,una.alto],[con[0].vista.lado,con[0].vista.alto])
 for(const {id,vista:v} of con){
   const nombres=v.nombres.split(' '),suyos=new Set(nombres)
   for(const [k,texto] of Object.entries(v.casillas)){
     // Donde se pisan dos calles manda la primera, como en el juego.
     if(vistas.has(k))continue
     vistas.add(k)
     const [i,j]=k.split(',').map(Number),l=una.en((i+.5)*v.lado,(j+.5)*v.lado),bits=lee(texto)
     assert.equal(l?.k,k,id)
     const mal=nombres.filter((n,u)=>l.tapa(n)!==!!(bits[u>>3]&1<<(u&7)))
     assert.deepEqual(mal,[],id+' '+k)
     assert.equal(l.tapa('no-existe'),false)
   }
   assert.ok(suyos.size,id)
 }
 assert.equal(una.casillas,vistas.size)
 assert.equal(una.en(1e5,1e5),null)
})
test('va dentro del archivo suelto y aparte en la web, y no en el programa',()=>{
 const web=readFileSync('web/index.html','utf8'),suelto=readFileSync('Brisa.html','utf8')
 const zones=JSON.parse(web.match(/window\.zones=(\{[^}]+\})/)[1]),pack=JSON.parse(suelto.match(/window\.modelosPack=(\{[^}]+\})/)[1])
 assert.equal(zones.listas,createHash('sha256').update(gz).digest('hex'),'Falta compilar')
 assert.ok(readFileSync('web/zones/'+zones.listas+'.gz').equals(gz));assert.equal(pack.listas,gz.toString('base64'))
 const texto=con[0].vista.nombres.slice(0,200)
 assert.ok(!web.includes(texto)&&!suelto.includes(texto))
})
test('si el archivo no llega se dibuja todo y el juego sigue',async t=>{
 const antes=con.map(c=>c.vista);con.forEach(c=>{c.vista=null})
 t.mock.timers.enable({apis:['setTimeout']})
 globalThis.document={baseURI:'http://localhost/'};globalThis.zones={listas:'f'.repeat(64)}
 let veces=0;t.mock.method(globalThis,'fetch',async()=>{veces++;throw Error('sin red')})
 try{
   const scene=new T.Scene(),una=new T.Mesh(new T.BoxGeometry()),camera=new T.PerspectiveCamera(),[i,j]=Object.keys(antes[0].casillas)[0].split(',').map(Number)
   scene.add(una);scene.updateMatrixWorld();camera.position.set((i+.5)*8,2,(j+.5)*8)
   const r=recorte(scene,()=>0,{shadowMap:{render(){}}})
   assert.equal(r.pendiente,true)
   for(let n=0;n<60&&r.pendiente;n++){r.actualizar(camera,true);t.mock.timers.tick(2e5);await new Promise(setImmediate)}
   r.actualizar(camera,true)
   assert.deepEqual([r.pendiente,r.lista,r.tapadas,una.layers.test(camera.layers)],[false,false,0,true])
   assert.ok(veces>1)
 }finally{con.forEach((c,i)=>{c.vista=antes[i]});delete globalThis.document;delete globalThis.zones}
})
