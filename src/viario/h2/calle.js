import {dist} from '../../geo.js'
import {carrilLibre} from '../g1/calle.js'
import * as v from './secciones.js'

export function configura(plan,map){
 const {runs}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#c3c6c7'} // cemento gris, visto en la calle
   if(t.kind==='b1-hormigon')t.ground=t.id===v.forestal?'#c3ab86':'#bdb5a4'
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle vecina.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
   // Cada uno por su derecha; junto a una fila de coches, por lo que queda libre.
   if(v.guiadas.has(t.id))carrilLibre(t,(id,a,b,d)=>v.paso(id,a,b,d),[v.ferraduraN,v.timonetSur].includes(t.id)?.5:1.35)
 }
 // En la subida desde Guadiana solo cabe un coche.
 plan.singleLane=[[v.ferraduraN]]
}
