import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFile} from 'node:fs/promises'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {catalog} from '../src/graphics/assets/catalog.js'
import {collection,collectionId} from '../src/graphics/assets/collection.js'
import {modelStore} from '../src/graphics/assets/models.js'
import {rigidParts} from '../src/graphics/assets/rigid.js'
import {steeringAngle,vehicleRig} from '../src/graphics/assets/vehicle.js'
import {collectionView,placement,planDetail} from '../src/graphics/lod/collection.js'
import {profile} from '../src/graphics/quality/profiles.js'
import {palmCrown} from '../src/graphics/vegetation/palmLod.js'
import {oleander,sockets} from '../src/graphics/vegetation/oleander.js'

const source=async url=>({bytes:Uint8Array.from(await readFile('assets/graphics/collection/'+url.split('/').pop())).buffer})
const memory=request=>modelStore({source:request||source,codecs:{meshopt:MeshoptDecoder}})
const quality=id=>profile(id,{width:1280,height:720})
const camera=new T.PerspectiveCamera(54,16/9,.025,400)
camera.position.set(0,1.3,6)
const at=m=>new T.Vector3().setFromMatrixPosition(m)

test('La adelfa conserva los 105 centros de flor y comparte una sola máscara en el lote',async()=>{
 const store=memory(),scene=new T.Scene()
 const asset=catalog.get('collection.adelfa')
 const source=await store.acquire(asset.lod[0].url)
 const original=rigidParts(source.model,asset,asset.node).find(p=>p.name==='foliage')
 const groups=sockets(original)
 assert.equal(groups.filter(g=>g.pink).length,105)
 assert.equal(groups.filter(g=>!g.pink).length,11)
 let copies=0,drops=0
 const flowers=p=>oleander(p,()=>{
   const map=new T.Texture()
   copies++
   map.addEventListener('dispose',()=>drops++)
   return map
 })
 const view=collectionView(scene,store,{flowers})
 view.set([placement('adelfa'),placement('adelfa',2)])
 const show=flowers=>view.before(camera,720,quality('alto'),{force:'real',flowers})
 show(false)
 await view.ready()
 const base=show(false)
 assert.equal(base.triangles,12202*2)
 const after=show(true)
 assert.equal(after.triangles,5466*2)
 assert.equal(copies,1)
 const mesh=view.root.children.find(o=>o.material.name==='oleander-mask')
 assert.equal(mesh.count,2)
 assert.equal(mesh.material.map,mesh.customDepthMaterial.map)
 mesh.geometry.computeBoundingBox()
 const margin=new T.Box3(new T.Vector3(...asset.bounds.min),new T.Vector3(...asset.bounds.max)).expandByScalar(.06)
 assert.ok(margin.containsBox(mesh.geometry.boundingBox))
 assert.equal(show(false).triangles,base.triangles)
 assert.equal(mesh.visible,false)
 assert.equal(store.stats().loads,1)
 view.dispose()
 assert.equal(drops,1)
 source.release();store.dispose()
})

test('La dirección Ackermann, el giro y la suspensión respetan todos los centros de rueda en ambos LOD',async()=>{
 const store=memory()
 let cars=0
 for(const spec of Object.values(collection)){
   const asset=catalog.get(collectionId(spec.key))
   assert.equal(asset.lod.length,3)
   assert.equal(asset.credits.license,'LicenseRef-Brisa-Benicassim-v2')
   if(spec.group!=='vehicle')continue
   for(const lod of asset.lod.slice(0,2)){
     const lease=await store.acquire(lod.url,{budget:lod.budget})
     const parts=rigidParts(lease.model,asset,asset.node),rig=vehicleRig(parts)
     assert.equal(rig.hubs.size,4)
     const left=steeringAngle(.29,rig.wheelbase,rig.track/2)
     const right=steeringAngle(.29,rig.wheelbase,-rig.track/2)
     assert.ok(left>.29&&right<.29&&right>0)
     assert.ok(Math.abs(rig.wheelbase/Math.tan(right)-rig.wheelbase/Math.tan(left)-rig.track)<1e-6)
     for(const part of parts){
       const original=part.local.clone()
       const m=rig.pose(part,{steer:.29,travel:4,heave:.054})
       if(part.name.startsWith('wheel_')){
         assert.equal(at(m).distanceTo(at(original)),0)
         const axis=new T.Vector3(1,0,0).transformDirection(m)
         if(part.name.startsWith('wheel_R'))assert.ok(Math.abs(axis.z)<1e-9)
         else assert.ok(axis.z<-.1)
       }else assert.ok(Math.abs(at(m).y-at(original).y-.054)<1e-6)
       assert.ok(original.equals(part.local))
     }
     lease.release()
     cars++
   }
 }
 assert.equal(cars,20)
 store.dispose()
})

test('Un presupuesto compartido favorece objetos grandes, y Eco solo solicita los GLB ligeros',async()=>{
 const samples=Array.from({length:15},(_,i)=>placement('taxi',(i%5)*3,0,-6*Math.floor(i/5)))
 const q=quality('medio')
 const visible=planDetail(samples,camera,720,q)
 assert.ok(visible.length>1&&visible[0].mix>0)
 assert.ok(visible.filter(v=>v.mix>0).reduce((sum,v)=>sum+v.asset.lod[0].budget.triangles,0)<=q.detailTriangles)
 assert.ok(planDetail(samples,camera,720,quality('eco')).every(v=>v.mix===0))
 const scene=new T.Scene(),store=memory(),p=collectionView(scene,store)
 p.set(samples)
 p.before(camera,720,quality('eco'));p.after();await p.ready()
 const stats=p.before(camera,720,quality('eco'))
 assert.equal(stats.high,0);assert.equal(stats.low,visible.length)
 assert.equal(p.stats().loads,1)
 assert.equal(p.root.children.length,6)
 assert.ok(p.root.children.every(m=>m.count===visible.length))
 p.after();p.clear()
 assert.equal(p.stats().active,0)
 p.dispose();store.dispose()
})

test('La instancia original permanece si falla la descarga y se recupera con el LOD bajo o un reintento',async()=>{
 let absent=true
 const store=memory(url=>{if(absent&&url.endsWith('real.glb'))throw Error('Ausente');return source(url)})
 const p=collectionView(new T.Scene(),store)
 const fallback=new T.Group()
 p.set([placement('farola',0,0,0,0,1,{fallback})])
 const frame=()=>p.before(camera,720,quality('alto'),{force:'real'})
 frame();assert.ok(fallback.visible)
 await p.ready();frame();await p.ready()
 assert.equal(frame().low,1)
 assert.ok(!fallback.visible&&p.stats().errors.length)
 absent=false;p.retry();frame();await p.ready()
 assert.equal(frame().high,1)
 assert.equal(p.stats().errors.length,0)
 p.dispose();store.dispose()
})

test('La copa de recorte conserva los troncos low-poly y su coste se contabiliza sin otra descarga',async()=>{
 const store=memory(),scene=new T.Scene()
 let released=0
 const p=collectionView(scene,store,{crown(){
   const m=palmCrown()
   assert.equal(m.geometry.index.count/3,672)
   assert.equal(m.material.map.image.data.length,65536)
   m.material.map.addEventListener('dispose',()=>released++)
   return m
 }})
 p.set([placement('palmera'),placement('palmera',2.2,0,-1.7)])
 const frame=canopy=>p.before(camera,720,quality('eco'),{canopy})
 frame(true);await p.ready()
 const before=frame(false)
 assert.equal(before.triangles,2024)
 const after=frame(true)
 assert.equal(after.triangles,1592)
 assert.equal(p.stats().loads,1)
 assert.equal(p.root.children.filter(c=>c.visible).length,2)
 p.dispose();store.dispose()
 assert.equal(released,1)
})
