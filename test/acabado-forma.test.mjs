import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import {box,tube} from '../src/art.js'
import {fichas} from '../src/llamadas.js'
import {formaDe} from '../src/acabado/forma.js'
import {almacen} from '../src/acabado/suelo/mobiliario.js'

test('Un lote ya dibujado se sigue reconociendo por su forma y sus piezas se apartan',()=>{
 const scene=new T.Scene(),ficha=fichas(),lotes=[0,1].map(()=>{
   const m=new T.InstancedMesh(tube,new T.MeshBasicMaterial(),1)
   m.setMatrixAt(0,new T.Matrix4().makeScale(1,6.5,1).setPosition(4,3.25,8));scene.add(m)
   ficha(m,m.geometry)
   return m
 })
 // El segundo lote de la misma forma lleva ficha propia: es el que se quedaba.
 assert.notEqual(lotes[1].geometry,tube)
 for(const m of lotes)assert.equal(formaDe(m),tube)
 const g=almacen()
 for(const _ of g.apartar(scene,()=>true,o=>formaDe(o)===tube)){}
 assert.equal(g.piezas,2)
 g.poner(false);assert(lotes.every(m=>m.instanceMatrix.array[5]===0))
 g.poner(true);assert(lotes.every(m=>m.instanceMatrix.array[5]===6.5))
 const caja=new T.InstancedMesh(box,new T.MeshBasicMaterial(),1),otra=new T.InstancedMesh(box,caja.material,1)
 for(const m of [caja,otra])ficha(m,m.geometry)
 assert.equal(formaDe(otra).type,box.type)
})
