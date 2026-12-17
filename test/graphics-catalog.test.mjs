import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {catalog,library,placementMatrix} from '../src/graphics/assets/catalog.js'
import {geometryBytes} from '../src/graphics/diagnostics/metrics.js'
import {litoral} from '../src/litoral.js'
import {bench,bin} from '../src/graphics/assets/furniture.js'
import {palm} from '../src/graphics/vegetation/palm.js'

test('Una sustitución conserva todos los enlaces y aísla los demás mundos',()=>{
 const a=catalog.get('tree.palm')
 const b=catalog.replace(a.id,{lod:[{...a.lod[0],url:'otra.gltf'},a.lod[1]]})
 assert.equal(b.match('Palmera.Hoja').asset.lod[0].url,'otra.gltf')
 assert.equal(b.match('Palmera.Tronco').asset,b.match('Palmera.Hoja').asset)
 assert.equal(catalog.match('Palmera.Tronco').asset,a)
 assert.throws(()=>{a.placement.anchor[1]=7})
 assert.throws(()=>library([a,a]))
 assert.throws(()=>library([a,{...a,id:'otro.arbol'}]),/ambigua/)
 for(const patch of [{credits:{}},{placement:{...a.placement,metresPerUnit:0}},{budget:{}},{lod:[]}]){
   assert.throws(()=>catalog.replace(a.id,patch))
 }
 assert.ok(catalog.list.length>=23)
 assert.equal(catalog.match('BoxGeometry'),undefined)
})

test('Un anclaje en cm y una rotación de importación respetan el origen del mundo',()=>{
 const offset=placementMatrix({anchor:[20,40,120],metresPerUnit:.01,rotation:[0,Math.PI/2,0]})
 const q=new T.Matrix4().makeTranslation(3,5,8).multiply(offset)
 assert.ok(new T.Vector3(20,40,120).applyMatrix4(q).distanceTo(new T.Vector3(3,5,8))<1e-8)
 assert.ok(new T.Vector3(20,40,220).applyMatrix4(q).distanceTo(new T.Vector3(4,5,8))<1e-8)
})

const bytes=async p=>Uint8Array.from(await readFile(p)).buffer
test('Los GLB respetan el presupuesto, los ejes y las dimensiones de Litoral',async()=>{
 const {props}=await litoral(await bytes('assets/Litoral.glb'))
 for(const d of catalog.list.filter(a=>a.bindings&&a.lod[0].kind==='model')){
   const data=await bytes('assets/'+d.lod[0].url.replace('graphics/','graphics/models/'))
   const {scene}=await new GLTFLoader().parseAsync(data,'')
   assert.ok(data.byteLength<=d.budget.downloadBytes)
   assert.ok(geometryBytes(scene)<=d.budget.residentBytes)
   let count=0,calls=0
   scene.traverse(m=>{
     if(!m.isMesh)return
     assert.ok(m.material.isMeshStandardMaterial)
     assert.ok(d.materials[m.material.name])
     for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
     count+=m.geometry.index.count/3;calls++
   })
   assert.ok(count<=d.budget.triangles&&calls<=d.budget.draws)
   const fallback=({bench,bin,palm})[d.fallback.factory](false)
   for(const [name,node] of Object.entries(d.bindings)){
     const bounds=new T.Box3().setFromObject(scene.getObjectByName(node))
     assert.ok(fallback.getObjectByName(node))
     if(props[name]){
       props[name].computeBoundingBox()
       for(const k of ['min','max'])assert.ok(bounds[k].distanceTo(props[name].boundingBox[k])<.003)
     }else if(node==='Tronco'){
       assert.equal(bounds.min.y,-.5);assert.equal(bounds.max.y,.5)
     }else assert.ok(Math.abs(bounds.max.x-3.55)<.001)
   }
 }
})
