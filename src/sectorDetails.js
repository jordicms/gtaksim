import {Color,InstancedMesh,MeshLambertMaterial,DoubleSide,Object3D} from 'three'
import {box} from './art.js'
import {STRIDE} from './blocks.js'

// Same grouping and YXZ transforms as Batch(64), without a cloned matrix,
// colour, subarray and array for every strip of every balcony.
export function sectorDetails(data,balcony,plain,add){
 const batches=new Map(),tmp=new Object3D(),color=new Color()
 const key=i=>Math.floor(data[i+2]/64)*65536+Math.floor(data[i+4]/64)*2+data[i]
 for(let i=0;i<data.length;i+=STRIDE){
   const id=key(i)
   let batch=batches.get(id)
   if(!batch){
     batch={shape:data[i]?balcony:box,size:0,index:0}
     batches.set(id,batch)
   }
   batch.size++
 }
 for(const batch of batches.values()){
   const {shape,size}=batch
   const mat=shape.userData.finishMaterial??plain[+shape.hasAttribute('color')]
   batch.mesh=new InstancedMesh(shape,mat,size)
   batch.mesh.userData.detail=true
   batch.mesh.castShadow=batch.mesh.receiveShadow=true
 }
 for(let i=0;i<data.length;i+=STRIDE){
   const batch=batches.get(key(i)),index=batch.index++
   tmp.position.fromArray(data,i+2)
   tmp.scale.fromArray(data,i+5)
   tmp.rotation.set(data[i+9],data[i+8],data[i+10],'YXZ')
   tmp.updateMatrix()
   batch.mesh.setMatrixAt(index,tmp.matrix)
   batch.mesh.setColorAt(index,color.setHex(data[i+1]))
 }
 for(const {mesh} of batches.values())add(mesh)
}
export function detailMaterials(){
 return [false,true].map(vertexColors=>{
   const m=new MeshLambertMaterial({side:DoubleSide,vertexColors})
   m.userData.sharedBlock=true
   return m
 })
}
