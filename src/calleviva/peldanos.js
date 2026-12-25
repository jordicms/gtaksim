import {terrainBed} from '../terrain.js'

// Medidas de las escaleras de acceso: huella, tabica y fondo del rellano, en metros.
export const HUELLA=.3,TABICA=.17,FONDO=1.05
// El suelo que se ve: la malla de seis metros de la casilla, algo por debajo del terreno.
export function sueloVisto(height){
 const nodos=new Map(),nodo=(x,z)=>{const c=x+','+z;if(!nodos.has(c))nodos.set(c,[x,(height.lecho??height)(x,z)-.23,z]);return nodos.get(c)}
 return (x,z)=>terrainBed(x,z,nodo,height.corridor)
}
