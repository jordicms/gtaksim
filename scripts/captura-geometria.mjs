// Fixed-camera CPU depth pass over actual scene buffers. Check the street
// silhouette and normals independently of shadows, GPU and moving traffic.
// Does not attempt to reproduce the WebGL framebuffer or shop textures.
import {PerspectiveCamera,Matrix4,Vector3,Frustum,Sphere,Color} from 'three'
import {crc32,deflateSync} from 'node:zlib'
import {writeFileSync} from 'node:fs'

function chunk(name,data){
 const out=Buffer.alloc(12+data.length)
 out.writeUInt32BE(data.length);out.write(name,4);data.copy(out,8)
 out.writeUInt32BE(crc32(out.subarray(4,-4)),out.length-4)
 return out
}
function png(w,h,pixels){
 const header=Buffer.alloc(13)
 header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=2
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),
   chunk('IDAT',deflateSync(pixels)),chunk('IEND',Buffer.alloc(0))])
}

export function capture(scene,s,height,file){
 const w=1024,h=560,stride=w*3+1
 const output=Buffer.alloc(stride*h),depth=new Float64Array(w*h)
 const [x,z]=s.player(),a=s.angle
 const camera=new PerspectiveCamera(59,w/h,.12,190)
 const at=(d,y)=>new Vector3(x+d*Math.sin(a),height(x,z)+y,z-d*Math.cos(a))
 camera.position.copy(at(0,1.88));camera.lookAt(at(14,3.8))
 camera.updateMatrixWorld()
 const projection=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const frustum=new Frustum().setFromProjectionMatrix(projection)
 const local=new Matrix4(),matrix=new Matrix4(),sphere=new Sphere()
 const light=new Vector3(.35,.8,.42).normalize(),color=new Color(),shade=new Color(),point=new Vector3()
 const p=new Vector3(),q=new Vector3(),r=new Vector3(),normal=new Vector3(),side=new Vector3()
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=y*stride+3*x+1
   output[k]=136+90*y/h;output[k+1]=189+48*y/h;output[k+2]=218+25*y/h
 }
 function project(v){
   v.applyMatrix4(camera.matrixWorldInverse)
   const inv=-1/v.z
   v.set(w/2+v.x*inv*camera.projectionMatrix.elements[0]*w/2,h/2-v.y*inv*camera.projectionMatrix.elements[5]*h/2,inv)
 }
 function triangle(){
   normal.subVectors(q,p).cross(side.subVectors(r,p)).normalize()
   const sunlight=.48+.51*Math.max(0,normal.dot(light))
   project(p);project(q);project(r)
   if(Math.min(p.z,q.z,r.z)<=0||Math.max(p.z,q.z,r.z)>10)return
   const x0=Math.max(0,Math.ceil(Math.min(p.x,q.x,r.x))),x1=Math.min(w-1,Math.floor(Math.max(p.x,q.x,r.x)))
   const y0=Math.max(0,Math.ceil(Math.min(p.y,q.y,r.y))),y1=Math.min(h-1,Math.floor(Math.max(p.y,q.y,r.y)))
   if(x0>x1||y0>y1)return
   const u=q.x-p.x,v=q.y-p.y,m=r.x-p.x,n=r.y-p.y,area=u*n-v*m
   if(Math.abs(area)<1e-5)return
   shade.copy(color).multiplyScalar(sunlight).convertLinearToSRGB()
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
     const a=((x-p.x)*n-(y-p.y)*m)/area,b=((y-p.y)*u-(x-p.x)*v)/area
     if(a<0||b<0||a+b>1)continue
     const d=p.z+a*(q.z-p.z)+b*(r.z-p.z)
     if(d<=1/190||d<=depth[y*w+x])continue
     depth[y*w+x]=d
     const k=y*stride+3*x+1,f=Math.min(.91,1/(d*173))
     output[k]=Math.min(255,255*shade.r*(1-f)+217*f)
     output[k+1]=Math.min(255,255*shade.g*(1-f)+230*f)
     output[k+2]=Math.min(255,255*shade.b*(1-f)+239*f)
   }
 }
 scene.updateMatrixWorld(true)
 scene.traverseVisible(mesh=>{
   if(!mesh.isMesh||mesh.material.transparent||mesh.material.isShaderMaterial||
     mesh.geometry.type==='PlaneGeometry')return
   const g=mesh.geometry,{position,color:tint}=g.attributes
   if(!g.boundingSphere)g.computeBoundingSphere()
   if(mesh.isInstancedMesh&&!mesh.boundingSphere)mesh.computeBoundingSphere()
   if(mesh.frustumCulled&&!frustum.intersectsObject(mesh))return
   const count=mesh.isInstancedMesh?mesh.count:1
   for(let i=0;i<count;i++){
     if(mesh.isInstancedMesh){
       mesh.getMatrixAt(i,local);matrix.multiplyMatrices(mesh.matrixWorld,local)
     }else matrix.copy(mesh.matrixWorld)
     sphere.copy(g.boundingSphere).applyMatrix4(matrix)
     if(!frustum.intersectsSphere(sphere))continue
     const indices=g.index?.array
     for(let j=0;j<(indices?.length??position.count);j+=3){
       const k=indices?indices[j]:j
       p.fromBufferAttribute(position,k).applyMatrix4(matrix)
       q.fromBufferAttribute(position,indices?indices[j+1]:j+1).applyMatrix4(matrix)
       r.fromBufferAttribute(position,indices?indices[j+2]:j+2).applyMatrix4(matrix)
       color.copy(mesh.material.color??shade.setHex(0xf3ebd7))
       if(tint)color.multiply(shade.fromBufferAttribute(tint,k))
       if(mesh.instanceColor)color.multiply(shade.fromBufferAttribute(mesh.instanceColor,i))
       triangle()
     }
   }
 })
 writeFileSync(file,png(w,h,output))
}
