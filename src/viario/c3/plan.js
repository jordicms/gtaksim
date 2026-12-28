import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {isletasAntoni} from '../casco.js'
import {cuerpos} from '../glorieta.js'
import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC3,aparcamiento,pasos,bocas,aceras} from './secciones.js'

// El lote C3 es un plan aparte con la misma forma que los anteriores.
export const loteC3={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC3,
 parking:aparcamiento,fronts:portones.c3,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasLote,mapped:true,islands:plan=>cuerpos(isletasAntoni(plan))}

export const planC3=(map,setbacks,obstacles,parked)=>planLote(loteC3,'c3',map,setbacks,obstacles,parked)
