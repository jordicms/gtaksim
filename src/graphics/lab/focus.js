import * as T from 'three'

// Read actual batch transforms once, on a user action. The car, player,
// stream centre, routes, colliders and mappings are never moved.
export function streetFocus(scene,player,type){
 const found={Banco:[],Papelera:[]}
 const matrix=new T.Matrix4(),point=new T.Vector3(),forward=new T.Vector3()
 scene.traverseVisible(mesh=>{
   if(!mesh.isInstancedMesh||!Object.hasOwn(found,mesh.geometry.name))return
   mesh.updateWorldMatrix(true,false)
   for(let i=0;i<mesh.count;i++){
     mesh.getMatrixAt(i,matrix);matrix.premultiply(mesh.matrixWorld)
     point.setFromMatrixPosition(matrix)
     const range=Math.hypot(point.x-player[0],point.z-player[1])
     if(range>58||matrix.elements[5]<.1||point.y<-35)continue
     forward.set(0,0,-1).transformDirection(matrix)
     found[mesh.geometry.name].push({range,pos:point.clone(),angle:Math.atan2(forward.x,-forward.z)})
   }
 })
 const bins=found.Papelera
 function nearest(a,b){return a.range-b.range||a.pos.z-b.pos.z||a.pos.x-b.pos.x}
 const pairs=[]
 for(const seat of found.Banco){
   for(const bin of bins){
     const d=seat.pos.distanceTo(bin.pos)
     if(d<2.1)pairs.push({...seat,bin})
   }
 }
 const pair=pairs.sort(nearest)[0]
 const onlyBin=type==='bin'
 const anchor=pair??(onlyBin?bins:found.Banco).sort(nearest)[0]
 if(!anchor)return null
 const aim=anchor.pos.clone()
 if(pair)aim.lerp(pair.bin.pos,onlyBin?1:.37)
 aim.y+=onlyBin?.52:.79
 const ray=new T.Vector3()
 const line=pair?pair.bin.pos.clone().sub(anchor.pos):null
 const side=line&&line.x*Math.cos(anchor.angle)+line.z*Math.sin(anchor.angle)<0?-1:1
 return {aim,update(camera,{orbit,lift,zoom}){
   const angle=anchor.angle+side*(onlyBin?.72:.51)-orbit
   const distance=(onlyBin?1.56:3.37)*zoom*Math.max(1,1.3/camera.aspect)
   ray.set(Math.sin(angle),Math.max(-.04,.186+lift*.17),-Math.cos(angle))
   camera.position.copy(aim).addScaledVector(ray,distance)
   camera.fov=onlyBin?48:50
   camera.near=.045
   camera.updateProjectionMatrix()
   camera.lookAt(aim)
 }}
}
