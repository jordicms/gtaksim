import * as T from 'three'
import {box,ball,tube} from '../../art.js'

// Instancing without Batch.flush or bindProp. Even a bench borrowed from
// the game is just a reference here, with no collision or mutable entity.
export function batches(scene){
 const groups=new Map(),tmp=new T.Object3D()
 const white=new T.Color(0xffffff)
 const plain=new T.MeshStandardMaterial({roughness:.8})
 const vertex=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const cube=(...a)=>add(box,...a),rod=(...a)=>add(tube,...a),orb=(...a)=>add(ball,...a)
 let transform,owner
 function place(matrix,flag,fn){
   transform=matrix;owner=flag
   try{fn()}finally{transform=owner=null}
 }
 function add(shape,color,x,y,z,w,h,d,yaw=0,rx=0,rz=0,mat){
   const material=mat??shape.userData.finishMaterial??(shape.hasAttribute('color')?vertex:plain)
   const key=shape.id+'/'+material.id
   if(!groups.has(key))groups.set(key,{shape,material,list:[]})
   const group=groups.get(key)
   tmp.position.set(x,y,z);tmp.rotation.set(rx,yaw,rz,'YXZ');tmp.scale.set(w,h,d)
   tmp.updateMatrix()
   if(transform)tmp.matrix.premultiply(transform)
   const tint=color===0xffffff?white:new T.Color(color)
   group.list.push({matrix:tmp.matrix.clone(),tint,owner})
   if(owner)group.dynamic=true
 }
 function fill(group){
   const {mesh,list}=group
   let count=0
   for(const {matrix,tint,owner} of list){
     if(owner&&!owner.visible)continue
     mesh.setMatrixAt(count,matrix);mesh.setColorAt(count,tint)
     count++
   }
   mesh.visible=count>0
   mesh.count=count
   if(count){
     mesh.instanceMatrix.needsUpdate=true
     mesh.instanceColor.needsUpdate=true
   }
 }
 function update(){
   for(const group of groups.values())if(group.dynamic)fill(group)
 }
 function flush(){
   for(const group of groups.values()){
     const {shape,material,list,dynamic}=group
     const m=group.mesh=new T.InstancedMesh(shape,material,list.length)
     m.name=shape.name||'Paseo · lote'
     m.castShadow=m.receiveShadow=!shape.userData.contact
     if(dynamic){
       m.instanceMatrix.setUsage(T.DynamicDrawUsage)
       m.frustumCulled=false
     }
     fill(group)
     if(!dynamic)group.list.length=0
     scene.add(m)
   }
 }
 // Shapes and supplied finishes are owned by the game. Only the instance
 // attributes and these two defaults belong to this set of batches.
 function dispose(){
   for(const {mesh} of groups.values()){
     mesh?.removeFromParent()
     mesh?.dispose()
   }
   plain.dispose();vertex.dispose();groups.clear()
 }
 return {place,add,cube,orb,rod,flush,update,dispose}
}
