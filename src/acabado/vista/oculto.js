import {calles} from '../calles/indice.js'
import {abre} from './lista.js'
import {vale,firma,estado} from './firma.js'

// Deja de dibujar las piezas fijas que no se ven desde el trozo de calle donde
// está la cámara. Lo dice una lista hecha antes con scripts/acabado/oculto.mjs.
// Lo que no sale en ella, o ha cambiado, se dibuja. Las tapadas pasan de la capa
// 0 a esta: su sombra se sigue calculando.
export const TAPADA=7
// Cada cuántos cuadros se buscan piezas recién cargadas.
const CADA=20
export function recorte(scene,altura,renderer){
 const mapa=renderer.shadowMap,sombrear=mapa.render
 mapa.render=(luces,escena,camera)=>{
   const capas=camera.layers.mask
   if(tapadas.size)camera.layers.enable(TAPADA)
   try{sombrear.call(mapa,luces,escena,camera)}finally{camera.layers.mask=capas}
 }
 const listas=calles.filter(c=>c.vista).map(c=>abre(c.vista)),fichas=new WeakMap(),tapadas=new Set()
 let cual=null,espera=0
 function nombre(o){
   const e=estado(o),f=fichas.get(o)
   if(f?.e===e&&f.x===o.matrixWorld.elements[12]&&f.y===o.matrixWorld.elements[13]&&f.z===o.matrixWorld.elements[14])return f.n
   const n=firma(o)
   fichas.set(o,{e,x:o.matrixWorld.elements[12],y:o.matrixWorld.elements[13],z:o.matrixWorld.elements[14],n})
   return n
 }
 const ver=o=>{o.layers.disable(TAPADA);o.layers.enable(0);tapadas.delete(o)}
 function todo(){for(const o of tapadas)ver(o);cual=null}
 function repasa(){
   for(const o of tapadas)if(!o.parent)ver(o)
   scene.traverse(o=>{
     if(!vale(o))return
     const ya=tapadas.has(o)
     if(!ya&&!o.layers.isEnabled(0))return
     if(cual.tapa(nombre(o))){if(!ya){o.layers.disable(0);o.layers.enable(TAPADA);tapadas.add(o)}}
     else if(ya)ver(o)
   })
 }
 return {
   get tapadas(){return tapadas.size},
   actualizar(camera,activo){
     const {x,y,z}=camera.position
     let hay=null
     if(activo)for(const l of listas){
       // Desde más arriba se ve por encima de las tapias.
       if(y-altura(x,z)>l.alto)continue
       if(hay=l.en(x,z))break
     }
     if(!hay){if(cual)todo();return}
     if(hay.k===cual?.k&&espera++<CADA)return
     cual=hay;espera=0;repasa()
   },
   todo
 }
}
