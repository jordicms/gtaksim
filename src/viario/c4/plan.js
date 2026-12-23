import {planLote} from '../lote.js'
import {dibuja,elementos,configura} from './comin.js'
import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC4,aparcamiento,pasos,bocas,aceras,ensanches,ejes,guiadas} from './secciones.js'

// El lote C4 es un plan aparte con la misma forma que los anteriores.
export const loteC4={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC4,
 parking:aparcamiento,fronts:portones.c4,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,
 traces:ejes,guided:guiadas,mapped:true,pedestrians:true,configure:configura,fittings:elementos,draw:dibuja}

export const planC4=(map,setbacks,obstacles,parked)=>planLote(loteC4,'c4',map,setbacks,obstacles,parked)
