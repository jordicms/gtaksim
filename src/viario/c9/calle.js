import {move,yaw} from '../../geo.js'
import {sendas,pisoSenda} from '../viaVerde.js'
import {giros,trafico} from './giros.js'
import {pistas} from './secciones.js'
import {avenida,hotel,playa,pedrera,termal,bolsa,puente,bifurca,enlace,costa} from './trazas.js'

export const alto=-1738.55
export function configura(plan,map){
 const {runs,footpaths,paths}=plan
 for(const r of runs.values()){
   r.lit=r.id!==bolsa
   r.tiles={color:'#c6c2b9'}
 }
 const losa={color:'#dfd4ba',ink:'#a86252',step:4.7,band:'#b5765f'}
 for(const id of [avenida,839714417,24030997,hotel,playa])runs.get(id).tiles=losa
 for(const id of [avenida,839714417,...costa]){
   const r=runs.get(id)
   r.divider=id!==avenida
   r.guide=()=>r.w/4
 }
 const salida=runs.get(hotel)
 salida.stop=salida.at(salida.chain(alto))
 salida.stopFromStart=true
 salida.hold=salida.length-salida.chain(alto)+2.83
 for(const m of plan.marks){
   // El paso de la bifurcación desemboca en el ensanche de la vía
   // verde. Esperar en él deja libre el barrido del giro desde el
   // puente incluso cuando el vehículo abre la curva hacia Pedrera.
   if(m.id===71810132)m.from=5.94
   if(m.p[1]< -1790)m.bici=true
   else if(m.p[1]< -1730)m.signal='avenue'
 }
 // Mantener la prioridad hasta haber abandonado la zona de conflicto
 // común de las dos bocas a cada lado del ferrocarril.
 plan.junctions=[
   [[9.6,-1797.3],[10.9,-1796.6],[15.7,-1793.9],[20.5,-1801.3]],
   [[3.9,-1776.7],[1.6,-1772.2],[8.4,-1772.6]]
 ]
 // El tramo detrás de la puerta de Gurugú (V40–41) sigue existiendo.
 // Solo se separa su componente del GPS. El último nudo público se
 // conserva en la propia puerta para llegar desde ambos ramales.
 const privado=24033475,p=paths.get(privado)??map.roads.find(r=>r.id===privado).p
 paths.set(privado,[move(p[0],yaw(...p),1.87),...p.slice(1)])
 // Pedrera. En torno a la isla de adelfas las bocas son de acceso
 // compartido. El pasillo de la bolsa es de sentido único.
 for(const id of [288598295,bolsa])runs.get(id).lane=()=>0
 for(const id of [pedrera,termal,puente,bifurca,71810132]){
   const r=runs.get(id)
   r.lane=r.guide=()=>r.w/4
 }
 // Dos ruedas y peatones cruzan a nivel de Termalisme. La vía de
 // tierra paralela, la pista asfaltada y la calle bajo el puente tienen
 // plataformas distintas.
 giros(runs)
 trafico(plan)
 const links=sendas(plan)
 for(const [id,w] of pistas)links.push({id,p:footpaths.get(id),w,arena:true,via:id===1217387222})
 for(const id of [586081103,677424130]){
   const p=footpaths.get(id)
   links.push({id,p:[move(p[0],yaw(...p),1.83),...p.slice(1,-1),move(p.at(-1),yaw(p.at(-1),p.at(-2)),3.08)],w:3.26})
 }
 const via=links.find(o=>o.id===390463584)
 const i=via.p.findIndex(([x])=>x===-35.9)
 via.p.splice(i,4,[-33.83,-1775.55],[-38.55,-1772.83],[-41.56,-1768.77],
   [-46.34,-1758.44],[-49.06,-1754.41],[-53.29,-1751.23],[-57.45,-1749.32])
 pisoSenda(plan,links)
}
