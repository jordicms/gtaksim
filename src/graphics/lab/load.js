import {linkAirport} from '../../airfield.js'
import {survey} from '../../survey.js'
import {simulation} from '../../sim.js'
import {litoral} from '../../litoral.js'
import {levante} from '../../levante.js'
import {surfaceMap} from '../../texture.js'
import {prepareSurfaces} from '../../surfaceMaps.js'
import {facadeControl} from '../materials/surfaces.js'
import {modelStore,modelSource} from '../assets/models.js'
import {grow} from '../vegetation/grove.js'
import {streetModel} from '../assets/street.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {observeStorage} from '../diagnostics/gpu.js'

function unpack(key){
 const bytes=Uint8Array.from(atob(window[key]),c=>c.charCodeAt(0))
 window[key]=null
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
}
const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
export async function load(canvas,mobile,status,diagnoseMemory=false){
 const gl=canvas.getContext('webgl2',{antialias:!mobile,powerPreference:'high-performance'})
 if(!gl)throw Error('El laboratorio necesita WebGL 2. Brisa.html mantiene la vista cenital.')
 const gpu=diagnoseMemory?observeStorage(gl):null
 const map=await unpack('pack').json()
 linkAirport(map)
 map.street=survey(map)
 const s=simulation(map)
 status.textContent='Preparando el paseo y los vehículos…'
 await tick()
 const [car,models,worker,grain]=await Promise.all([
   unpack('levante').arrayBuffer().then(levante),
   Promise.all(['litoral','paseo'].map(k=>unpack(k).arrayBuffer())).then(args=>litoral(...args)),
   unpack('workerCode').text(),
   surfaceMap(gl,async()=>{
     const data=window.ktx?unpack('ktx'):await fetch('./detalle.ktx2')
     if(!data.ok)throw Error('KTX2')
     return new Uint8Array(await data.arrayBuffer())
   })
 ])
 async function generate(kind,signal){
   if(kind!=='coast-bin'&&kind!=='avenue-palm')return grow(kind,signal)
   await tick()
   signal.throwIfAborted()
   return streetModel(kind)
 }
 const store=modelStore({source:modelSource({pack:window.graphicsPack}),generate,codecs:{meshopt:MeshoptDecoder}})
 const textureSource=window.reliefPack||'./relieve.webp'
 const levels=new Map()
 let current,wanted
 function texture(size){
   wanted=size
   if(!levels.has(size)){
     // Keep the completion of a slow 512 px decode from reporting that
     // Eco is ready while the smaller texture is still loading.
     const level={}
     const dataset={set materials(status){
       level.status=status
       if(size===wanted)canvas.dataset.materials=status
     }}
     level.maps=prepareSurfaces({dataset},size===256,textureSource)
     levels.set(size,level)
   }
   const level=levels.get(size)
   current=level.maps
   canvas.dataset.materials=level.status
 }
 texture(mobile?256:512)
 const facade=facadeControl({get value(){return current.value}})
 status.textContent='Construyendo la ciudad y la luz…'
 await tick()
 return {gl,gpu,map,s,models,car,store,texture,facade,options:{
   source:worker,grain,surfaces:facade.maps,manifest:window.zones,base:document.baseURI
 }}
}
