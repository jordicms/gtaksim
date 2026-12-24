import {autopista,desert,ratlla,inferiores} from './trazas.js'
import {cotaAP,superiores} from './nivel.js'
import {solidosAP} from './defensas.js'
import {dibuja} from './autopista.js'
import {dibujaSendas} from '../../parcelasH/sueltas/sendas.js'

// Lote de la autopista: las 24 vías de sus dos calzadas y los dos puentes que la
// cruzan sin lote. No ocupa casillas: cada vía es suya entera y lo demás sigue en
// el lote de su sitio. Ver docs/fidelidad/viario/ap7.
const perfiles=new Map([...autopista.map(id=>[id,[7.4,0,0,'b1']]),[desert,[6.8,0,0,'b1']],[ratlla,[6.4,0,0,'b1']],
 // Bajo la autopista el camino de Montornés va sin acera: no cabe entre los muros.
 [inferiores.find(p=>p.id==='montornes').via,[4.4,0,0,'b1']],[25924492,[4.4,0,0,'b1']]])
export const loteAP7={
 profiles:perfiles,access:new Set(),replaced:new Set(),bounds:[],inside:()=>false,whole:new Set(perfiles.keys()),merge:true,metros:true,
 parking:[],crossings:[],mouths(){},islands:solidosAP,guided:new Set(autopista),mapped:true,
 configure(plan){
   for(const r of plan.runs.values()){r.lit=true;r.sinFarolas=true}
   // Todo va a la cota de arriba: en un paso el terreno es el del camino de abajo.
   for(const id of autopista){const r=plan.runs.get(id);if(r){r.deck=cotaAP;r.lane=r.guide=()=>1.7}}
   for(const p of superiores){const r=plan.runs.get(p.id);if(r)r.deck=(x,z)=>p.cota(p.paso.s(x,z))}
 },
 draw(view){dibuja(view);if(view.viario.runs.size)dibujaSendas(view)}
}
