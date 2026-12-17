import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import * as T from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {decodeModel,modelCost,disposeModel} from '../src/graphics/assets/models.js'
import {sha256,glbJSON} from '../scripts/graphics/source.mjs'
import {axles} from '../scripts/graphics/audit.mjs'
import inventory from '../assets/graphics/collection/index.json' with {type:'json'}
import source from '../docs/graphics/collection.json' with {type:'json'}
import generated from '../docs/graphics/import.json' with {type:'json'}

test('Los 50 derivados se pueden cargar con Three y Meshopt sin el ZIP ni herramientas de autor',async()=>{
 assert.equal(generated.input,source.sha256)
 const directory='assets/graphics/collection/'
 const files=await readdir(directory)
 assert.equal(files.filter(n=>n.endsWith('.glb')).length,50)
 assert.ok(!files.some(n=>n.includes('toon')))
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
 let total=0,calls=0
 for(const item of generated.models){
   const {key,style}=item
   const ref=source.rows.find(r=>r.key===key&&r.style===style)
   const desc=inventory[key][style]
   assert.equal(desc.min.length,3)
   assert.ok(desc.max.every((v,i)=>Number.isFinite(v)&&v>desc.min[i]))
   const raw=await readFile(directory+desc.file)
   assert.equal(sha256(raw),item.hash)
   const json=glbJSON(raw)
   assert.ok(json.extensionsRequired.includes('EXT_meshopt_compression'))
   const model=await decodeModel({bytes:Uint8Array.from(raw).buffer,offline:true},null,{meshopt:MeshoptDecoder})
   const cost=modelCost(model)
   assert.equal(cost.triangles,ref.triangles)
   assert.equal(cost.bytes,desc.memory)
   assert.equal(cost.draws,desc.draws)
   assert.ok(cost.draws<=ref.draws)
   calls+=cost.draws;total+=raw.length
   const box=new T.Box3().setFromObject(model.scene,true)
   assert.ok(new T.Box3(new T.Vector3(...desc.min),new T.Vector3(...desc.max)).containsBox(box))
   const span=box.getSize(new T.Vector3())
   if(ref.chassis){
     const after=axles(model.scene)
     assert.equal(after.forward,'+Z')
     assert.ok(cost.draws<=7)
     for(const [i,w] of after.wheels.entries()){
       assert.ok(Math.abs(w.floor)<.001)
       assert.deepEqual(w.hub,ref.chassis.wheels[i].hub)
     }
   }else if(key!=='mesa_picnic'){
     assert.ok(span.distanceTo(a.fromArray(ref.dimensions))<.0005)
   }
   if(key==='sombrilla_playa')assert.ok(Math.abs(box.min.y+.35)<.0001)
   if(key==='mesa_picnic')assert.ok(Math.abs(box.min.y)<.0001)
   model.scene.traverse(m=>{
     if(!m.isMesh)return
     const {index,attributes:{position:p,_brisa}}=m.geometry
     assert.ok(_brisa.normalized&&_brisa.itemSize===4&&_brisa.count===p.count)
     for(let i=0;i<index.count;i+=3){
       a.fromBufferAttribute(p,index.getX(i))
       b.fromBufferAttribute(p,index.getX(i+1)).sub(a)
       c.fromBufferAttribute(p,index.getX(i+2)).sub(a)
       if(!(b.cross(c).lengthSq()>1e-22))assert.fail('Triángulo degenerado en '+desc.file)
     }
   })
   disposeModel(model)
 }
 assert.ok(total<4*1024**2)
 assert.equal(calls,182)
})
