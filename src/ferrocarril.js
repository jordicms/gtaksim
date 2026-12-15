import {footprint,offset} from './ratlla.js'
import {railGarage} from './civic.js'
import {polestar} from './vehicles.js'

// Pavement coordinates, X towards the next door, +Z out to the road.
// The entrance is the left unit of a pair of surveyed 6.2 m garage bays.
export const entrance=[-713.2,1336.15,Math.atan2(-3.7,-.4)]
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
 function wall(x,z,w,d){
   const p=footprint(offset(entrance,x,z),w,d)
   const part={p,rail:true}
   walls.push(part);obstacles.push(part)
 }
 // Walls and lintels follow the same frame used to draw the door.
 for(const side of [-1,1])wall(1.761*side,-3.059,.234,6.192)
 wall(0,-6.035,3.54,.257)
 wall(-7.12,-.137,10.64,.269)
 wall(10.47,-.137,10,.269)
 wall(-12.369,-4.32,.219,8.48)
 wall(15.34,-4.32,.219,8.48)
 // The side paths finish at the outside wall. Leave the pavement free.
 for(const x of [-3.581,7.237])wall(x,-2.36,.213,4.91)
 const car=parkedWhite()
 obstacles.push({p:footprint([...car.p,-car.a],polestar.size[1]*2,polestar.size[0]*2),parked:true,rail:true})
 parked.push(car)
 return {walls}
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
