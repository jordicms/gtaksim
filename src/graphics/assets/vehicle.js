import {MathUtils,Matrix4,Vector3} from 'three'
import {wheelNames} from './collection.js'

// Local exhibition rig. Positive Z forward, X toward the driver's left.
// The game never imports this module and no simulation state is accepted.
export function steeringAngle(steer,wheelbase,x){
 const center=MathUtils.clamp(steer,-.58,.58)
 if(Math.abs(center)<1e-6)return 0
 const sign=Math.sign(center)
 const radius=wheelbase/Math.tan(Math.abs(center))
 return sign*Math.atan2(wheelbase,radius-sign*x)
}

export function vehicleRig(parts){
 const hubs=new Map()
 for(const name of wheelNames){
   const part=parts.find(p=>p.name===name)
   if(!part)throw Error('Falta el buje '+name)
   const position=new Vector3().setFromMatrixPosition(part.local)
   if(!(position.y>.1&&position.y<.8))throw Error('Radio de rueda no válido')
   hubs.set(name,{position,radius:position.y,front:name.startsWith('wheel_F')})
 }
 const front=hubs.get('wheel_FL').position,rear=hubs.get('wheel_RL').position
 const wheelbase=front.z-rear.z
 if(!(wheelbase>0&&front.x>0&&rear.x>0))throw Error('Orientación de chasis no válida')
 const rotation=new Matrix4(),roll=new Matrix4()
 function pose(part,{steer=0,travel=0,heave=0}={},result=new Matrix4()){
   const hub=hubs.get(part.name)
   if(!hub){
     result.copy(part.local)
     result.elements[13]+=MathUtils.clamp(heave,-.065,.065)
     return result
   }
   const turn=hub.front?steeringAngle(steer,wheelbase,hub.position.x):0
   // Translation last: neither steering nor roll may move the axle centre.
   rotation.makeRotationY(turn).multiply(roll.makeRotationX(travel/hub.radius))
   result.copy(part.local).setPosition(0,0,0).premultiply(rotation)
   return result.setPosition(hub.position)
 }
 return {pose,hubs,wheelbase,track:2*front.x}
}
