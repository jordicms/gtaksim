import {alumbra} from '../postes.js'
import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {losasBayer} from '../casco.js'
import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC1,aparcamiento,pasos,bocas,aceras,ensanches,ejes,guiadas} from './secciones.js'

// El lote C1 es un plan aparte con la misma forma que los anteriores.
export const loteC1={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC1,
 parking:aparcamiento,fronts:portones.c1,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,traces:ejes,guided:guiadas,draw:marcasLote,configure:losasBayer,mapped:true,
 fittings:f=>alumbra(f,'c1')}

export const planC1=(map,setbacks,obstacles,parked)=>planLote(loteC1,'c1',map,setbacks,obstacles,parked)
