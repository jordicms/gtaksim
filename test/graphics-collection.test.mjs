import test from 'node:test'
import assert from 'node:assert/strict'
import {collection,styles} from '../src/graphics/assets/collection.js'
import {glbJSON} from '../scripts/graphics/source.mjs'
import audit from '../docs/graphics/collection.json' with {type:'json'}
import render from '../docs/graphics/collection-render.json' with {type:'json'}

test('25 familias por tres estilos comprobados en WebGL, sin depender del archivo de autor',()=>{
 assert.equal(Object.keys(collection).length,25)
 assert.equal(audit.rows.length,75);assert.equal(render.rows.length,75)
 for(const key of Object.keys(collection))for(const style of Object.keys(styles)){
   const r=audit.rows.find(x=>x.key===key&&x.style===style)
   const frame=render.rows.find(x=>x.key===key&&x.style===style)
   assert.match(r.sha256,/^[a-f0-9]{64}$/)
   assert.ok(r.vertices>0&&r.dimensions.every(n=>n>0&&n<16))
   assert.equal(r.invalid,0)
   assert.equal(r.degenerate,0)
   assert.equal(r.normals,r.vertices)
   assert.equal(r.badNormals,0)
   assert.equal(r.draws,frame.calls)
   assert.equal(r.triangles,frame.triangles)
   assert.equal(frame.glError,0)
   assert.equal(r.textures,0)
   if(style!=='toon')assert.equal(r.reversed,0)
   if(collection[key].group!=='vehicle')continue
   assert.equal(r.chassis.forward,'+Z')
   const real=audit.rows.find(x=>x.key===key&&x.style==='real')
   assert.ok(r.chassis.wheelbase>r.dimensions[2]*.5)
   assert.ok(Math.abs(r.chassis.wheelbase/real.chassis.wheelbase-(style==='toon'?.84:1))<.00001)
   for(const w of r.chassis.wheels){
     assert.deepEqual(w.axis,[1,0,0])
     assert.ok(w.eccentricity<.005)
     assert.equal(w.hub[0]>0,w.id.endsWith('L'))
     assert.equal(w.hub[2]>0,w.id.startsWith('F'))
   }
 }
})

test('Un binario truncado o con referencias externas no entra al importador autocontenido',()=>{
 assert.throws(()=>glbJSON(new Uint8Array(32)),/GLB/)
 const text=new TextEncoder().encode(JSON.stringify({buffers:[{uri:'geometria.bin'}]}))
 const data=new Uint8Array(20+text.length)
 const view=new DataView(data.buffer)
 for(const [i,n] of [0x46546c67,2,data.length,text.length,0x4e4f534a].entries())view.setUint32(4*i,n,true)
 data.set(text,20)
 assert.throws(()=>glbJSON(data),/autocontenido/)
})
