import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {PerspectiveCamera,Vector3} from 'three'
import {levante} from '../src/levante.js'

const html=readFileSync(new URL('../Brisa-0.11.html',import.meta.url),'utf8')
const model=gunzipSync(Buffer.from(html.match(/window.levante="([^"]+)"/)[1],'base64'))
const create=()=>levante(new Uint8Array(model).buffer)
test('El juego incorpora el GLB original y sus materiales',async()=>{
 assert.deepEqual(model,readFileSync(new URL('../assets/Levante-GT.glb',import.meta.url)))
 const car=await create()
 assert.equal(car.paint.name,'Paint')
 assert.equal(car.glass.name,'Glass')
 assert.ok(car.root.getObjectByName('Levante_GT'))
})
test('Dirección, rodadura, frenada y estacionamiento del Levante GT',async()=>{
 const car=await create()
 const node=name=>car.root.getObjectByName(name)
 let rear
 car.root.traverse(m=>{if(m.material?.name==='Rear')rear=m.material})
 car.update(.05,{speed:8,steer:1},1,false)
 const tail=rear.emissiveIntensity
 for(const id of ['FL','FR','RL','RR']){
   assert.ok(node('Wheel_'+id).rotation.x<0)
   assert.equal(node('Steer_'+id).rotation.y,id[0]==='F'?-.36:0)
 }
 car.update(.1,{speed:2,steer:0,braking:true},1,false)
 assert.ok(car.body.rotation.x<0)
 assert.ok(rear.emissiveIntensity>tail)
 const angle=node('Wheel_FL').rotation.x
 car.update(.1,{speed:4,steer:1,braking:true,foot:[2,0]},1,false)
 assert.equal(node('Wheel_FL').rotation.x,angle)
 assert.equal(rear.emissiveIntensity,tail)
 car.update(.1,{speed:-2,steer:0},1,false)
 assert.ok(node('Wheel_FL').rotation.x>angle)
})
test('La cámara del conductor sigue la posición y el rumbo del coche',async()=>{
 const car=await create(),camera=new PerspectiveCamera()
 car.root.position.set(45,2,10)
 car.root.rotation.y=-Math.PI/2
 car.update(0,{speed:0,steer:0},1,true)
 car.cockpit(camera,0,0)
 assert.ok(camera.getWorldDirection(new Vector3()).x>.97)
 assert.ok(Math.abs(camera.position.y-3.14)<.001)
 assert.equal(car.glass.visible,false)
 car.update(0,{speed:0,steer:0},1,false)
 assert.equal(car.glass.visible,true)
})
