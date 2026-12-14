import {dist} from './geo.js'
import {diff,yaw} from './sim.js'
import {steeringGain} from './vehicles.js'

// Look ahead in metres, including across short links of the polyline.
export function ahead(path,i,q,reach){
 let aim=[q.x,q.z]
 for(let j=i+1;j<path.length;j++){
   const d=dist(aim,path[j])
   if(d>reach)return aim.map((v,k)=>v+(path[j][k]-v)*reach/d)
   reach-=d;aim=path[j]
 }
 return aim
}
export function steer(s,path,i,q,speed){
  const car=s.vehicle,aim=ahead(path,i,q,3.6)
  const angle=diff(yaw(s.car,aim),s.angle)
  const curvature=2*Math.sin(angle)/Math.max(.7,dist(s.car,aim))
  const error=curvature*Math.max(1/steeringGain(car,s.speed),s.speed/car.yaw)-s.steer
  // Read the next bends before turning. Aim for 4 m/s² lateral load
  // and leave 5 m/s² of braking distance on the approach.
  let target=speed,along=dist([q.x,q.z],path[i+1])
  for(let j=i+1;j<path.length-1&&along<12;j++){
    const [u,v,w]=[path[j-1],path[j],path[j+1]]
    const k=2*Math.abs(Math.sin(yaw(v,w)-yaw(u,v)))/Math.max(.2,dist(u,w))
    if(k>.075)target=Math.min(target,Math.sqrt(Math.max(12,4/k)+10*Math.max(0,along-3.5)))
    along+=dist(v,w)
  }
  return {up:s.speed<target,brake:s.speed>target+.5,right:error>.075,left:error<-.075}
 }
