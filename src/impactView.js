import * as T from 'three'
import {fittings} from './contact.js'

// Keep the original static batch. Move just the affected instance on impact.
// draw is synchronous. Only decompose on impact, never allocate a pair of
// Object3Ds (including matrices and event state) for every static prop.
const position=new T.Vector3(),rotation=new T.Quaternion(),scale=new T.Vector3()
const axis=new T.Vector3(),tilt=new T.Quaternion(),pose=new T.Matrix4()
// Lo que comparten las piezas de una malla: su postura de partida, en una sola tabla,
// cómo se mueven y el aviso de que se suelta. Con lo suyo cada una, eran decenas de miles.
const comunes=new WeakMap()
function comun(mesh,registry){
 let c=comunes.get(mesh)
 if(!c){
   const posturas=new Float32Array(mesh.instanceMatrix.array.length),puestas=[],mueve=o=>pinta(mesh,posturas,o)
   c={posturas,puestas,mueve}
   comunes.set(mesh,c)
   mesh.addEventListener('dispose',()=>puestas.forEach((o,i)=>registry.suelta(o,mueve,i)))
 }
 return c
}
const partida=new T.Matrix4()
function pinta(mesh,posturas,o){
  const {i,kind}=o
  partida.fromArray(posturas,i*16)
  if(!o.hit)mesh.setMatrixAt(i,partida)
  else{
    const lift=kind==='Boreal'?.39:kind==='Banco'?.33:kind==='Bolardo'?.08:.235
    partida.decompose(position,rotation,scale)
    position.set(o.p[0],o.broken?-500:position.y+lift*Math.sin(o.tilt),o.p[1])
    axis.set(-Math.cos(o.dir),0,-Math.sin(o.dir))
    tilt.setFromAxisAngle(axis,o.tilt).multiply(rotation)
    mesh.setMatrixAt(i,pose.compose(position,tilt,scale))
  }
  mesh.instanceMatrix.needsUpdate=true
  mesh.boundingSphere=null
}
export function bindProp(mesh,i,matrix,registry){
 const {12:x,14:z}=matrix.elements,{posturas,puestas,mueve}=comun(mesh,registry)
 posturas.set(matrix.elements,i*16)
 puestas[i]=registry.apunta(mesh.geometry.name,x,z,Math.atan2(matrix.elements[8],matrix.elements[10]),mueve,i)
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

// Reuse triangles from the selected car for detached optics, plate and mirrors.
// Their original indices and positions are retained for exact repair.
function fitting(name,x,y,z,spec){
 if(spec){
   const [length,width]=spec.size
   if(z< -length+.21&&(name==='Front'||Math.abs(x)>.42&&y>spec.hood-.34&&y<spec.hood-.02&&z< -length+.085))return x<0?0:4
   if(z>length-.068&&Math.abs(x)<.27&&y>.37&&y<.538)return 1
   if(Math.abs(x)>width-.04&&y>spec.hood+.012&&Math.abs(z-spec.nose-.24)<.123)return x<0?2:3
   return -1
 }
 if(name==='DRL'||name==='Amber')return x<0?0:4
 if(name==='EU'||name==='Porcelain')return 1
 if(Math.abs(x)>.91&&y>.86&&z>-.72&&z<-.38)return x<0?2:3
 return -1
}

export function bodyDamage(body,spec){
 const fixtures=spec?.fittings||fittings
 const parts=[],loose=fixtures.map(({name})=>Object.assign(new T.Group(),{name,visible:false}))
 body.traverse(m=>{
   if(!m.isMesh)return
   const geo=m.geometry,p=geo.attributes.position,source=p.clone()
   const index=geo.index,original=index.array.slice(),mask=new Uint8Array(index.count/3)
   const faces=fixtures.map(()=>[])
   for(let i=0;i<original.length;i+=3){
     const u=original[i],v=original[i+1],w=original[i+2]
     const centre=k=>(p.getComponent(u,k)+p.getComponent(v,k)+p.getComponent(w,k))/3
     const id=fitting(m.material.name,centre(0),centre(1),centre(2),spec)
     if(id<0)continue
     mask[i/3]=1<<id
     faces[id].push(u,v,w)
   }
   for(const [id,indices] of faces.entries()){
     if(!indices.length)continue
     const {x,y,z}=fixtures[id],piece=new T.BufferGeometry()
     for(const key of ['position','normal','color']){
       if(!geo.attributes[key])continue
       const attr=geo.attributes[key],values=new Float32Array(indices.length*3)
       for(let j=0;j<indices.length;j++)for(let k=0;k<3;k++)values[j*3+k]=attr.getComponent(indices[j],k)
       piece.setAttribute(key,new T.BufferAttribute(values,3))
     }
     piece.translate(-x,-y,-z)
     const mesh=new T.Mesh(piece,m.material)
     mesh.castShadow=true
     loose[id].add(mesh)
   }
   parts.push({geo,index,original,mask,p,source})
 })
 let lastDamage=0,lastVersion=0,detached=0,lastPanels=null
 function deform(s){
   const damage=s.damage||0,version=s.dentVersion||0
   if(damage===lastDamage&&version===lastVersion&&detached===(s.detached||0)&&lastPanels===s.panels)return
   lastPanels=s.panels
   lastDamage=damage;lastVersion=version;detached=s.detached||0
   const panels=s.panels?.filter(Boolean)||[{depth:damage,x:s.dentX,z:s.dentZ}]
   for(const {geo,index,original,mask,p,source} of parts){
     let count=0
     for(let i=0;i<original.length;i+=3)if(!(mask[i/3]&detached)){
       index.array[count++]=original[i]
       index.array[count++]=original[i+1]
       index.array[count++]=original[i+2]
     }
     index.needsUpdate=true
     geo.setDrawRange(0,count)
     for(let i=0;i<p.count;i++){
       const x=source.getX(i),y=source.getY(i),z=source.getZ(i)
       if(!damage){p.setXYZ(i,x,y,z);continue}
       let dx=0,dy=0,dz=0
       for(const panel of panels){
         const d=Math.hypot(x-panel.x*(spec?spec.size[1]-.1:.84),z-panel.z*(spec?spec.size[0]-.15:2.12))
         const f=panel.depth*Math.max(0,1-d/1.76)
         dx-=f*panel.x*.35;dz-=f*panel.z*.7
         dy+=f*(.14+.09*Math.sin(z*12+x*9))
       }
       p.setXYZ(i,x+dx,y+dy,z+dz)
     }
     p.needsUpdate=true
   }
 }
 function fragments(scene,s,height){
   for(const piece of loose)piece.visible=false
   for(const b of s.furniture.scraps){
     if(b.model&&b.model!==(spec?.id||'gt'))continue
     const piece=loose[b.face]
     if(!piece.parent)scene.add(piece)
     piece.visible=true
     piece.position.set(b.x,height(b.x,b.z)+b.y+.075,b.z)
     piece.rotation.set(b.y?b.roll:Math.PI/2,b.a,b.roll*.48,'YXZ')
   }
 }
 return {deform,fragments}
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
