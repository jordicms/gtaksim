import {buildingIndex,clamp,lineX,segment} from './geo.js'
import {footprint,localPoint,offset} from './ratlla.js'
import {medidoDSur} from './parcelasD/sur/ferrandis.js'
import {avenidaECentro} from './parcelasE/centro/avenida.js'
import {vallaVista} from './singulares/ferrandis.js'
import {correCoche} from './viario/corridos.js'

export const start=1045,end=2805.5
export const eurosolTower=[1919,66]
export const beds=[[2055,-5.22],[2059,-7.65],[2061,-4.88]],palmeralTree=[2057.8,-5.765]
const roads=[23995838,499525338,499525339,586081225,55378185]
const guide=[[-134.1,start],[-218.5,1862.3],[-217.3,1891.9],[-171.2,2072.5],[-29.1,2604.6],[-8.3,2661.8],[37.2,2751.6],[71.3,end]]
export const onAvenue=(id,a,b)=>roads.includes(id)&&Math.min(a[1],b[1])>=1039.3&&Math.max(a[1],b[1])<=end
export const inTerrers=(x,z)=>z>=start&&z<end&&Math.abs(lineX(guide,z)-x)<16
export const acrossAvenue=(x,z,a)=>inTerrers(x,z)&&Math.abs(a)<.6&&Math.abs(lineX(guide,z)-x)<4
export const walkway=r=>r.walk&&r.kind!=='cycleway'&&(
  r.surface==='wood'&&r.p[0][1]>890&&r.p[0][1]<2120&&r.p[0][0]>-195||
  [24767320,34439077,128382765,150238441,169409391,562037933,586081047,
    620383778,1585525378,1585525385].includes(r.id))
// The wooden paths bend around two existing buildings. These short
// corrections keep their centre line off the corners of the footprints.
function boardwalk(r){
 // The shoreline in the compact game map is smoothed. Keep both short
 // spurs landward of the water limit even at the outside plank.
 if(r.id===1551509156)return [[-70.9,1555.3],r.p[1]]
 if(r.id===1585525378)return [...r.p.slice(0,-1),[-116.3,1887.36]]
 if(r.id===34437780)return [...r.p.slice(0,5),[-162.7,1786],[-163.1,1780],...r.p.slice(6)]
 if(r.id===128382770)return [...r.p.slice(0,3),[-156.3,2034],[-158.1,2018],[-168.1,1962],...r.p.slice(3)]
 return r.p
}
export const atStop=t=>Math.max(0,Math.min(1,(18-Math.abs(t-2460))/10),
   Math.min(1,(16-Math.abs(t-2775))/9))
export const transition=t=>clamp((t-2026)/16,0,1)
const narrow=t=>Math.max(0,Math.min(1,(24-Math.abs(t-2456))/9),
   Math.min(.84,(17-Math.abs(t-2760))/10),Math.min(.55,(12-Math.abs(t-2407))/6))
export const inland=t=>-5.62+transition(t)*1.47+narrow(t)*1.71
export const inlandWalk=t=>inland(t)-.8+1.6*clamp((11-Math.abs(t-2058))/6,0,1)
export const margin=t=>3.29-transition(t)*1.03+atStop(t)*1.91
export const seaEdge=t=>t<1519?7.53:t<1618?16.1:t<1858?7.54:t<2036?8.74:t<2074?6.78:t<2138?9.66:12.22
export const approaches=[1165,1219,1389,1530,1614,1698,1881,1955,2079,2135]
export const turnoffs=[[1167.7,4.7],[1219.8,4.34],[1266.7,4.46],[1314.6,4.25],[1381.2,4.33],
  [1449.2,4.35],[1517.6,4.4],[1588,5.3],[1849,18],[1944.5,5.64],[2053,23],
  [2239,5.68],[2419.9,5.9],[2474.1,4.73],[2603,5.22],[2674,16.9]]
export const junction=(t,pad=0)=>turnoffs.some(([z,w])=>Math.abs(t-z)<w+pad)
const openings=(t,side)=>side<0?junction(t,1.52)||t>1911&&t<1940||t>2214&&t<2263||Math.abs(t-2566)<2.57:
  t>1517&&t<1619||t>1858||approaches.some(z=>Math.abs(z-t)<4.4)
const nearest=(links,x,z,r)=>links.some(([a,b,w])=>Math.min(a[1],b[1])-r-w<z&&Math.max(a[1],b[1])+r+w>z&&segment(x,z,a,b).d<r+w)
export function lineOfAvenue(map){
 const axis=map.roads.filter(r=>roads.includes(r.id)).flatMap(r=>r.p)
   .sort((a,b)=>a[1]-b[1]).filter((p,i,l)=>!i||p[1]!==l[i-1][1])
 const x=t=>lineX(axis,t)
 return (t,d=0)=>{
   // The previous residential strip ends on a row of constant Z.
   const a=Math.atan2(x(t+6)-x(t-6),12)*clamp((t-start)/7,0,1)
   return [x(t)+d*Math.cos(a),t-d*Math.sin(a),a]
 }
}
export function terrersPlan(map,obstacles=[],parked=[]){
 const at=lineOfAvenue(map)
 // Cycleway offsets and street furniture come from the same extract as
 // the road instead of replicating the line in a second coordinate system.
 const offsets=map.roads.find(r=>r.id===95948733).p
   .filter(([,z])=>z>1045&&z<2799).map(([x,z])=>localPoint(at,x,z).reverse()).sort((a,b)=>a[1]-b[1])
 offsets.unshift([4.45,start])
 offsets.push([3.54,end])
 const cycle=t=>lineX(offsets,t)
 const marks=map.crossings.filter(p=>acrossAvenue(...p)).sort((a,b)=>a[1]-b[1]).map(([x,z])=>{
   const one=z>2036
   return {z,p:[x,z],a:-at(z)[2],coast:true,dual:!one,from:-inland(z)+.76,
     far:cycle(z)+1.85,enter:inland(z)+.12,leave:cycle(z)+.96}
 })
 const features=map.features.filter(([k,[x,z]])=>inTerrers(x,z)&&
   ['bus_stop','drinking_water','bench','tree'].includes(k))
   .map(([kind,p])=>{const [z,d]=localPoint(at,...p);return {kind,z,d,p}})
 const other=[],paths=[],fences=[],bays=[],walls=[],rails=[],posts=[]
 const buildings=buildingIndex(map.buildings.filter(b=>b.p.some(([x,z])=>
   x> -267&&x<137&&z>878&&z<2845)))
 for(const r of map.roads){
   if(roads.includes(r.id)||r.walk&&!walkway(r))continue
   const list=r.walk?paths:other
   const points=r.walk?boardwalk(r):r.p
   for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i]
     if(Math.min(a[1],b[1])<2814&&Math.max(a[1],b[1])>880&&Math.max(a[0],b[0])>-260)
       list.push([a,b,r.w/2,r])
   }
 }
 const add=(p,kind)=>obstacles.push({p,terrers:kind,parked:kind==='parking'})
 const panel=(a,b,d,w,kind)=>add([[a,d-w],[b,d-w],[b,d+w],[a,d+w]].map(([t,u])=>at(t,u).slice(0,2)),kind)
 for(const side of [-1,1])for(let a=start,j=0;a<end;a+=2.72,j++){
   const b=Math.min(a+2.72,end),z=(a+b)*.5
   if(side<0&&(z>1618&&z<1659||z>1880&&z<1941||z>1949&&z<2049||z>2240&&z<2275||z>2335&&z<2363||z>2443&&z<2459||z>2486&&z<2507||z>2530&&z<2563||z>2730&&z<2754||z>2764&&z<2779||z>2786&&z<2807))continue
   if(side>0&&z>1823&&z<1849)continue
   if(medidoDSur(side,z)||avenidaECentro(map,side,z))continue
   if(openings(z,side)||j%13===5||j%13===6)continue
   const d=side>0?7.48:z<2036?-7.46:-6.14
   const [x,t]=at(z,d)
   if(buildings(x,t,.9)||nearest(other,x,t,1.77)||nearest(paths,x,t,1.81))continue
   const type=z<1175?'white':z<1350?'hedge':z<1524?'slats':z<1875?'stone':
    z>2550&&z<2650?'brick':j%63<18?'bars':j%63<42?'white':'slats'
   fences.push({a,b,z,d,side,type,vista:vallaVista(side,z)})
   panel(a,b,d,.132,'enclosure')
 }
 // Delante del 120 hay un zigzag amarillo de no aparcar.
 for(let z=1052,i=0;z<end-7;i++,z+=z<2073?6.51:6.14){
   if(junction(z,3.8)||marks.some(m=>Math.abs(m.z-z)<5.51)||narrow(z)||
      z>1564&&z<1588||
      z>1820&&z<1906||z>2413&&z<2495||features.some(f=>f.d<0&&Math.abs(z-f.z)<5.14))continue
   const d=z<2036?-4.46:-3.19,p=at(z,d)
   if(buildings(p[0],p[1],2.42)||nearest(other,p[0],p[1],2.99))continue
   const occupied=i%4===0||i%5===1,seed=((i*43+11)%113)/113
   bays.push({z,d,occupied})
   if(!occupied)continue
   const q=at(z-correCoche(...p.slice(0,2),1),d) // la calle cuenta los metros al revés
   parked.push({p:q.slice(0,2),a:-q[2]+(z<2036?Math.PI:0),v:0,parked:true,seed})
   add(footprint(q,1.88,4.52),'parking')
 }
 for(let a=2138;a<end;a+=1.67){
   const b=Math.min(a+1.67,end),z=(a+b)*.5
   if(marks.some(m=>Math.abs(m.z-z)<2.78)||Math.abs(z-2678)<4)continue
   walls.push({a,b,z})
   panel(a,b,12.05,.188,'wall')
 }
 for(const p of features){
   if(p.kind==='drinking_water')add(footprint(at(p.z,p.d),.38,.38),'water')
   if(p.kind!=='bus_stop')continue
   p.shelter=p.z<1300||p.z>2410||p.z>2000&&p.z<2020
   if(p.shelter){
     const arch=p.z>2410,side=Math.sign(p.d)
     p.back=side<0?-7.34:p.d+(arch?.76:.56)
     p.origin=at(p.z,p.back)
     if(side<0)p.origin[2]+=Math.PI
     const panel=(d,t,w,l)=>footprint(offset(p.origin,d,t),w,l)
     add(panel(0,0,.13,arch?4.1:3.72),'shelter')
     add(panel(arch?-.34:-.19,0,arch?.49:.35,3.42),'seat')
     if(arch)for(const k of [-1,1])add(panel(-1.52,k*1.94,.12,.12),'shelter')
   }
 }
 // Keep access to the boardwalk, including the two ends of the upper terrace.
 for(const [a,b] of [[1521,1530.6],[1536.1,1550.9],[1556,1573],[1578,1592],[1598,1611.8]]){
   panel(a,b,15.98,.075,'rail')
   rails.push([a,b])
 }
 for(const z of [1527,1530.3,1536.4,1539.7,1543])for(const d of [9.18,15.01]){
   posts.push([z,d])
   add(footprint(at(z,d),.27,.27),'pergola')
 }
 add(footprint(at(1557.5,9.37),1.53,1.71),'booth')
 const tower=at(...eurosolTower)
 add(footprint(tower,2.58,2.19),'tower')
 add(footprint(offset(tower,-2.14,0),1.86,.94),'stairs')
 for(const [z,d] of [...beds,palmeralTree])
   add(footprint(at(z,d),1.38,1.38),'planter')
 const footway=t=>{
   const offset=cycle(t)+1.65
   return offset+clamp((t-2101)/28,0,1)*Math.max(8.25-offset,.52)
 }
 const deck=(x,z)=>{
   for(const [a,b,w,road] of paths){
     if(z<Math.min(a[1],b[1])-w||z>Math.max(a[1],b[1])+w)continue
     if(segment(x,z,a,b).d<w)return road.surface==='wood'?.074:.041
   }
   return 0
 }
 const paved=(x,z)=>{
   const [t,d]=localPoint(at,x,z)
   if(t<start||t>end)return 0
   if(d<inland(t)&&d>inland(t)-1.9&&!junction(t))
     return d>inland(t)-.9&&marks.some(m=>Math.abs(t-m.z)<1.9)?.037:.115
   if(d>cycle(t)+1.11&&d<seaEdge(t))return .124
   if(t>2074&&d>margin(t)&&d<cycle(t)+1.11)return .099
   return 0
 }
 const nearPath=(x,z,r)=>nearest(paths,x,z,r)
 const rows=[start,end,1519,1618,1858,2026,2036,2042,2074,2138,...offsets.map(p=>p[1])]
 for(let t=start;t<end;t+=2)rows.push(t)
 for(const dir of [-1,1]){
   for(const [z,r] of turnoffs)rows.push(z+dir*r)
   for(const {z} of marks)rows.push(z+dir*1.9)
 }
 const cuts=[...new Set(rows)].sort((a,b)=>a-b)
 return {at,cycle,marks,features,offsets,bays,fences,paths,walls,rails,posts,
   cuts,footway,paved,buildings,nearPath,deck}
}
