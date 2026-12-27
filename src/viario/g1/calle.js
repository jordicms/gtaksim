import {dist} from '../../geo.js'
import * as v from './secciones.js'

// Una calle entre tapias, con coches a un lado, deja un solo paso: se circula por el
// centro de lo que queda libre. Los tramos van en metros desde el comienzo de la vía.
export function carrilLibre(r,paso,deseo=.7){
 const s=p=>r.project(...p).s
 const en=(al,a,b)=>al?paso(r.id,a,b,deseo):-paso(r.id,a,b,-deseo)
 r.lane=(al,_,e)=>{
   if(!e)return deseo
   const [a,b]=[s(e.from.p),s(e.to.p)].sort((x,y)=>x-y)
   return en(al,a,b)
 }
 r.guide=(al,_,i,n)=>en(al,Math.max(0,n-9),Math.min(r.length,n+9))
}
export function configura(plan,map){
 const {runs,repainted,marks}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#c3c6c7'} // cemento gris, visto en la calle
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle vecina.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
 }
 for(const [x,z]of map.crossings)if(v.dentro(x,z)&&marks.some(m=>dist(m.p,[x,z])<4.5))repainted.add(x+','+z)
 for(const id of [v.avenida,v.alfons,v.rellano,v.molinas])if(runs.has(id))carrilLibre(runs.get(id),v.paso)
}
