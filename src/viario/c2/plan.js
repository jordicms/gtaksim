import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {dibujaGlorietas} from '../glorieta.js'
import {perfiles,acceso,sustituidas,limites,enC2,aparcamiento,pasos,bocas,aceras,ensanches,glorietas} from './secciones.js'

// El lote C2 es un plan aparte con la misma forma que los anteriores.
export const loteC2={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC2,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,
 draw(vista){
   marcasLote(vista)
   dibujaGlorietas(glorietas,vista)
 },mapped:true}

export const planC2=(map,setbacks,obstacles,parked)=>planLote(loteC2,'c2',map,setbacks,obstacles,parked)
