import {pieza} from '../pieza.js'
import {leer,casillaDe} from './hechas.js'

// Pide las fachadas ya montadas de alrededor y las suelta en cuanto se han puesto.
// La casilla que no exista o no llegue se construye aquí, como siempre: el archivo
// suelto y quien se quede sin conexión no notan nada. Con `hechas=no` en la
// dirección se construyen todas aquí.
const TARDA=4000
export function montadas(manifest,perfil,pide=pieza,reloj=()=>performance.now()){
 const casillas=new Map()
 return {
   casilla(p){const k=casillaDe(perfil,p);return manifest?.[k]?k:null},
   // El lector de una casilla; `null` si hay que construir aquí y `undefined` si está de camino.
   lector(k){
     if(!k)return null
     let q=casillas.get(k)
     if(!q){
       casillas.set(k,q={desde:reloj(),de:undefined})
       pide(k).then(b=>{q.de=leer(b)}).catch(()=>{q.de=null})
     }
     return q.de===undefined&&reloj()-q.desde>TARDA?null:q.de
   },
   // Solo se quedan las que aún hacen falta.
   limpiar(faltan){for(const [k,q] of casillas)if(!faltan.has(k)&&q.de!==undefined)casillas.delete(k)},
   get cuantas(){return casillas.size}
 }
}
