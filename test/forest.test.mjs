import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {pairInstances} from '../src/instances.js'
import {silhouettes,species} from '../src/forest.js'
import {soilPixels,terrainBed} from '../src/terrain.js'
import {blockStream,SIZE} from '../src/stream.js'
import {region} from '../src/region.js'

test('Las cuatro siluetas de seis triángulos conservan cada especie en su zona del atlas',()=>{
 const cells={pine:[0,1],cypress:[1,1],orchard:[0,0],scrub:[1,0],naranjo:[1,0],buganvilla:[1,0]}
 // La caña trae su propio dibujo: se mira en campo-canar.
 for(const kind of Object.keys(species).filter(k=>!species[k].forma)){
  const g=silhouettes(kind)
  assert.equal(g.attributes.position.count,18)
  assert.ok(g.attributes.position.array.every(Number.isFinite))
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=uv.getY(i)
   assert.ok(u>0&&u<1&&v>0&&v<1)
   assert.deepEqual([Math.floor(u*2),Math.floor(v*2)],cells[kind])
  }
 }
})
test('El nivel de detalle mantiene una sola copa por árbol al moverse y cambiar de calidad',()=>{
 const scene=new T.Scene(),group={}
 const stream=blockStream(scene,[],(root,_,x,z)=>{
  if(x||z)return
  for(const name of ['near','far','all']){
   const m=group[name]=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
   m.userData.vegetation=name;root.add(m)
  }
 })
 for(const [x,high,near] of [[15,true,true],[-115,true,true],[-115,false,false],[-43,false,true],[-200,true,false],[0,true,true]]){
  stream.update(x,10,high)
  assert.equal(group.near.visible,near)
  assert.equal(group.far.visible,!near)
  assert.ok(group.all.visible)
 }
 stream.dispose()
 assert.equal(scene.children.length,0)
})
test('El material de las laderas es reproducible con tres bandas de variación',()=>{
 const bytes=soilPixels()
 assert.deepEqual(bytes,soilPixels())
 for(let j=0;j<3;j++){
  const band=bytes.filter((_,i)=>i%4===j)
  assert.ok(Math.max(...band)-Math.min(...band)>90)
 }
})

test('Cada árbol cambia de detalle por separado sin perder la posición, el tinte ni la copa al regresar',()=>{
 const locations=[-90,-70,-42,-37,-11,0,9,16,31,42,63,107]
 const trees=locations.map(x=>({x,z:0,detail:1}))
 const mesh=()=>new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),locations.length)
 const trunk=mesh(),leaves=mesh(),far=mesh()
 const set=(m,i,x)=>{
   m.setMatrixAt(i,new T.Matrix4().makeTranslation(x,3,0))
   m.setColorAt(i,new T.Color(x+100,1,1))
 }
 for(const [i,x] of locations.entries()){
   set(trunk,i,x);set(far,locations.length-1-i,x)
 }
 leaves.instanceMatrix=trunk.instanceMatrix;leaves.instanceColor=trunk.instanceColor
 const update=pairInstances(trees,[trunk,leaves],far)
 const visible=m=>Array.from({length:m.count},(_,i)=>{
   const x=m.instanceMatrix.getComponent(i,12)
   assert.equal(m.instanceColor.getX(i),x+100)
   return x
 })
 for(const [x,r] of [[0,50],[56,50],[58,50],[49,50],[76,15],[-120,95],[0,50],[600,50]]){
   update(x,0,r)
   const near=visible(trunk),low=visible(far)
   assert.deepEqual(near,visible(leaves))
   assert.deepEqual([...near,...low].sort((a,b)=>a-b),locations)
   assert.ok(near.every(q=>Math.abs(x-q)<=r+7)&&low.every(q=>Math.abs(x-q)>=r))
   if(x===56||x===49)assert.ok(near.includes(0))
   if(x===58)assert.ok(!near.includes(0))
 }
})
test('Un cauce que cruza dos sectores se pinta en ambos sin tableros flotantes',t=>{
 const strokes=[]
 const ctx=new Proxy({stroke(){strokes.push(this.lineWidth)}},{get:(target,key)=>target[key]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 const map={roads:[],tracks:[['river',[[SIZE-3,45],[SIZE+5,43]]]]}
 const build=region(map,(x,z)=>15+x*.08-z*.09,()=>false,()=>600,{})
 for(const x of [0,SIZE]){
   const root=new T.Group()
   strokes.length=0
   build(root,x,0).paint(root,null)
   assert.equal(root.children.length,1)
   assert.ok(root.children[0].material.userData.cover)
   assert.deepEqual(strokes,[4.7,2.62,.93])
 }
})
test('Las raíces se apoyan en la misma cara que se dibuja en los taludes',()=>{
 const pt=(x,z)=>[x,(x+z)**2*.1+Math.cos(x-z),z]
 const plain={distance:()=>80},narrow={distance:()=>13},split={distance:()=>3}
 const centre=pt(3,3),left=pt(0,0),bottom=pt(6,6),right=pt(6,0)
 const mid=pt(6,3)
 for(const [terrain,a,b,c] of [[plain,left,bottom,right],[narrow,centre,bottom,right],[split,centre,mid,right]]){
   for(const [u,v] of [[.09,.86],[.26,.32],[.55,.29],[.22,.08]]){
     const [x,y,z]=a.map((value,i)=>value*u+b[i]*v+c[i]*(1-u-v))
     assert.ok(Math.abs(terrainBed(x,z,pt,terrain)-y)<1e-6)
   }
 }
})
