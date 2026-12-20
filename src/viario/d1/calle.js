import {nacional,ferrocarril,cotaN,cotaCV} from './rasante.js'
import {pisoSenda} from '../viaVerde.js'
import {giros} from './giros.js'
import {liberaCalzada} from './bodega.js'
import {peral,galileo,puente,via,bodolz,jutge,gual,
 castello,camp,carles,puerto,querol,estadi,lateral} from './trazas.js'

// Detenciones medidas por la posición del rótulo y el borde de la
// calzada transversal. La distancia de espera incluye el morro.
export const detenciones=[
 [133524490,478.75],[23970732,625.68],[586081322,396.09],
 [gual,-1026.46],[34379223,436.37]
]
export function configura(plan,map){
 const {runs,footpaths}=plan
 plan.volumes=liberaCalzada
 for(const r of runs.values()){
   r.lit=true
   if(!r.left||!r.right)r.walkSide=r.left?-1:r.right?1:0
   r.tiles={color:'#c6c1b6'}
 }
 const losa={color:'#dfcfb3',ink:'#b8745d',band:'#bf745e',step:4.08}
 for(const id of [bodolz,34379223,jutge,gual,castello,705754432,camp,carles,24020083,40850412,puerto,estadi,lateral,querol])
   runs.get(id).tiles=losa
 runs.get(puente).deck=(x,z)=>cotaN(nacional.s(x,z))
 runs.get(via).deck=(x,z)=>cotaCV(ferrocarril.s(x,z))
 // Accesos de naves con bordillo rebajado y banda amarilla. No
 // prolongar la rampa por el interior de las parcelas industriales.
 for(const [id,k,n,width] of [
   [peral,1,-1238.5,4.07],[peral,1,-1252.7,4.26],[peral,1,-1302.7,5.75],
   [peral,1,-1348.71,5.12],[peral,-1,-1281.55,3.98],
   [586081322,1,421.91,3.63],[galileo,-1,-1295.31,5.33],[galileo,1,-1255.74,3.76],
   [camp,1,-991.43,3.49],[camp,1,-968.9,3.94],[24020083,1,-1088.71,3.37]
 ]){
   const r=runs.get(id),s=r.chain(n)
   if(!r.cuts.some(c=>Math.abs(c.s-s)<2))r.cuts.push({k,s,width,paint:true})
 }
 for(const [id,n] of detenciones){
   const r=runs.get(id),s=r.chain(n)
   r.stop=r.at(s)
   r.stopFromStart=true
   r.hold=r.length-s+2.61
 }
 // No dejar la cebra heredada por debajo de la recién alineada.
 for(const [x,z] of map.crossings)if(plan.inside(x,z)&&plan.marks.some(m=>
   Math.hypot(m.p[0]-x,m.p[1]-z)<2.06))plan.repainted.add(x+','+z)
 // El aparcabicis de la bodega se abre hacia la acera, a poniente del eje.
 footpaths.set(192284281,[[-1097.9,432.5],[-1098.54,423.3],[-1098.96,419.33],[-1100.43,413.78],[-1101.1,401.2]])
 const pasajes=[[192284281,2.09]]
 pisoSenda(plan,pasajes.flatMap(([id,w])=>footpaths.has(id)?[{id,w,p:footpaths.get(id)}]:[]))
 giros(plan)
}
