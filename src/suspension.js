import * as T from 'three'

// Fit a plane to the four actual contact patches. The remaining twist is
// absorbed at each wheel instead of banking the whole chassis on one bump.
export function suspension(root,hubs){
 const base=hubs[2].z-hubs[0].z,track=hubs[1].x-hubs[0].x
 const levels=new Float64Array(4),lift=new Float64Array(4),patch=new T.Vector3()
 return ([x,z],a,height,pose)=>{
   if(pose){
     root.position.set(x,pose.y,z)
     root.quaternion.copy(pose.q)
     return pose.travel
   }
   const c=Math.cos(a),s=Math.sin(a)
   for(let i=0;i<4;i++){
     const h=hubs[i]
     levels[i]=height(x+c*h.x-s*h.z,z+s*h.x+c*h.z)
   }
   const [fl,fr,rl,rr]=levels
   const rise=(fl+fr-rl-rr)/(2*base),bank=(fr+rr-fl-rl)/(2*track)
   const pitch=Math.atan(rise),roll=Math.atan(bank*Math.cos(pitch))
   root.rotation.set(pitch,-a,roll,'YXZ')
   root.position.set(x,(fl+fr+rl+rr)*.25+rise*(hubs[0].z+hubs[2].z)*.5+.004,z)
   const twist=T.MathUtils.clamp((fl+rr-fr-rl)*.25,-.11,.11)
   // Pitch and bank move the projected contact point slightly. Re-sample
   // there instead of leaving a gap on a cambered crest or a branch ramp.
   const vertical=Math.cos(pitch)*Math.cos(roll)
   for(let i=0;i<4;i++){
     const hub=hubs[i],dy=i===0||i===3?twist:-twist
     patch.set(hub.x,dy,hub.z).applyQuaternion(root.quaternion).add(root.position)
     const correction=(height(patch.x,patch.z)+.001-patch.y)/vertical
     lift[i]=T.MathUtils.clamp(dy+correction,-.11,.11)
   }
   return lift
 }
}
