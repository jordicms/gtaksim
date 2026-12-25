import {dist} from '../../geo.js'
import {carrilLibre} from '../g1/calle.js'
import * as v from './secciones.js'

export function configura({runs},map){
 for(const t of runs.values()){
   const via=map.roads.find(r=>r.id===t.id)
   for(const s of [0,t.length])if(![via.p[0],via.p.at(-1)].some(p=>dist(p,t.at(s))<.3))t.cuts.push({s,width:.44,joined:true})
   if(t.left||t.right)continue
   // Caminos sin acera ni farolas: se circula casi por el centro, como en G2.
   t.sinFarolas=true
   t.walkSide=0
   carrilLibre(t,v.paso)
 }
}
