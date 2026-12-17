import {clamp} from './geo.js'
import {edgeMark} from './rowHomes.js'
import {offset} from './ratlla.js'

// A shared elevation belongs to a run, not to an arbitrary nearby
// building. Main body, checksum including its annexes, then the attached
// porches and projecting bays. All frames face the road (+z).
export const porchRows=[
 {site:'turina',road:24870548,frame:[260.1,4004.52,-3.073],homes:[
   [7857,3815103928,7856],
   [7852,3131309137,7853],
   [7849,1606199190,7850],
   [7846,3219115917,7845,7847],
   [7842,2847030698,7843],
   [7839,2542077422,7840],
   [7836,3487053344,7837],
   [7833,239451260,7834],
   [7830,2598057842,7831],
   [7827,4186879031,7828],
   [7824,503413826,7825],
   [7821,672197211,7822],
   [7818,3331918814,7819],
   [7815,4212928994,7816],
   [7812,3394495588,7813],
   [7809,2251979601,7810]
 ]},
 {site:'machado',road:24748296,frame:[-294.115,3338.93,2.959],homes:[
   [8667,2722610522,8666,8668],
   [8662,1353095429,8664,8665,8663],
   [8659,1609326060,8660],
   [8656,1741296038,8657,8658],
   [8652,3245581812,8653],
   [8650,1817648567,8649,8651],
   [8647,3179772307,8646,8648],
   [8643,1795811421,8644],
   [8640,585399649,8639],
   [8636,3673708517,8635,8637],
   [8633,4020086903,8632,8634],
   [8628,4061344115,8626,8629,8630]
 ]},
 {site:'cajal',road:24038317,frame:[-169.86,3163.09,-1.776],homes:[
   [10740,308827539,10738],
   [10735,751013450,10734],
   [10732,1499584077,10730],
   [10729,777142320,10728],
   [10726,2175138079,10724],
   [10723,714268748,10722],
   [10720,2291259003,10718],
   [10717,1808993255,10716],
   [10737,2015381341,10736]
 ]},
 {site:'ferro',road:24036748,frame:[-907.885,2165.555,-1.821],homes:[
   [12920,2796537890,12919,12926,12921],
   [12913,2388703524,12917,12911,12915],
   [12900,917983510,12899,12906,12901],
   [12893,3241373865,12897,12892,12895],
   [12880,1741343006,12879,12887,12881],
   [12875,2374397788,12877,12874,12876]
 ]}
]

function check(home,buildings){
 let key=5381
 for(const i of [home[0],...home.slice(2)]){
   const b=buildings[i]
   if(!b)return -1
   for(let j=0;j<b.p.length;j++)key=(Math.imul(key,33)^edgeMark(b,j))>>>0
 }
 return key
}

export function porchCatalog(map){
 const homes=new Map()
 const roads=new Set(map.roads?.map(r=>r.id))
 for(const row of porchRows){
   const {site,frame,homes:group,road}=row
   if(!roads.has(road)||group.some(h=>check(h,map.buildings)!==h[1]))continue
   for(const [order,[index,,...parts]] of group.entries()){
     const mirror=order%2?1:-1
     homes.set(index,{index,site,frame,order,mirror,road,parts})
   }
 }
 return homes
}

// These ends of terraces would be lost by a rectangular fit. The first
// corner actually opens onto Machado, the second has a garage against
// the pavement and the last leaves the neighbouring swimming pool clear.
const ends=[
 [8667,3570,-60.16,-47.29,0,6.31],
 [8633,3560,47.06,57.43,.21,5.29],
 [8628,3559,63.47,71.5,.14,5.24],
 [12875,4152,32.13,42.22,0,7.05]
]
export function porchPlots(map){
 const homes=porchCatalog(map),plots=[]
 for(const [index,plot,l,r,v,run] of ends){
   const home=homes.get(index)
   if(!home)continue
   const {road,frame}=home
   const p=u=>offset(frame,u,v).slice(0,2)
   plots.push({index,uid:edgeMark(map.buildings[index],0),plot,a:p(l),b:p(r),run,range:r-l,inset:.37,road})
 }
 return plots
}

// The garden at the western end of Machado turns onto Sant Joan de
// Moró. Keep that street's original access instead of adding a second
// owner to the row or letting the hedge stop in mid-plot.
export function cornerWall(t){
 const road=586081224
 const [x,z]=t.left
 const [u,v]=offset(t.home.frame,-62.028,-19.105)
 const length=Math.hypot(u-x,v-z)
 const p=[(x+u)*.5,(z+v)*.5,-Math.atan2(z-v,x-u)]
 const point=(a,b)=>offset(p,a,b).slice(0,2)
 const gate=-length*.21
 const fence=[point(-length/2,-.153),point(length/2,-.153),point(length/2,.153),point(-length/2,.153)]
 const plot=[point(-length/2,-2.631),point(length/2,-2.631),point(length/2,0),point(-length/2,0)]
 return {p,road,point,w:length,gate,width:1.381,fence,plot}
}

// Place each gate on the side of its own drive. The two middle plots
// of a pair share a pier. On the end plots the planted strip is wider.
export function porchGate(home,w){
 const {site,mirror:s}=home
 const width=site==='cajal'?2.31:site==='turina'?2.85:site==='ferro'?3.19:3.06
 const margin=site==='cajal'?.57:site==='turina'?.79:.74
 return [s*Math.max(0,(w-width)*.5-margin),clamp(width,1.12,w-1.19)]
}

// The narrow unit at Ramón y Cajal and its attached bay alternate
// roles across the pair. Both projections are actual cadastral edges.
function cajalBay(home,buildings,garage){
 const main=(home.mirror<0)===garage
 const b=buildings[main?home.index:home.parts[0]]
 const j=main?3:1
 const a=b.p[j+1],c=b.p[j]
 const center=a.map((v,k)=>(v+c[k])/2)
 const w=Math.hypot(c[0]-a[0],c[1]-a[1])
 const frame=[...center,-Math.atan2(c[1]-a[1],c[0]-a[0])]
 return {frame,datum:b.p[0],w}
}

export function approach(t,home,buildings){
 const entry=cajalBay(home,buildings,false)
 const garage=cajalBay(home,buildings,true)
 const w=garage.w*.5-.101,g=t.width*.5-.177
 const foot=(s,v)=>offset(garage.frame,s*w,v).slice(0,2)
 const head=(s,v)=>t.point(t.gate+s*g,v)
 // Subtract only the inside of the drive. The paving runs under the
 // door and extends under each of the two retaining walls.
 const plans=[[foot(-1,-.101),foot(1,-.101),head(1,-.325),head(-1,-.325)]]
 return {entry,garage,plans,foot,head}
}

export function rampGate(home,buildings,from,x,z){
 const {frame:[a,b]}=cajalBay(home,buildings,true)
 return (a-from[0])*x+(b-from[1])*z
}
