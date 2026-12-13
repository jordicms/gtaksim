import * as T from 'three'
import {texture} from './art.js'

// The car and nearby glass share one reflection probe. Never sample its active render target.
export function reflections(scene,renderer,car,world){
 const target=new T.WebGLCubeRenderTarget(128,{type:T.UnsignedByteType,generateMipmaps:false})
 const probe=new T.CubeCamera(.28,5400,target)
 probe.layers.set(1)
 const {cube:environment,strength}=world.environment
 for(const [mat,amount] of [[car.paint,.19],[car.glass,.41]]){
  mat.customProgramCacheKey=()=> 'brisa-reflection-'+amount
  mat.onBeforeCompile=shader=>{
   shader.uniforms.street=environment;shader.uniforms.sheen=strength
   shader.fragmentShader='uniform samplerCube street; uniform float sheen;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 V=normalize(vViewPosition);
     vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
     vec3 reflected=pow(textureCube(street,R).rgb,vec3(1.70));
     float fres=pow(1.-clamp(dot(normal,V),0.,1.),3.);
     outgoingLight=mix(outgoingLight,reflected,sheen*float(${amount})*(.18+1.12*fres));
     #include <opaque_fragment>
   `)
  }
 }
 const candidates=scene.children.filter(m=>m.isMesh&&(m.material.isMeshLambertMaterial||m.material.isMeshStandardMaterial)&&(m.boundingSphere||m.geometry.boundingSphere))
 world.dome.layers.enable(1)
 const last=new T.Vector3(1e6,0,0)
 let face=6,lastDay=-1,lastTime=-1,lastRevision=-1
 return (high,day,time,walker)=>{
   if(!high){strength.value=0;lastDay=-1;return}
   const pos=walker||car.root.position,d=last.distanceTo(pos)
   const state=world.stream.stats()
   const settled=state.revision!==lastRevision&&!state.queued&&!state.waiting&&!state.pending
   const reset=d>35||Math.abs(lastDay-day)>.22
   if(reset||face>=6&&(settled||d>2.5||Math.abs(day-lastDay)>.04)){
     last.copy(pos);lastDay=day;lastRevision=state.revision
     probe.position.copy(pos);probe.position.y+=1.55
     world.stream.reflections(pos)
     for(const m of candidates){
       const sphere=m.boundingSphere||m.geometry.boundingSphere
       if(sphere.center.distanceTo(pos)<sphere.radius+65)m.layers.enable(1)
       else m.layers.disable(1)
     }
     face=0
   }
   if(face>=6||(!reset&&time-lastTime<.042))return
   lastTime=time
   const auto=renderer.shadowMap.autoUpdate
   renderer.shadowMap.autoUpdate=false
   if(reset)renderer.shadowMap.needsUpdate=true
   environment.value=null
   strength.value=0
   if(reset){
     probe.update(renderer,scene);face=6
   }else{
     probe.updateMatrixWorld()
     renderer.setRenderTarget(target,face)
     renderer.render(scene,probe.children[face++])
     renderer.setRenderTarget(null)
   }
   environment.value=target.texture
   renderer.shadowMap.autoUpdate=auto
   strength.value=1
 }
}

export function lightsAtNight(scene,lights){
 const soft=texture((ctx,w)=>{
   const g=ctx.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2)
   for(const [stop,alpha] of [[0,1],[.12,.62],[.35,.2],[1,0]])g.addColorStop(stop,'rgba(255,255,255,'+alpha+')')
   ctx.fillStyle=g;ctx.fillRect(0,0,w,w)
 },128)
 const mat=new T.SpriteMaterial({map:soft,color:0xffc973,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const halos=Array.from({length:28},()=>{
   const s=new T.Sprite(mat);s.scale.setScalar(3.4);scene.add(s);return s
 })
 const points=Array.from({length:4},()=>{
   const light=new T.PointLight(0xffcb82,0,13,1.66);scene.add(light);return light
 })
 let check=new T.Vector3(1e6,0,0)
 return (camera,night,high)=>{
   mat.opacity=night*.79
   for(const light of points)light.intensity=night*(high?40:19)
   if(night<.01){for(const s of halos)s.visible=false;check.x=1e6;return}
   if(camera.position.distanceTo(check)<3)return
   check.copy(camera.position)
   const range=([x,y,z])=>(x-check.x)**2+(z-check.z)**2
   const near=lights.filter(p=>range(p)<180**2).sort((a,b)=>range(a)-range(b))
   halos.forEach((s,i)=>{
     s.visible=!!near[i]
     if(s.visible)s.position.set(...near[i])
   })
   points.forEach((s,i)=>{if(near[i]){s.position.set(...near[i]);s.position.y-=.53}else s.position.y=-1e4})
 }
}
