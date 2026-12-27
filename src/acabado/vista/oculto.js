import {calles} from '../calles/indice.js'
import {abre} from './lista.js'
import {abreJunta} from './junta.js'
import {pieza} from '../pieza.js'
import {vale,firma,estado} from './firma.js'

// Deja de dibujar las piezas fijas que no se ven desde el trozo de calle donde
// está la cámara. Lo dice una lista hecha antes con scripts/acabado/oculto.mjs.
// En el juego las fichas llegan sin lista: la compilación las junta todas en un
// archivo aparte (scripts/listas.mjs), que se pide con el primer cuadro. Hasta que
// llega, o si no llega, se dibuja todo.
// Lo que no sale en ella, o ha cambiado, se dibuja. Las tapadas pasan de la capa
// 0 a esta: su sombra se sigue calculando.
export const TAPADA=7
// Cada cuántos cuadros se buscan piezas recién cargadas, y en cuántos trozos.
const CADA=20,TROZOS=12
export function recorte(scene,altura,renderer){
 const mapa=renderer.shadowMap,sombrear=mapa.render
 mapa.render=(luces,escena,camera)=>{
   const capas=camera.layers.mask
   if(tapadas.size)camera.layers.enable(TAPADA)
   try{sombrear.call(mapa,luces,escena,camera)}finally{camera.layers.mask=capas}
 }
 const listas=calles.filter(c=>c.vista).map(c=>abre(c.vista)),fichas=new WeakMap(),tapadas=new Set()
 let falta=!listas.length,pedida=false
 const pide=()=>{pedida=true;pieza('listas').then(b=>{listas.push(abreJunta(b))}).catch(()=>{}).finally(()=>{falta=false})}
 let cual=null,espera=0,cola=[],trozo=0,reparte=new URLSearchParams(globalThis.location?.search).get('reparto')!=='no'
 function nombre(o){
   const e=estado(o),f=fichas.get(o)
   if(f?.e===e&&f.x===o.matrixWorld.elements[12]&&f.y===o.matrixWorld.elements[13]&&f.z===o.matrixWorld.elements[14])return f.n
   const n=firma(o)
   fichas.set(o,{e,x:o.matrixWorld.elements[12],y:o.matrixWorld.elements[13],z:o.matrixWorld.elements[14],n})
   return n
 }
 const ver=o=>{o.layers.disable(TAPADA);o.layers.enable(0);tapadas.delete(o)}
 function todo(){for(const o of tapadas)ver(o);cual=null;cola=[]}
 // Al cambiar de casilla, lo que ya asoma se enseña en el acto. Buscar qué más
 // se puede tapar no corre prisa y se reparte entre varios cuadros.
 function repasa(otra){
   if(otra)for(const o of tapadas)if(!cual.tapa(nombre(o)))ver(o)
   cola=[]
   scene.traverse(o=>{if(o.isMesh)cola.push(o)})
   for(const o of tapadas)if(!o.parent)ver(o)
   trozo=reparte?Math.ceil(cola.length/TROZOS):cola.length
   sigue()
 }
 function sigue(){
   for(let n=trozo;n&&cola.length;n--){
     const o=cola.pop(),ya=tapadas.has(o)
     if(!ya&&!o.layers.isEnabled(0)||!vale(o))continue
     if(!cual.tapa(nombre(o))){if(ya)ver(o)}
     else if(!ya){o.layers.disable(0);o.layers.enable(TAPADA);tapadas.add(o)}
   }
 }
 return {
   get tapadas(){return tapadas.size},
   // Para quien mide o hace fotos: si aún se espera la lista, y si la hay.
   get pendiente(){return falta},
   get lista(){return listas.length>0},
   actualizar(camera,activo){
     if(falta&&!pedida)pide()
     const {x,y,z}=camera.position
     let hay=null
     if(activo)for(const l of listas){
       // Desde más arriba se ve por encima de las tapias.
       if(y-altura(x,z)>l.alto)continue
       if(hay=l.en(x,z))break
     }
     if(!hay){if(cual)todo();return}
     if(hay.k===cual?.k&&espera++<CADA){if(cola.length)sigue();return}
     const otra=hay.k!==cual?.k
     cual=hay;espera=0;repasa(otra)
   },
   todo,
   repartir(v){reparte=v}
 }
}
