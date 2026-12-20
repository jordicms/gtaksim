import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {perfiles,acceso,sustituidas,limites,enC4,aparcamiento,pasos,bocas,aceras,ensanches} from './secciones.js'

// El lote C4 es un plan aparte con la misma forma que los anteriores.
export const loteC4={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC4,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,draw:marcasLote,mapped:true}

export const planC4=(map,setbacks,obstacles,parked)=>planLote(loteC4,'c4',map,setbacks,obstacles,parked)
