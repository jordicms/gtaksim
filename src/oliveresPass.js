import {dist,move,yaw,segment,clamp} from './geo.js'

import {combaPlan,combaId} from './comba.js'

// The two public paths cross in plan. They have no common junction.
// Keep the original survey and the approach elevations. The clearance
// and retaining slopes are estimates, independent of the DEM cell size.
export const highwayId=170564762,passageId=133524489
export const north=-251,span=86,deck=4.52,portal=2.06,spring=1.3,arch=1.49,bore=6.38
const rise=3.87,cover=6.4
const ease=u=>u*u*(3-2*u)
export function raised(t){
 if(t<0)return (rise+.98*ease(clamp((-t-8)/133,0,1)))*ease(clamp((t-north)/78,0,1))
 return rise*ease(clamp((span-Math.abs(t))/(span-cover),0,1))
}
// Keep space for the pavement and the pines at the base of the slope.
export function foot(t){
 return deck+.13+Math.min(6.08,raised(t)*1.63)
}
export function oliveresPass(map,height,obstacles){
 const trunk=map.roads.find(t=>t.id===highwayId)
 const path=map.roads.find(t=>t.id===passageId)
 if(!trunk||!path||trunk.p.length<3||path.p.length!==2)return
 const byId=id=>map.roads.find(r=>r.id===id)
 const approachRoad=byId(23926799),bend=byId(1020931533),upper=byId(170564759),lower=byId(combaId)
 if(!approachRoad?.p[2]||!bend||!upper||!lower)return
 const [a,b,c]=trunk.p,[entry,exit]=path.p
 const middle=entry.map((v,i)=>(v+exit[i])*.5),start=segment(...middle,a,b)
 if(start.d>1||start.t<=0||start.t>=1||dist(entry,exit)<20)return
 const center=[start.x,start.z],angle=yaw(a,b),turn=yaw(b,c)
 const sine=Math.sin(angle),cosine=Math.cos(angle)
 const cut=dist(center,b),slope=Math.tan(turn-angle)
 const right=cut+dist(b,c)*Math.cos(turn-angle)
 const station=(x,z)=>(x-center[0])*sine-(z-center[1])*cosine
 const begin=approachRoad.p[2]
 const northRoad=[begin,...bend.p,a].map(([x,z])=>[station(x,z),(x-center[0])*cosine+(z-center[1])*sine])
 const left=northRoad[0][0],join=northRoad.at(-1)[0]
 const drift=t=>{
   if(t>=join)return slope*Math.max(0,t-cut)
   for(let j=1;j<northRoad.length;j++){
     const [q,y]=northRoad[j]
     if(t>q)continue
     const [p,x]=northRoad[j-1]
     return x+(y-x)*(t-p)/(q-p)
   }
   return 0
 }
 const across=(x,z,t)=>(x-center[0])*cosine+(z-center[1])*sine-drift(t)
 const road=(t,d=0)=>move(center,angle,t,d+drift(t))
 const comba=combaPlan(lower,upper,road,station,across)
 const covers=(r,i)=>r===trunk&&i<=2||r===upper||r===bend||r===approachRoad&&i===3||r===lower
 const near=(x,z)=>Math.abs(x-center[0])<80&&z-center[1]>-258&&z-center[1]<92
 // Actors on the highway use this height. The ground, walk and nearby
 // buildings still use the original terrain. No steps under the wheels.
 const lift=(x,z)=>{
   if(!near(x,z))return 0
   const t=station(x,z),d=Math.abs(across(x,z,t))
   if(d>=deck+1.36)return 0
   return raised(t)*ease(clamp((deck+1.36-d)/1.21,0,1))
 }
 const roadHeight=(x,z)=>height(x,z)+lift(x,z)
 const half=dist(entry,exit)/2,heading=yaw(entry,exit)
 const dir=Math.sin(heading),nz=-Math.cos(heading)
 const walk=(u,d=0)=>move(middle,heading,u,d)
 const along=(x,z)=>(x-middle[0])*dir+(z-middle[1])*nz
 const lateral=(x,z)=>(z-middle[1])*dir-(x-middle[0])*nz
 // The path extends a little beyond each arch. Enter only through
 // either opening, never through a wall when passing on the upper road.
 // The path fans out beyond each arch. On the east approach, reserve
 // the ends of the two stone benches against the sloping retaining walls.
 const width=u=>portal+Math.max(0,Math.abs(u)-bore)*.266
 const clearWidth=u=>width(u)-(u< -8.67&&u> -11.94?.56:0)
 const inBore=(p,r=0)=>!!p&&Math.abs(p[0]-middle[0])<half+2&&Math.abs(p[1]-middle[1])<7&&
   Math.abs(along(...p))<=half+.48&&Math.abs(lateral(...p))<=clearWidth(along(...p))-r
 const approach=p=>inBore(p)&&Math.abs(along(...p))>=half-1.42
 const inside=(p,q,under)=>!!p&&inBore(q)&&(under||approach(p)||approach(q))
 // Match the abutments to the survey's actual crossing angle. The
 // eastern mouth extends a little further from the highway centre.
 const delta=station(...walk(0,1))-station(...middle)
 const sideEdge=(t,k,u=half)=>(t-station(...walk(k*u)))/delta
 const slide=(p,r)=>{
   const u=along(...p),edge=clearWidth(u)-r-.001
   return walk(u,clamp(lateral(...p),-edge,edge))
 }
 const posts=[],signs=[{u:-16.53,d:-3.43},{u:14.19,d:3.47},{u:14.21,d:-3.72}]
 for(const k of [-1,1])for(const i of [-3,-1,1,3]){
   const u=k<0?-17.19:14.43,d=i*(k<0?.94:1.04)
   posts.push({u,d})
 }
 for(const {u,d} of [...posts,...signs]){
   obstacles.push({p:[walk(u-.07,d-.07),walk(u+.07,d-.07),walk(u+.07,d+.07),walk(u-.07,d+.07)]})
 }
 const boundary=(t,k)=>Math.abs(t)<=4?walk(k*half,sideEdge(t,k)):road(t,k*(foot(t)+.038))
 const stations=[north,span,cut,...northRoad.slice(1).map(([v])=>v),...[-10,-5,0,5,10].map(v=>comba.t+v)]
 for(let t=-248;t<span;t+=4){
   if(!comba.open(t)&&!stations.some(v=>Math.abs(v-t)<.53))stations.push(t)
 }
 stations.sort((a,b)=>a-b)
 const banks=[]
 for(let i=1;i<stations.length;i++){
   const u=stations[i-1],v=stations[i]
   if(comba.open((u+v)*.5))continue
   for(const k of [-1,1]){
     const p=[road(u,deck*k),boundary(u,k),boundary(v,k),road(v,deck*k)]
     banks.push({p})
   }
 }
 obstacles.push(...banks)
 return {trunk,path,comba,covers,begin,center,angle,cut,left,right,station,across,road,raised,roadHeight,lift,
   entry,exit,middle,half,heading,walk,along,lateral,inBore,inside,slide,sideEdge,width,posts,signs,banks,stations}
}
