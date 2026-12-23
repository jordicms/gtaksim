import {footprint,offset} from './ratlla.js'
import {railGarage} from './civic.js'
import {polestar} from './vehicles.js'

// Pavement coordinates, X towards the next door, +Z out to the road.
// The entrance is the left unit of a pair of surveyed 6.2 m garage bays.
export const entrance=[-713.2,1336.15,Math.atan2(-3.7,-.4)]
// The front of the second pair is offset by one plot, with the same
// three-metre bays. Positive local X follows the house numbers.
export const northPair=[-710.2,1306.35,entrance[2]]
export const pairs=[northPair,entrance]
export const villas=[
 {p:[-698,1258.35,Math.atan2(-6.9,-1.2)],width:7.03,depth:11.52},
 {p:[-700.65,1272.4,Math.atan2(-8.2,-1.5)],width:8.33,depth:11.44}
]
// Use the measured boundary, not the roof angle. The gates face the
// pavement while the front walls of the houses are set at a slight skew.
export const villaEdge=[-707.04,1259.17,Math.atan2(-12.1,-.53)]
export const verge=[-714.85,1351.44,Math.atan2(-8.86,-.63)]
const bend=[-715.48,1360.3,Math.atan2(-23.81,-3.62)]
const lamps=[[-715.68,1251.18],[-717.24,1277.09],[-718.17,1291.37],
 [-720.18,1313.42],[-723.91,1348.62],[-727.19,1372.34]]
const sin=Math.sin(entrance[2]),cos=Math.cos(entrance[2])
export const fromDoor=(x,z)=>offset(entrance,x,z).slice(0,2)
export function doorSpace([x,z]){
 const dx=x-entrance[0],dz=z-entrance[1]
 return [cos*dx-sin*dz,sin*dx+cos*dz]
}
export const threshold=fromDoor(0,.026)
export const bayAngle=-Math.PI-entrance[2]
export const parkedWhite=()=>({model:polestar,paint:polestar.paint,seed:.59,parked:true,v:0,p:fromDoor(0,-3.182),a:bayAngle})

export function railPlan(map,obstacles,parked){
 if(!map.buildings.some(railGarage))return
 const walls=[]
 function wall(x,z,w,d,base=entrance){
   const p=footprint(offset(base,x,z),w,d)
   const part={p,rail:true}
   walls.push(part);obstacles.push(part)
 }
 // Walls and lintels follow the same frame used to draw the door.
 for(const side of [-1,1])wall(1.761*side,-3.059,.234,6.192)
 wall(0,-6.035,3.54,.257)
 for(const base of pairs){
   wall(-7.12,-.137,10.64,.269,base)
   wall(10.47,-.137,10,.269,base)
   wall(-12.369,-4.32,.219,8.48,base)
   wall(15.34,-4.32,.219,8.48,base)
   // The side paths finish at the outside wall. Leave the pavement free.
   for(const x of [-3.581,7.237])wall(x,-2.36,.213,4.91,base)
 }
 // The shut doors, hedge and chain-link fence share the rendered plan.
 wall(1.84,-.077,7.46,.221,northPair)
 const sections=[
   [offset(villaEdge,-6.32,0),6.32,'hedge'],
   [offset(villaEdge,-1.52,0),3.28,'gate'],
   [offset(villaEdge,1,0),1.76,'door'],
   [offset(villaEdge,4.32,0),4.88,'low'],
   [offset(villaEdge,15.46,0),17.4,'hedge'],
   [[-705.99,1284.45,Math.atan2(-2.17,4.21)],4.743,'hedge'],
   // Entrada de coches de la CP 4812, en X −700…−696,5 (PNOA 2024-07): muro bajo
   // hasta el portón y seto desde ahí.
   [[-702.1,1285.61,Math.atan2(-2.4,15.6)],3.4,'low'],
   [[-692.4,1287.11,Math.atan2(-2.4,15.6)],8.32,'hedge'],
   [[-711.86,1322.73,-1.581],2.22,'link'],
   [offset(verge,4.441,0),8.882,'fence'],
   [offset(bend,12.042,0),24.084,'fence']
 ]
 for(const [p,w,kind] of sections)wall(0,0,w,kind==='hedge'?.78:kind==='fence'?.076:.231,p)
 const car=parkedWhite()
 obstacles.push({p:footprint([...car.p,-car.a],polestar.size[1]*2,polestar.size[0]*2),parked:true,rail:true})
 parked.push(car)
 for(const p of lamps)obstacles.push({p:footprint(p,.126,.126),rail:true})
 // Skip the automatic plot edges wherever the street has its own wall.
 const reserved=(x,z)=>x> -723&&x< -686&&z>1249.5&&z<1385&&(
   z<1288&&x< -687||z>1292&&z<1352&&x< -693||z>=1352&&x< -706)
 // Low vegetation between the cycleway and the parallel dirt track,
 // extending onto the unbuilt lot. These do not replace any footprints.
 const fields=[
   ['grassland',[[-713.98,1232],[-714.49,1262],[-717.59,1288.1],[-721.94,1337],[-733.13,1417.9],[-746.8,1435.16],[-748.74,1433.6],[-737.63,1385.71],[-726.54,1284.79],[-723.69,1240.35],[-722.26,1234.28]]],
   ['scrub',[[-729.74,1284.43],[-740.99,1385.07],[-754.57,1440],[-776.86,1423],[-786.3,1364.9],[-777.64,1314.61],[-791.94,1241.77],[-727.07,1238.24]]],
   ['grassland',[[-714.81,1351.63],[-693.65,1354.18],[-679.01,1374.36],[-691.3,1399.77],[-721.26,1397.03],[-715.22,1360.3]]]
 ]
 return {walls,sections,lamps,reserved,fields}
}

export function inBay(p,apron=0){
 if(Math.abs(p[0]-entrance[0])>9||Math.abs(p[1]-entrance[1])>4)return false
 const [x,z]=doorSpace(p)
 return Math.abs(x)<1.76&&z> -6.31&&z<apron
}

// A sectional door opens on approach. It remains raised when a vehicle
// straddles the opening, including when the driver gets out part-way.
export function garageDoor(){
 let open=0,hold=0
 const clear=(x,z,r=0)=>{
   if(open>.85||Math.abs(x-entrance[0])>r+2.2||Math.abs(z-entrance[1])>r+2.2)return true
   const [u,v]=doorSpace([x,z])
   return Math.abs(u)>r+1.65||Math.abs(v+.051)>r+.083
 }
 function crossing(p,a,model){
   if(Math.abs(p[0]-entrance[0])>4||Math.abs(p[1]-entrance[1])>5)return false
   const [x,z]=doorSpace(p),[l,w]=model.size
   const c=Math.abs(Math.cos(a-bayAngle)),s=Math.abs(Math.sin(a-bayAngle))
   return Math.abs(x)<1.7+s*l+c*w&&Math.abs(z+.05)<.19+c*l+s*w
 }
 function tick(s,dt){
   const p=s.player()
   if(!open&&!hold&&(Math.abs(p[0]-entrance[0])>11||Math.abs(p[1]-entrance[1])>9))return
   const [x,z]=doorSpace(p)
   const approach=!s.flight&&(s.foot?
     Math.abs(x)<2.57&&z<4.61&&z> -6.21:
     Math.abs(x)<3.64&&z<7.09&&z> -6.21)
   if(approach||open&&(crossing(s.car,s.foot?s.parkAngle:s.angle,s.vehicle)||
      s.parked.some(v=>v.left&&crossing(v.p,v.a,v.model))))hold=1.42
   else hold=Math.max(0,hold-dt)
   open=hold?Math.min(1,open+dt*1.04):Math.max(0,open-dt*.72)
 }
 return {get open(){return open},tick,clear,reset(){open=hold=0}}
}
