import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {perfiles,acceso,sustituidas,limites,enB2,aparcamiento,pasos,bocas,aceras} from './secciones.js'

// El lote B2 es un plan aparte con la misma forma que los de A y B1.
// El tráfico conserva la anchura cartográfica y las reglas generales.
export const loteB2={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB2,
 parking:aparcamiento,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasLote,mapped:true,
 // Dolors pasa de una franja de casillas a la otra dentro del lote.
 merge:true}

export const planB2=(map,setbacks,obstacles,parked)=>planLote(loteB2,'b2',map,setbacks,obstacles,parked)
