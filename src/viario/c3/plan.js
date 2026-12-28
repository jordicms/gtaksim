import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {isletasAntoni} from '../casco.js'
import {cuerpos} from '../glorieta.js'
import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC3,aparcamiento,pasos,bocas,aceras} from './secciones.js'

// El lote C3 es un plan aparte con la misma forma que los anteriores.
export const loteC3={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC3,
 parking:aparcamiento,fronts:portones.c3,crossings:pasos,mouths:bocas,walks:aceras,draw:marcasLote,mapped:true,
 // La franja roja de la Vinya y las tiras del Raïm (vistas de 2024).
 configure({runs}){
   if(runs.has(23977315))runs.get(23977315).tiles={color:'#dfd8cb',band:'#b98578',desde:.8}
   if(runs.has(23977356))runs.get(23977356).tiles={color:'#e0d9ca',ink:'#b98578',step:3.4,tramo:.55}
 },
 islands:plan=>cuerpos(isletasAntoni(plan))}

export const planC3=(map,setbacks,obstacles,parked)=>planLote(loteC3,'c3',map,setbacks,obstacles,parked)
