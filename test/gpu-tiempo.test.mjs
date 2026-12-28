import test from 'node:test'
import assert from 'node:assert/strict'
import {gpuTimer,gpuSamples} from '../src/graphics/diagnostics/timer.js'

function contexto(){
 const ext={GPU_DISJOINT_EXT:8,TIME_ELAPSED_EXT:9}
 return {QUERY_RESULT_AVAILABLE:1,QUERY_RESULT:2,
   abierta:false,creadas:0,leidas:0,borradas:0,disponible:false,salto:false,
   getExtension:()=>ext,
   getParameter(k){assert.equal(k,8);return this.salto},
   createQuery(){return ++this.creadas},
   beginQuery(tipo){assert.equal(tipo,9);assert.ok(!this.abierta);this.abierta=true},
   endQuery(tipo){assert.equal(tipo,9);assert.ok(this.abierta);this.abierta=false},
   getQueryParameter(q,k){
     if(k===1)return this.disponible
     assert.ok(this.disponible,'nunca se lee antes de tiempo')
     this.leidas++
     return q*2500000
   },
   deleteQuery(){this.borradas++}
 }
}
test('el paseo recoge el tiempo real de GPU en un cuadro posterior y descarta las interrupciones',()=>{
 let t=0
 const gl=contexto(),m=gpuSamples(gl,()=>t)
 assert.ok(m.begin());m.end()
 t=25;assert.ok(!m.begin());assert.equal(gl.leidas,0);assert.equal(gl.creadas,1)
 gl.disponible=true;t=50;assert.ok(!m.begin());assert.deepEqual(m.values,[2.5])
 t=500;assert.ok(m.begin());m.end()
 gl.salto=true;t=530;assert.ok(!m.begin());assert.deepEqual(m.values,[])
 assert.equal(gl.leidas,1);assert.equal(gl.borradas,2)
 gl.salto=false;t=1200;assert.ok(m.begin());m.end();m.reset()
 assert.equal(gl.borradas,3)
})
test('sin extensión, sin consulta o con un reloj bloqueado no se inventan milisegundos',()=>{
 let t=0
 const ausente=gpuSamples({getExtension:()=>null},()=>t)
 assert.equal(ausente.begin(),false);assert.deepEqual(ausente.values,[])
 const gl=contexto(),m=gpuSamples(gl,()=>t)
 assert.ok(m.begin());m.end()
 gl.createQuery=()=>null
 t=1700;assert.equal(m.begin(),false);m.end()
 assert.equal(gl.borradas,1);assert.equal(gl.leidas,0);assert.deepEqual(m.values,[])
})
test('el laboratorio conserva sus series válidas y anula la tanda al saltar el reloj',async()=>{
 for(const salto of [false,true]){
   const gl=contexto(),m=gpuTimer(gl)
   gl.disponible=true
   m.begin();m.end();m.begin();m.end()
   gl.salto=salto
   assert.deepEqual(await m.finish(),salto?[]:[2.5,5])
   assert.equal(gl.borradas,2)
 }
})
