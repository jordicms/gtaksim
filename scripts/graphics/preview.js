import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {decodeModel,disposeModel} from '../../src/graphics/assets/models.js'
import {atmosphere,updateSky,sunlight} from '../../src/sky.js'
import {distribution} from '../../src/graphics/diagnostics/metrics.js'
import {gpuTimer} from '../../src/graphics/diagnostics/timer.js'

// Isolate the draw cost of each GLB with the same WebGL renderer, exposure
// and sky as the lab. Include the receiver and shadows only in the photo.
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
renderer.setSize(592,384)
renderer.toneMapping=T.NeutralToneMapping
renderer.toneMappingExposure=1.065
renderer.shadowMap.type=T.PCFShadowMap
const gl=renderer.getContext(),gpu=gl.getExtension('WEBGL_debug_renderer_info')
const scene=new T.Scene(),sky=atmosphere(),camera=new T.PerspectiveCamera(36,592/384,.015,180)
const sun=new T.DirectionalLight(),fill=new T.HemisphereLight()
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
const env=pmrem.fromScene(room)
room.dispose();pmrem.dispose()
scene.environment=env.texture;scene.environmentIntensity=.43
scene.background=new T.Color('#b6d6d6')
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
sun.shadow.normalBias=.008;sun.shadow.bias=-.0002
scene.add(sun,sun.target,fill)
const floor=new T.Mesh(new T.PlaneGeometry(100,100),new T.MeshStandardMaterial({color:'#d6c6ab',roughness:.89}))
floor.rotation.x=-Math.PI*.5;floor.receiveShadow=true
scene.add(floor)
const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
window.conditions={
 renderer:gpu?gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
 webgl:gl.getParameter(gl.VERSION),samples:gl.getParameter(gl.SAMPLES),
 gpuTimer:!!gl.getExtension('EXT_disjoint_timer_query_webgl2'),viewport:[592,384]
}
window.inspectGraphics=async({encoded,view,frames,warm})=>{
 const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)).buffer
 const start=performance.now()
 const model=await decodeModel({bytes,offline:true})
 const decodeMs=performance.now()-start
 const root=model.scene
 scene.add(root)
 try{
   root.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}})
   const [w,h,d]=view.dimensions,center=new T.Vector3(...view.center)
   const far=Math.max(w,h,d)
   const angle=view.chassis?.wheels.length?-.82:view.key==='tumbona'?-.72:-.55
   const dir=new T.Vector3(Math.sin(angle),view.chassis ? .37 : .32,Math.cos(angle)).normalize()
   const distance=(Math.max(h*.58,Math.hypot(w,d)*.33)+.04)/Math.tan(camera.fov*Math.PI/360)+far*.39
   camera.position.copy(center).addScaledVector(dir,distance)
   camera.lookAt(center)
   const size=Math.max(2,far*1.5)
   Object.assign(sun.shadow.camera,{left:-size,right:size,bottom:-size,top:size,near:.1,far:240})
   sun.shadow.camera.updateProjectionMatrix()
   updateSky(sky,10.75,1,0);sunlight(sky,sun,fill,0,h*.5,0)
   floor.position.y=Math.min(0,view.min[1]<-.1?0:view.min[1])
   renderer.shadowMap.enabled=false;floor.visible=false
   const a=performance.now()
   renderer.render(scene,camera)
   const firstSubmitMs=performance.now()-a
   for(let i=0;i<warm;i++){await tick();renderer.render(scene,camera)}
   const ms=[],cpu=[],timer=gpuTimer(gl)
   let previous=await tick()
   for(let i=0;i<frames;i++){
     timer.begin()
     const t=performance.now()
     renderer.render(scene,camera)
     cpu.push(performance.now()-t)
     timer.end()
     const now=await tick()
     if(now>previous)ms.push(now-previous)
     previous=now
   }
   const gpu=await timer.finish()
   const {calls,triangles}=renderer.info.render
   const {geometries,textures}=renderer.info.memory
   const glError=gl.getError()
   renderer.shadowMap.enabled=true;floor.visible=true
   renderer.render(scene,camera)
   const shot=renderer.domElement.toDataURL('image/jpeg',.91).split(',')[1]
   return {decodeMs:+decodeMs.toFixed(2),firstSubmitMs:+firstSubmitMs.toFixed(2),
     calls,triangles,geometries,textures,glError,interval:distribution(ms),submit:distribution(cpu),
     gpuMs:gpu.length?distribution(gpu):null,gpuSamples:gpu.length,shot}
 }finally{
   scene.remove(root)
   disposeModel(model)
 }
}
