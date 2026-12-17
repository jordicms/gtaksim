import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {plant} from '../src/graphics/vegetation/grove.js'
import {wind} from '../src/graphics/vegetation/wind.js'
import {catalog} from '../src/graphics/assets/catalog.js'
import {disposeModel,modelCost,modelStore} from '../src/graphics/assets/models.js'
import {presentation} from '../src/graphics/assets/presentation.js'
import {pairTrees} from '../src/forest.js'

const generate=kind=>plant(kind,()=>new T.Texture({width:256,height:256}))
test('Las seis especies se reproducen con las mismas semillas dentro del presupuesto',()=>{
 const list=catalog.list.filter(a=>a.lod[0].kind==='procedural')
 assert.equal(list.length,6)
 for(const asset of list){
   const key=asset.lod[0].factory
   const first=generate(key),second=generate(key)
   const {triangles,bytes,draws}=modelCost(first)
   assert.ok(triangles<=asset.budget.triangles&&triangles>600)
   assert.ok(bytes<=asset.budget.residentBytes&&draws<=asset.budget.draws)
   const bounds=new T.Box3().setFromObject(first.scene)
   assert.ok(bounds.equals(new T.Box3().setFromObject(second.scene)))
   for(const node of Object.values(asset.bindings))assert.ok(first.scene.getObjectByName(node))
   first.scene.traverse(m=>{
     if(!m.isMesh)return
     for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
   })
   disposeModel(first);disposeModel(second)
 }
})

test('Un bosque gestionado sigue permutando sus árboles e impostores al cruzar el umbral',async()=>{
 const scene=new T.Scene(),group=new T.Group()
 const geometry=new T.BoxGeometry(.8,1,.8)
 geometry.name='Seto.Copa'
 const mat=new T.MeshLambertMaterial()
 const near=new T.InstancedMesh(geometry,mat,2),far=new T.InstancedMesh(new T.PlaneGeometry(),mat,2)
 near.userData.vegetation='managed'
 const records=[{x:0,z:0,detail:1},{x:40,z:0,detail:1}]
 for(const [i,t] of records.entries()){
   const m=new T.Matrix4().makeTranslation(t.x,.5,0)
   near.setMatrixAt(i,m)
   far.setMatrixAt(1-i,m)
   near.setColorAt(i,new T.Color(0xffffff))
   far.setColorAt(1-i,new T.Color(0xffffff))
 }
 group.add(near,far);scene.add(group)
 const update=pairTrees(records,[near],far)
 const store=modelStore({source(){assert.fail('Descarga inesperada')},generate})
 const camera=new T.PerspectiveCamera(54,1.5,.1,1000)
 const display=presentation(scene,store)
 for(const x of [0,40,0]){
   update(x,0,20);camera.position.set(x,1,3)
   display.before(camera,720);display.after();await display.ready()
   const row=display.before(camera,720)
   assert.equal(row.instances['plant.shrub'],1)
   assert.equal(near.count+far.count,2)
   assert.equal(far.count,1);assert.equal(far.visible,true)
   const sprig=display.root.children.find(m=>m.material.name==='spray')
   assert.equal(sprig.instanceMatrix.array[12],x)
   assert.equal(sprig.instanceMatrix.array[13],.5)
   display.after()
   assert.equal(near.visible,true)
 }
 const hidden=display.before(camera,720,{vegetation:0})
 assert.deepEqual(hidden.instances,{})
 display.after()
 scene.remove(group)
 assert.equal(display.stats().sources,0)
 display.dispose();store.dispose()
 assert.equal(store.stats().bytes,0)
})

test('Las hojas y su sombra reciben el mismo viento y los troncos permanecen fijos',()=>{
 const controls=wind()
 for(const kind of ['spray','frond','blades','wood']){
   const mat=new T.MeshStandardMaterial(),depth=new T.MeshDepthMaterial()
   mat.name=kind
   controls.decorate(mat,{vegetation:true},depth)
   const surface={...T.ShaderLib.standard,uniforms:{}},shadow={...T.ShaderLib.depth,uniforms:{}}
   mat.onBeforeCompile(surface);depth.onBeforeCompile(shadow)
   if(kind==='wood'){assert.equal(shadow.uniforms.brisaWind,undefined);continue}
   assert.equal(surface.uniforms.brisaTime,shadow.uniforms.brisaTime)
   controls.update(3.21,true)
   assert.equal(shadow.uniforms.brisaTime.value,3.21)
   assert.equal(surface.uniforms.brisaWind.value,1)
   controls.update(4,false)
   assert.equal(shadow.uniforms.brisaWind.value,0)
 }
})
