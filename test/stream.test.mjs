import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {Scene,BoxGeometry,Mesh,MeshBasicMaterial,InstancedMesh} from 'three'
import {blockStream,indexBlocks} from '../src/stream.js'

const map=JSON.parse(read('data/benicassim.json'))
test('Se indexan todos los edificios una sola vez',()=>{
 const groups=Array.from(indexBlocks(map.buildings).cells.values()).flat()
 assert.equal(groups.length,map.buildings.length)
 assert.equal(new Set(groups).size,groups.length)
})
test('Carga progresiva, viaje rápido, retorno y calidad eco',()=>{
 const scene=new Scene()
 const stream=blockStream(scene,map.buildings,()=>{})
 function travel(x,z,high=true){
   for(let j=0;j<90;j++)stream.update(x,z,high)
   const status=stream.stats()
   assert.equal(status.queued,0)
   assert.equal(status.created-status.released,status.blocks)
   assert.ok(status.resident<map.buildings.length)
   return status
 }
 stream.update(-130,991,true)
 const first=stream.stats()
 assert.ok(first.queued>0&&first.resident>0)
 const a=travel(-130,991)
 assert.ok(a.resident>first.resident)
 assert.ok(travel(-1030,-180).released>=a.blocks)
 const b=travel(-130,991)
 assert.equal(b.resident,a.resident)
 assert.equal(b.blocks,a.blocks)
 assert.ok(travel(-130,991,false).blocks<b.blocks)
 stream.dispose()
 assert.equal(stream.stats().blocks,0)
})
test('La descarga libera los recursos propios y conserva los reutilizables',()=>{
 const scene=new Scene(),shape=new BoxGeometry(),mat=new MeshBasicMaterial()
 mat.userData.sharedBlock=true
 let removed=0,shared=0
 for(const x of [shape,mat])x.addEventListener('dispose',()=>shared++)
 const stream=blockStream(scene,[{p:[[0,0],[12,0],[4,12]]}],(root,items)=>{
   if(!items.length)return
   const mesh=new Mesh(new BoxGeometry(),new MeshBasicMaterial())
   const inst=new InstancedMesh(shape,mat,2)
   for(const x of [mesh.geometry,mesh.material,inst])x.addEventListener('dispose',()=>removed++)
   root.add(mesh,inst)
 })
 stream.update(0,0,true)
 stream.update(-1300,3000,true)
 assert.equal(removed,3)
 assert.equal(shared,0)
 assert.equal(scene.children.length,0)
})

test('Un sector lejano se levanta a ratos, lo de cerca sale entero y lo empezado no se pierde',()=>{
 const scene=new Scene(),pasos=new Map(),casa=(x,z)=>({p:[[x,z],[x+9,z],[x,z+9]]})
 // Cada paso gasta tres milisegundos: en un cuadro no cabe un sector.
 const stream=blockStream(scene,[casa(20,20),casa(400,20)],function*(root,group,x,z){
   for(let i=0;i<6;i++){pasos.set(x+','+z,i+1);if(group.length)for(const t=performance.now();performance.now()-t<3;);yield}
   if(group.length)root.add(new Mesh(new BoxGeometry(),new MeshBasicMaterial()));root.name+=' hecho'
 })
 stream.update(20,20,true)
 const puesto=n=>scene.children.find(o=>o.name.startsWith('Sector '+n+' '))
 assert.ok(puesto('0,0').name.endsWith('hecho'))
 let cuadros=1;while(!puesto('2,0')&&cuadros<60){stream.update(20,20,true);cuadros++}
 assert.ok(cuadros>2,'cuadros: '+cuadros);assert.equal(pasos.get('360,0'),6);assert.ok(puesto('2,0').name.endsWith('hecho'))
 stream.dispose();assert.equal(scene.children.length,0)
})
