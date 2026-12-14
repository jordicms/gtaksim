import {dist,segment,yaw} from './geo.js'
import {walkingRoute,visible} from './guidance.js'
import {itinerary} from './coastRoute.js'

// The old road snap landed on the footbridge. Reuse the arrival of the
// coast tour and reach the park on the seaward side of the roundabout.
export function towerWalk(map,s,firstStop){
 const {car,foot}=itinerary(map),bay=car.at(-1),angle=yaw(car.at(-2),bay)
 const stop=s.net.snap(bay,true,true)
 const entry=foot.filter(([,z])=>z>34)
 const tower=(map.street||map.inland)?.torreon?.paths.find(r=>r.id==='torre')
 entry.push(...(tower?tower.p.slice(0,2):[[-29.075,34],[-15.5,35]]))
 const first=entry.concat([firstStop])
 const clear=p=>s.foot?s.walkable(p,.48):s.safe(p,.48)
 let driving
 function park(){
   s.travel(stop)
   s.car=bay.slice();s.angle=s.parkAngle=angle
   s.near=s.net.snap(s.car)
 }
 function route(goal){
   const path=s.step?[...first,goal]:[...entry,goal]
   return p=>{
     if(!s.foot&&dist(p,bay)>14){
       driving??=s.net.gps(stop,s.diversions)
       return driving(p)
     }
     if(dist(p,goal)<29)return walkingRoute(p,goal,clear)
     // Rejoin a nearby segment without routing back to its start.
     let best=Infinity,index=0,join=path[0]
     for(let i=1;i<path.length;i++){
       const q=segment(...p,path[i-1],path[i])
       if(q.d<best){best=q.d;index=i;join=[q.x,q.z]}
     }
     const next=path[index],approach=visible(p,next,clear)?next:join
     const start=dist(p,approach)<.15?[p]:walkingRoute(p,approach,clear,.09)
     return start.concat(path.slice(index+(approach===next?1:0)))
   }
 }
 return {park,route}
}
