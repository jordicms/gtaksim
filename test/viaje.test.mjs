import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene} from 'three'
import {blockStream,ranges} from '../src/stream.js'
import {obras} from '../src/acabado/piloto/obra.js'

const casas=[]
for(let x=-900;x<=900;x+=90)for(let z=-900;z<=900;z+=90)casas.push({p:[[x,z],[x+9,z],[x,z+9]]})

test('Un viaje se monta de sector en sector y espera a lo de cerca',()=>{
 const scene=new Scene(),pedidos=[]
 let puestas=false
 const zones={stats:()=>({}),dispose(){},sector:()=>({update:(d,r,calma)=>pedidos.push(calma),retire(){},installed:()=>puestas,ready:()=>puestas})}
 const stream=blockStream(scene,casas,()=>{},zones)
 let antes=0,vueltas=0
 // Sin tiempo, cada llamada monta un solo sector.
 for(;stream.stats().blocks<4;vueltas++){
   assert.equal(stream.approach(0,0,true,undefined,0,false),false)
   assert.equal(stream.stats().blocks,antes+1);antes++
 }
 assert.ok(pedidos.every(Boolean),'mientras no se dibuja, nada corre prisa')
 for(let i=0;i<60;i++)stream.approach(0,0,true,undefined,0,false)
 assert.equal(stream.approach(0,0,true,undefined,0,false),false,'faltan las paredes')
 puestas=true
 assert.equal(stream.approach(0,0,true,undefined,0,false),true)
 const cerca=stream.stats()
 assert.ok(cerca.queued>0,'lo lejano puede esperar')
 stream.approach(0,0,true,undefined,Infinity,true)
 assert.equal(stream.stats().queued,0)
 // Al dibujar después no se vuelve a montar nada.
 const {created}=stream.stats()
 stream.update(0,0,true,0,false,ranges.high)
 assert.equal(stream.stats().created,created)
})

test('Las obras van de cerca a lejos sin dejar a medias la empezada',()=>{
 const o=obras(),orden=[],obra=n=>function*(){orden.push(n);yield;orden.push(n)}()
 o.poner(obra('lejos'),200);o.trabajar(-1)
 o.poner(obra('media'),90);o.poner(obra('cerca'),10)
 assert.equal(o.pendientes,3);assert.equal(o.cerca,1)
 o.acabar()
 assert.deepEqual(orden,['lejos','lejos','cerca','cerca','media','media'])
})
