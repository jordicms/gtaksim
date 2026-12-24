import * as T from 'three'
import {Batch,Surface,box,seto} from './art.js'
import {random,collides,buildingIndex} from './geo.js'
import {maresHome} from './ratlla.js'
import {marjal} from './airfield.js'

// Keep the orientation of each footprint, including the garden pools.
// These are scenic volumes. They never add roads to the navigation graph.
const walls=['#eed9b7','#e7e1d5','#d8bf99','#f1e4c9','#dfc8b3','#e9d7c1']
const tile=['#ba7652','#c98a61','#a45f43','#c38e6c','#b36c4b']
const leaves=['#4f6939','#547433','#667c44','#486935','#547648']
const canopy=new T.IcosahedronGeometry(1,0)
function roofShape(){
 const s=new Surface()
 for(const k of [-.5,.5]){
   s.quad([-.5,0,k],[.5,0,k],[.386,1,0],[-.386,1,0],0xffffff)
   s.tri([k,0,-.5],[k,0,.5],[k*.772,1,0],0xf1eddd)
 }
 return s.geometry()
}
export function marjaleria({scene,height,map}){
 const b=new Batch(scene,336),rng=random(198708)
 const pick=a=>a[Math.floor(rng()*a.length)]
 const roof=roofShape()
 const tree=(x,z,h)=>{
   const w=h*(.41+rng()*.16)
   const y=height(x,z)
   b.add(canopy,pick(leaves),x,y+h*.68,z,w,h*.41,w,rng()*Math.PI)
   if(h>4)b.block('#77583c',x,y+h*.21-.1,z,.32,h*.61,.32)
 }
 for(const [x,z,a,w,d,floors] of marjal.homes){
   if(maresHome([x,z]))continue
   const h=floors*3.13+rng()*.23,y=height(x,z)
   b.block(pick(walls),x,y+h/2-.45,z,w,h+.9,d,-a)
   if(rng()<.72&&Math.min(w,d)>3.5){
     const angle=w>d?-a:-a+Math.PI/2
     b.add(roof,pick(tile),x,y+h-.04,z,Math.max(w,d)+.64,Math.min(2.62,Math.min(w,d)*.174),Math.min(w,d)+.64,angle)
   }else b.block(rng()<.7?'#d7c3a9':'#ceb19b',x,y+h+.07,z,w+.33,.18,d+.33,-a)
 }
 for(const [x,z,a,w,d] of marjal.pools){
   const y=height(x,z)
   b.block('#e3dabe',x,y-.21,z,w+.97,.66,d+.97,-a)
   b.block('#48abc2',x,y+.12,z,w,.056,d,-a)
 }
 // Align the orange groves with the long side of the cadastral plot.
 // Use the same obstacle envelopes as the ground-level collision check.
 const occupied=buildingIndex(map.airfield.rural)
 for(const [k,p] of map.airfield.fields){
   const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
   const width=Math.max(...xs)-Math.min(...xs),depth=Math.max(...zs)-Math.min(...zs)
   const long=p.map(([x,z],i)=>{
     const q=p[(i+1)%p.length]
     return [Math.hypot(q[0]-x,q[1]-z),x,z,q[0]-x,q[1]-z]
   }).sort((u,v)=>v[0]-u[0])[0]
   const [length,x,z,u,v]=long
   if(length<3)continue
   const orchard=k==='orchard'
   const l=orchard?7.4:11+14*rng(),n=Math.ceil(Math.hypot(width,depth)/l)
   if(orchard||rng()<.22){
     const dir=collides(p,x+u*.53-v/length,z+v*.53+u/length,0)?1:-1
     const m=orchard?n:1
     for(let j=0;j<m;j++)for(let i=orchard?-n:0;i<n;i++){
       const t=l*(i+.54)/length,r=dir*(l*j+3.16)/length
       const tx=x+u*t-v*r,tz=z+v*t+u*r
       if(!collides(p,tx,tz,0)||occupied(tx,tz,2.38))continue
       tree(tx,tz,orchard?3.15+rng()*.85:4.7+rng()*3.64)
     }
   }
   if(k==='garden'||k==='allotments'){
     const cx=x+.5*u,cz=z+.5*v
     b.add(k==='garden'?seto:box,k==='garden'?'#6c8349':'#978462',cx,height(cx,cz)+.22,cz,length,1.08,.67,-Math.atan2(v,u))
   }
 }
 b.flush()
}
