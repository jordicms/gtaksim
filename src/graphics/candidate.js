import {Vector3} from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {createView as gameView} from '../render.js'
import {presentation} from './assets/presentation.js'
import {modelStore,modelSource} from './assets/models.js'
import {cityCatalog} from './assets/city.js'
import {streetModel} from './assets/street.js'
import {collectionFinish} from './materials/collection.js'
import {facadeControl,surfaceLibrary} from './materials/surfaces.js'
import {wind} from './vegetation/wind.js'
import {grow} from './vegetation/grove.js'
import {applyShadows,profile} from './quality/profiles.js'
import {daylight} from './lighting/daylight.js'
import {filmControls} from './postprocessing/film.js'

// Only the candidate bundle routes the main game's createView call here.
// The simulation, quality switch, adaptive resolution, cameras, sectors,
// missions, vehicles, aircraft and the entire HUD still belong to Brisa.
export function createView(canvas,map,s,mobile,car,models,options){
 const pack=window.graphicsPack
 delete window.graphicsPack
 const cache=modelStore({source:modelSource({pack}),codecs:{meshopt:MeshoptDecoder},async generate(kind,signal){
   if(kind!=='coast-bin'&&kind!=='avenue-palm')return grow(kind,signal)
   await new Promise(resolve=>requestAnimationFrame(resolve))
   signal.throwIfAborted()
   return streetModel(kind)
 }})
 const facade=facadeControl(options.surfaces)
 const materials=surfaceLibrary(facade.maps)
 const air=wind(),street=collectionFinish(),post=filmControls(),direction=new Vector3()
 const light={bounce:true,haze:true}
 const useOriginalInEco=new Set(['tree.pine','tree.cypress','plant.hedge','plant.shrub','plant.grass'])
 const toggle=document.getElementById('reviewGraphics'),message=document.getElementById('reviewNotice')
 let enabled=new URLSearchParams(location.search).get('graficos')!=='actual'
 let context,display,quality,showing=false,timer
 function notify(text){
   message.textContent=text
   message.hidden=false
   clearTimeout(timer)
   timer=setTimeout(()=>message.hidden=true,1500)
 }
 function decorate(material,asset,depth){
   if(asset.finish)street.decorate(material,depth,asset.finish,1,asset.hardware)
   else{
     materials.decorate(material,asset)
     air.decorate(material,asset,depth)
   }
 }
 const graphics={
   post,
   attach(value){context=value},
   light(rhythm){if(enabled)daylight(context,rhythm,light)},
   present(){
     if(!enabled||s.flight)return
     air.update(s.t,true)
     display.before(context.camera,canvas.height,{
       disabled:quality.high?null:useOriginalInEco,scale:quality.models,vegetation:quality.vegetation,
       speed:s.speed,driving:!s.foot,seconds:s.t,
       direction:direction.set(Math.sin(s.angle),0,-Math.cos(s.angle))
     })
     showing=true
   }
 }
 const view=gameView(canvas,map,s,mobile,car,models,{...options,graphics,surfaces:facade.maps})
 const resize=view.resize,draw=view.draw
 function suspend(){
   if(!showing)return
   display.before(view.camera,canvas.height,{enabled:false})
   display.after()
   showing=false
 }
 function configure(){
   facade.active.value=materials.active.value=enabled
   // The game has no exhibition loop to initialise the slats and fasteners.
   street.update({trim:enabled,lights:false})
   post.set({...quality.post,natural:enabled})
   if(!enabled)suspend()
   const label=enabled?'Propuesta':'Actual'
   toggle.textContent='Gráficos · '+label
   toggle.setAttribute('aria-pressed',String(enabled))
   canvas.dataset.graphics=enabled?'propuesta':'actual'
 }
 view.resize=(high,clarity)=>{
   if(!quality||high!==quality.high){
     display?.dispose()
     showing=false
     quality=profile(high?'alto':'eco',{width:innerWidth,height:innerHeight,mobile})
     cache.setLimit(quality.assetBytes)
     post.enabled=high
     applyShadows(context.sun,context.renderer,quality.shadowSize)
     display=presentation(view.scene,cache,{decorate,library:cityCatalog('selection',!high),
       onError(asset){notify(asset.label+' · Modelo de reserva')}})
     configure()
   }
   resize(high,clarity)
 }
 view.draw=(...args)=>{
   if(s.flight||s.room)suspend()
   try{return draw(...args)}finally{display?.after()}
 }
 toggle.parentElement.hidden=false
 if(mobile)toggle.nextElementSibling.textContent='Toca para comparar'
 toggle.onclick=()=>{
   enabled=!enabled
   if(enabled)display.retry()
   configure()
   notify(toggle.textContent)
 }
 addEventListener('keydown',e=>{
   if(e.code!=='KeyY'||e.repeat||e.metaKey||e.altKey||e.ctrlKey||s.dialog||s.photos.lens||
     e.target?.matches?.('input,textarea,select,[contenteditable]')||canvas.hidden)return
   toggle.click()
 })
 view.graphicsStats=()=>({enabled,profile:quality?.id,...display?.stats()})
 return view
}
