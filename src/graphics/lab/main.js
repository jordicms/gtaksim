import * as T from 'three'
import {createView} from '../../render.js'
import {rhythm} from '../../sim.js'
import {load} from './load.js'
import {controls,mobile,$} from './controls.js'
import {meter,saveComparison} from './metrics.js'
import {sampler} from './sample.js'
import {studio} from './studio.js'
import {streetFocus} from './focus.js'
import {releaseAtlases,releaseShadow} from './standby.js'
import {exhibition} from '../showcase/promenade.js'
import {gotoScene} from '../diagnostics/scenes.js'
import {presentation} from '../assets/presentation.js'
import {cityCatalog} from '../assets/city.js'
import {collectionFinish} from '../materials/collection.js'
import {profile,applyShadows} from '../quality/profiles.js'
import {surfaceLibrary} from '../materials/surfaces.js'
import {daylight} from '../lighting/daylight.js'
import {filmControls} from '../postprocessing/film.js'
import {wind} from '../vegetation/wind.js'

const canvas=$('view'),base=$('base'),left=base.getContext('2d',{alpha:false})
const display=()=>({mobile,width:innerWidth,height:innerHeight,dpr:devicePixelRatio})
const query=new URLSearchParams(location.search)
const diagnostic=query.has('prueba')
function fail(err){
 console.error(err)
 $('splash').hidden=false
 $('status').textContent='No se pudo preparar la vista. '+err.message
 $('reload').hidden=false
 $('reload').onclick=()=>location.reload()
}
async function start(){
 const memory=diagnostic&&new URLSearchParams(location.search).has('memoria')
 const {gl,gpu,map,s,models,car,store,options,facade,texture}=await load(canvas,mobile,$('status'),memory)
 const state={flags:{},variants:{},hdr:!!gl.getExtension('EXT_color_buffer_float'),split:50}
 const materials=surfaceLibrary(facade.maps,{onPhoto:facade.change})
 let context,pose,focus,enhanced=false,photo,city=true,first=true,atlases=0
 const graphics={post:filmControls(),
   attach(value){context=value},
   camera(camera){
     if(focus){focus.update(camera,state);return}
     if(state.zoom!==1){
       camera.fov=Math.max(23,Math.min(107,camera.fov*state.zoom))
       camera.updateProjectionMatrix()
     }
   },
   light(clock){daylight(context,clock,enhanced?{...state.flags,exposure:state.exposure}:{})},
   present(){
     if(enhanced){
       const next=cityCatalog(state.choice,state.profile.id==='eco')
       if(next!==library){
         modelsView.dispose()
         library=next
         modelsView=presentation(view.scene,store,{decorate,library})
       }
       modelsView.before(view.camera,canvas.height,modelOptions())
     }
   }
 }
 const view=createView(canvas,map,s,mobile,car,models,{...options,graphics})
 const air=wind(),streetFinish=collectionFinish()
 const decorate=(material,asset,depth)=>{
   if(asset.finish){
     streetFinish.decorate(material,depth,asset.finish,1,asset.hardware)
     return
   }
   materials.decorate(material,asset)
   air.decorate(material,asset,depth)
 }
 let library=cityCatalog(),modelsView=presentation(view.scene,store,{decorate,library})
 const showroom=studio(models,store,materials,decorate,view.scene)
 let promenade,outdoor=false
 const active=()=>city?modelsView:outdoor?promenade.view:showroom.view
 const stats=meter(view,store,state)
 const capture=diagnostic?sampler(canvas,gl,view.renderer,state):null
 let previous=0
 const bearing=new T.Vector3(),disabled=new Set(),noGrass=new Set(['blades'])
 function modelOptions(){
   disabled.clear()
   if(!state.flags.bench)disabled.add('street.bench')
   if(!state.flags.bin)disabled.add('street.bin')
   for(const name of ['palm','pine','olive','cypress'])if(!state.flags[name])disabled.add('tree.'+name)
   for(const name of ['shrub','hedge','grass'])if(!state.flags[name])disabled.add('plant.'+name)
   air.update(s.t,state.flags.wind)
   streetFinish.update({trim:state.flags.materials})
   return {disabled,hiddenParts:state.flags.grass?null:noGrass,scale:city?state.profile.models:3,
     vegetation:city?state.profile.vegetation:3,speed:city?s.speed:0,flight:city&&!!s.flight,seconds:city?s.t:undefined,
     direction:bearing.set(Math.sin(s.angle),0,-Math.cos(s.angle)),
     variants:state.variants,transitions:state.flags.transitions,prefetch:state.flags.prefetch}
 }
 function setProfile(id,options){
   const p=profile(id,display(),options)
   Object.assign(graphics,{resolution:p.resolution,ground:p.ground,air:p.air,shadows:!!p.shadowSize})
   graphics.post.enabled=city&&p.post.enabled;graphics.post.samples=p.post.samples
   texture(p.texture);store.setLimit(p.assetBytes)
   applyShadows(context.sun,view.renderer,city?p.shadowSize:0)
   view.resize(p.high)
   base.width=canvas.width;base.height=canvas.height
   $('resolution').textContent=canvas.width+' × '+canvas.height+' px · '+p.ground.draw+' m · Relieve '+p.texture+' px'+
     (p.post.enabled&&state.hdr?' · HDR':' · Directo')
   stats.reset()
   return p
 }
 function changed(){
   if(photo)finishPhoto('Captura cancelada al cambiar la vista.')
   else $('notice').hidden=true
   stats.reset()
 }
 function finishPhoto(message){
   photo=null
   $('save').disabled=false
   $('notice').textContent=message
   $('notice').hidden=!message
   base.hidden=state.mode!=='split'
   base.style.removeProperty('clip-path')
   if(state.mode==='original')deactivate(active())
   stats.reset()
 }
 function settlePhoto(){
   if(!matched)throw Error('Las cámaras han divergido')
   const {queued,pending,waiting}=view.stream.stats()
   const assets=active().stats()
   const busy=assets.pending||canvas.dataset.materials==='loading'||
     city&&(queued+pending+waiting)||outdoor&&assets.transitions
   photo.stable=busy?0:photo.stable+1
   if(performance.now()-photo.start>20000){
     finishPhoto('La escena sigue cargando. Vuelve a capturar cuando esté lista.')
     return
   }
   if(photo.stable<3)return
   const missing=assets.errors.length>0
   saveComparison(state,base,canvas,missing)
   finishPhoto(missing?'La captura incluye modelos de reserva. Puedes reintentarlo en Ajustes.':'')
 }
 function deactivate(p){
   if(p.suspend){p.suspend();return}
   p.before(view.camera,canvas.height,{enabled:false});p.after()
 }
 const ui=controls(state,{
   profile:setProfile,
   resize(){
     const {id,texture,shadowSize,post}=state.profile
     state.profile=setProfile(id,{texture,shadowSize,post})
   },
   changed,
   materials,
   focus(value){
     focus=value==='route'?null:streetFocus(view.scene,s.player(),value)
     return !!focus||value==='route'
   },
   release(){deactivate(active())},
   time(m){s.time=Math.floor(s.time/1440)*1440+m;s.rhythm=rhythm(s.time)},
   travel(id,studio,show){
     if(outdoor&&!show)promenade.leave()
     else if(!outdoor)deactivate(active())
     const wasCity=city
     city=!studio
     outdoor=show
     showroom.mount(studio&&!show?id:null)
     if(wasCity!==city){
       if(!city){
         releaseShadow(context.sun)
         atlases=releaseAtlases(view.scene,view.renderer)
       }
       // The three scenes share the context, never a pair of multisample
       // buffers. Resize also recreates the game's post targets on return.
       const p=state.profile
       graphics.post.enabled=city&&p.post.enabled
       if(city)applyShadows(context.sun,view.renderer,p.shadowSize)
       view.resize(p.high)
     }
     if(city)pose=gotoScene(s,id)
     else if(outdoor){
       promenade??=exhibition(context,models,store,materials,showroom.environment,graphics.post)
       s.time=promenade.set(id);s.rhythm=rhythm(s.time);s.t=0
     }
     else{s.time=650;s.rhythm=rhythm(s.time);s.t=0}
     previous=0
     return s.time
   },
   save(){
     photo={start:performance.now(),stable:0}
     $('save').disabled=true
     $('notice').hidden=false
     $('notice').textContent='Preparando las dos vistas…'
     if(state.mode==='original'){base.hidden=false;base.style.clipPath='none'}
   },
   retry(){active().retry()},
   camera(){if(city){if(focus)ui.focus('route');else pose.mode=(pose.mode+1)%4}}
 })
 function tick(dt){
   const keys=state.keys
   const moving=Object.keys(keys).length>0
   if(!state.playing&&!moving)return
   if(city){
     if(focus&&(moving||state.playing))ui.focus('route')
     for(let left=dt;left>0;left-=1/60)s.tick(Math.min(left,1/60),keys)
     if(state.playing)ui.clock(s.time)
   }else if(outdoor){
     if(moving)promenade.move(state,dt)
     if(state.playing)s.t+=dt
   }else if(state.playing){state.orbit+=dt*.32;s.t+=dt}
 }
 const equality=new T.Matrix4(),projection=new T.Matrix4()
 const initialScene=state.id
 let requested=city&&state.id!=='vuelo'&&['bench','bin'].includes(query.get('enfoque'))?query.get('enfoque'):null
 if(query.has('hora')&&/^\d{1,4}$/.test(query.get('hora'))&&+query.get('hora')<1440){
   $('hour').value=query.get('hora');$('hour').oninput()
 }
 let matched=true,currentCamera
 function draw(useNew,both){
   enhanced=useNew
   const f=state.flags,p=state.profile
   const shadows=enhanced?f.shadows:!!p.shadowSize
   // Stopping the map pass alone leaves the previous texture visible to
   // compiled receivers. The light count must also change for this side.
   context.sun.castShadow=view.renderer.shadowMap.enabled=shadows
   view.renderer.toneMappingExposure=enhanced?state.exposure:1.065
   graphics.reflections=enhanced?f.reflections:p.reflections
   graphics.lighting=enhanced?f.lighting:p.lighting
   graphics.post.set(enhanced?f:p.post)
   facade.active.value=materials.active.value=enhanced&&f.materials
   facade.blend.value=f.antiTile
   let camera
   if(city){
     // The simulation advances once. Drawing twice must not advance wheels,
     // the clock, wind or the follow-camera integrator a second time.
     try{view.draw(0,pose.mode,state.orbit,pose.lift+state.lift)}finally{modelsView.after()}
     camera=view.camera
   }else if(outdoor)camera=promenade.render(state,s,enhanced)
   else camera=showroom.render(view.renderer,state,s,enhanced,modelOptions())
   currentCamera=camera
   if(both){
     if(!enhanced){equality.copy(camera.matrixWorld);projection.copy(camera.projectionMatrix)}
     else matched=equality.equals(camera.matrixWorld)&&projection.equals(camera.projectionMatrix)
   }
   stats.pass(enhanced?'enhanced':'original')
 }
 function loop(ms){
   const dt=previous?Math.min(.1,(ms-previous)/1000):0
   previous=ms
   if(!photo)tick(dt)
   capture?.begin()
   const both=state.mode==='split'||!!photo
   if(both||state.mode==='original'){
     draw(false,both)
     if(both)left.drawImage(canvas,0,0)
   }
   if(both||state.mode==='enhanced')draw(true,both)
   capture?.end(stats.passes())
   if(photo)settlePhoto()
   if(requested){
     const {queued,waiting,pending}=view.stream.stats()
     if(state.id!==initialScene||state.playing||state.orbit||state.focus!=='route')requested=null
     else if(!queued&&!waiting&&!pending){ui.focus(requested);requested=null}
   }
   if(first){$('splash').hidden=true;first=false}
   stats.frame(performance.now(),active())
   requestAnimationFrame(frame)
 }
 function frame(ms){try{loop(ms)}catch(err){fail(err)}}
 document.addEventListener('visibilitychange',()=>{previous=0;stats.reset()})
 if(diagnostic){
   let glError=0
   window.brisaGraphics=()=>({
     scene:state.id,profile:state.profile.id,mode:state.mode,time:s.time,point:[...s.player()],matched,
     matrices:[...(currentCamera??view.camera).matrixWorld.elements],projection:[...(currentCamera??view.camera).projectionMatrix.elements],
     stats:stats.read(),models:active().stats(),
     city,outdoor,atlases,focus:state.focus,choice:state.choice,vehicle:state.vehicle,reference:state.reference,sectors:view.stream.stats(),
     settings:{flags:{...state.flags},texture:state.profile.texture,shadow:state.profile.shadowSize,
       samples:state.profile.post.samples,exposure:state.exposure},materials:canvas.dataset.materials,ready:!first,glError:glError||=gl.getError()
   })
   Object.assign(window.brisaGraphics,{measure:capture.measure,photo:capture.photo,system:capture.system,gpu,
     scene:ui.changeScene,profile:ui.changeProfile,mode:ui.mode})
 }
 requestAnimationFrame(frame)
}
start().catch(fail)
