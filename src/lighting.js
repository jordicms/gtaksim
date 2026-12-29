import * as T from 'three'
import {texture} from './art.js'
import {preparar} from './programs.js'
import {fundido} from './fundido.js'

// The next six faces are filled apart. Once complete, they fade into the view
// that glass reads, which never changes texture nor jumps.
const FUNDE=.6,DEPRISA=.2
export function reflections(scene,renderer,car,world){
 const buffer=depthBuffer=>new T.WebGLCubeRenderTarget(128,{type:T.UnsignedByteType,generateMipmaps:false,depthBuffer})
 const front=buffer(false),back=buffer(true),funde=fundido(renderer)
 const probe=new T.CubeCamera(.28,5400,back)
 probe.layers.set(1)
 const {cube:environment,strength,night,vuelta}=world.environment
 const sky=world.dome.material.uniforms
 for(const model of car.cars||[car])for(const [mat,amount] of [[model.paint,.26],[model.glass,.52]]){
  mat.customProgramCacheKey=()=> 'brisa-reflection-'+amount
  mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{street:environment,sheen:strength,night,skyTop:sky.skyTop,skyEdge:sky.skyEdge})
   shader.fragmentShader='uniform samplerCube street; uniform float sheen,night; uniform vec3 skyTop,skyEdge;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 V=normalize(vViewPosition);
     vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
     vec3 sky=mix(skyEdge,skyTop,sqrt(clamp(R.y,0.,1.)));
     vec3 ground=vec3(.11,.107,.099)*(1.-night*.88);
     vec3 fallback=mix(ground,sky,smoothstep(-.04,.27,R.y));
     vec3 reflected=mix(fallback,textureCube(street,R).rgb,sheen);
     float fres=pow(1.-clamp(dot(normal,V),0.,1.),3.);
     outgoingLight=mix(outgoingLight,reflected,float(${amount})*(.21+1.12*fres)*(.57+.43*sheen));
     #include <opaque_fragment>
   `)
  }
 }
 const candidates=scene.children.filter(m=>m.isMesh&&(m.material.isMeshLambertMaterial||m.material.isMeshStandardMaterial)&&(m.boundingSphere||m.geometry.boundingSphere))
 world.dome.layers.enable(1)
 const last=new T.Vector3(1e6,0,0),lastSun=new T.Vector3()
 // Cada sector trae materiales que este destino aún no ha dibujado. Se piden antes y,
 // mientras llegan, los cristales siguen con la última vista completa.
 const pedidos=new WeakMap()
 let listos=null,esperan=0
 let face=6,lastDay=-1,lastTime=-1,lastRevision=-1
 // Lo que falta de fundido, en segundos.
 let queda=0
 // La sombra del jugador solo está en el mapa de cerca: el reflejo usa el de lejos.
 const sol=scene.children.find(o=>o.isDirectionalLight)
 let lejana
 function update(high,day,time,walker){
   if(!high){strength.value=0;lastDay=-1;return}
   const pos=walker||car.root.position,d=last.distanceTo(pos)
   const state=world.stream.stats()
   const settled=state.revision!==lastRevision&&!state.queued&&!state.waiting&&!state.pending
   const dir=day>.03?sky.sunDir.value:sky.moonDir.value
   const alignment=lastSun.dot(dir)
   const reset=d>35||Math.abs(lastDay-day)>.22||alignment<.984
   if(reset||face>=6&&!queda&&(settled||d>2.5||Math.abs(day-lastDay)>.04||alignment<.99992)){
     last.copy(pos);lastSun.copy(dir);lastDay=day;lastRevision=state.revision
     probe.position.copy(pos);probe.position.y+=1.55
     world.stream.reflections(pos)
     for(const m of candidates){
       const sphere=m.boundingSphere||m.geometry.boundingSphere
       // Un banco recién escondido aún no la tiene.
       if(!sphere)continue
       if(sphere.center.distanceTo(pos)<sphere.radius+65)m.layers.enable(1)
       else m.layers.disable(1)
     }
     if(world.mountains){
       if(pos.y>45)world.mountains.layers.enable(1)
       else world.mountains.layers.disable(1)
     }
     face=0;queda=0
     esperan=0;listos=reset?null:preparar(renderer,scene,probe.children[0],back,pedidos)
   }
   if(queda){
     const dt=time-lastTime,parte=dt>0?Math.min(1,dt/queda):1
     funde(back,front,parte);lastTime=time
     queda=parte<1?queda-dt:0
     if(!queda)vuelta.value++
     return
   }
   // Un segundo como mucho: si alguno se ha soltado, no se queda esperando.
   if(listos&&esperan++<60&&!listos())return
   listos=null
   if(face>=6||(!reset&&time>lastTime&&time-lastTime<.042))return
   lastTime=time
   const auto=renderer.shadowMap.autoUpdate,target=renderer.getRenderTarget()
   const activeFace=renderer.getActiveCubeFace(),level=renderer.getActiveMipmapLevel(),xr=renderer.xr.enabled
   renderer.shadowMap.autoUpdate=false
   // The probe renders before the main camera. Its PCF sampler needs a
   // comparison texture on the first frame and a fresh map after a jump.
   if(reset)renderer.shadowMap.needsUpdate=true
   const oldStrength=strength.value,sombra=sol?.shadow.intensity
   strength.value=0
   lejana??=scene.children.find(o=>o.name==='Sombras lejanas')
   if(sol&&lejana?.shadow.map&&lejana.shadow.intensity)sol.shadow.intensity=-1
   try{
     if(reset){
       probe.renderTarget=back
       probe.update(renderer,scene);face=6
     }else{
       probe.updateMatrixWorld()
       renderer.setRenderTarget(back,face)
       renderer.render(scene,probe.children[face])
       face++
     }
   }finally{
     renderer.xr.enabled=xr
     renderer.setRenderTarget(target,activeFace,level)
     renderer.shadowMap.autoUpdate=auto
     strength.value=oldStrength
     if(sol)sol.shadow.intensity=sombra
   }
   if(face===6){
     if(reset||!environment.value){funde(back,front,1);vuelta.value++}
     else queda=d>6?DEPRISA:FUNDE
     environment.value=front.texture;strength.value=1
   }
 }
 update.release=()=>{
   if(!environment.value&&face===6)return
   front.dispose();back.dispose()
   environment.value=null;strength.value=0;lastDay=lastTime=-1;face=6;queda=0
 }
 return update
}

export function lightsAtNight(scene,lights){
 const soft=texture((ctx,w)=>{
   const g=ctx.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2)
   for(const [stop,alpha] of [[0,1],[.12,.62],[.35,.2],[1,0]])g.addColorStop(stop,'rgba(255,255,255,'+alpha+')')
   ctx.fillStyle=g;ctx.fillRect(0,0,w,w)
 },128)
 const mat=new T.SpriteMaterial({map:soft,color:0xffc973,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const halos=Array.from({length:28},()=>{
   const s=new T.Sprite(mat);s.visible=false;scene.add(s);return s
 })
 const points=Array.from({length:4},()=>{
   const light=new T.PointLight(0xffcb88,0,15,1.68);scene.add(light);return light
 })
 const check=new T.Vector3(1e6,0,0),toward=new T.Vector3()
 const range=([x,y,z])=>(x-check.x)**2+(z-check.z)**2
 let near=[]
 return (camera,night,high)=>{
   mat.opacity=night*.6
   if(night<.01){
     if(near.length){
       for(const s of halos)s.visible=false
       for(const lamp of points)lamp.intensity=0
       check.x=1e6;near=[]
     }
     return
   }
   if(camera.position.distanceToSquared(check)>4){
     check.copy(camera.position)
     near=lights.filter(p=>range(p)<180**2).sort((a,b)=>range(a)-range(b))
   }
   halos.forEach((s,i)=>{
     s.visible=!!near[i]
     if(s.visible){
       s.position.set(...near[i])
       toward.subVectors(camera.position,s.position).normalize()
       s.position.addScaledVector(toward,.33)
       s.scale.setScalar((near[i][3]==='terrace'?1.09:2.46)+.013*s.position.distanceTo(camera.position))
     }
   })
   const cutoff=near[points.length]?Math.sqrt(range(near[points.length])):Infinity
   points.forEach((s,i)=>{
     if(!near[i]){s.intensity=0;return}
     s.position.set(...near[i]);s.position.y-=.55
     const d=Math.hypot(s.position.x-camera.position.x,s.position.z-camera.position.z)
     const fade=cutoff<Infinity?1-T.MathUtils.smoothstep(d,Math.max(4,cutoff-5),Math.max(5,cutoff)):1
     s.intensity=night*(high?39:24)*fade*(near[i][3]==='terrace'?.42:1)
   })
 }
}

// A metre per texel. Keep a warm pool under distant lamps as they leave
// the four real point lights, using one texture shared by paving and asphalt.
export function streetGlow(lights){
 const size=256,pixels=new Uint8Array(size*size)
 const map=new T.DataTexture(pixels,size,size,T.RedFormat)
 map.minFilter=map.magFilter=T.LinearFilter
 map.needsUpdate=true
 const origin=new T.Vector2(),strength={value:0}
 const uniforms={lampMap:{value:map},lampOrigin:{value:origin},lampStrength:strength}
 let ready=false
 function update(x,z,night){
   strength.value=T.MathUtils.smoothstep(night,.04,.89)
   if(!strength.value)return
   if(ready&&Math.abs(x-origin.x-128)<21&&Math.abs(z-origin.y-128)<21)return
   origin.set(Math.floor(x)-128,Math.floor(z)-128)
   pixels.fill(0)
   for(const lamp of lights){
     const u=lamp[0]-origin.x,v=lamp[2]-origin.y
     const r=lamp[3]==='terrace'?4.3:lamp[3]==='tomas'?8.1:10.7
     if(u< -r||u>size+r||v< -r||v>size+r)continue
     const x0=Math.max(0,Math.floor(u-r)),z0=Math.max(0,Math.floor(v-r))
     for(let i=x0;i<=u+r&&i<size;i++)for(let j=z0;j<=v+r&&j<size;j++){
       const q=Math.max(0,1-((u-i-.5)**2+(v-j-.5)**2)/(r*r))
       const p=i+j*size
       pixels[p]=Math.min(255,pixels[p]+230*q*q*q)
     }
   }
   map.needsUpdate=true;ready=true
 }
 return {uniforms,update}
}
