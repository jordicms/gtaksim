import {diners} from './diners.js'
import {offset,footprint} from './ratlla.js'

// Axes along the houses, facing the public space. The approach from the
// street meets the garden at a right angle to the entrance of the chapel.
export const yard=[-821.15,-509.2,Math.PI-.097]
export const gate=[-836.81,-514.06,-Math.PI/2+.097]
export const path=[[16.18,3.32],[10.61,4.14],[6.2,4.71],[1.13,3.87],[0,2.1],[0,.09]]

// The long axis of each roof follows the service road. Its origin lies
// on the pump centre line, so the two clear lanes can be checked in both
// directions independently of the shop and of the width of the canopy.
export const stations=[
 {id:'montecasim-i',p:[-1076.92,-505.68,-Math.PI/2+.0447],bays:[-14.8,14.8],
   roof:[47.15,10.36,-2.36],apron:[-28,27,-6.84,5.63],markers:[[-21.74,4.72],[21.74,4.72]]},
 {id:'montecasim-ii',p:[-1098.82,-509.94,Math.PI/2+.0084],bays:[-6.02,6.02],
   roof:[20.32,14.48,-2.39],apron:[-21,23,-13.31,8.17],markers:[[-14.64,6.19]]},
 {id:'repsol',p:[-1096.78,922.87,Math.PI/2-.14699],bays:[-5.62,5.62],
   roof:[21.57,10.05,0],apron:[-18.93,16.35,-11.45,5.4],markers:[]}
]
export function clotPlan(map,obstacles){
 if(!map.roads?.some(r=>r.id===297971759))return
 const items=[]
 const {guests,join}=diners()
 const add=(p,type,x,z,w,d,a=0,data={})=>{
   const q=offset(p,x,z)
   q[2]+=a
   const item={p:q,type,w,d,...data}
   items.push(item)
   if(w>0)obstacles.push({p:footprint(q,w,d),clot:type})
   return item
 }
 for(const station of stations){
   const {id,p,bays,markers}=station
   const bp=id!=='repsol'
   for(const x of bays)add(p,'island',x,0,5.52,1.12,0,{bp,station:p})
   for(const [x,z] of markers)add(p,'price',x,z,1.42,.61,Math.PI/2)
   if(bp){
     const large=id==='montecasim-i'
     for(let j=-5;j<=5;j++)add(p,'post',j*(large?3.46:2.43),large?5.39:6.24,.17,.17)
     if(large){
       for(const k of [-1,1]){
         add(p,'wall',k*16.71,-8.79,13.4,.29)
         add(p,'cages',k*18.36,-7.95,4.72,1.1)
       }
     }
   }else{
     add(p,'wall',-1.42,-11.47,32.17,.29)
     add(p,'cages',8.52,-10.65,7,1.07)
     add(p,'sheds',-4.9,-10.07,8.1,2.43)
     add(p,'totem',29.6,2.45,2.7,.74,Math.PI/2)
     const shop=[-1102.6,899.7,Math.PI/2-.1022]
     for(const x of [1.61,3.01])add(shop,'box',x,.574,1.18,.55)
     for(const x of [-3.23,-2.36,-.77,1.22,2.83])add(shop,'post',x,1.28,.13,.13,0,{white:true})
   }
 }
 // Behind the kiosk the rock cut runs parallel to the service lane.
 add(stations[1].p,'cut',1.8,-18.54,57.12,6.1)
 add(stations[2].p,'field',2.52,-16.57,56.92,.17)
 // The white parking gate is separate from the open pedestrian one.
 for(const [x,w,type] of [[-12.31,7.84,'rail'],[-6.26,4.25,'rail'],[-2.63,2.99,'board'],
   [5.82,9.21,'screen'],[13.52,6.16,'screen'],[24.69,16.14,'hedge']])add(gate,type,x,0,w,.332)
 add(gate,'fig',2.18,.831,.96,.96)
 for(const x of [3.51,7.42,11.38,15.46])for(const z of [-.66,-8.25])add(gate,'beam',x,z,.185,.185)
 for(const x of [5.44,9.42,13.39])for(const z of [-2.28,-6.49])add(gate,'table',x,z,2.36,1.16)
 const side=[-825.6,-509.7,-Math.PI/2-Math.atan2(1.5,15.6)]
 for(let j=0;j<3;j++)add(side,'reed',1.951+j*3.83,.321,3.546,.543,0,{j})
 add(yard,'well',-3.54,4.55,1.57,1.45)
 add(yard,'bench',-7.91,2.73,2.11,.61)
 for(const [x,z] of [[-1.6,.47],[1.68,.5],[-5.34,.73],[-6.32,2.73],[-9.37,2.79],[4.05,.74]])
   add(yard,'pot',x,z,.475,.475)
 for(const x of [-9.2,-4.91,.54,5.82,10.78])add(yard,'box',x,16.75,3.46,.63)
 for(const x of [-9.17,-4.86,.48,5.72,10.64])for(const z of [9.44,13.38])
   add(yard,'table',x,z,2.36,1.16)
 for(const [x,z] of [[-14.67,6.87],[-14.43,12.78],[-14.9,17.41]])add(yard,'fig',x,z,.91,.91)
 for(const [j,{p}] of items.filter(t=>t.type==='table').entries()){
   if(j%4!==1)join('santa-rita',p,p,.463,.706,12.41,16.23,true,j%5===0?-1:0)
   if(j%3!==2)join('santa-rita',p,p,.463,.706,19.41,23.72,true)
 }
 // Reserve entire aprons, including both lanes between the pumps and
 // the road, from automatic plantings and cadastral garden fences.
 const reserved=(x,z)=>x> -850&&x< -802&&z> -533&&z< -479||
   x> -1118&&x< -1064&&z> -538&&z< -477||
   x> -1117&&x< -1087&&z>881&&z<948
 return {items,guests,reserved}
}
