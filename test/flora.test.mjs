import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {forma,postura,especies} from '../src/flora/palmera.js'
import {palmeral} from '../src/flora/palmeral.js'
import {losaVerde} from '../src/flora/seto.js'
import {labra} from '../src/suelo.js'

const caras=g=>g.attributes.position.count/3
const sinLienzo=f=>{
 const antes=globalThis.document,ctx=new Proxy({},{get:()=>()=>{}})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 try{return f()}finally{if(antes)globalThis.document=antes;else delete globalThis.document}
}
test('Palmera · tres detalles con la misma talla y cada vez menos caras',()=>{
 for(const e of especies){
   const suma=[0,1,2].map(n=>forma(e,n).reduce((t,g)=>t+caras(g),0))
   // La de antes pesaba unas 7.800 caras a cualquier distancia.
   assert.ok(suma[0]<2800&&suma[1]<700&&suma[2]<180,e+' '+suma)
   const alcance=[0,1,2].map(n=>{const g=forma(e,n)[1];g.computeBoundingBox();return g.boundingBox.max.x})
   assert.ok(Math.max(...alcance)-Math.min(...alcance)<.7,e+' '+alcance)
   for(const n of [0,1,2])for(const g of forma(e,n)){
     for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
     assert.equal(forma(e,n)[0],forma(e,n)[0])
   }
   const [t]=forma(e,0);t.computeBoundingBox()
   assert.ok(Math.abs(t.boundingBox.min.y)<1e-6&&Math.abs(t.boundingBox.max.y-1)<1e-6)
 }
})
test('Palmera · el pie no se mueve y la copa queda en la punta del tronco',()=>{
 const p=postura({x:12,y:3,z:-7,h:6,vence:.05,giro:1.2}),pie=new T.Vector3().applyMatrix4(p.tronco),punta=new T.Vector3(0,1,0).applyMatrix4(p.tronco)
 assert.ok(pie.distanceTo(new T.Vector3(12,2.94,-7))<1e-6)
 assert.ok(punta.distanceTo(new T.Vector3().setFromMatrixPosition(p.copa))<1e-6)
 assert.ok(Math.abs(punta.y-9)<.02&&punta.x<12)
})
test('Palmeral · dos lotes para todas, y cada una con el detalle de su distancia',()=>sinLienzo(()=>{
 const scene=new T.Scene(),p=palmeral(scene,false)
 for(const x of [0,30,120,700])p.planta({x,y:0,z:0,h:6})
 p.montar()
 assert.equal(scene.children.length,2)
 p.actualizar(0,0,450)
 assert.deepEqual(p.puestas.map(q=>q.ver?q.nivel:-1),[0,1,2,-1])
 p.actualizar(700,0,450)
 assert.deepEqual(p.puestas.map(q=>q.ver?q.nivel:-1),[-1,-1,-1,0])
 for(const m of scene.children)assert.deepEqual([0,1,2,3].map(i=>m.getVisibleAt(i)),[false,false,false,true])
}))

test('El suelo labrado se queda en su parcela y coincide entre sectores vecinos',()=>{
 const p=[[100,100],[190,110],[180,170],[95,160]]
 const dibujo=(k,cota)=>{
   const pasos=[];let recorte=0
   const ctx=new Proxy({},{get:(o,n)=>o[n]??((...a)=>{if(n==='clip')recorte++;if(n==='ellipse')pasos.push(a.map(v=>v.toFixed(4)).join());assert.ok(a.every(Number.isFinite))}),set:(o,n,v)=>(o[n]=v,true)})
   labra(ctx,k,p,cota);return {pasos,recorte}
 }
 for(const k of ['orchard','farmland','allotments','construction','scrub'])assert.equal(dibujo(k,[80,80,200,200]).recorte,1)
 assert.equal(dibujo('lawn',[80,80,200,200]).recorte,0)
 assert.equal(dibujo('orchard',[300,300,400,400]).recorte,0)
 const todo=new Set(dibujo('construction',[80,80,200,200]).pasos)
 assert.ok(todo.size>10&&dibujo('construction',[80,80,140,200]).pasos.every(q=>todo.has(q)))
})

test('Solo las losas verdes, bajas y anchas llevan césped',()=>{
 assert.ok(losaVerde(6,.18,40,'#7b934b'))
 for(const q of [[6,.18,40,'#a58770'],[1,.18,40,'#7b934b'],[6,1.2,40,'#7b934b']])assert.ok(!losaVerde(...q))
})
