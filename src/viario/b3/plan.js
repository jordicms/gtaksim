import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {perfiles,acceso,sustituidas,limites,enB3,aparcamiento,pasos,bocas,aceras,guiadas} from './secciones.js'

// El lote B3 es un plan aparte con la misma forma que los de A, B1 y B2.
// El tráfico conserva la anchura cartográfica y las reglas generales.
export const loteB3={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB3,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasLote,mapped:true,guided:guiadas}

export const planB3=(map,setbacks,obstacles,parked)=>planLote(loteB3,'b3',map,setbacks,obstacles,parked)
