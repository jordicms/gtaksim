import {clamp} from './geo.js'

// Lane coordinates in metres, projected on the nearest point of the road.
// The offset is measured perpendicular to the centre line, positive seaward.
export function laneAt(at,[x,z],offset=0){
 const [cx,,rotation]=at(z)
 const a=-rotation,side=(x-cx)*Math.cos(a)
 const [u,v,rot]=at(z-side*Math.sin(a),offset)
 const angle=-rot
 return {angle,side:(x-u)*Math.cos(angle)+(z-v)*Math.sin(angle)}
}

export function guidance(s,v,lane){
 const {angle,side}=lane
 const sin=Math.sin(angle),cos=Math.cos(angle)
 let pace=v.pace,blocked=false
 function check(p){
   const dx=p[0]-v.p[0],dz=p[1]-v.p[1]
   const ahead=dx*sin-dz*cos,across=dx*cos+dz*sin
   if(ahead< -5||ahead>24)return
   // Look through the swept corridor, including cars alongside during a merge.
   if(across<Math.min(0,-side)-1.96||across>Math.max(0,-side)+1.96)return
   if(ahead<0&&Math.abs(across)<1.9)return
   if(ahead<5.4)blocked=true
   pace=Math.min(pace,Math.sqrt(Math.max(0,10*(ahead-5.4))))
 }
 check(s.car)
 for(const other of s.traffic)if(other!==v)check(other.p)
 const aim=angle-Math.atan2(blocked?0:clamp(side,-3,3),Math.max(3,Math.abs(v.v)*.46))
 const turn=Math.atan2(Math.sin(aim-v.a),Math.cos(aim-v.a))
 return {turn,pace,blocked}
}
