import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {bloque} from '../src/costa/roca.js'
import {contornoInterior,vaso} from '../src/costa/piscina.js'
import {poolOutline} from '../src/pools.js'
import {esCesped} from '../src/flora/seto.js'
import {segment} from '../src/geo.js'

test('Escollera · los bloques son cerrados, siempre iguales y del tamaño de antes',()=>{
 for(const semilla of [417,902,1366]){
   const g=bloque(semilla),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3()
   assert.deepEqual(p.array,bloque(semilla).attributes.position.array)
   for(let i=0;i<p.count;i++){
     assert.ok(v.fromBufferAttribute(p,i).length()>.55&&v.length()<1.13)
     // Una normal a cero deja negras todas las fachadas en el móvil.
     assert.ok(c.fromBufferAttribute(n,i).length()>.99&&c.dot(v)>0)
   }
 }
})
test('Piscina · el contorno de dentro guarda la distancia a la pared',()=>{
 const formas=[[[0,0],[12,0],[12,6],[0,6]],[[0,0],[9,0],[9,9],[5,9],[5,4],[0,4]],[[0,0],[4,0],[4,2.2],[0,2.2]]]
 for(const f of formas)for(const p of [f,[...f].reverse()]){
   const {sign}=poolOutline(p),{q,k}=contornoInterior(p,sign)
   for(const a of q)assert.ok(p.every((b,i)=>segment(...a,b,p[(i+1)%p.length]).d>=k*.8))
 }
 // En un canal estrecho no caben paredes y se dibuja sin ellas.
 const canal=[[0,0],[20,0],[20,.5],[0,.5]]
 assert.equal(contornoInterior(canal,poolOutline(canal).sign),undefined)
 assert.equal(vaso([[0,0],[20,0],[20,10],[0,10]]).focos,10)
})
test('Césped · entran los jardines y el fútbol; la baldosa y las pistas, no',()=>{
 for(const c of ['#629754','#498853','#578f5c','#8eaa59'])assert.ok(esCesped(c),c)
 for(const c of ['#719364','#77946b','#578460','#599173','#82997c','#778769','#e7c2a5'])assert.ok(!esCesped(c),c)
})
