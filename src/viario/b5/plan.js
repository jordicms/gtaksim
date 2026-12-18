import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {perfiles,acceso,sustituidas,limites,enB5,aparcamiento,pasos,bocas,aceras,ensanches} from './secciones.js'

// El lote B5 es un plan aparte con la misma forma que los anteriores.
export const loteB5={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB5,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,draw:marcasLote,mapped:true}

export const planB5=(map,setbacks,obstacles,parked)=>planLote(loteB5,'b5',map,setbacks,obstacles,parked)
