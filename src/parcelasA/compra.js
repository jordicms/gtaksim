import {footprint} from '../ratlla.js'

// Reference line of the second customer door. The supermarket and
// the two twin blocks lie on terrain that falls towards the sea.
export const eastDoor=[-390.342,-59.309,Math.PI/2+Math.atan2(.4,10.6)]
const cos=Math.cos(eastDoor[2]),sin=Math.sin(eastDoor[2])
const u0=-8.227,u1=-1.291,u2=2.798,step=.347,u3=u2+step*3,d1=2.784
const run=u=>.063+.429*Math.max(0,Math.min(1,(u-u0)/(u1-u0)))
const stairs=u=>.063+.143*Math.max(0,Math.min(3,Math.ceil((u3-u)/step)))
export function shopLevel(x,z){
 const X=x-eastDoor[0],Z=z-eastDoor[1]
 if(X<-.16||X>d1+.38||Z<-u3-.17||Z>-u0+.17)return
 const u=X*cos-Z*sin,d=X*sin+Z*cos
 if(u<u0||u>u3||d<0||d>d1||u<u1&&d<.663)return
 return u<u1?run(u):stairs(u)
}
const lines=[[u0,u1,.651],[u0,u3,d1-.026]]
// These are parking bays on the plot, away from public traffic.
// Orientation at +pi/2 means the parked car points to the west.
export const bays=[
 [-366.868,-32.344,-Math.PI/2],[-366.99,-34.914,Math.PI/2],[-367.152,-42.624,-Math.PI/2],
 [-379.344,-49.191,Math.PI/2],[-379.317,-44.05,Math.PI/2],[-379.327,-38.91,-Math.PI/2],
 [-379.291,-31.196,Math.PI/2],[-374.34,-38.91,Math.PI/2],[-374.294,-31.196,-Math.PI/2],
 [-387.329,-37.51,-Math.PI/2],[-387.525,-42.657,Math.PI/2],
 [-382.023,-23.71,-.046],[-376.901,-23.479,Math.PI-.046]
]
export function supermarket(obstacles,parked){
 for(const [j,[x,z,a]]of bays.entries()){
   parked.push({p:[x,z],a,v:0,parked:true,seed:((j*23+17)%113)/113,consum:true})
   obstacles.push({p:footprint([x,z,-a],1.88,4.52),parked:true,consum:true})
 }
 for(const [l,r,d]of lines){
   const u=(l+r)*.5
   const x=eastDoor[0]+u*cos+d*sin,z=eastDoor[1]-u*sin+d*cos
   obstacles.push({p:footprint([x,z,eastDoor[2]],r-l,.063),consum:true})
 }
}
export function supermarketRamp({paving},{point,b,y0}){
 const steel='#888b88',silver='#dbdcd7',stone='#94908a',gray='#5d5a56'
 const quad=(c,p,q,r,s)=>paving.quad(p,q,r,s,c)
 const piece=(a,t,l,r,h,k,c)=>quad(c,point(a,l,h),point(a,r,h),point(t,r,k),point(t,l,k))
 const sections=[u0,-6.483,-4.725,-3.091,u1,.833,u2,u2+step,u2+step*2,u3]
 const lift=u=>u<u1?run(u):stairs(u)
 const h=(u,d)=>point(u,d,lift(u))[1]-y0
 for(let j=1;j<sections.length;j++){
   const a=sections[j-1],t=sections[j],x=(a+t)*.5,ramp=x<u1
   const from=ramp?run(a):stairs(x),to=ramp?run(t):stairs(x)
   const start=ramp?.663:0
   piece(a,t,start,d1,from,to,stone)
   for(const d of [start,d1]){
     quad(gray,point(a,d,from),point(t,d,to),point(t,d,-.147),point(a,d,-.147))
   }
   if(a>=u2){
     piece(t,t,start,d1,from,to-.146,gray)
     piece(t-.051,t,start,d1,to+.007,to+.007,silver)
   }
 }
 piece(u1,u1,0,.664,-.113,run(u1),gray)
 piece(u0,u0,.66,d1,-.1,.063,gray)
 piece(u3,u3,0,d1,.064,-.09,gray)
 for(const [l,r,d] of lines){
   const stops=sections.filter(t=>t>=l&&t<=r&&(![u2+step,u2+step*2].includes(t)))
   for(const [j,t] of stops.entries()){
     b(steel,t,d,h(t,d)+.47,.05,.996,.053)
     if(!j)continue
     const a=stops[j-1],delta=h(t,d)-h(a,d)
     for(const z of [.163,.473,.953]){
       const t0=z<.5?.029:.056
       b(silver,(a+t)*.5,d,h(a,d)+delta*.5+z,Math.hypot(t-a,delta),t0,t0,0,0,Math.atan2(delta,t-a))
     }
     const n=Math.ceil((t-a)/.145)
     for(let k=1;k<n;k++){
       b(steel,a+(t-a)*k/n,d,h(a,d)+delta*k/n+.554,.019,.78,.023)
     }
   }
 }
}
