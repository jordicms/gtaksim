import {counters} from './shopStands.js'
import {dist,lineX,segment,move} from './geo.js'
import {footprint} from './ratlla.js'

// OSM boardwalk 34437785 joins La Corte at z=405 and the upper end of
// the Els Terrers promenade at 889.6. The southern boards are drawn by
// boardwalks.js and retain the same height when crossing the join.
const main=34437785
const branches=[1551509159,145788270,1551509158,228076081,228076086,1585525372,
 169409390,24767325,145788267,24767324,145788265,228076079,1551509157]
export const schoolPath=(id,a,b)=>branches.includes(id)||id===main&&Math.min(a[1],b[1])>=405
function path(r){
 if(r.id===main){
   // The municipal and cadastral outlines overlap at two projecting
   // galleries. Ease the boards seaward while keeping all access points.
   return r.p.filter(([,z])=>z>=405).reverse().flatMap(([x,z])=>{
     if(z===691.7)return [[-115,673],[-112.8,687],[-111.6,699],[-112,710]]
     if(z===833.7)return [[-97.2,811],[-94.7,820],[-93.1,826],[-93.3,829.8],[x,z]]
     return [[x,z]]
   })
 }
 // A 1.2 m gap between two gardens at z=787 requires a short pinch point.
 if(r.id===24767325)return [r.p[0],[-134,787.21],[-132.1,787.64],[-124.2,787.58],[-121.2,786],r.p.at(-1)]
 return r.p
}
export function schoolPlan(map,obstacles=[]){
 const paths=map.roads.filter(r=>r.id===main||branches.includes(r.id)).map(r=>({
   id:r.id,p:path(r),w:r.id===main?4.6:r.id===24767325?1.12:r.w,
   wood:r.surface==='wood'||r.kind==='steps'
 }))
 const board=paths.find(r=>r.id===main)
 if(!board)return
 const outline=[...board.p,...map.roads.find(r=>r.id===1585525384).p.slice(0,-1).reverse(),
   ...map.roads.find(r=>r.id===1585525383).p.filter(([,z])=>z>897.4&&z<=1045).reverse()]
 const strips=paths.flatMap(t=>t.p.slice(1).map((b,i)=>[t.p[i],b,t.w*.5,t.wood]))
 const near=([x,z],extra=0)=>strips.find(([a,b,r])=>z>=Math.min(a[1],b[1])-r-extra&&z<=Math.max(a[1],b[1])+r+extra&&
   segment(x,z,a,b).d<r+extra)
 function pavement(x,z){
   if(x< -176||x> -62||z<403||z>892)return 0
   if(z>497&&z<518&&x> -98&&x< -81){
     for(const [u,v,a] of parasols){
       const du=x-u,dv=z-v
       if(Math.abs(du*Math.cos(a)-dv*Math.sin(a))<1.905&&Math.abs(du*Math.sin(a)+dv*Math.cos(a))<1.96)return .086
     }
   }
   const span=near([x,z])
   return span?span[3]?.074:.043:0
 }
 const boats=[]
 // Small sailing-school dinghies and catamarans on the sand. The rows
 // leave a broad path to the water at Botavara and the landing ramp.
 for(const [x,z,count,a] of [[-89,553,8,.27],[-76,567,8,.27],[-61,578,7,.27],[-48,586,5,.27]]){
   for(let j=0;j<count;j++){
     const p=[x+(j-(count-1)*.5)*3.61,z-(j-(count-1)*.5)*.995,a]
     if(near(p,3.8)||lineX(map.shore,p[1])<p[0]+12)continue
     boats.push(p)
     obstacles.push({p:footprint(p,2.13,4.76),sail:true})
   }
 }
 const [x,z,a]=counters.botavara,parasols=[]
 for(const k of [-1,1])for(const d of [4,7.935]){
   const origin=[...move([x,z],a,d,k*3.93),-a]
   parasols.push(origin)
   obstacles.push({p:footprint(origin,2.38,2.38),parasol:true})
 }
 return {paths,outline,near,pavement,boats,parasols}
}
