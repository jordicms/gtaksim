import {montemolino} from './montemolino.js'
import {nacional,ferrocarril,cotaN,cotaCV} from './rasante.js'
import {caminos} from './caminos.js'
import {pisoSenda} from '../viaVerde.js'
import {giros,motorSur} from './giros.js'
import {liberaCalzada} from './bodega.js'
import {peral,galileo,puente,via,bodolz,jutge,gual,
 castello,camp,carles,puerto,querol,estadi,lateral,proyeccionAcera} from './trazas.js'

// Detenciones medidas por la posición del rótulo y el borde de la
// calzada transversal. La distancia de espera incluye el morro.
export const detenciones=[
 [133524490,478.75],[23970732,625.68],[586081322,396.09],
 [gual,-1026.46],[34379223,436.37],[40850412,-1020.04]
]
export function configura(plan,map){
 const {runs,footpaths}=plan
 plan.volumes=liberaCalzada
 for(const r of runs.values()){
   r.lit=true
   if(r.p.length>2&&(r.left||r.right))r.walkProjection=proyeccionAcera(r)
   if(!r.left||!r.right)r.walkSide=r.left?-1:r.right?1:0
   r.tiles={color:'#c6c1b6'}
   // Camino de Montemolino: sigue sin arcén en ../puntas y llega a ras.
   if(r.id===24277288){r.arcen=3.02;r.cuts.push({s:r.length,width:.44,joined:true})}
 }
 // Las aceras anteriores de B1 y B2 llegan a ras del terreno. Lo
 // mismo ocurre en los tres empalmes al este y el lateral sur de
 // la glorieta. La transición es de malla, no un vado de parcela.
 for(const id of [586081323,170245643,24020081,bodolz,705754432,
    camp,40850412,173660887,586083763]){
   const r=runs.get(id),[x,z]=r.p[0]
   const inicio=Math.abs(z-360)<.001||Math.abs(x+900)<.001||Math.abs(z-720)<.001
   r.cuts.push({s:inicio?0:r.length,width:.44,joined:true})
 }
 // La banda al pie del muro o tras la batería no sirve para
 // generar un paseo. Se conserva el andén opuesto, sin desplazar coches.
 for(const id of [peral,querol,586083763])runs.get(id).walkSide=1
 runs.get(galileo).walkSide=-1
 const losa={color:'#dfcfb3',ink:'#b8745d',band:'#bf745e',step:4.08}
 for(const id of [bodolz,34379223,jutge,gual,castello,705754432,camp,carles,24020083,40850412,puerto,estadi,lateral,querol])
   runs.get(id).tiles=losa
 // Carles Salvador: loseta roja con paños crema, en las fotos de noviembre de 2024.
 for(const id of [24020083,40850412])runs.get(id).tiles={color:'#c98f80',ink:'#e7dcc6',step:4.6,tramo:1.9}
 runs.get(202962513).tiles={color:'#bfaf92'}
 runs.get(puente).deck=(x,z)=>cotaN(nacional.s(x,z))
 runs.get(via).deck=(x,z)=>cotaCV(ferrocarril.s(x,z))
 // Accesos de naves con bordillo rebajado y banda amarilla. No
 // prolongar la rampa por el interior de las parcelas industriales.
 for(const [id,k,n,width] of [
   // V54–64. Frente de las naves, sin rebaje en una medianera,
   // la baranda o una puerta peatonal. En Font Tallada el vado
   // coincide con la entrada ya construida entre los dos pilares.
   [peral,1,-1254.52,4.12],[peral,1,-1306.1,5.33],[peral,1,-1353.18,4.22],
   [586081323,1,364.38,5.92],[galileo,-1,-1295.31,4.98]
 ]){
   const r=runs.get(id),s=r.chain(n)
   if(!r.cuts.some(c=>Math.abs(c.s-s)<2))r.cuts.push({k,s,width,paint:true})
 }
 // V77. Dos hileras de cuadrados llegan al andén sur de Carles
 // Salvador. Rebaje ciclista sin abrir una bocacalle para coches.
 // V80. El punto heredado es ciclista. No dibujar una cebra
 // sobre los cuadrados ni generar allí una espera peatonal.
 plan.repainted.add('-1099.7,453.5')
 runs.get(carles).cuts.push({k:-1,s:2.69,width:2.72})
 // V89–93. El sur del cruce es ciclista. La cebra peatonal
 // está al norte y las otras dos en las calles transversales.
 plan.repainted.add('-1025.7,465.5')
 const avenida=runs.get(castello),rio=runs.get(173660883)
 avenida.cuts.push({s:avenida.chain(465.39),width:3.24})
 rio.cuts.push({s:rio.length,width:.45,joined:true})
 for(const [id,n] of detenciones){
   const r=runs.get(id),s=r.chain(n)
   r.stop=r.at(s,id===34379223?motorSur:0)
   r.stopFromStart=true
   r.hold=r.length-s+2.61
 }
 // No dejar la cebra heredada por debajo de la recién alineada.
 for(const [x,z] of map.crossings)if(plan.inside(x,z)&&plan.marks.some(m=>
   Math.hypot(m.p[0]-x,m.p[1]-z)<2.06))plan.repainted.add(x+','+z)
 // El aparcabicis de la bodega se abre hacia la acera, a poniente del eje.
 footpaths.set(192284281,[[-1097.9,432.5],[-1098.54,423.3],[-1098.96,419.33],[-1100.43,413.78],[-1101.1,401.2]])
 pisoSenda(plan,[{id:192284281,w:2.09,p:footpaths.get(192284281)}])
 caminos(plan)
 montemolino(plan)
 giros(plan)
}
