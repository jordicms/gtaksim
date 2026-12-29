import marjalData from '../data/marjaleria.json' with {type:'json'}
import data from '../data/pinar.json' with {type:'json'}
import {borde,filaMar,pisoSur,solidosSur,atSur,carrilA,carrilB,finSur} from './ratllaSur.js'
import {inside,move,yaw,dist,segment,random} from './geo.js'

// Local metres, projected like Benicàssim. Only the coast joins the region.
// The last 30 m of the existing road retain the junction at L'Anguila.
export const ratlla=[909.1,4393.4],gate=[1616,5955],planeStand=[1596.5,6033.9]
export const coastAngle=yaw(ratlla,gate),coastLength=dist(ratlla,gate)
export const beachPoint=(t,r=0)=>move(ratlla,coastAngle,t,r)
export const airfieldName='Aeròdrom del Pinar'
export const roadName='Serradal · Platja del Gurugú'
export const stripStart=[1357.3,6056],stripEnd=[2009.5,6654.5]
export const stripAngle=yaw(stripStart,stripEnd),stripLength=dist(stripStart,stripEnd)
export const runwayPoint=(t,r=0)=>move(stripStart,stripAngle,t,r)
export const airport=data
export const marjal=marjalData
export const standAngle=yaw(planeStand,[1604.1,6051.2])
export const wing=move(planeStand,standAngle,-.72,-2.36)
const sn=Math.sin(coastAngle),cs=Math.cos(coastAngle)
export function coastalCoordinates([x,z]){
 const dx=x-ratlla[0],dz=z-ratlla[1]
 return [dx*sn-dz*cs,dx*cs+dz*sn]
}
export const gateWalk=[gate,beachPoint(coastLength+8,8),wing]
// Two marked spaces at the entrance and the seaward row of parked cars.
// Keep beach crossings free.
export const footbridges=Array.from({length:10},(_,i)=>46+i*173)
export const zebras=footbridges.map(t=>25.5+13*Math.round((t-25.5)/13))
export const shelters=[133,489,977,1441]
export const parkedCoast=[
 [-3.65,-8.56,-Math.PI/2,.25],[1.75,-8.56,Math.PI/2,.67],
 ...filaMar(coastLength-60,zebras).map(([t,seed])=>[t-coastLength,-5.06,Math.PI,seed])
].map(([t,d,rot,seed])=>({p:beachPoint(coastLength+t,d),a:coastAngle+rot,parked:true,v:0,seed}))
export const gateBooth=move(gateWalk[1],yaw(gateWalk[1],wing),10.85,5.48)

export const bermRise=(t,r)=>.11+Math.sin(r*Math.PI)*(.6+.29*Math.sin(t*.16)+.28*Math.cos(t*.32))
function pavement(p){
 const [t,d]=coastalCoordinates(p)
 if(t<4)return pisoSur(p)
 if(t>coastLength-21){
   if(segment(...p,...gateWalk.slice(1)).d<2.29)return .055
   return dist(p,gate)<15.4?.026:0
 }
 const fin=borde(t)
 if(d>3.64&&d<7.36||d< -8.2&&d>= -fin)return .102
 if(d< -6.2&&d>= -8.2)return zebras.some(u=>Math.abs(t-u)<1.9)?.04:.11
 if(d< -fin){
   if(footbridges.some(u=>Math.abs(t-u)<.93))return .12+Math.max(0,Math.min(.57,(-d-fin)*.095,(fin+17+d)*.086))
   if(d> -fin-11)return bermRise(t,(-d-fin)/11)-.08
   return -.089
 }
 return 0
}

export function airPin(s){
 const pt=s.net.snap(gate,true,true)
 return {...pt,airfield:true,label:airfieldName,trail:gateWalk,walk:wing}
}

// The southern extension stays out of the town's routing and zoning files.
// The axes in the scene are metres. Positive rotation here is in the XZ plane.
function countryside(map,obstacles){
 const rural=[]
 for(const [x,z,a,w,d] of [...marjal.homes,...marjal.pools]){
   const c=Math.cos(a),s=Math.sin(a)
   const q=(i,j)=>[x+i*c*w/2-j*s*d/2,z+i*s*w/2+j*c*d/2]
   const volume={p:[q(-1,-1),q(1,-1),q(1,1),q(-1,1)]}
   rural.push(volume)
   if(inside([x,z],-Math.hypot(w,d)))obstacles.push(volume)
 }
 const colors=['allotments','grassland','orchard','farmland','garden','scrub','farmland','orchard','grassland','allotments','wetland','garden']
 const rng=random(12900)
 const fields=marjal.plots.map(p=>[colors[Math.floor(rng()*colors.length)],p])
 map.surfaces.push(...fields)
 return {rural,fields}
}

export function linkAirport(map){
 if(map.airfield)return map.airfield
 const road=map.roads.find(r=>r.id===198731670)
 const cycle=map.roads.find(r=>r.id===198731661)
 if(!road||!cycle)return
 road.p=road.p.slice(-2)
 // El carril rojo de 2025, hasta el arranque de la recta.
 cycle.p=[beachPoint(4,-10.1),...[finSur,4376,4363,4350,4340,4330].map(z=>atSur(z,(carrilA(z)+carrilB(z))/2).slice(0,2)),...cycle.p.filter(q=>q[1]<4320)]
 const coast={name:roadName,kind:'tertiary',id:'serradal',one:false,walk:false,p:[ratlla,gate],w:7.2,surface:'asphalt',coastal:true}
 map.roads.push(coast)
 map.shore.push(...data.shore,[2360,6770],[2460,6950],[2600,7250],[2810,7650],[3030,8020])
 const index=map.sites.push([airfieldName,gate])-1
 const field=data.aerodrome[0][1]
 map.surfaces.push(['airstrip',field])
 const obstacles=[],bollards=[]
 const block=(p,a,l,w)=>{
   obstacles.push({p:[move(p,a,-l,-w),move(p,a,l,-w),move(p,a,l,w),move(p,a,-l,w)]})
 }
 const post=(p,r)=>block(p,coastAngle,r,r)
 // Low villa walls, palm reservation, lamp columns and pedestrian gate.
 const front=coastLength-35
 block(beachPoint((front+17)/2,7.36),coastAngle,(front-17)/2,.18)
 const coches=[...parkedCoast]
 solidosSur(obstacles,coches)
 for(const {p} of parkedCoast.slice(2))obstacles.push({parked:true,p:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>move(p,coastAngle,i*2.26,j*.94))})
 for(let t=19;t<coastLength-25;t+=13)post(beachPoint(t,-6.8),.27)
 for(let t=31;t<coastLength-24;t+=34)post(beachPoint(t,-7.95),.115)
 for(let t=17;t<coastLength-43;t+=52)post(beachPoint(t,5.84),.14)
 for(const t of shelters)block(beachPoint(t,6.42),coastAngle,2.1,.37)
 for(const t of zebras)post(beachPoint(t-3.42,6.15),.087)
 // Protect the columns and the kerb beside the gate without narrowing the walk.
 const entry=gateWalk[1],a=yaw(entry,wing)
 block(gateBooth,a,2.11,1.94)
 for(const side of [-1,1]){
   block(move(entry,a,5.4,side*2.67),a,.32,.29)
   block(move(entry,a,32,side*2.92),a,24.5,.11)
 }
 for(const i of [-1,1])post(beachPoint(coastLength+9,-.85+i*1.72),.1)
 block(beachPoint(coastLength+10.3,-1.7),coastAngle,.11,5.56)
 for(let i=0;i<36;i++){
   const angle=i*Math.PI/18,p=move(gate,angle,15)
   const [t,d]=coastalCoordinates(p)
   if(t<coastLength&&Math.abs(d)<13.4)continue
   if(segment(...p,...gateWalk.slice(1)).d<2.1)continue
   bollards.push(i)
   post(p,.14)
 }
 block(planeStand,standAngle,2.4,.69)
 block(planeStand,standAngle+Math.PI/2,1.31,.27)
 for(const [,p] of [...data.cabins,...data.hangar])obstacles.push({p})
 block([1639.5,6086.9],.6,4.52,1.5)
 // Crossing from the inland map into the new strip must be impossible even
 // at the edge of a cell. On the beach the shoreline remains the boundary.
 const open=(p,r)=>{
   if(p[1]<4405)return inside(p,1)
   const [t,d]=coastalCoordinates(p)
   if(t<14)return inside(p,1)
   if(d>7.72&&t<front)return inside(p,1)&&d>8
   if(t<front)return d<7.36
   if(dist(p,gate)<15.7-r*.6)return true
   if(r>.6)return t<coastLength&&d<6.4
   if(segment(...p,...gateWalk.slice(1)).d<7||dist(p,planeStand)<15)return true
   return t<coastLength+8&&d<7.36
 }
 return map.airfield={index,road:coast,obstacles,bollards,open,pavement,parked:coches,...countryside(map,obstacles)}
}
