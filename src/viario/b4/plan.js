import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {dibujaGlorietas} from '../glorieta.js'
import {perfiles,acceso,sustituidas,limites,enB4,aparcamiento,pasos,bocas,aceras,carriles,glorietas} from './secciones.js'

// El lote B4 es un plan aparte con la misma forma que los anteriores.
export const loteB4={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB4,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,cycles:carriles,rings:glorietas,
 draw(vista){
   marcasLote(vista)
   dibujaGlorietas(glorietas,vista)
 },mapped:true}

export const planB4=(map,setbacks,obstacles,parked)=>planLote(loteB4,'b4',map,setbacks,obstacles,parked)
