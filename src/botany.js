import {copa,materialDeCopa,pino,eucalipto} from './flora/follaje.js'

// Las plantas sueltas del juego, por especie. Las formas y su sombreado están en
// `flora/follaje.js`; aquí se reparten una vez, con el material ya puesto.
export const foliageGeometry=copa
export function vegetation(){
 const result={}
 for(const key of ['Olivo','Cipres','Seto','Flor','Pino']){
   const g=copa(key)
   g.userData.finishMaterial=materialDeCopa(key)
   result[key]=g
 }
 return result
}
export const umbrella=pino
export {eucalipto}
