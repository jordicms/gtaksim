import {Surface} from './art.js'
import {offset} from './ratlla.js'

// A plaque keeps the altitude of its supporting wall, including on a
// slope. Use three pixels of bleed on each side in the shared sheet.
export function streetPlates({scene,height},map,crop,tint=0xffffff){
 const faces=new Surface()
 const {width,height:rows}=map.image
 function panel(p,index,x,z,y,w,h,angle=0){
   const q=offset(p,x,z)
   q[2]+=angle
   const middle=height(...p.slice(0,2))+y
   const v=(dx,dy)=>{
     const [a,b]=offset(q,w*dx,0)
     return [a,middle+h*dy,b]
   }
   const [u,t,a,b]=crop(index)
   const uv=(dx,dy)=>[(u+3+dx*(a-6))/width,1-(t+3+dy*(b-6))/rows]
   const corners=[v(-.5,-.5),v(.5,-.5),v(.5,.5),v(-.5,.5)]
   faces.tri(corners[0],corners[1],corners[2],tint,[uv(0,1),uv(1,1),uv(1,0)])
   faces.tri(corners[0],corners[2],corners[3],tint,[uv(0,1),uv(1,0),uv(0,0)])
 }
 return {panel,flush:()=>faces.flush(scene,map)}
}
