import {bodyDamage} from './impactView.js'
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
  const {deform,fragments}=bodyDamage(body),bottom=underbody(root)
  let previous=0
  function update(dt,s,day,inside){
    bottom.visible=s.lab?.pose?.up<.75
    deform(s)
    const speed=s.foot?0:s.speed,steer=s.foot?0:s.steer
    const braking=!s.foot&&s.braking
    const acceleration=dt?T.MathUtils.clamp((speed-previous)/dt,-20,20):0
    previous=speed
    const lab=s.lab?.pose?s.lab:null
    for(const hub of steering)hub.rotation.y=-(lab?.steering??steer*.36)
    for(const [index,wheel] of wheels.entries()){
      if(index<2||!lab?.hand)wheel.rotation.x=(wheel.rotation.x-speed*dt/radius)%(2*Math.PI)
    }
    const blend=dt?1-Math.exp(-dt*9):1
    body.rotation.x=lab?0:T.MathUtils.lerp(body.rotation.x,acceleration*.00085,blend)
    body.rotation.z=lab?0:T.MathUtils.lerp(body.rotation.z,steer*Math.min(Math.abs(speed)*.002,.03),blend)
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
  return {root,body,paint,glass,update,cockpit,fragments}
}

// Fit a plane to the four actual contact patches. The remaining twist is
// absorbed at each wheel instead of banking the whole chassis on one bump.
export function tyreContact(root){
 const hubs=['FL','FR','RL','RR'].map(id=>root.getObjectByName('Suspension_'+id).position)
 const radius=hubs[0].y,base=hubs[2].z-hubs[0].z,track=hubs[1].x-hubs[0].x
 const levels=new Float64Array(4)
 return ([x,z],a,height,pose)=>{
   if(pose){
     root.position.set(x,pose.y,z)
     root.quaternion.copy(pose.q)
     for(let i=0;i<4;i++)hubs[i].y=radius+pose.travel[i]
     return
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
   for(let i=0;i<4;i++)hubs[i].y=radius+(i===0||i===3?twist:-twist)
 }
}

// A single batch for the underside, normally hidden by the road.
function underbody(root){
 const parts=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.65,metalness:.25}),64)
 const piece=new T.Object3D(),tint=new T.Color()
 let count=0
 function panel(x,z,w,d,y,h,color,angle=0){
   piece.position.set(x,y,z);piece.scale.set(w,h,d);piece.rotation.y=angle
   piece.updateMatrix()
   parts.setMatrixAt(count,piece.matrix);parts.setColorAt(count++,tint.set(color))
 }
 panel(0,0,1.42,3.98,.166,.06,0x353c44)
 for(const side of [-1,1]){
   panel(side*.63,0,.12,3.7,.126,.056,0x565e66)
   panel(side*.39,0,.38,1.84,.132,.025,0x71777a)
   for(let j=-4;j<=4;j++)panel(side*.39,j*.18,.29,.035,.113,.02,0x454c55)
   for(const z of [-1.34,1.34]){
     panel(side*.42,z,.66,.14,.118,.055,0x515d68)
     panel(side*.42,z+.13,.59,.085,.118,.046,0x717c83,side*.35)
   }
   panel(side*.105,.12,.064,2.52,.111,.065,0xb5a290)
   panel(side*.259,1.56,.075,.53,.112,.067,0xb5a290,side*.65)
   panel(side*.45,1.84,.36,.44,.126,.092,0x959698)
   panel(side*.56,2.04,.086,.36,.134,.078,0x868987)
 }
 panel(0,-1.47,.85,.82,.125,.065,0x626971)
 for(let i=-3;i<=3;i++)panel(i*.1,-1.47,.04,.68,.085,.031,0x8c9395)
 parts.count=count;parts.name='Bajos';parts.visible=false
 root.add(parts)
 return parts
}
