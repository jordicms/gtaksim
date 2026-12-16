import * as T from 'three'
import {Surface,texture,PI} from './art.js'
import {offset} from './ratlla.js'
import {random} from './geo.js'

const roofs=new WeakMap()
// Six courses of curved terracotta. Barrel profiles and exposed lips
// share the two-metre repeat so the light follows the colour variation.
function clay(normal){
 const map=texture((c,w,h)=>{
   const dice=random(1237)
   c.fillStyle=normal?'#8080ff':'#8c4c36'
   c.fillRect(0,0,w,h)
   for(let j=0;j<6;j++)for(let i=0;i<9;i++){
     const x=i*w/9,y=j*h/6,a=w/9,b=h/6
     const tone=Math.floor(dice()*34)
     for(let k=0;k<a;k++){
       const angle=(k+.5)/a*PI,r=Math.sin(angle)
       const delta=Math.floor(33*r+tone)
       c.fillStyle=normal?'rgb('+Math.round(128-77*Math.cos(angle))+',128,'+Math.round(217+38*r)+')':
         'rgb('+(148+delta)+','+(65+delta)+','+(39+Math.floor(delta*.8))+')'
       c.fillRect(x+k,y,1,b)
     }
     c.fillStyle=normal?'#80cdf0':'#62352482';c.fillRect(x,y,a,2)
     c.fillStyle=normal?'#8050ef':'#ffc7905c';c.fillRect(x,y+2,a,2)
     if(!normal)for(let k=0;k<11;k++)c.fillRect(x+(k*37+tone)%a,y+4+(k*21+tone)%(b-7),1,2)
   }
 },432,432)
 if(normal)map.colorSpace=T.NoColorSpace
 return map
}
export function tileRoofs({scene,height}){
 const sheet=new Surface()
 function saddle(p,w,d,eave,rise){
   const datum=height(...p.slice(0,2))+eave
   const v=(x,z,y)=>{
     const q=offset(p,x,z)
     return [q[0],datum+y,q[1]]
   }
   for(const k of [-1,1]){
     const x=k*w*.5,z=k*d*.5
     sheet.quad(v(-x,z,0),v(x,z,0),v(x,0,rise),v(-x,0,rise),0xffffff,w/2.16,Math.hypot(d*.5,rise)/2.16)
   }
 }
 function finish(){
   if(!sheet.p.length)return
   if(!roofs.has(scene))roofs.set(scene,new T.MeshStandardMaterial({
     map:clay(false),normalMap:clay(true),normalScale:new T.Vector2(.97,.97),roughness:.89
   }))
   const mesh=new T.Mesh(sheet.geometry(),roofs.get(scene))
   mesh.receiveShadow=mesh.castShadow=true
   scene.add(mesh)
 }
 return {saddle,finish}
}
