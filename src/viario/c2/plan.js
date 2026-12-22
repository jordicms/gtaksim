import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {enlaces} from './enlaces.js'
import {dibujaGlorietas} from '../glorieta.js'
import {portones} from '../portones.js'
import {perfiles,acceso,sustituidas,limites,enC2,aparcamiento,pasos,bocas,aceras,ensanches,glorietas,ejes,guiadas} from './secciones.js'

// El lote C2 es un plan aparte con la misma forma que los anteriores.
export const loteC2={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC2,
 parking:aparcamiento,fronts:portones.c2,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,traces:ejes,guided:guiadas,
 configure({runs}){
   const previo=runs.get(597036557),sur=runs.get(467794307),corte=runs.get(169409381)
   if(previo)previo.divider=true
   if(sur)sur.tiles={color:'#f5e5cd',step:4.7,ink:'#b96d58'}
   if(corte)corte.tiles={color:'#f5e5cd',band:'#b46d5b',step:4.7,ink:'#b96d58'}
 },
 fittings({run,sign}){
   sign(run(169409381),-719.2,4.14,'cross')
 },
 draw(vista){
   enlaces(vista)
   marcasLote(vista)
   dibujaGlorietas(glorietas,vista)
 },mapped:true}

export const planC2=(map,setbacks,obstacles,parked)=>planLote(loteC2,'c2',map,setbacks,obstacles,parked)
