import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import * as T from 'three'
import {fixture} from '../scripts/graphics/fixture.mjs'
import {modelStore,modelSource,decodeModel,modelCost,disposeModel} from '../src/graphics/assets/models.js'
import {catalog} from '../src/graphics/assets/catalog.js'
import {rigidParts} from '../src/graphics/assets/rigid.js'

globalThis.ProgressEvent??=class extends Event{}
const box=()=>{
 const g=new T.BoxGeometry(),m=new T.MeshStandardMaterial(),scene=new T.Group()
 const mesh=new T.Mesh(g,m)
 mesh.name='Banco';scene.add(mesh)
 return {scene,animations:[]}
}
const bytes=new Uint8Array(10).buffer
const source=async()=>({bytes})
test('Skin, morph, pivotes, clip y PBR sobreviven al glTF y al clonado',async()=>{
 const store=modelStore({source:async()=>fixture()})
 const handle=await store.acquire('figura.gltf')
 const a=handle.instantiate(),b=handle.instantiate()
 assert.deepEqual(a.scene.getObjectByName('Pivote').position.toArray(),[1,2,-3])
 const meshes=c=>{const out=[];c.scene.traverse(o=>{if(o.isMesh)out.push(o)});return out}
 const [x,y]=meshes(a)
 assert.ok(x.isSkinnedMesh&&y.isSkinnedMesh)
 assert.equal(y.material.transparent,true);assert.equal(y.material.opacity,.4)
 assert.equal(x.material.roughness,.48);assert.equal(x.material.metalness,.31)
 for(const name of ['position','normal','tangent','uv','skinIndex','skinWeight'])assert.ok(x.geometry.getAttribute(name))
 assert.equal(x.geometry,meshes(b)[0].geometry)
 assert.equal(x.material,meshes(b)[0].material)
 assert.notEqual(x.skeleton.bones[1],meshes(b)[0].skeleton.bones[1])
 a.mixer.clipAction(a.clips[0]).play()
 a.mixer.update(.5)
 assert.equal(x.skeleton.bones[1].position.x,.25)
 assert.equal(meshes(b)[0].skeleton.bones[1].position.x,0)
 x.morphTargetInfluences[0]=1
 assert.equal(meshes(b)[0].morphTargetInfluences[0],0)
 assert.throws(()=>rigidParts(handle.model,catalog.get('street.bench'),'Modelo'),/instantiate/)
 b.dispose();handle.release();store.dispose()
 assert.throws(()=>handle.instantiate())
})

test('Un GLB web y su copia gzip autónoma conservan atributos y materiales',async()=>{
 const data=await readFile('assets/graphics/models/bench.glb')
 const pack={'bench.glb':gzipSync(data).toString('base64')}
 const read=modelSource({pack,request:()=>assert.fail()})
 const web=modelSource({base:'https://example.test/ciudad/',request:async url=>{
   assert.equal(url.href,'https://example.test/ciudad/bench.glb')
   return new Response(data)
 }})
 for(const loader of [read,web]){
   const model=await decodeModel(await loader('bench.glb'))
   const parts=rigidParts(model,catalog.get('street.bench'),'Banco')
   assert.equal(parts.length,3)
   assert.ok(parts.every(p=>p.geometry.attributes.uv&&p.material.isMeshStandardMaterial))
   assert.equal(modelCost(model).triangles,3940)
   disposeModel(model)
 }
 await assert.rejects(read('bin.glb'),/fuera del paquete/)
})

test('La caché comparte la petición, cancela un lector y expulsa solo recursos ociosos',async()=>{
 let finish,aborted=false
 const store=modelStore({source:(_,signal)=>new Promise(resolve=>{
   finish=resolve;signal.onabort=()=>aborted=true
 }),decode:box})
 const first=new AbortController(),a=store.acquire('one',{signal:first.signal}),b=store.acquire('one')
 first.abort()
 await assert.rejects(a,{name:'AbortError'})
 assert.equal(aborted,false)
 finish({bytes})
 const handle=await b
 assert.equal(store.stats().loads,1)
 const second=await store.acquire('one')
 assert.equal(handle.model,second.model)
 const mat=handle.model.scene.children[0].material
 let disposed=0
 mat.addEventListener('dispose',()=>disposed++)
 handle.release();handle.release()
 store.setLimit(0)
 assert.equal(disposed,0)
 second.release();assert.equal(disposed,1)
 assert.equal(store.stats().bytes,0)
 store.dispose()
})

test('Cancelar el último consumidor descarta incluso una decodificación tardía',async()=>{
 let decode,done
 const pending=new Promise(resolve=>{decode=resolve})
 const started=new Promise(resolve=>{done=resolve})
 const store=modelStore({source,decode:()=>{done();return pending}})
 const controller=new AbortController(),handle=store.acquire('old',{signal:controller.signal})
 await started
 controller.abort()
 await assert.rejects(handle,{name:'AbortError'})
 const model=box()
 let disposed=0
 model.scene.children[0].geometry.addEventListener('dispose',()=>disposed++)
 decode(model)
 await new Promise(resolve=>setImmediate(resolve))
 assert.equal(disposed,1)
 assert.equal(store.stats().entries,0)
 assert.equal(store.stats().aborts,1)
})

test('Reintentar tras un fallo, limitar presupuestos y cerrar imágenes compartidas una vez',async()=>{
 let tries=0,closed=0
 const store=modelStore({source,decode:()=>{
   if(!tries++)throw Error('dañado')
   const result=box()
   const mat=result.scene.children[0].material
   const image={width:4,height:4,close:()=>closed++}
   mat.map=new T.Texture(image);mat.normalMap=new T.Texture(image)
   return result
 }})
 await assert.rejects(store.acquire('bad'),/dañado/)
 await assert.rejects(store.acquire('bad',{budget:{triangles:1}}),/Presupuesto/)
 assert.equal(closed,1)
 const a=await store.acquire('ok')
 const copy=a.instantiate()
 new T.Group().add(copy.scene)
 store.dispose()
 assert.equal(copy.scene.parent,null)
 assert.equal(closed,2)
 await assert.rejects(store.acquire('otro'),{name:'AbortError'})
})
