import {move,yaw} from '../../geo.js'
import {sendas,pisoSenda} from '../viaVerde.js'
import {juan,guarner,avenida,cierre,limite} from './trazas.js'

export const alto=-202.03
export function configura(plan){
 const {runs,footpaths}=plan
 for(const r of runs.values()){
   r.lit=r.id!==525637952
   r.tiles={color:'#c6c1b6'}
 }
 const j=runs.get(juan),g=runs.get(guarner),a=runs.get(avenida),v=runs.get(586081310)
 const losa={color:'#dfd4ba',ink:'#a86252',step:4.83,band:'#b5765f'}
 j.tiles=g.tiles=losa
 a.tiles={...losa,step:4.7}
 a.divider=true
 a.guide=()=>a.w/4
 // El extremo ciego necesita recuperar el carril de vuelta antes
 // de la fila de estacionamiento. Abrir la separación en la curva
 // para que la esquina de la carrocería no barra el carril opuesto.
 const curvas=(r,cerca)=>{
   const centro=s=>cerca(s)?1.73:r.w/4
   r.guide=(_,p,i,s)=>centro(s)
   r.lane=(_,seed,e)=>centro((r.project(...e.from.p).s+r.project(...e.to.p).s)/2)
 }
 curvas(j,s=>s<12||s>79)
 curvas(g,s=>s<28)
 // En el ensanche de V11 se espera dentro de la acera, fuera del
 // barrido del primer vehículo que sale de la curva.
 const cruce=g.marks.find(m=>m.p[0]===-456.6)
 cruce.far=4.83
 cruce.from=4.23
 g.stop=g.at(g.chain(alto))
 g.stopFromStart=true
 // Tras cumplir el STOP se espera aún detrás de la barra hasta que
 // haya prioridad. La entrada desde la avenida necesita la bocacalle.
 g.hold=g.length-g.chain(alto)+2.85
 // Holanda llega en ángulo. En el giro a la derecha la tangente
 // corta el interior del chaflán antes del primer coche de l’Alger.
 runs.get(71810130).guide=(_,p,i)=>p[i][0]===-481.4&&p[i+1][0]>-481.4?[-483.48,-1490.67]:0
 v.blockedNode=cierre
 v.lane=()=>0
 j.blockedNode=limite
 j.walkSide=-1
 // V24. Un acceso de servicio sin salida rodada en ninguno de los
 // dos extremos. No se conecta la red del GPS a través del jardín.
 const pasaje=runs.get(525637952)
 pasaje.lane=()=>0
 const links=sendas(plan)
 const via=links.find(o=>o.id===390463584)
 // V9–13. La bicicleta sigue recta en la curva y pasa por fuera de
 // la valla al otro extremo. El asfalto se ajusta al eje real del carril.
 const p=via.p,desde=p.findIndex(([x])=>x===-399.2),hasta=p.findIndex(([x])=>x===-472.1)
 via.p=[...p.slice(0,desde),...[3,10,26,51,70,83].map(s=>j.at(s,4.87)),...p.slice(hasta)]
 for(const id of [1217387222,586081066,839714410,1188118352]){
   const p=footpaths.get(id)
   if(p)links.push({id,p,arena:true,w:id===1217387222?3.58:2.59,via:id===1217387222})
 }
 const paso=footpaths.get(71810110)
 links.push({id:71810110,p:[move(paso[0],yaw(...paso),1.6),paso.at(-1)],w:1.92})
 pisoSenda(plan,links)
 const base=plan.pavement
 plan.pavement=(x,z)=>{
   if(x>=-465&&x<=-389&&z>=-1596&&z<=-1545){
     const {s,offset}=j.project(x,z)
     if(s>0&&s<=84&&offset>=6.17&&offset<=6.34)return .133
   }
   return base(x,z)
 }
}
