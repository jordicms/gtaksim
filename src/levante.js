import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Metres, +Y up, -Z forward. Keep the tyres on the ground while the body leans.
export async function levante(bytes){
  const {scene:root}=await new GLTFLoader().parseAsync(bytes,'')
  const body=root.getObjectByName('Body')
  const materials={}
  root.traverse(obj=>{
    if(!obj.isMesh)return
    materials[obj.material.name]=obj.material
    obj.castShadow=obj.material.name!=='Glass'
    obj.receiveShadow=true
  })
  const {Paint:paint,Glass:glass,Rear:rear,DRL:drl}=materials
  glass.depthWrite=false
  glass.forceSinglePass=true
  const wheels=['FL','FR','RL','RR'].map(id=>root.getObjectByName('Wheel_'+id))
  const steering=['FL','FR'].map(id=>root.getObjectByName('Steer_'+id))
  const radius=root.getObjectByName('Suspension_FL').position.y
  let previous=0
  function update(dt,s,day,inside){
    const speed=s.foot?0:s.speed,steer=s.foot?0:s.steer
    const braking=!s.foot&&s.braking
    const acceleration=dt?T.MathUtils.clamp((speed-previous)/dt,-20,20):0
    previous=speed
    for(const hub of steering)hub.rotation.y=-steer*.36
    for(const wheel of wheels)wheel.rotation.x=(wheel.rotation.x-speed*dt/radius)%(2*Math.PI)
    const blend=dt?1-Math.exp(-dt*9):1
    body.rotation.x=T.MathUtils.lerp(body.rotation.x,acceleration*.00085,blend)
    body.rotation.z=T.MathUtils.lerp(body.rotation.z,steer*Math.min(Math.abs(speed)*.002,.03),blend)
    rear.emissiveIntensity=braking?3.2:.26+(1-day)*.57
    drl.emissiveIntensity=s.foot?.06:1.15+(1-day)*2
    glass.visible=!inside
  }
  const target=new T.Vector3()
  function cockpit(camera,orbit,lift){
    const pitch=T.MathUtils.clamp(.165+lift*.19,-.25,.56)
    body.localToWorld(camera.position.set(-.38,1.14,.287))
    target.set(Math.sin(orbit)-.38,1.14-Math.tan(pitch),.287-Math.cos(orbit))
    camera.lookAt(body.localToWorld(target))
  }
  return {root,body,paint,glass,update,cockpit}
}
