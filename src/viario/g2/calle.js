import {dist} from '../../geo.js'
import {carrilLibre} from '../g1/calle.js'
import * as v from './secciones.js'

// Caminos de un solo paso, sin acera ni farolas (src/world.js): se circula casi por el centro.
export function configura({runs},map){
 for(const t of runs.values()){
   t.sinFarolas=true
   t.walkSide=0
   const via=map.roads.find(r=>r.id===t.id)
   for(const s of [0,t.length])if(![via.p[0],via.p.at(-1)].some(p=>dist(p,t.at(s))<.3))t.cuts.push({s,width:.44,joined:true})
   carrilLibre(t,v.paso)
 }
}
