import {planLote} from '../lote.js'
import {marcasLote} from '../marcas.js'
import {enlaces} from './enlaces.js'
import {dibujaGlorietas} from '../glorieta.js'
import {portones} from '../portones.js'
import {isletas,farolasMediana,dibujaMediana} from './mediana.js'
import {perfiles,acceso,sustituidas,limites,enC2,aparcamiento,pasos,bocas,aceras,ensanches,glorietas,ejes,guiadas} from './secciones.js'

// El lote C2 es un plan aparte con la misma forma que los anteriores.
export const loteC2={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enC2,
 parking:aparcamiento,fronts:portones.c2,crossings:pasos,mouths:bocas,walks:aceras,wides:ensanches,rings:glorietas,traces:ejes,guided:guiadas,islands:isletas,
 configure({runs}){
   const previo=runs.get(597036557),sur=runs.get(467794307),corte=runs.get(169409381)
   if(previo)previo.divider=true
   // L'Alameda: acera roja con paños crema, solo del lado de las casas.
   const alameda=runs.get(23977352)
   if(alameda)alameda.tiles={color:'#bd8878',ink:'#e2d5ba',step:5.2,tramo:1.8}
   if(sur)sur.tiles={color:'#f5e5cd',step:4.7,ink:'#b96d58'}
   if(corte)corte.tiles={color:'#f5e5cd',band:'#b46d5b',step:4.7,ink:'#b96d58'}
 },
 fittings({run,sign,row,add}){
   farolasMediana({run,add})
   // Arbolado de Carles Sarthou, a los dos lados: posiciones de la vista pública de noviembre
   // de 2024 cerca de la estación (x −700 a −540); el resto sigue el mismo ritmo, estimado.
   const mar=run(37524041),monte=run(23958842)
   row(monte,1,.62,'tree',[-512,-523,-583,-594,-605,-616,-627,-646,-676,-685,-712,-724,-748,-760,-772,-784])
   row(monte,1,.62,'palm',[-533,-543,-552,-571.8,-655,-664,-736],6.2)
   row(mar,1,.62,'tree',[-506,-517,-529,-541,-553,-578,-590,-602,-626,-638,-650,-674,-706,-718,-730,-754,-766,-778])
   row(mar,1,.62,'palm',[-614,-662,-684,-742],5.6)
   sign(run(169409381),-719.2,4.14,'cross')
 },
 draw(vista){
   enlaces(vista)
   marcasLote(vista)
   dibujaGlorietas(glorietas,vista)
   dibujaMediana(vista)
 },mapped:true}

export const planC2=(map,setbacks,obstacles,parked)=>planLote(loteC2,'c2',map,setbacks,obstacles,parked)
