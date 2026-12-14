import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {rearView} from '../src/mirrors.js'
import {fleet} from '../src/vehicles.js'

function setup(){
 const scene=new T.Scene(),sky=new T.Object3D(),root=new T.Group()
 scene.add(root,sky);sky.position.set(6,7,8)
 const cars=fleet.map(spec=>{
   const body=new T.Group()
   root.add(body)
   return {body,spec}
 })
 let calls=0,last,look,target
 const renderer={
   shadowMap:{autoUpdate:true},getRenderTarget:()=>target,
   setRenderTarget:t=>target=t,
   render:(obj,camera)=>{
     assert.equal(obj,scene);assert.ok(!root.visible)
     assert.equal(renderer.shadowMap.autoUpdate,false)
     assert.ok(target.isWebGLRenderTarget)
     calls++;last=target;look=camera.getWorldDirection(new T.Vector3())
     assert.deepEqual(sky.position,camera.position)
   }
 }
 const check=rearView(renderer,scene,root,sky)
 return {scene,sky,root,cars,renderer,check,get calls(){return calls},get look(){return look},get last(){return last}}
}

test('Los tres espejos comparten una toma trasera invertida, solo en cabina, en los cuatro coches',()=>{
 const env=setup(),s={t:0,detached:0}
 const {check,cars,root}=env
 const targets=new Set()
 for(const car of cars){
   check(s,car,false,true)
   assert.ok(!car.body.children.length)
   root.rotation.y=Math.PI/2
   check(s,car,true,true)
   assert.ok(env.look.x>.98)
   const frame=car.body.getObjectByName('Espejos'),lenses=frame.children.filter(o=>o.material.map)
   assert.equal(lenses.length,3)
   assert.ok(frame.visible)
   targets.add(env.last)
   for(const lens of lenses){
     const uv=lens.geometry.attributes.uv
     assert.ok(uv.getX(0)>uv.getX(1))
     assert.equal(lens.material.map,env.last.texture)
   }
   s.detached=4;check(s,car,true,true)
   assert.deepEqual(lenses.map(m=>m.visible),[true,false,true])
   s.detached=8;check(s,car,true,true)
   assert.deepEqual(lenses.map(m=>m.visible),[true,true,false])
   s.detached=0;check(s,car,true,true)
   assert.ok(lenses.every(m=>m.visible))
   check(s,car,false,true)
   assert.ok(!frame.visible)
 }
 assert.equal(targets.size,1)
 assert.equal(env.calls,4)
})
test('Eco limita la frecuencia de la toma. Un viaje la actualiza y un error no oculta el coche',()=>{
 const env=setup(),s={t:0,detached:0}
 const {check,cars,root,renderer,sky}=env
 for(let i=0;i<60;i++){s.t=i/60;check(s,cars[1],true,false)}
 assert.ok(env.calls>=8&&env.calls<=9)
 const count=env.calls
 root.position.x=1358
 check(s,cars[1],true,false)
 assert.equal(env.calls,count+1)
 for(let i=0;i<60;i++){s.t=1+i/60;check(s,cars[1],true,true)}
 assert.ok(env.calls-count>=14&&env.calls-count<=19)
 const original=new T.WebGLRenderTarget(32,32)
 renderer.setRenderTarget(original)
 renderer.render=()=>{throw Error('interrumpido')}
 s.t=2.3
 assert.throws(()=>check(s,cars[1],true,true),/interrumpido/)
 assert.ok(root.visible&&renderer.shadowMap.autoUpdate)
 assert.equal(renderer.getRenderTarget(),original)
 assert.deepEqual(sky.position.toArray(),[6,7,8])
})
