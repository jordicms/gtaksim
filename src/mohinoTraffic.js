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
 // The temporary road mesh ends at Z 3130. Leave room to brake before its edge.
 let pace=Math.min(v.pace,Math.sqrt(Math.max(0,10*(v.p[1]-3144)))),blocked=false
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

// Outside the active radius the same driver follows the route without a body.
// Keep the steering and acceleration bounded on the first frame after release.
export function followRoute(s,lab,v,dt){
 if(v.waiting||v.damage>=1)return
 const {turn,pace}=guidance(s,v,laneAt(lab.axis,v.p,v.offset))
 v.braking=pace<v.v-1
 v.v+=clamp((pace-v.v)*3,-6,3)*dt
 v.a+=clamp(turn*4,-1.05,1.05)*Math.min(1,Math.abs(v.v)/3)*dt
 v.p=[v.p[0]+Math.sin(v.a)*v.v*dt,v.p[1]-Math.cos(v.a)*v.v*dt]
 v.travelled=(v.travelled||0)+Math.abs(v.v)*dt
}

// Hysteresis prevents churn. Keep sliding vehicles physical until they settle.
export function proximity(s,lab,attach,detach){
 const active=new Map()
 const counts=lab.proximity={entered:0,left:0,active:0}
 function sync(){
   for(const v of s.traffic){
     if(!v.trial)continue
     const distance=Math.hypot(s.car[0]-v.p[0],s.car[1]-v.p[1])
     if(distance<18&&!active.has(v)){
       active.set(v,attach(v))
       counts.entered++
     }else if(distance>24&&active.has(v)&&!v.slide&&v.pose?.up>.98&&v.pose.wheels===4){
       detach(active.get(v))
       active.delete(v)
       v.pose=null
       counts.left++
     }
   }
   counts.active=active.size
 }
 return {sync,step(dt){
   sync()
   for(const v of s.traffic)if(v.trial&&!active.has(v))followRoute(s,lab,v,dt)
 }}
}
