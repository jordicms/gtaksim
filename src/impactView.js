import * as T from 'three'

// Keep the original static batch. Move just the affected instance on impact.
export function bindProp(mesh,i,matrix,registry){
 const original=new T.Object3D()
 matrix.decompose(original.position,original.quaternion,original.scale)
 const {x,y,z}=original.position,pose=new T.Object3D(),axis=new T.Vector3()
 const kind=mesh.geometry.name
 const release=registry.register(kind,x,z,Math.atan2(matrix.elements[8],matrix.elements[10]),o=>{
   if(!o.hit)mesh.setMatrixAt(i,matrix)
   else{
     const lift=kind==='Boreal'?.39:kind==='Banco'?.33:kind==='Bolardo'?.08:.235
     pose.position.set(o.p[0],y+lift*Math.sin(o.tilt),o.p[1])
     pose.scale.copy(original.scale)
     if(o.broken)pose.position.y=-500
     axis.set(-Math.cos(o.dir),0,-Math.sin(o.dir))
     pose.quaternion.setFromAxisAngle(axis,o.tilt).multiply(original.quaternion)
     pose.updateMatrix()
     mesh.setMatrixAt(i,pose.matrix)
   }
   mesh.instanceMatrix.needsUpdate=true
   mesh.boundingSphere=null
 })
 mesh.addEventListener('dispose',release)
}

export function effects(scene,height){
 const debris=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),98)
 const smoke=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),
   new T.MeshBasicMaterial({transparent:true,opacity:.18,color:0x45464b,depthWrite:false}),180)
 for(const mesh of [debris,smoke]){
   mesh.frustumCulled=false;mesh.count=0;scene.add(mesh)
 }
 const pose=new T.Object3D(),color=new T.Color()
 return (s,inside)=>{
   debris.count=smoke.count=0
   for(const b of s.furniture.pieces){
     pose.position.set(b.x,height(b.x,b.z)+b.y+.07,b.z)
     pose.scale.set(b.metal?.55:1.75,.075,b.metal?.088:.13)
     pose.rotation.set(b.roll,b.a,b.roll*.48)
     pose.updateMatrix()
     debris.setColorAt(debris.count,color.set(b.metal?0x384554:0xab6d42))
     debris.setMatrixAt(debris.count++,pose.matrix)
   }
   function plume([x,z],a){
     x+=Math.sin(a)*1.44;z-=Math.cos(a)*1.44
     if(Math.hypot(s.car[0]-x,s.car[1]-z)>80)return
     const y=height(x,z)
     for(let j=0;j<10&&smoke.count<180;j++){
       const t=(s.t*.54+j*.1)%1
       pose.position.set(x+t*t+.14*Math.sin(j*23+t*5),y+.92+t*2.7,z+.25*Math.cos(j*16+t*6))
       pose.scale.setScalar(.1+.42*Math.sin(Math.PI*t))
       pose.rotation.set(t,j,t*2)
       pose.updateMatrix();smoke.setMatrixAt(smoke.count++,pose.matrix)
     }
   }
   if(s.damage>=1&&!inside)plume(s.car,s.foot?s.parkAngle:s.angle)
   for(const group of [s.traffic,s.parked])for(const v of group)if(v.damage>=1)plume(v.p,v.a)
   if(debris.count)debris.instanceColor.needsUpdate=true
   for(const mesh of [debris,smoke]){
     mesh.visible=mesh.count>0
     if(mesh.visible)mesh.instanceMatrix.needsUpdate=true
   }
 }
}

// The player's body has its own geometry. Recompute only on damage or repair
// and always start from the original vertices to avoid cumulative distortion.
export function bodyDamage(body){
 const parts=new Map()
 body.traverse(m=>{
   if(m.isMesh){
     const attr=m.geometry.attributes.position
     parts.set(attr,attr.clone())
   }
 })
 let last=0
 return s=>{
   const damage=s.damage||0
   if(damage===last)return
   last=damage
   for(const [p,source] of parts){
     for(let i=0;i<p.count;i++){
       const x=source.getX(i),y=source.getY(i),z=source.getZ(i)
       if(!damage){p.setXYZ(i,x,y,z);continue}
       const d=Math.hypot(x-s.dentX*.84,z-s.dentZ*2.12)
       const f=damage*Math.max(0,1-d/1.76)
       p.setXYZ(i,x-f*s.dentX*.35,y+f*(.14+.09*Math.sin(z*12+x*9)),z-f*s.dentZ*.7)
     }
     p.needsUpdate=true
   }
 }
}

// A single, bounded strip buffer for both rear tyres. Points use the
// physical road height, including kerbs. Never bridge gaps in contact.
export function skidMarks(scene){
 const capacity=384
 let mesh,position,trial,count=0,previous=[]
 function init(){
   const geo=new T.BufferGeometry()
   position=new T.BufferAttribute(new Float32Array(capacity*18),3).setUsage(T.DynamicDrawUsage)
   geo.setAttribute('position',position)
   mesh=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x221f1c,transparent:true,opacity:.44,
     depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:T.DoubleSide}))
   mesh.frustumCulled=false
   scene.add(mesh)
 }
 return lab=>{
   if(lab!==trial){
     trial=lab;count=0;previous=[]
     if(mesh)mesh.visible=false
   }
   if(!lab?.pose)return
   const sliding=lab.speed>2&&lab.pose.up>.9&&(lab.hand||Math.abs(lab.slip)>8)
   for(let i=2;i<4;i++){
     const p=lab.pose.patches[i],last=previous[i]
     if(!sliding||!p){previous[i]=null;continue}
     if(!last){previous[i]=p;continue}
     const dx=p.x-last.x,dz=p.z-last.z,d=Math.hypot(dx,dz)
     if(d<.065)continue
     previous[i]=p
     if(d>2||Math.abs(p.y-last.y)>.18)continue
     if(!mesh)init()
     let index=(count++%capacity)*6
     const vertex=(q,k)=>position.setXYZ(index++,lab.start[0]+q.x+k*dz/d,q.y+.018,lab.start[1]+q.z-k*dx/d)
     vertex(last,-.105);vertex(last,.105);vertex(p,.105)
     vertex(p,.105);vertex(p,-.105);vertex(last,-.105)
     position.needsUpdate=true
     mesh.geometry.setDrawRange(0,Math.min(count,capacity)*6)
     mesh.visible=true
   }
 }
}
