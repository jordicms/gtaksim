import * as T from 'three'
import {random} from '../../geo.js'
import {Surface} from '../../art.js'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'

// A pair of local pieces rather than a fixed-height tree. Existing callers
// choose the diameter, trunk inclination, frond length, yaw and droop.
function piece(name,surface,roughness){
 const g=surface.geometry(),colors=g.attributes.color
 const data=Uint8Array.from(colors.array,v=>Math.round(255*T.MathUtils.clamp(v,0,1)))
 g.setAttribute('color',new T.BufferAttribute(data,3,true))
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness})
 material.name=name==='Hoja'?'frond':'bark'
 const mesh=new T.Mesh(mergeVertices(g,1e-5),material)
 mesh.castShadow=mesh.receiveShadow=true
 mesh.name=name
 return mesh
}

export function palmTrunk(detail=true){
 const s=new Surface(),r=random(5612),rows=detail?32:12,cols=detail?11:7
 const point=(u,i,radius)=>{
   const a=i*2*Math.PI/cols
   const d=(.89+.44*(1-u)**8+.23*u**8+.035*Math.cos(21*u))*radius
   return [Math.sin(a)*d,u-.5,Math.cos(a)*d]
 }
 // Scars of old leaf bases. Their lower lips shade the next ring.
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const u=j/rows,v=(j+1)/rows,a=i+j*.5
   const A=point(u,a,1),B=point(u,a+1,1),C=point(v,a+1.5,1),D=point(v,a+.5,1)
   const heart=point(u+(.32+.15*r())/rows,a+.71,1.08+.11*r())
   const dry=new T.Color(['#9b7958','#926f50','#826044','#b89978','#a58363'][Math.floor(r()*5)])
   s.tri(A,B,heart,'#544032')
   s.tri(B,C,heart,dry)
   s.tri(C,D,heart,dry.clone().multiplyScalar(1.37))
   s.tri(D,A,heart,dry.clone().multiplyScalar(.77))
 }
 return piece('Tronco',s,.94)
}

export function palmLeaf(detail=true){
 const s=new Surface(),r=random(127),n=detail?49:20
 const along=(t,z=0,drop=0)=>[3.55*t,3.8*t-4.85*t*t-drop,z+.038*Math.sin(t*5)]
 for(let i=0;i<n;i++){
   const u=i/n,v=(i+1)/n,w=.041*(1-u)+.005
   const shade=new T.Color('#cab96b').lerp(new T.Color('#8e995f'),u)
   s.quad(along(u,-w,.007),along(u,w,.007),along(v,w),along(v,-w),shade)
   if(u<.065)continue
   for(const k of [-1,1]){
     const length=(.24+.408*Math.sin(Math.PI*u))*(1-u**6)*(.85+.29*r())
     const pitch=.2+.31*r(),bend=.34+.29*r(),width=(detail?.014:.032)*(.68+.46*r())*(1-u**4)
     const p=(t,j=0)=>along(Math.min(1,u+pitch*t*length*.37+j*width*(1-t)),
       k*(w*.64+t*length),length*(bend*t*t+.06*t)+.014*Math.abs(j)-.026*Math.sin(Math.PI*t))
     const sun=new T.Color('#d5dfad').multiplyScalar(.58+.48*r())
     const dark=sun.clone().multiplyScalar(.65)
     if(detail){
       for(const side of [-1,1]){
         s.quad(p(0),p(.48),p(.48,side),p(0,side),side===k?sun:dark)
         s.tri(p(.48),p(1),p(.48,side),side===k?dark:sun)
       }
     }else s.tri(p(0,-1),p(1),p(0,1),sun)
   }
 }
 return piece('Hoja',s,.64)
}

export function palm(detail=true){
 const root=new T.Group()
 root.name='Palmera'
 root.add(palmTrunk(detail),palmLeaf(detail))
 return root
}
