import {diners} from './diners.js'
import {footprint,offset} from './ratlla.js'

// Both doors of 41 face the same courtyard. The café faces the street,
// the pool entrance turns through a right angle to the brick frontage.
export const poolDoor=[-655.9,-74.8,Math.PI/2+Math.atan2(.4,4.4)]
export const cafeDoor=[-647.995,-69.94,Math.PI+Math.atan2(.32,3.19)]
export const sportsDoor=[-724.4,-69.6,Math.PI+Math.atan2(1.4,16)]
export const deck=[-623.51,-63.27,.082]
export const playArea=[-606.11,-71.24,.082]
export const parking=[-762.92,-52.54,.0857]
export const spaces=8,pitch=2.491
const half=Math.PI/2
const shade=[-671.89,-81.55,-.051]
export function aquaticPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===297971729))return
 const items=[]
 const {guests,join}=diners()
 const add=(p,type,x,z,w,d,a=0,data={})=>{
   const q=offset(p,x,z)
   q[2]+=a
   const item={type,p:q,w,d,...data}
   items.push(item)
   obstacles.push({p:footprint(q,w,d),aquatic:type})
   return item
 }
 const between=(type,[x,z],[u,v],d=.138)=>{
   add([(x+u)/2,(z+v)/2,Math.atan2(z-v,u-x)],type,0,0,Math.hypot(u-x,v-z),d)
 }
 // Four columns under the silver visor occupy the former solid
 // trapezoid. A bicycle can pass on each side of the door line.
 for(const x of [-9.43,-4.71,4.71,9.43])add(sportsDoor,'column',x,3.95,.208,.208)
 for(const x of [-13.12,12.96])add(sportsDoor,'rack',x,3.08,2.38,1.81)
 for(const x of [-10.93,10.94])add(sportsDoor,'bin',x,1.48,.503,.503)
 for(const x of [-25.62,-17.69,16.84])add(sportsDoor,'bench',x,1.121,2.21,.638)
 for(const z of [-71.5,-68,-64.5,-61,-57.5]){
   const x=-680.7+.08054*(z+74.5)
   for(const k of [-1,1])add([x,z,-half+.08036],'rail',0,k*2.591,3.498,.131)
 }
 for(const [x,z] of [[-687.34,-74.34],[-674.96,-74.94]])add([x,z,0],'cypress',0,0,.561,.573)
 // North boundary. The short rail at the street preserves two open
 // reaches, the public entrance and the walk to the outside tables.
 between('fence',[-677.45,-74.68],[-678.09,-74.62])
 between('fence',[-683.51,-74.32],[-684.88,-74.21])
 between('hedge',[-656.21,-79.82],[-653.51,-79.69],.53)
 between('hedge',[-648.67,-79.45],[-634.54,-78.79],.53)
 between('hedge',[-631.73,-78.65],[-594.3,-76.75],.53)
 between('hedge',[-594.3,-76.75],[-591.42,-44.47],.53)
 add([-624.29,-75.87,-.051],'cabinet',0,0,4.16,2.13)
 // The rack on the public walk belongs to viario. The two inside the
 // gate still belong to the sports centre.
 for(const x of [-1.31,1.36])add(cafeDoor,'post',x,2.38,.098,.098)
 for(const [x,z] of [[-653.873,-71.831],[-651.312,-72.182]])add([x,z,.09],'palm',0,0,.836,.836)
 for(const x of [-70.51,-59.86,-48.42,-35.92,-25.1,-13.6,-5.58,1.37,14.14,41.45,60.29,70.6])
   // The tree pit is flush. Only the trunk blocks the walk.
   add(shade,'plane',x,-.76,.37,.37)
 for(const x of [-64.96,-41.85,-19.77,3.57,16.12,33.6,53.79,73.64])
   add(shade,'lamp',x,-.71,.168,.168)

 // The sunny terrace looks through glass at the courts. The two
 // aisles meet the opening in the timber fence around the play area.
 add(deck,'plane',-.4,1.82,1.21,1.21)
 add(deck,'plane',4.34,-8.22,1.11,1.11)
 for(const [i,[x,z]] of [[-5.64,-2.61],[-2.83,-2.61],[.11,-2.61],[3.64,-2.61],
   [-5.64,.211],[-3.31,3.42],[3.64,.211],[3.64,3.42]].entries()){
   const {p}=add(deck,'table',x,z,1.689,.834,i===4?half:0,{i})
   join('cafeteria-piscina',p,p,.449,.573,i%3===0?8.23:10.12,15.72,true,i%4===0?-1:0)
   if(i%3!==1)join('cafeteria-piscina',p,p,.449,.573,17.33,21.86,true)
 }
 for(const [x,z] of [[-5.61,-4.14],[.052,-4.14],[3.67,4.71]])add(deck,'sunshade',x,z,.49,.49)
 for(const z of [-3.23,3.22])add(playArea,'picket',0,z,18.922,.097)
 for(const [x,z,w] of [[9.408,0,6.51],[-9.408,-1.47,3.5],[-9.408,2.69,1.04]])
   add(playArea,'picket',x,z,w,.099,half)
 add(playArea,'swing',-5.36,.26,4.27,1.68)
 add(playArea,'tower',4.15,.42,6.71,1.449)
 add(playArea,'spring',-.934,-.48,1.11,.508,half)
 add(playArea,'tree',-2.67,2.218,.449,.449)
 add(playArea,'tree',1.72,-2.372,.451,.451)
 // Do not place cars next to the zebra crossing. Existing parking
 // physics frees the corresponding rectangle as soon as one is taken.
 // The old blind wall is now three sections, including an actual
 // two-leaf gate. Drawing and collision belong to parcelasA/elies.js.
 for(const j of [0,1,3,5,6]){
   const [x,z]=offset(parking,0,-j*pitch),a=-half-parking[2]+(j===3?Math.PI:0)
   parked.push({p:[x,z],a,v:0,parked:true,elies:true,seed:((j*17+2)%99)/99})
   obstacles.push({p:footprint([x,z,parking[2]],4.28,1.88),parked:true,aquatic:'car'})
 }
 add(parking,'plane',-.199,-7.77*pitch,1.18,1.18)
 const reserved=(x,z)=>x> -751&&x< -592&&z> -84+(x+655)*.052&&z< -6||
   x> -769&&x< -760&&z> -75.5&&z< -40
 return {items,guests,reserved}
}
