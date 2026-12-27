import {dist} from '../../geo.js'
import {carrilLibre} from '../g1/calle.js'
import {cotaPuente,paso as tablero} from './nivel.js'
import * as v from './secciones.js'

const dobles=[v.parreta,v.cruce,v.parretaO,v.palmes,v.rampa,v.carrerassa,v.barranquet,v.palmesEntra]
export function configura(plan,map){
 const {runs,repainted,marks}=plan,campo=new Set([...v.caminos,v.puente])
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#c3c6c7'} // cemento gris, visto en la calle
   if(campo.has(t.id))t.sinFarolas=true
   if(t.kind==='b1-hormigon')t.ground=t.id===v.granja?'#c3bfb5':'#bfa788'
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle vecina.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
   if(v.guiadas.has(t.id))carrilLibre(t,v.paso,dobles.includes(t.id)?1.5:v.estrechas.includes(t.id)?.3:.9)
 }
 // El puente se dibuja aparte, a la cota de su tablero.
 const r=runs.get(v.puente)
 if(r)r.deck=(x,z)=>cotaPuente(tablero.s(x,z))
 plan.singleLane=v.estrechas.filter(id=>runs.has(id)).map(id=>[id])
 for(const [x,z]of map.crossings)if(v.dentro(x,z)&&marks.some(m=>dist(m.p,[x,z])<4.5))repainted.add(x+','+z)
}
