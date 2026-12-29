import {dist} from '../../geo.js'
import {carrilLibre} from '../g1/calle.js'

// Calles sin acera: se anda por la calzada. Los coches pasan casi por el centro y,
// junto a uno aparcado, por el hueco que deja.
export const callesSinAcera=(paso,firmes)=>function({runs},map){
 for(const [id,a,b]of firmes)if(runs.has(id))(runs.get(id).firme??=[]).push([a,b])
 for(const t of runs.values()){
   t.lit=true
   t.walkSide=0
   const via=map.roads.find(r=>r.id===t.id)
   for(const s of [0,t.length])if(![via.p[0],via.p.at(-1)].some(p=>dist(p,t.at(s))<.3))t.cuts.push({s,width:.44,joined:true})
   carrilLibre(t,paso,.55)
 }
}
