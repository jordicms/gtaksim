import * as T from 'three'
import {optics} from '../../optics.js'
import {sunlight,updateSky} from '../../sky.js'
import {collectionView} from '../lod/collection.js'
import {daylight} from '../lighting/daylight.js'
import {applyShadows} from '../quality/profiles.js'
import {promenade,cameraRig} from './layout.js'
import {batches} from './batches.js'
import {reference} from './reference.js'
import {bay} from './bay.js'
import {paving} from './paving.js'
import {villas} from './villas.js'
import {details} from './details.js'
import {visitors} from './visitors.js'
import {palmCrown} from '../vegetation/palmLod.js'
import {oleander} from '../vegetation/oleander.js'

export function exhibition({world,renderer},models,store,materials,environment,film){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(54,1,.072,11500)
 const post=optics(renderer,camera,film)
 const sun=new T.DirectionalLight(),fill=new T.HemisphereLight()
 const rig=cameraRig()
 scene.fog=new T.FogExp2(0xdddbc9,.0058)
 scene.add(sun,sun.target,fill)
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:240})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.000103;sun.shadow.normalBias=.011;sun.shadow.radius=1.27
 const layout=promenade(),b=batches(scene)
 const coast=bay(scene,world,b),sky=coast.sky
 const lights=villas(scene,b,materials)
 const litTiles=paving(scene,materials,b,layout)
 details(scene,b,layout)
 b.flush()
 const before=reference(scene,models,layout.items)
 const people=visitors(scene,models,layout)
 const view=collectionView(scene,store,{crown:palmCrown,flowers:oleander})
 view.set(layout.items)
 const spot=(x,y,z,reach)=>{
   const m=new T.PointLight(0xffc991,0,reach,1.87)
   m.position.set(x,y,z);scene.add(m);return m
 }
 const street=Array.from({length:2},()=>spot(0,4.03,0,14.4))
 const cafe=spot(-6.07,2.38,1.02,13.2)
 const ctx={world:coast,sun,fill,renderer,scene}
 const disabled=new Set()
 let buffer
 function render(state,s,enhanced){
   const f=state.flags,p=state.profile,{width,height}=renderer.domElement
   const next=[p.post.enabled,p.post.samples,width,height].join('/')
   if(buffer!==next){post.resize(p.post.enabled);buffer=next}
   rig.update(camera,state,width/height)
   const {x,z}=camera.position
   sun.castShadow=renderer.shadowMap.enabled
   if(sun.castShadow)applyShadows(sun,renderer,p.shadowSize||1024)
   const {h,light}=s.rhythm,night=1-light
   updateSky(sky,h,light,s.t)
   coast.update(camera)
   sunlight(sky,sun,fill,x,1.3,z-3)
   scene.background=sky.skyEdge.value
   scene.fog.density=.0053+.0021*night
   scene.fog.color.copy(sky.skyEdge.value).multiplyScalar(.64+.36*light)
   daylight(ctx,s.rhythm,enhanced?{...f,exposure:state.exposure}:{})
   scene.environment=(enhanced?f.reflections:p.reflections)?environment:null
   scene.environmentIntensity=.09+.32*light
   lights(night)
   const power=night*(enhanced?f.lighting:p.lighting)
   litTiles(power)
   const closest=layout.lights.slice().sort((a,b)=>Math.abs(a[1]-z)-Math.abs(b[1]-z))
   for(const [i,lamp] of street.entries()){
     lamp.position.set(closest[i][0],4.03,closest[i][1])
     lamp.intensity=power*39
   }
   cafe.intensity=power*34
   people(camera,s.rhythm,s.t,f.visitors)
   disabled.clear()
   if(enhanced)for(const group of ['street','terrace','beach','vehicle','plant'])if(!f[group])disabled.add(group)
   const low=!enhanced&&state.reference==='low'
   const level=low?{...p,detailTriangles:0}:p
   view.before(camera,height,level,{
     enabled:enhanced||low,baseOnly:low,disabled,night,clock:s.t,vehicle:state.vehicle,
     now:enhanced?performance.now()*.001:undefined,featured:state.id==='coches-lab'?'vehicle':undefined,
     transitions:f.transitions,culling:f.culling,lights:f.lamps,brake:f.brake,blink:f.blink,reverse:f.reverse,
     breeze:f.wind,trim:f.materials,hardware:true,canopy:enhanced&&f.canopy,flowers:enhanced&&f.flowers,stripes:'#b5edee'
   })
   try{
     before.update()
     post.render(scene)
   }finally{view.after()}
   return camera
 }
 function leave(){
   view.suspend()
   if(buffer){post.resize(false);buffer=null}
   sun.shadow.map?.dispose();sun.shadow.map=null
 }
 return {view,render,leave,set(id){view.cut();return rig.set(id)},move:rig.move}
}
