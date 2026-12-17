import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFile} from 'node:fs/promises'
import {presentation} from '../src/graphics/assets/presentation.js'
import {modelStore} from '../src/graphics/assets/models.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {catalog,placementMatrix} from '../src/graphics/assets/catalog.js'
import {cityCatalog} from '../src/graphics/assets/city.js'
import {streetModel} from '../src/graphics/assets/street.js'
import {rigidParts} from '../src/graphics/assets/rigid.js'
import {streetFocus} from '../src/graphics/lab/focus.js'
import {focalLength,reach,detailMix,sectorIndex,ahead} from '../src/graphics/lod/selection.js'
import {furniture} from '../src/interaction.js'
import {Batch} from '../src/art.js'
import {avenue} from '../src/avenue.js'
import {litoral} from '../src/litoral.js'
import {random} from '../src/geo.js'

const data=async path=>Uint8Array.from(await readFile(path)).buffer
const source=async url=>({bytes:await data('assets/graphics/models/'+url.split('/').pop())})
const cam=new T.PerspectiveCamera(60,1.8,.1,1000)
cam.position.set(0,1.6,6)
// Multiplication by the identity can change the sign bit of IEEE zero.
const all=mesh=>Array.from(mesh.instanceMatrix.array.subarray(0,mesh.count*16),v=>v===0?0:v)
const one=async(p,options={})=>{
 p.before(cam,720,options);p.after()
 await p.ready()
 return p.before(cam,720,options)
}
async function street(registry=furniture()){
 const {props}=await litoral(await data('assets/Litoral.glb'))
 const sector=new T.Group(),b=new Batch(sector)
 props.Banco.userData.furniture=props.Papelera.userData.furniture=registry
 b.add(props.Banco,0xffffff,-.5,0,-2,.87,1,1.1,.2)
 b.add(props.Papelera,0xffffff,.5,0,-2,1,1,1,-.28)
 b.flush()
 return sector
}

test('El encuadre del mobiliario lee la pareja de la calle sin registrar ni desplazar objetos',async()=>{
 const group=await street(),scene=new T.Scene(),eye=cam.clone()
 scene.add(group)
 const original=group.children.map(all)
 assert.equal(streetFocus(scene,[400,30],'bench'),null)
 for(const type of ['bench','bin']){
   const view=streetFocus(scene,[0,0],type)
   view.update(eye,{orbit:0,lift:0,zoom:1})
   eye.updateMatrixWorld()
   assert.ok(view.aim.clone().project(eye).lengthSq()<1)
   assert.deepEqual(group.children.map(all),original)
 }
})

const cityStore=()=>modelStore({
 source:url=>url.includes('/v2-')?sourceV2(url):source(url),
 codecs:{meshopt:MeshoptDecoder},generate:streetModel
})
const sourceV2=async url=>({bytes:await data('assets/graphics/collection/'+url.split('/').pop())})
for(const [mode,eco=false] of [['selection'],['selection',true],['real'],['low']]){
 test('Se conservan los anclajes y el impacto con el catálogo '+mode+(eco?' Eco':''),async()=>{
   const scene=new T.Scene(),registry=furniture(),store=cityStore()
   const group=await street(registry)
   scene.add(group)
   const lib=cityCatalog(mode,eco)
   const p=presentation(scene,store,{library:lib}),initial=group.children.map(all)
   const stats=await one(p)
   assert.deepEqual(stats.instances,{'street.bench':1,'street.bin':1})
   assert.deepEqual(p.stats().errors,[])
   assert.equal(store.stats().loads,2)
   assert.notEqual(lib,catalog)
   assert.equal(cityCatalog('prototype'),catalog)
   assert.equal(lib.get('street.bench').lod[0].style,eco||mode==='low'?'low':'real')
   const rows=[]
   for(const mesh of group.children){
     const key=mesh.geometry.name,{asset,node}=lib.match(key)
     const original=catalog.get(asset.id)
     assert.deepEqual(asset.collision,original.collision)
     const level=asset.lod[0]
     const handle=await store.acquire(level.url??'procedural:'+level.factory,{budget:asset.budget})
     const box=new T.Box3()
     const anchor=new T.Vector3(...asset.placement.anchor).applyMatrix4(placementMatrix(asset.placement))
     assert.ok(anchor.length()<.00001)
     for(const part of rigidParts(handle.model,asset,node)){
       const position=part.geometry.attributes.position
       for(let i=0;i<position.count;i++){
         const x=new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(part.local)
         box.expandByPoint(x)
         if(key==='Papelera')assert.ok(Math.hypot(x.x,x.z)<=.24)
       }
       const target=p.root.children.find(o=>o.name===asset.id+' · '+part.material.name)
       rows.push({mesh,target,local:part.local})
       assert.ok(target.visible&&target.count===1)
     }
     if(key==='Banco'){
       const front=new T.Vector3(0,0,1).transformDirection(placementMatrix(asset.placement))
       assert.ok(front.z<-.999)
     }
     // The bin with a post is narrower in Z, inside the original circle.
     for(const k of ['min','max'])for(const axis of ['x','y','z']){
       const limit=axis==='z'&&key==='Papelera'&&mode!=='selection'?.032:.0012
       assert.ok(Math.abs(box[k][axis]-mesh.geometry.boundingBox[k][axis])<limit,key+' · '+k+' '+axis)
     }
     handle.release()
   }
   function samePose(){
     for(const {mesh,target,local} of rows){
       const required=new T.Matrix4(),actual=new T.Matrix4()
       mesh.getMatrixAt(0,required)
       target.getMatrixAt(0,actual)
       if(required.elements[13]<-100){assert.ok(!target.visible);continue}
       required.multiply(local)
       assert.ok(required.elements.every((n,i)=>Math.abs(n-actual.elements[i])<.00001))
     }
   }
   samePose()
   p.after()
   assert.deepEqual(group.children.map(all),initial)
   const state={car:[0,0],angle:0,speed:30,crash:0,parked:[],traffic:[]}
   for(let i=0;i<36;i++)registry.tick(state,1/60,()=>true)
   p.before(cam,720);samePose();p.after()
   assert.equal(registry.pieces.length,7)
   assert.ok(Math.abs(all(group.children[1])[5])<.001)
   registry.reset()
   assert.deepEqual(group.children.map(all),initial)
   p.dispose()
   assert.equal(store.stats().active,0)
   store.dispose()
 })
}

test('Acelerar, frenar y bajar del coche conserva la pose y reutiliza los lotes de la calle',async()=>{
 const group=await street(),scene=new T.Scene(),store=cityStore()
 const matrices=group.children.map(all)
 scene.add(group)
 const p=presentation(scene,store,{library:cityCatalog()})
 const rest=await one(p,{driving:true,speed:0})
 const ids={'street.bench':1,'street.bin':1}
 assert.deepEqual(rest.instances,ids)
 const low=p.root.children.filter(o=>o.name.includes('original'))
 assert.equal(low.length,2)
 assert.ok(low.every(m=>m.count===1&&m.geometry.attributes.brisaMix.getX(0)===1))
 const seat=p.root.children.find(o=>o.material.name==='teak')
 assert.ok(seat)
 p.after()
 p.before(cam,720,{driving:true,speed:1})
 assert.ok(low.every(m=>!m.visible))
 let transition=false
 for(let speed=9;speed<17;speed+=.1){
   const current=p.before(cam,720,{driving:true,speed})
   if(current.transitions)transition=true
 }
 assert.ok(transition)
 for(let i=0;i<150;i++){
   const fast=p.before(cam,720,{driving:true,speed:i%2?34:-19})
   assert.deepEqual(fast.instances,{})
   assert.equal(fast.queries,0)
   assert.ok(!p.root.visible&&group.children.every(o=>o.visible))
 }
 const stopped=p.before(cam,720,{driving:true,speed:0})
 assert.deepEqual(stopped.instances,ids)
 assert.equal(store.stats().loads,2)
 assert.equal(seat.parent,p.root)
 assert.deepEqual(p.before(cam,720,{driving:false,speed:30}).instances,ids)
 p.after()
 assert.deepEqual(group.children.map(all),matrices)
 p.before(cam,720,{driving:true,speed:30,enabled:false})
 assert.equal(store.stats().active,0)
 assert.equal(seat.parent,null)
 p.dispose();store.dispose()
})

test('Al parar en la franja de cambio queda un solo banco o papelera en Alta y Eco',async()=>{
 for(const [height,scale] of [[720,1],[390,.52]]){
   const group=await street(),scene=new T.Scene(),eye=cam.clone(),store=cityStore()
   const library=cityCatalog('selection',height===390)
   scene.add(group)
   const p=presentation(scene,store,{library})
   await one(p,{seconds:0})
   p.after()
   for(const mesh of group.children){
     const {asset}=library.match(mesh.geometry.name)
     const matrix=new T.Matrix4(),origin=new T.Vector3(),size=new T.Vector3()
     mesh.getMatrixAt(0,matrix)
     origin.setFromMatrixPosition(matrix)
     mesh.geometry.boundingBox.getSize(size).multiply(new T.Vector3().setFromMatrixScale(matrix))
     const distance=reach(asset.lod[0],Math.max(size.x,size.y,size.z),focalLength(eye,height),scale)
     function draw(ratio,seconds){
       eye.position.copy(origin)
       eye.position.z+=ratio*distance
       p.before(eye,height,{scale,seconds})
       const near=p.root.children.find(m=>m.visible&&m.name.startsWith(asset.id+' · '))
       const coverage=near?.geometry.attributes.brisaMix.getX(0)??0
       assert.equal(mesh.visible,coverage===0)
       p.after()
       return coverage
     }
     assert.equal(draw(.7,1),1)
     const fading=draw(.94,1.05)
     assert.ok(fading>0&&fading<1)
     assert.equal(draw(.94,1.15),0)
     assert.equal(draw(.83,1.28),1)
     assert.equal(draw(.94,1.28),0)
   }
   p.dispose();store.dispose()
 }
})

test('La copa plegada ahorra geometría conservando cada pose y el color de la palmera',async()=>{
 const scene=new T.Scene(),store=cityStore()
 const b=avenue(scene,()=>.22,{Seto:new T.BoxGeometry()})
 b.palm(-1.6,0,6.7,.91,random(18));b.flush()
 const p=presentation(scene,store,{library:cityCatalog()})
 const state=await one(p)
 assert.equal(state.instances['tree.palm'],21)
 let count=0
 for(const [key,name] of [['Palmera.Tronco','bark'],['Palmera.Hoja','frond']]){
   const src=scene.children.find(m=>m.geometry?.name===key)
   const mesh=p.root.children.find(m=>m.material.name===name)
   assert.deepEqual(all(mesh),all(src))
   assert.deepEqual([...src.instanceColor.array],[...mesh.instanceColor.array.slice(0,3*src.count)])
   if(name==='frond')assert.ok(mesh.material.map&&mesh.material.map===mesh.customDepthMaterial.map)
   count+=mesh.geometry.index.count*mesh.count/3
 }
 assert.equal(count,2368)
 // On a touch viewport, measuring the projected area of each leaf on
 // its own used to drop part of the crown in the middle of a transition.
 const eye=cam.clone()
 let fading=false
 for(let distance=8;distance<37;distance+=.2){
   eye.position.set(0,1.81,distance)
   const current=p.before(eye,390,{vegetation:.48})
   const instances=current.instances['tree.palm']??0
   assert.ok(instances===21||instances===0,'Copa incompleta a '+distance)
   if(current.transitions){
     fading=true
     const amounts=p.root.children.filter(o=>o.visible&&o.material.name==='frond')
       .flatMap(m=>[...m.geometry.attributes.brisaMix.array.slice(0,m.count)])
     assert.ok(Math.max(...amounts)-Math.min(...amounts)<.00001)
   }
   p.after()
 }
 assert.ok(fading)
 p.after();p.dispose();store.dispose()
})
test('Al detenerse en el cambio de detalle queda una sola copa, también después de permutar instancias',async()=>{
 const scene=new T.Scene(),store=cityStore(),eye=cam.clone()
 const street=avenue(scene,()=>.22,{Seto:new T.BoxGeometry()})
 street.palm(-1.6,0,6.7,.91,random(18));street.flush()
 const p=presentation(scene,store,{library:cityCatalog()})
 const leaf=scene.children.find(m=>m.geometry?.name==='Palmera.Hoja')
 const origin=new T.Vector3().fromArray(leaf.instanceMatrix.array,12)
 const limit=reach(catalog.get('tree.palm').lod[0],6.5,focalLength(eye,720),1)
 await one(p,{seconds:0})
 const crown=p.root.children.find(m=>m.material.name==='frond')
 function sample(ratio,seconds){
   eye.position.copy(origin);eye.position.z+=ratio*limit
   const state=p.before(eye,720,{seconds})
   const amount=crown.count?crown.geometry.attributes.brisaMix.getX(0):0
   assert.equal(state.instances['tree.palm']??0,amount?21:0)
   assert.equal(state.transitions,amount>0&&amount<1?21:0)
   p.after()
   return amount
 }
 assert.equal(sample(.8,1),1)
 for(let i=1;i<=5;i++)assert.ok(Math.abs(sample(.94,1+i*.025)-(1-i*.2))<1e-5)
 assert.equal(sample(.94,1.15),0)
 assert.equal(sample(.88,1.16),0)
 assert.ok(sample(.83,1.18)>0)
 assert.equal(sample(.83,1.32),1)
 assert.ok(sample(.94,1.34)<1)
 for(const m of scene.children)if(m.isInstancedMesh)m.instanceMatrix.needsUpdate=true
 assert.equal(sample(.94,1.36),0)
 assert.equal(sample(.83,0),1)
 p.dispose();store.dispose()
})

test('El banco y la papelera cambian de malla y conservan matriz, golpe, vuelco y reinicio',async()=>{
 const scene=new T.Scene(),store=modelStore({source}),registry=furniture()
 const p=presentation(scene,store,{library:catalog})
 const sector=await street(registry)
 scene.add(sector)
 const [bench,bin]=sector.children,original=[all(bench),all(bin)]
 const saved=bench.geometry
 const stats=await one(p)
 assert.equal(stats.instances['street.bench'],1)
 assert.equal(stats.instances['street.bin'],1)
 const teak=p.root.children.find(o=>o.name==='street.bench · teak')
 const enamel=p.root.children.find(o=>o.name==='street.bin · enamel')
 assert.ok(!bench.visible&&!bin.visible)
 assert.notEqual(teak.geometry,bench.geometry)
 assert.deepEqual(all(teak),original[0]);assert.deepEqual(all(enamel),original[1])
 p.after()
 assert.ok(bench.visible&&bin.visible);assert.equal(bench.geometry,saved)
 const state={car:[0,0],angle:0,speed:30,crash:0,parked:[],traffic:[]}
 for(let i=0;i<36;i++)registry.tick(state,1/60,()=>true)
 p.before(cam,720)
 assert.equal(registry.pieces.length,7)
 assert.ok(all(bench)[13]<-100&&!teak.visible)
 assert.ok(Math.abs(all(bin)[5])<.001)
 assert.deepEqual(all(enamel),all(bin))
 p.after()
 scene.remove(sector)
 for(const mesh of sector.children)mesh.dispose()
 assert.equal(p.stats().sources,0)
 const next=await street(registry)
 scene.add(next)
 assert.deepEqual(all(next.children[1]),all(bin))
 registry.reset()
 assert.deepEqual(next.children.map(all),original)
 const off=p.before(cam,720,{enabled:false})
 assert.deepEqual(off.instances,{})
 assert.ok(next.children.every(m=>m.visible))
 assert.equal(p.root.visible,false)
 p.dispose();store.dispose()
})

test('Un único GLB sustituye tronco y veinte hojas sin cambiar posiciones ni tintes',async()=>{
 const scene=new T.Scene(),store=modelStore({source})
 const b=avenue(scene,()=>.22,{Seto:new T.BoxGeometry()})
 b.palm(-1.6,0,6.7,.91,random(18));b.flush()
 const before=scene.children.map(m=>[m.geometry.name,all(m)])
 const p=presentation(scene,store,{library:catalog})
 const row=await one(p)
 assert.equal(store.stats().loads,1)
 assert.equal(row.instances['tree.palm'],21)
 for(const [key,material] of [['Palmera.Tronco','bark'],['Palmera.Hoja','frond']]){
   const src=scene.children.find(m=>m.geometry?.name===key)
   const enhanced=p.root.children.find(m=>m.material.name===material)
   assert.deepEqual(all(src),all(enhanced))
   assert.deepEqual([...src.instanceColor.array],[...enhanced.instanceColor.array.slice(0,3*src.count)])
 }
 p.after();p.dispose();store.dispose()
 assert.deepEqual(scene.children.map(m=>[m.geometry.name,all(m)]),before)
})

test('Fallo de red, reintento y cambio de sector durante una solicitud',async()=>{
 let fail=true
 const store=modelStore({source:url=>fail?Promise.reject(Error('sin red')):source(url)})
 const scene=new T.Scene(),sector=await street()
 scene.add(sector)
 const p=presentation(scene,store,{library:catalog})
 assert.deepEqual((await one(p)).instances,{})
 assert.equal(p.stats().errors.length,2)
 assert.ok(sector.children.every(m=>m.visible))
 p.after();fail=false;p.retry()
 assert.equal((await one(p)).instances['street.bench'],1)
 p.after();p.dispose();store.dispose()
 let aborted=0
 const pending=modelStore({source:(_,signal)=>new Promise((resolve,reject)=>{
   signal.addEventListener('abort',()=>{aborted++;reject(signal.reason)})
 })})
 const other=presentation(scene,pending,{library:catalog})
 other.before(cam,720);other.after()
 const done=other.ready()
 scene.remove(sector)
 other.before(cam,720);other.after()
 await done
 assert.equal(aborted,2);assert.equal(pending.stats().entries,0)
 other.dispose();pending.dispose()
})

test('El prefijo de sustitución conserva las instancias lejanas y desaparece al descargar',async()=>{
 const scene=new T.Scene(),store=modelStore({source})
 const {props}=await litoral(await data('assets/Litoral.glb'))
 const b=new Batch(scene)
 for(const z of [-2,-26,-101])b.add(props.Banco,0xffffff,0,0,z,1,1,1)
 b.flush()
 const p=presentation(scene,store,{library:catalog})
 const stats=await one(p)
 assert.equal(stats.instances['street.bench'],2)
 assert.equal(stats.transitions,1)
 const low=p.root.children.find(o=>o.name.includes('original'))
 assert.equal(low.count,2)
 assert.ok(low.geometry.attributes.brisaMix.getX(0)>0)
 assert.equal(low.geometry.attributes.brisaMix.getX(1),0)
 p.after()
 scene.children[0].visible=false
 p.before(cam,720)
 assert.equal(low.visible,false)
 p.before(cam,720,{enabled:false})
 assert.equal(low.parent,null)
 p.after();p.dispose();store.dispose()
})

test('Proyección, transición, anticipación de vuelo y lotes entre celdas',()=>{
 const lod={distance:60,minPixels:35}
 const low=reach(lod,.5,focalLength(cam,390))
 assert.ok(low<reach(lod,.5,focalLength(cam,1080)))
 assert.equal(detailMix(low,low),0)
 assert.equal(detailMix(.5*low,low),1)
 assert.ok(detailMix(.9*low,low)>.1&&detailMix(.9*low,low)<.9)
 const dir=new T.Vector3(1,0,0),zero=new T.Vector3()
 assert.ok(ahead(zero,dir,40,true).x>ahead(zero,dir,40).x)
 assert.ok(ahead(zero,dir,-12).x<0)
 const index=sectorIndex(),item={}
 index.insert(item,new T.Sphere(new T.Vector3(-1,0,0),30))
 assert.ok(index.query(new T.Vector3(22,0,0),0).has(item))
 index.remove(item);assert.equal(index.size,0)
})
