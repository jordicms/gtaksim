import {clamp,collides,lineX} from './geo.js'
import {endBassot} from './bassot.js'

// Ferrandis Salvador, from the crossing after Pintor Tasio to the north
// entrance of the roundabout. Chainage is measured on the map's Z axis.
export const endRatlla=4298.8,plazaStart=4279.4,parada=3956.26
// The corner restaurant belongs to the first plot of the Grau.
// Its two storeys replace the corresponding distant cadastral box.
export const maresHome=([x,z])=>x===876&&z===4337.6
export const maresFront=[881.1732264,4335.5899681,1.94138898,8,11.1]
export const island=[897,4309.5],piruli=[916.6,4307.8]
export const fountains=[[3761.43,7.18],[4026.96,7.75]]
export const streets=[[3787.8,'Rafael Balaguer'],[4014,'La Curva'],[4099.7,'El Senillar']]
export const accesses=[3769.8,3850,3925.3,3974.7,4021.6,4090,4113.3,4278.7]
export const beachBar=[4101,25],lookout=[4083,35],kayaks=[4120,23]
const guide=[[619.1,endBassot],[787.9,3948.6],[856.9,4058.7],[877.8,4126.5],[897.9,endRatlla]]
export const inRatlla=(x,z)=>z>=endBassot&&z<=endRatlla&&Math.abs(lineX(guide,z)-x)<19||
 z>4293&&z<4325&&x>880&&x<927
// Offset of OSM way 95948733 projected onto the avenue. Blend the first
// few metres with the previous section. The 292 bus stop is on an island.
const cycle=[[3.54,endBassot],[4.4,3689],[4.36,3769.8],[4.47,3799.1],[4.3,3850],[4.3,3925.4],
 [5.76,3944.34],[6.18,3949.63],[8.7,3954.45],[7.96,3965.26],[6.17,3975.02],[4.27,4002.5],
 [4.53,4021.67],[4.43,4058.76],[5.07,4090],[4.97,4113.3],[5.03,4132.84],[5.46,plazaStart]]
export const cycleAt=z=>lineX(cycle,z)
export const stopBay=z=>clamp((16-Math.abs(z-3959.7))/9,0,1)
export const curbAt=z=>2.28+1.79*stopBay(z)
// The building opposite the bus stop reaches the parking strip. Bring
// the footway forward there, keeping the 4.4 m carriageway unobstructed.
export const inlandCurb=z=>-4.27+1.91*clamp((13-Math.abs(z-3949))/7,0,1)
const opening=[[3786.6,5.6],[4014,4.7],[4099,4.6],[4171.9,4.5]]
const gates=[3698,3722,3749,3779,3811,3831,3862,3882,3908,3946,3979,4008,4036,4052,4075,4127,4156,4190,4224,4258]
export const sideRoad=z=>opening.some(([t,w])=>Math.abs(t-z)<w)
const gate=z=>gates.some(t=>Math.abs(t-z)<2.05)
const between=(a,b)=>a+(b-a)*.5
// Exact cuts at the sides of each ramp and driveway keep the solid
// kerbs and their visible counterparts together, even along the bends.
export function* blocks(crosses){
 const cuts=[endBassot,plazaStart,...cycle.map(p=>p[1])]
 for(let t=endBassot;t<plazaStart;t+=1.75)cuts.push(t)
 for(const s of [-1,1]){
   for(const [z,r] of opening)cuts.push(z+r*s)
   for(const z of gates)cuts.push(z+2.05*s)
   for(const z of crosses)cuts.push(z+2.02*s)
 }
 const stops=[...new Set(cuts.filter(z=>z>=endBassot&&z<=plazaStart))].sort((a,b)=>a-b)
 for(let i=1;i<stops.length;i++){
   const a=stops[i-1],b=stops[i],z=between(a,b)
   const near=crosses.some(t=>Math.abs(t-z)<2.02)
   yield {a,b,z,near,side:sideRoad(z),wall:!near&&z<4274}
 }
}
export function* fences(){
 for(let a=endBassot;a<4272;a+=2.35){
   const b=Math.min(4272,a+2.35),z=between(a,b)
   // Number 308 has its own railings with three openings at the steps.
   if(z>4103&&z<4140)continue
   // Shop access to the lower level of number 268, beside the main gate.
   if(sideRoad(z)||gate(z)||Math.abs(z-3752)<3.15||Math.abs(z-3761.9)<4.4||z>3943&&z<3954)continue
   // Malla verde y muro liso: vistos desde la calle en noviembre de 2024.
   const style=z<3748?'malla':z>4110&&z<4172?'white':z<3788||z>4180&&z<4245?'brick':
     z<3850||z>4014&&z<4100?'rail':z<4014?'muro':'garden'
   yield {a,b,z,style}
 }
}
export function* bays(crosses){
 for(let z=3684,i=0;z<4271;i++,z+=z<4044?5.26:6.14){
   if(opening.some(([t,w])=>Math.abs(t-z)<w+2.7)||gates.some(t=>Math.abs(t-z)<3.8)||
     crosses.some(t=>Math.abs(t-z)<5.25)||z>3930&&z<3976)continue
   yield {z,d:-3.24,occupied:i%5!==1&&i%7!==2,seed:((i*41+37)%127)/127}
 }
}
// Four columns on each row describe the two edges of the square and
// the two edges of the red cycle track as it sweeps around the junction.
export function square(at){
 const rows=[[2.28,cycleAt(plazaStart)-1.2,cycleAt(plazaStart)+1.2,12.32].map(d=>at(plazaStart,d).slice(0,2))]
 for(const [z,left,cycleX,right] of [
   [4288.3,898.6,900.2,909.4],[4293.6,899.7,902.7,914.1],[4296.8,902.9,905.9,917.6],
   [4300.9,907.5,910,921.5],[4306.3,910.35,912,923.6],[4310.6,910.45,911.8,924],
   [4315.9,909.4,911.5,924],[4320,909.2,911.4,923.9]
 ])rows.push([left,cycleX-1.2,cycleX+1.2,right].map(x=>[x,z]))
 return rows
}
// Match the dry part of the beach to the existing wet strip. Include
// every change in bearing of the shore and of the waterfront square.
export function dryBeach(surface,at,map,height){
 const outline=[]
 // The promenade already follows the avenue from the end of the last
 // Els Terrers strip. Keep the landward edge under the seaward kerb.
 for(let z=2805;z<endBassot;z+=2)outline.push(at(z,12))
 for(let z=endBassot;z<plazaStart;z+=2)outline.push(at(z,12.12))
 for(const row of square(at))outline.push(row[3])
 beachStrip(surface,outline,map,height)
}
export function beachStrip(surface,outline,map,height){
 const first=outline[0][1],last=outline.at(-1)[1]
 const stations=new Set(outline.map(p=>p[1]))
 for(const [,z] of map.shore)if(z>first&&z<last)stations.add(z)
 for(let z=Math.ceil(first/10)*10;z<last;z+=10)stations.add(z)
 let previous
 for(const z of [...stations].sort((a,b)=>a-b)){
   const end=lineX(map.shore,z)-23,x=Math.min(lineX(outline,z),end-.1)
   const row=Array.from({length:7},(_,i)=>{
     const u=x+(end-x)*i/6
     return [u,i===6?-.098:height(u,z)-.057,z]
   })
   if(previous)for(let i=1;i<row.length;i++)
     surface.quad(previous[i-1],row[i-1],row[i],previous[i],0xffffff)
   previous=row
 }
}
export function localPoint(at,x,z){
 // Invert the normal offset, refining the estimate where the road bends.
 let t=z,d
 for(let i=0;i<4;i++){
   const [u,,a]=at(t)
   d=(x-u)*Math.cos(a)-(z-t)*Math.sin(a)
   t=z+d*Math.sin(a)
 }
 return [t,d]
}
export function pavement(at,squareRows,crosses,x,z){
 if(z>4276&&collides(squareRows,x,z,0))return .125
 const [t,d]=localPoint(at,x,z)
 if(t>plazaStart||t<endBassot)return 0
 if(d<inlandCurb(t)&&d> -6.3&&!sideRoad(t))return crosses.some(v=>Math.abs(v-t)<2.02)&&d> -5.23?.035:.11
 if(d>curbAt(t)&&d<12.32)return d<cycleAt(t)+1.2?.105:.125
 return 0
}
export function offset([x,z,a=0],dx,dz){
 return [x+dx*Math.cos(a)+dz*Math.sin(a),z+dz*Math.cos(a)-dx*Math.sin(a),a]
}
export function footprint([x,z,a=0],w,l){
 return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[
   x+(w*i*Math.cos(a)+l*j*Math.sin(a))*.5,z+(l*j*Math.cos(a)-w*i*Math.sin(a))*.5])
}
export function ratllaSolids(at,obstacles,parked,crosses){
 const solid=(p,kind)=>obstacles.push({p,ratlla:kind,parked:kind==='parking'})
 const panel=(a,b,u,v,kind)=>solid([[a,u],[b,u],[b,v],[a,v]].map(([t,d])=>at(t,d).slice(0,2)),kind)
 for(const {a,b} of fences())panel(a,b,-6.42,-6.16,'fence')
 for(const {a,b,wall} of blocks(crosses))if(wall)panel(a,b,12.02,12.38,'wall')
 for(const {z,d,occupied,seed} of bays(crosses))if(occupied){
   const [x,t,a]=at(z,d)
   parked.push({p:[x,t],a:-a,v:0,parked:true,seed})
   solid(footprint([x,t,a],1.88,4.52),'parking')
 }
 for(const p of fountains)solid(footprint(at(...p),.46,.46),'fountain')
 const stop=at(parada,5.43)
 solid(footprint(offset(stop,.76,0),.14,4.22),'shelter')
 solid(footprint(offset(stop,.45,0),.51,3.54),'seat')
 for(const k of [-1,1])solid(footprint(offset(stop,-.76,k*1.94),.12,.12),'shelter')
 solid(footprint(at(...beachBar),4,5),'bar')
 solid(footprint(at(...lookout),2.95,2.52),'tower')
 solid(footprint(at(...kayaks),1.6,4.15),'boats')
 solid(footprint(piruli,3.65,3.65),'piruli')
 solid(Array.from({length:36},(_,i)=>[island[0]+6.35*Math.cos(i*Math.PI/18),island[1]+6.35*Math.sin(i*Math.PI/18)]),'island')
}
