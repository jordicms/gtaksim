import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {silhouettes} from '../src/forest.js'
import {soilPixels} from '../src/terrain.js'
import {blockStream} from '../src/stream.js'

test('Las tres copas de baja resolución usan seis triángulos y respetan el atlas',()=>{
 for(const species of ['pine','orchard','scrub']){
  const g=silhouettes(species)
  assert.equal(g.attributes.position.count,18)
  assert.ok(g.attributes.position.array.every(Number.isFinite))
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
   const u=uv.getX(i),v=uv.getY(i)
   assert.ok(u>0&&u<1&&v>0&&v<1)
   if(species==='pine')assert.ok(v>.5)
   else assert.ok(v<.5&&(species==='scrub'?u>.5:u<.5))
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
