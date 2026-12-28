import {offset,footprint} from './ratlla.js'

// Axes of the straight section between the two crossings and of the
// pavement opposite the front door on Carles Salvador.
export const evian=[-852.35,331.65,Math.atan2(4.7,53.7)]
export const salvador=[-869.1,389.15,Math.atan2(11.1,13.8)]
export const stalls=[-19.6,-12.91,-6.22,.47,7.16,13.85,20.54]
export const waterEdge=[[-805.18,323.79],[-803.32,347.98],[-804.06,355.18],[-808.75,362.68],
 [-848.06,387.11],[-865.39,400.03],[-874.89,409.22]]
export const promenade=[[-808.5,322.4],[-805.7,343.2],[-807.2,353.7],[-813.6,362.7],
 [-822.3,367.1],[-835.3,373.2],[-858.6,387.2],[-873.2,399.2]]

// Use the four real tangents between the zebra crossings. A straight
// run of bays would cross the centre of Carles Salvador on both bends.
export const carles=[[-876,394.7],[-862.2,383.6],[-851.5,376.7],[-837.2,369.4],[-823.2,362.8]]
export const byBlock=carles.slice(1).map(([x,z],i)=>{
 const [u,v]=carles[i]
 return {start:[u,v,Math.atan2(v-z,x-u)],length:Math.hypot(x-u,z-v)}
})
export const spaces=[[0,5.193],[1,6.261],[2,4.59],[2,11.31],[3,4.23],[3,10.987]]
export const crossingBay=(i,x)=>offset(byBlock[i].start,x,-3.315)

export function torresPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===374568960))return
 const items=[]
 function put(type,p,w,d,j){
   const box={p:footprint(p,w,d),torres:type}
   if(type==='car')box.parked=true
   obstacles.push(box)
   if(type!=='car')items.push({type,p,w,d,j})
 }
 function vehicle(p,seed,j){
   parked.push({p:p.slice(0,2),a:-Math.PI/2-p[2],seed,v:0,parked:true,torres:true})
   put('car',p,4.29,1.88,j)
 }
 for(const s of [-1,1]){
   // Break up the bays at garage doors. Nobody parks in the display of
   // rental bikes, the zebra or the right turn towards the promenade.
   for(const [j,x] of stalls.entries()){
     if(s>0?![0,4,5].includes(j):![0,1,3,4].includes(j))continue
     const p=offset(evian,x,3.349*s)
     const seed=(j*31+(s>0?16:51))%97/97
     vehicle(p,seed,j)
   }
   for(const x of s<0?[-22.84,-7.98,9.25]:[-21.08,-7.71,7.07,21.13]){
     const p=offset(evian,x,4.996*s)
     put('tree',p,.414,.416,Math.round(34+x*4))
   }
   const pole=offset(evian,s<0?-15.272:4.126,s*4.881)
   pole[2]+=s<0?0:Math.PI
   put('lamp',pole,.212,.211)
 }
 for(let j=0;j<3;j++)
   put('rental',offset(evian,13.561+j*2.52,-5.537),2.2,1.82,j)

 // Benches on both of the cut corners, two trees and the container bank.
 put('bench',[-821.14,333.116,.712],1.921,.661)
 put('bin',[-820.11,331.825,.712],.389,.39)
 put('tree',[-824.81,334.892,.696],.432,.421,1)
 put('tree',[-817.45,337.828,.1],.482,.487,4)
 put('lamp',[-816.883,342.16,Math.PI/2],.199,.204)
 for(let j=0;j<3;j++)put('container',[-814.31-j*.129,341.83-j*1.651,1.644],1.427,1.166,j)
 put('bench',[-820.111,355.731,2.573],1.919,.621)
 put('bin',[-821.55,356.793,2.573],.387,.391)
 put('tree',[-818.06,353.104,.539],.491,.492,2)
 put('lamp',[-824.927,357.538,.412],.214,.211)
 put('tree',[-837.236,364.429,.46],.413,.42,8)
 put('tree',offset(salvador,.815,-4.997),.431,.442,11)
 // La farola del principio está en el bordillo del paseo y mira a la calzada.
 const farola=offset(salvador,.9,3.05)
 farola[2]+=Math.PI
 put('lamp',farola,.214,.213)
 for(const [j,[i,x]] of spaces.entries())vehicle(crossingBay(i,x),[.14,.55,.18,.61,.29,.45][j],j)

 // The cycle of trees and shaded benches starts again at the crossing.
 // The moving pedestrian line stays between the tree pits and the rail.
 for(const [i,lateral,kind,along] of [
   [1,1.176,'sapling',5.39],[1,1.16,'globe',13.79],[2,1.68,'sapling',5.458],
   [3,2.371,'bench',5.206],[3,2.324,'bin',6.781],[3,2.347,'globe',2.37],
   [4,1.732,'tree',4.938],[5,1.873,'sapling',4.829],[5,2.526,'bench',9.317],
   [5,2.856,'globe',11.149],[6,2.75,'tree',4.527],[6,3.567,'globe',8.974],
   [6,3.227,'bench',12.548],[6,3.214,'bin',14.133],[6,2.78,'sapling',16.787],
   [6,3.77,'globe',22.37],[6,3.102,'tree',25.29],[7,4.061,'bench',4.685],
   [7,3.933,'globe',7.058],[7,3.58,'sapling',11.61],[7,3.19,'tree',16.35]
 ]){
   const [x,z]=promenade[i-1],[u,v]=promenade[i]
   const a=Math.atan2(z-v,u-x)
   const p=offset([x,z,a],along,-lateral)
   const w=kind==='bench'?1.926:kind==='globe'?.198:kind==='bin'?.393:.471
   put(kind,p,w,kind==='bench'?.67:w,i+Math.round(along))
 }
 // Segunda hilera de árboles jóvenes, junto al bordillo del paseo.
 for(const [i,s] of [[0,5.9],[1,4.6],[2,2.6],[2,12.4],[3,7.4]]){
   const {start}=byBlock[i]
   put('sapling',offset(start,s,3.35),.471,.471,i+Math.round(s))
 }
 // Keep every segment of the balustrade on the channel side of the
 // footpath, including the two changes of direction at the benches.
 for(let j=1;j<waterEdge.length;j++){
   const [x,z]=waterEdge[j-1],[u,v]=waterEdge[j]
   const a=Math.atan2(z-v,u-x),n=Math.ceil(Math.hypot(u-x,v-z)/3.35)
   const w=Math.hypot(u-x,v-z)/n
   for(let k=0;k<n;k++)put('rail',offset([x,z,a],(k+.5)*w,0),w,.26,k)
 }
 const reserved=(x,z)=>x> -892&&x< -817&&z>315&&z<345||
   x> -837&&x< -801&&z>322&&z<373||x> -889&&x< -823&&z>360&&z<399
 return {items,reserved}
}
