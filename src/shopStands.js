import {maresFront} from './ratlla.js'
import {sites} from './lodgings.js'
import {arcadeStalls,ribaltaStalls,senillarStalls} from './arcades.js'
import {groundFoot} from './civic.js'
import {move,yaw,segment} from './geo.js'

// Surveying splits some straight shopfronts into slivers. Join those runs
// in the shop layout and rendering only, keeping the surveyed polygon intact
// for navigation. Each list gives the original corner indices to retain.
// At 9 and 101 the first vertex is in the middle of the shopfront.
// Shift the ring to its first corner before joining the short edges.
const startAtCorner=new Set([20071,20870,21464])
const runs=new Map([
 // La Masia. Preserve the two entrances underneath its rounded bays.
 [18183,[38,10,13,14,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,34,36,38]],
 // The school window, dental practice and entrances 2 and 4 are
 // continuous across the short cadastral segments below the balconies.
 [17433,[79,62,63,66,67,70,72]],
 [20858,[11,6,11]],[20870,[8,4,8]],
 // The paired premises at Desert 2 share a straight ground floor.
 // On the service lane the display wraps around the corner of the pool shop.
 [18377,[7,0,2]],[18372,[14,10,13]],[17892,[17,1,4]],
 // The chamfers bookend Aqua. Keep the two shared entrances and
 // the return of Inmogrupo. Across the street the bar is past the arch.
 [18227,[37,6,11,14,15,21,24,25,28]],[18880,[27,25,27]],
 [18829,[15,9,11]],[19706,[44,15,27]],
 // Retain the single portal between groups of windows at street level.
 [19624,[10,0,3]],[19726,[20,15,20]],[19734,[25,21,25]],[19749,[33,4,11]],
 [19776,[13,7,12]],[19817,[14,5,9]],[19850,[26,22,25]],[19859,[24,19,23]],[20523,[47,43,47]],
 // Clip the two chamfers as single edges and join both sides of
 // the school block. Keep all existing Castelló storefront indices.
 [17453,[21,3,5]],[17912,[21,6,13,18]],[17715,[10,1,8]],
 [17716,[40,6,20,21,22,23,24,25,26,27,40]],
 // The pizzeria at Barberà 12 and the workshop at Querol 27.
 [19890,[8,1,6]],[19573,[6,0,2]],
 // The fabric stall and the café along Castelló. Leave the actual
 // building rings in place for walking, distance checks and the map.
 [19107,[8,2,5]],[19002,[8,1,4]],
 // The two shutters and the inset portal of Bad Salzdetfurth 9B.
 [19964,[15,7,12]],[19966,[6,2,5]],
 [20688,[8,0,5]],[21365,[34,13,19,23,29,30]],[21430,[15,10,13]],[21672,[10,1,4]],[21865,[15,7,10]],
 [22632,[25,0,13]],
 [20071,[18,15,18]],[20582,[6,1,4]],[20597,[14,1,3]],[20679,[14,2,12]],
 [21278,[9,0,4]],[21387,[12,3,10]],[21464,[8,3,8]],[21980,[19,9,13,19]],
 [18382,[18,12,14]],[18383,[8,3,5]],[19869,[8,0,5]],[19873,[15,0,5]],
 [20859,[6,1,4]],[21203,[6,2,5]],[21244,[6,2,5]],[21248,[16,6,10]],[21258,[8,4,8]],
 [17712,[24,5,8,9,13,15,18,19,20,24]],[17750,[17,15,17]],[17760,[62,4,15]],
 [17819,[28,23,25]],[18970,[16,4,8]],[19743,[11,1,6]],[20745,[16,11,16]],[21858,[24,9,18]]
])
const patios=new Set([13073,13939,15241,15251,15252,15253,15254,16867,19148,21068,21994])
// Same facade above the ground-floor return, even where the strip is
// recorded as a separate single-storey footprint. The two balcony levels
// at the hotel must line up on the staircase and both wings.
const storeys=new Map([
 // The glass entrance links both levels of the offices behind it.
 [16871,[-1277.3,308.4,2]],
 // Raised plaster nave, side bays and the two connected houses.
 [771,[-804.7,-504.5,2]],[772,[-820.7,-496.5,2]],[773,[-826.5,-494,2]],
 [865,[-816.6,-494.2,2]],[777,[-823.1,-481.4,3]],
 [304,[-909.8,-588,2]],[310,[-913.1,-583.3,2]],
 [22672,[-982.3,-546.3,3]],[22673,[-966.3,-554.9,3]],[22675,[-982.1,-546.6,3]]
])
export function facadeBuilding(b,index){
 const height=storeys.get(index)
 if(height&&b?.p[0][0]===height[0]&&b.p[0][1]===height[1]&&b.levels!==height[2])
   b={...b,levels:height[2],h:height[2]*3+.5}
 if(patios.has(index)&&b){
   const p=groundFoot(b)
   if(index===15241&&p!==b.p)return {...b,p,levels:1,h:3.5}
   return p===b.p?b:{...b,p}
 }
 // The plan at Desert 2 records only the storefront. Five levels
 // of recessed balconies continue between its two projecting wings.
 if(index===18377&&b?.p[0][0]===-1032.6&&b.p[0][1]===209.2&&b.levels===1)
   b={...b,levels:6,h:19}
 const span=runs.get(index)
 if(!span||!b)return b
 const p=startAtCorner.has(index)?b.p.slice(1).concat([b.p[0]]):b.p
 const [count,first]=span
 if(p.length!==count)return b
 const next=p.slice(0,first+1)
 for(let i=2;i<span.length;i++){
   const from=span[i-1],to=span[i]
   const a=p[from],end=p[to%count]
   for(let j=from+1;j<to;j++)if(segment(...p[j],a,end).d>.14)return b
   if(to<count)next.push(end)
 }
 return {...b,p:next.concat(p.slice(span.at(-1)+1))}
}
export function shopMap(map){
 const buildings=map.buildings.slice()
 for(const bi of [...patios,...runs.keys(),...storeys.keys()])if(buildings[bi])buildings[bi]=facadeBuilding(buildings[bi],bi)
 return {...map,buildings}
}

// Low freestanding premises missing from the building extract. The local
// origin is the centre of the public counter. Sizes are artistic estimates.
export const counters={
 'jimena':[-67.36,-672.72,1.604,7.77,3.98],
 'jota-s':[-48.36,-665.85,-1.537,5.98,3.43],
 'kiosco-pizarro-playa':[-47.2,-879.16,-1.461,4.1,2.4],
 'gelats-villa-maria':[-47.76,-873.92,-1.461,4.07,2.48],
 'mares-benicassim':[maresFront[0],maresFront[1],Math.PI-maresFront[2],...maresFront.slice(3)],
 'gorilla-box-benicassim':[...sites.box.slice(0,2),Math.PI-sites.box[2],9,5.3],
 'columbretes':[172.99,2916.11,1.01154,5,4],
 'botavara':[-94.9,508.7,1.31,9.85,4.87],
 // The youth centre fills the missing piece of the row at Els Dolors 42–44.
 'la-maranya':[-1054.65,-153.25,2.319,7.36,8.35],
 'biblioteca-del-mar-heliopolis':[240.65,3044.18,-2.13055,6.6,4.6],
 'mas-dels-frares':[...sites.pistas.slice(0,2),Math.PI-sites.pistas[2],10.26,.36]
}
export const stalls=Object.entries(counters).map(([id,[x,z,a,w,d]])=>{
 const levels=id==='la-maranya'||id==='mares-benicassim'?2:1
 return {
   id,p:[[0,1],[0,-1],[-d,-1],[-d,1]].map(([v,k])=>move([x,z],a,v,k*w/2)),h:levels===2?6.5:3.47,levels
 }
}).concat(arcadeStalls,ribaltaStalls,senillarStalls,{
 // Missing front of Querol 33. The back meets the narrow volume in
 // the courtyard. Keep the two adjoining buildings and the road clear.
 id:'kilkenny-centro-de-ingles',levels:4,h:12.8,
 p:[[-866.29,124.1],[-868.23,143.48],[-860.14,144.07],[-858.24,124.75]]
},{
 // The pale bar wall continues the right wing of Kristal, between
 // the open tables and the pool. Leave the two exits unobstructed.
 id:'el-barko',levels:1,h:3.47,p:[[-806.879,884.302],[-797.661,885.372],[-797.292,882.214],[-806.51,881.139]]
})

// These signs belong to existing custom models, rather than a second
// building or an invented storefront on the next parcel.
export const terraceSigns={
 'villa-sofia':{p:[-56.06,-518.76],walk:[-52.49,-513.68],width:3.53},
 'terraza-voramar':{p:[3.04,-1692.61],walk:[1.09,-1686.16],width:5.82}
}

// The same offsets place both the furniture and its solid outline. A
// table runs along the wall, leaving a through path on the pavement.
// The curbside rows have a pedestrian passage behind the chairs.
const atCurb={'nou-casino':2.65,koppo:2.55,kofu:2.02,'el-raconet':2.46,'cafe-rebeca':2.35,'la-corretgera':2.61}
export const steppedSeats=id=>id==='nou-casino'||id==='el-raconet'||id==='cafe-rebeca'||id==='la-corretgera'
export const seatingDepth=id=>atCurb[id]??.805
export const seatingWidth=1.69
export function tablePoints(map,row,u){
 const [bi,i,side]=row.wall
 const {p}=facadeBuilding(map.buildings[bi],bi)||stalls[bi-map.buildings.length]
 const a=p[i],end=p[(i+1)%p.length]
 const a0=yaw(a,end)
 const corner=(k,s)=>move(row.p,a0,side*(u+k*seatingWidth/2),side*(seatingDepth(row.id)+s*.354))
 return [corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1)]
}
export function tables(map,items){
 return items.flatMap(row=>row.tables?.map(u=>({p:tablePoints(map,row,u)}))||[])
}
