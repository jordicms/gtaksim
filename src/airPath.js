import {clamp,dist,move,yaw} from './geo.js'
import {airport,planeStand,standAngle,runwayPoint} from './airfield.js'

// Join two oriented points with tangent circular arcs and a straight line.
// A return from any free-flight heading must line up with the runway. Both
// left and right tangents are evaluated so the aircraft never has to reverse.
const turn=Math.PI*2
const arc=a=>Math.abs(a)<1e-8?0:(a%turn+turn)%turn
export function joinHeadings(p,a,q,b,radius=241){
 let best
 for(const i of [-1,1])for(const j of [-1,1]){
   const u=move(p,a,0,i*radius),v=move(q,b,0,j*radius)
   const gap=dist(u,v),side=(j-i)*radius
   if(gap<Math.abs(side))continue
   const middle=gap<1e-6?a:yaw(u,v)-Math.asin(side/gap)
   const first=arc(i*(middle-a))*radius,line=Math.sqrt(Math.max(0,gap*gap-side*side))
   const length=first+line+arc(j*(b-middle))*radius
   if(best&&best.length<=length)continue
   const start=move(u,middle,0,-i*radius)
   best={length,at(t){
     if(t>=length)return {p:q,a:b,k:0}
     if(t<first){
       const angle=a+i*Math.max(0,t)/radius
       return {p:move(u,angle,0,-i*radius),a:angle,k:i/radius}
     }
     if(t<first+line)return {p:move(start,middle,t-first),a:middle,k:0}
     const angle=b-j*(length-t)/radius
     return {p:move(v,angle,0,-j*radius),a:angle,k:j/radius}
   }}
 }
 return best
}

// Round the corners of the short taxiway. Measure the path after rounding,
// so distance travelled is independent of the frame rate and of the bends.
function taxi(points){
 const pts=[points[0]],lengths=[0]
 const add=p=>{
   const d=dist(pts.at(-1),p)
   if(d<.0001)return
   pts.push(p);lengths.push(lengths.at(-1)+d)
 }
 for(let i=1;i<points.length-1;i++){
   const p=points[i],u=points[i-1],v=points[i+1]
   const l=Math.min(13,dist(u,p)*.43,dist(p,v)*.43)
   const left=move(p,yaw(p,u),l),right=move(p,yaw(p,v),l)
   for(let j=0;j<=16;j++){
     const t=j/16
     add(p.map((x,k)=>left[k]*(1-t)**2+2*t*(1-t)*x+right[k]*t*t))
   }
 }
 add(points.at(-1))
 const length=lengths.at(-1)
 function point(t){
   let lo=1,hi=pts.length-1
   while(lo<hi){
     const m=(lo+hi)>>1
     if(lengths[m]<t)lo=m+1
     else hi=m
   }
   const a=pts[lo-1],b=pts[lo]
   return move(a,yaw(a,b),clamp(t-lengths[lo-1],0,lengths[lo]-lengths[lo-1]))
 }
 return {length,at:t=>({p:point(t),a:yaw(point(t-.68),point(t+.68)),k:0})}
}
const way=id=>airport.taxiway.find(row=>row[0]===id)[1]
const taxiway=[...way('w1006786843').slice(0,3),...way('w1006786842').slice(1)]
export const rollStart=256,touch=104,rollEnd=181
export const outbound=taxi([...taxiway,runwayPoint(rollStart)])
// The plane rolls past the stand and turns back towards the taxiway. Wheel
// motion, the camera and the shadow all follow that same arc.
const pass=move(planeStand,standAngle,0,9.2)
const inbound=taxi([runwayPoint(rollEnd),...taxiway.slice(1).reverse(),move(pass,standAngle,10),pass])
const turnBack=joinHeadings(pass,standAngle+Math.PI,planeStand,standAngle,4.6)
export const backToStand={
 length:inbound.length+turnBack.length,
 at:t=>t<inbound.length?inbound.at(t):turnBack.at(t-inbound.length)
}

export const release=526,approach=-662
// Altitudes, times and paths are for the game, not real flight procedures.
export const sightseeing=[
 [[2297,6214],-.57,'Platja del Gurugú'],
 [[1528,5310],-.48,'El Serradal'],
 [[1139,4300],-.395,'La Ratlla'],
 [[690,3400],-.522,'El Bassot'],
 [[168,2548],-.425,'Heliòpolis'],
 [[9,1650],.024,'Eurosol'],
 [[113,948],.089,'Els Terrers'],
 [[146,55],-.017,'Torre de Sant Vicent'],
 [[133,-1400],.012,'Les Vil·les'],
 [[-514,-1812],-2.56,'Voramar'],
 [[-923,-475],3.08,'Nucli urbà'],
 [[-904,277],2.96,'Sant Tomàs'],
 [[-451,1520],2.966,'Els Terrers'],
 [[-301,2290],2.78,'Eurosol'],
 [[218,3402],2.639,'El Palmerar'],
 [[660,4300],2.985,'La Ratlla']
]
export const turnInland=sightseeing.findIndex(row=>row[2]==='Voramar')
export const approachPoint=runwayPoint(approach)
export function excursion(p){
 // Pick the next coastal landmark. Skip a point directly under the plane
 // when rejoining the circuit so it never needs a full turn to catch it.
 const index=sightseeing.findIndex(([q],i)=>i<turnInland&&q[1]<p[1]-180)
 return index<0?turnInland:index
}
