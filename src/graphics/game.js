import {settings} from '../mobileQuality.js'
import {loadQueue} from '../loadQueue.js'
import {Vector3,Vector4} from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {vistaPorPartes as gameView} from '../render.js'
import {deUna} from '../porPartes.js'
import {presentation} from './assets/presentation.js'
import {modelStore,modelSource,decodeModel} from './assets/models.js'
import {library} from './assets/library.js'
import {streetModel} from './assets/street.js'
import {decorateStreet} from './materials/street.js'
import {facadeControl,surfaceLibrary} from './materials/surfaces.js'
import {wind} from './vegetation/wind.js'
import {grow} from './vegetation/grove.js'
import {applyShadows,profile} from './quality/profiles.js'
import {daylight} from './lighting/daylight.js'
import {filmControls} from './postprocessing/film.js'
import {pedido,piloto} from '../acabado/piloto/salida.js'

// Use the original game view for the city, controls, simulation and cameras.
// Only the visual presentation of existing batches changes.
export const createView=(...todo)=>deUna(vistaPorPartes(...todo))
export function* vistaPorPartes(canvas,map,s,mobile,car,models,options){
 const pack=window.graphicsPack
 delete window.graphicsPack
 if(!pack)return yield* gameView(canvas,map,s,mobile,car,models,options)
 const highAssets=library(pack.assets),ecoAssets=highAssets.replace('street.bench',pack.ecoBench)
 const build=loadQueue(mobile?1:4)
 const source=modelSource({pack:pack.models})
 const cache=modelStore({
   source:(url,signal)=>build.submit(signal,()=>source(url,signal)),
   decode:(data,signal)=>build.submit(signal,()=>decodeModel(data,signal,{meshopt:MeshoptDecoder})),
   generate:(kind,signal)=>build.submit(signal,async()=>{
     if(kind!=='coast-bin'&&kind!=='avenue-palm')return grow(kind,signal)
     await new Promise(resolve=>requestAnimationFrame(resolve))
     signal.throwIfAborted()
     return streetModel(kind)
   })
 })
 const facade=facadeControl(options.surfaces)
 const materials=surfaceLibrary(facade.maps)
 const acabado=pedido()?piloto(map,facade.maps):null
 const air=wind(),trim={value:new Vector4()},post=filmControls(),direction=new Vector3()
 const light={bounce:true,haze:true}
 const useOriginalInEco=new Set(['tree.pine','tree.cypress','plant.hedge','plant.shrub','plant.grass'])
 const pieza=(id,tipo)=>s.ciudad?document.createElement(tipo):document.getElementById(id)
 const toggle=pieza('graphicsMode','button'),message=pieza('graphicsNotice','output')
 const initial=new URLSearchParams(location.search).get('graficos')
 let enabled=initial!=='actual'&&initial!=='original'
 let context,display,quality,showing=false,timer
 function notify(text){
   message.textContent=text
   message.hidden=false
   clearTimeout(timer)
   timer=setTimeout(()=>message.hidden=true,1500)
 }
 function decorate(material,asset,depth){
   if(asset.finish)decorateStreet(material,depth,trim,asset.hardware)
   else{
     materials.decorate(material,asset)
     air.decorate(material,asset,depth)
   }
 }
 const graphics={
   post,
   attach(value){context=value;acabado?.conectar(value,s,mobile)},
   // Lo que falta por hacer alrededor del jugador al llegar de un viaje.
   pending:()=>acabado?.pendientes||0,
   beside:()=>acabado?.alLado||0,
   light(rhythm,llegando){if(enabled)daylight(context,rhythm,light);acabado?.luz(rhythm,s,llegando)},
   present(){
     acabado?.cuadro(s)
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
 const view=yield* gameView(canvas,map,s,mobile,car,models,{...options,graphics,surfaces:facade.maps})
 const resize=view.resize,draw=view.draw
 function suspend(){
   if(!showing)return
   display.before(view.camera,canvas.height,{enabled:false})
   display.after()
   showing=false
 }
 function configure(){
   facade.active.value=materials.active.value=enabled
   trim.value.y=enabled?1:0
   post.set({...quality.post,natural:enabled})
   if(!enabled)suspend()
   const label=enabled?'Mejorados':'Originales'
   toggle.textContent='Gráficos · '+label
   toggle.setAttribute('aria-pressed',String(enabled))
   canvas.dataset.graphics=enabled?'mejorados':'originales'
 }
 let previousStage
 view.resize=(high,clarity,stage=high?0:4,maxPixels=Infinity)=>{
   if(stage!==previousStage){
     previousStage=stage
     const config=settings(stage,mobile)
     const rebuild=!display||quality.high!==config.high
     if(rebuild){display?.dispose();showing=false}
     quality=profile(config.id,{width:s.ciudad?.ancho??innerWidth,height:s.ciudad?.alto??innerHeight,mobile})
     graphics.ground=config.ground??quality.ground
     graphics.air=quality.air
     graphics.reflections=config.post
     graphics.stable=config.stable
     graphics.shadows=!!config.shadows
     post.samples=config.samples
     cache.setLimit(quality.assetBytes)
     post.enabled=config.post
     applyShadows(context.sun,context.renderer,config.shadows)
     if(rebuild)display=presentation(view.scene,cache,{decorate,library:high?highAssets:ecoAssets,
       onError(asset){notify(asset.label+' · Modelo de reserva')}})
     configure()
   }
   resize(high,clarity,stage,maxPixels)
 }
 // Hasta dónde se carga y qué falta por acabar cerca, para quien abre la ciudad desde otro juego.
 view.tramos=ground=>{graphics.ground=ground}
 view.pendiente=graphics.pending
 view.draw=(...args)=>{
   if(s.flight||s.room)suspend()
   try{return draw(...args)}finally{display?.after()}
 }
 view.graphicsStats=()=>({enabled,profile:quality?.id,...display?.stats()})
 // Lo que sigue son el botón y la tecla de Brisa.
 if(s.ciudad)return view
 if(mobile)toggle.nextElementSibling.textContent='Toca para cambiar'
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
 return view
}
