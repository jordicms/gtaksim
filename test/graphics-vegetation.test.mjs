import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {plant} from '../src/graphics/vegetation/grove.js'
import {streetModel} from '../src/graphics/assets/street.js'
import {wind} from '../src/graphics/vegetation/wind.js'
import {catalog} from '../src/graphics/assets/catalog.js'
import {disposeModel,modelCost,modelStore} from '../src/graphics/assets/models.js'
import {presentation} from '../src/graphics/assets/presentation.js'
import {woodland} from '../src/forest.js'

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

test('La copa del pino mantiene las puntas y la palmera deja pasar luz entre los foliolos',()=>{
 const pine=generate('pine'),palm=streetModel('avenue-palm')
 const canopy=new T.Box3().setFromObject(pine.scene.getObjectByName('Copa'))
 assert.ok(canopy.min.x<-.52&&canopy.max.x>.74&&canopy.max.y>1.22)
 assert.ok(modelCost(pine).triangles<=1850)
 const blade=palm.scene.getObjectByName('Hoja')
 const {data,width,height}=blade.material.map.image
 let opaque=0
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
   const alpha=data[(y*width+x)*4+3]
   if(y===height/2)assert.equal(alpha,255)
   if(alpha>0)opaque++
 }
 const coverage=opaque/(width*height)
 assert.ok(coverage>.50&&coverage<.65)
 assert.equal(blade.geometry.index.count/3,48)
 disposeModel(pine);disposeModel(palm)
})

test('Un bosque gestionado sigue permutando sus árboles e impostores al cruzar el umbral',async()=>{
 const scene=new T.Scene(),group=new T.Group()
 const geometry=new T.BoxGeometry(.8,1,.8)
 geometry.name='Seto.Copa'
 // Exercise the same public path on either side of the change from
 // pairTrees to pairInstances. Only the atlas canvas is stubbed.
 const original=globalThis.document
 const ctx=new Proxy({},{get:()=>()=>{}})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 try{
   const trees=woodland(()=>{},{Seto:geometry})(group)
   for(const x of [0,40])trees.add(x,.03,0,1,'scrub')
   trees.flush()
 }finally{
   if(original)globalThis.document=original
   else delete globalThis.document
 }
 const [near,far]=group.children
 scene.add(group)
 const store=modelStore({source(){assert.fail('Descarga inesperada')},generate})
 const camera=new T.PerspectiveCamera(54,1.5,.1,1000)
 const display=presentation(scene,store,{library:catalog})
 let seconds=0
 for(const x of [0,40,0]){
   group.userData.updateTrees(x,0,54,450);camera.position.set(x,1,3)
   display.before(camera,720,{seconds:seconds+=1/60});display.after();await display.ready()
   const row=display.before(camera,720,{seconds:seconds+=1/60})
   assert.equal(row.transitions,0)
   assert.equal(row.instances['plant.shrub'],1)
   assert.equal(near.count+far.count,2)
   assert.equal(far.count,1);assert.equal(far.visible,true)
   assert.equal(far.instanceMatrix.getComponent(0,12),40-x)
   const sprig=display.root.children.find(m=>m.material.name==='spray')
   assert.equal(sprig.instanceMatrix.array[12],x)
   assert.equal(sprig.instanceMatrix.array[13],.5)
   // The colour target may have MSAA, while shadows and the fallback
   // render directly. The original source material is never changed.
   const material=sprig.material
   for(const samples of [0,4,0]){
     material.onBeforeRender({getRenderTarget:()=>samples?{samples}:null})
     assert.equal(material.alphaToCoverage,!!samples)
     const shader={...T.ShaderLib.standard,uniforms:{}}
     material.onBeforeCompile(shader)
     assert.equal(shader.fragmentShader.includes('gl_FragColor.a*=smoothstep'),!!samples)
     assert.equal(shader.fragmentShader.includes('cell >= brisaCoverage'),!samples)
     assert.equal(sprig.customDepthMaterial.alphaToCoverage,false)
     assert.equal(near.material.alphaToCoverage,false)
   }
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
