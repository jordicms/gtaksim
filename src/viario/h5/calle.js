import {dist} from '../../geo.js'
import {carrilLibre} from '../g1/calle.js'
import * as v from './secciones.js'

const dobles=[v.parretaO,v.palmes,v.pobla]
export function configura(plan,map){
 const {runs}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#c3c6c7'} // cemento gris, visto en la calle
   if(v.privadas.includes(t.id)){t.sinFarolas=true;t.ground=[v.cami,v.margallonsN].includes(t.id)?'#c9c4b8':'#c3ab86'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle vecina.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
   // Cada uno por su derecha; junto a una fila de coches, por lo que queda libre.
   if(v.guiadas.has(t.id))carrilLibre(t,v.paso,dobles.includes(t.id)?1.45:1.15)
 }
 // Accesos a una casa y calles donde solo cabe un coche.
 plan.singleLane=[v.cami,v.entrada,v.pinar3,v.pinsS,v.margallonsC].filter(id=>runs.has(id)).map(id=>[id])
}
