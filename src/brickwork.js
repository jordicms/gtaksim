import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {texture} from './art.js'
import {random} from './geo.js'

const facingMaps=new WeakMap()
// A two-metre repeating tile with a half-brick stagger. Paired diffuse
// and tangent space maps keep the courses legible at grazing angles.
function facing(scene,color){
 function tile(normal){
   const rng=random(875)
   const map=texture((c,w,h)=>{
     c.fillStyle=normal?'#8080ff':'#c6c6bf';c.fillRect(0,0,w,h)
     for(let j=0;j<24;j++)for(let i=-1;i<8;i++){
       const x=(i+(j%2)*.5)*w/8,y=j*h/24,u=w/8,v=h/24
       const tone=238+Math.floor(rng()*14)
       c.fillStyle=normal?'#8080ff':'rgb('+tone+','+tone+','+(tone-3)+')'
       c.fillRect(x+1,y+1,u-2,v-2)
       if(!normal)continue
       c.fillStyle='#5080f6';c.fillRect(x+1,y+1,1,v-2)
       c.fillStyle='#b080f6';c.fillRect(x+u-2,y+1,1,v-2)
       c.fillStyle='#80b0f6';c.fillRect(x+1,y+1,u-2,1.35)
       c.fillStyle='#8050f6';c.fillRect(x+1,y+v-2,u-2,1.35)
     }
   },512,384,false)
   if(normal)map.colorSpace=T.NoColorSpace
   return map
 }
 // Multiple streets can share the same two maps within a scene.
 if(!facingMaps.has(scene))facingMaps.set(scene,{map:tile(false),normalMap:tile(true)})
 return new T.MeshStandardMaterial({...facingMaps.get(scene),color,roughness:.86,normalScale:new T.Vector2(.87,.87)})
}

// Keep the mortar lines on the same datum across piers, parapet and
// chimneys. Flush a row of buildings in a single draw call.
export function brickwork(view,origin,color=0xffffff){
 const cos=Math.cos(origin[2]),sin=Math.sin(origin[2])
 const pieces=[]
 const datum=view.height(origin[0],origin[1])
 function at({p,y0}){
   const dx=p[0]-origin[0],dz=p[1]-origin[1]
   const u=cos*dx-sin*dz,v=sin*dx+cos*dz
   return (x,z,y,w,h,d)=>{
     const g=new T.BoxGeometry(w,h,d).translate(x,y,z)
     const {position:p0,normal:n,uv}=g.attributes
     for(let i=0;i<p0.count;i++){
       const a=n.getX(i)?-p0.getZ(i)*n.getX(i):p0.getX(i)*(n.getZ(i)||1)
       const t=n.getY(i)?p0.getZ(i):p0.getY(i)
       uv.setXY(i,a*.5,t*.5)
     }
     pieces.push(g.rotateY(p[2]-origin[2]).translate(u,y0-datum,v))
   }
 }
 function finish(target=view.scene){
   if(!pieces.length)return
   const mesh=new T.Mesh(mergeGeometries(pieces),facing(view.scene,color))
   mesh.position.set(origin[0],datum,origin[1]);mesh.rotation.y=origin[2]
   mesh.receiveShadow=mesh.castShadow=true;target.add(mesh)
 }
 return {at,finish}
}
