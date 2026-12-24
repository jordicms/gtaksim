import {dist} from '../../geo.js'
import * as v from './secciones.js'

// Carril por el que se circula, desde el eje y a la derecha de la marcha.
const carriles=[[v.apostol,-.8],[v.flemingN,0],[v.mohinoMar,.3],[v.hierro,0],[v.curva,.05],[v.senillar,-.35],[v.chapi,1.1],[v.asensio,1],[v.rodrigo,1],[v.serrano,1.1],[v.iturbi,1.3],[v.fortea,1.2],[v.espla,1.3],[v.marjal,1],[v.jardi,-.8],[v.millars,-.8],[v.jardiA,0],[v.jardiB,0],[v.jardiC,0],[v.porcar,-1],[v.porcarMar,1.1],[v.sorolla,1.1],[v.jardiMar,.6],[v.arrossars,-.4],[v.toll,.5],...v.ramales.map(id=>[id,0])]
export const estrechas=[v.hierro,v.chapi,v.asensio,v.rodrigo,v.serrano,v.iturbi,v.fortea,v.espla,v.jardiA,v.jardiB,v.jardiC,v.porcar,v.porcarMar,v.sorolla]
export const dobles=[v.flemingC,v.flemingB1,v.flemingB2,v.flemingB3,v.flemingB4,v.flemingS,v.mohinoB,v.bassot,v.tasio,v.balaguer,v.serradalN,v.serradal,v.serradalP,v.mohinoC,v.mohinoD]
export function configura(plan,map){
 const {runs,repainted,marks}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cfc9bc'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle general.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
 }
 for(const [x,z]of map.crossings)if(v.enF3(x,z)&&marks.some(m=>dist(m.p,[x,z])<4.5))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   const r=runs.get(id)
   if(!r)return
   const en=(al,a,b)=>al?v.paso(id,a,b,ida):-v.paso(id,a,b,-vuelta)
   r.lane=(al,_,e)=>e?en(al,e.from.p[r.axis],e.to.p[r.axis]):al?ida:vuelta
   r.guide=(al,_,i,s)=>{const n=r.at(s)[r.axis];return en(al,n-9,n+9)}
 }
 for(const c of carriles)carril(...c)
 for(const id of dobles)carril(id,1.7)
 plan.singleLane=estrechas.filter(id=>runs.has(id)).map(id=>[id])
}
