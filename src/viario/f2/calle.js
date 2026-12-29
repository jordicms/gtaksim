import {dist} from '../../geo.js'
import * as v from './secciones.js'
import {losasMohino} from './mohino.js'

// Carril por el que se circula, desde el eje y a la derecha de la marcha.
const carriles=[
 [v.ribaltaSur,1.55],[v.ribalta,0],[v.apostol,-.8],[v.fleming,-.05],[v.pobla,-.6],[v.xert,.7],[v.xertMar,.3],
 [v.delicias,.1],[v.benlliure,-.9],[v.ramon,.45],[v.ramonSur,-.2],[v.forcall,.4],[v.toll,.9],[v.mohinoMar,.3],
 [v.ribaltaViva,0],[v.servet,0],[v.morella,.4,-.4],[v.ibn,1,-1],
 [v.palmeral,0],[v.poblaO,.4],[v.benlliureO,.6],[v.moro,0],[v.nino,-.6],[v.polpis,.1],[v.xivert,.2],[v.traiguera,0],[v.castro,.6],
 [v.useres,-.4],[v.andreus,0],
 [v.florida,0],[v.alcora,0],[v.alcoraSur,0],[v.poblaI,-.9],[v.poblaP,0],[v.vilanova,-.7],[v.vilanovaP,.5],[v.viver,-.7],[v.benlloch,-.8],
 [v.xivertN,-.4],[v.cervol,-.8],[v.palmeralN,0],
 [v.salines,0],[v.elena,-.7],[v.lledo,-.7],[v.llucia,-.7],[v.azuebar,0],[v.vilafames,0],[v.uixo,.2],[v.ports,-.6],[v.portsNorte,-.6],
 ...v.ramales.map(id=>[id,0])
]
export const estrechas=[v.ribaltaViva,v.servet,v.ibn,v.morella,v.useres,v.alcoraSur,v.poblaP,v.vilanovaP,v.azuebar,v.vilafames,v.uixo,v.ports,v.portsNorte]
export function configura(plan,map){
 const {runs,repainted,marks}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cfc9bc'}
   if(t.id===v.polpis)t.tiles={color:'#cfa391'}
   // Ribalta: una franja roja a lo largo de la acera del este.
   if(t.id===v.ribalta)t.tiles={color:'#cfc9bc',band:'#b4735f',desde:.6,lado:1}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle general.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
 }
 for(const [x,z]of map.crossings)if(v.enF2(x,z)&&marks.some(m=>dist(m.p,[x,z])<4.5))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   const r=runs.get(id)
   if(!r)return
   const en=(al,a,b)=>al?v.paso(id,a,b,ida):-v.paso(id,a,b,-vuelta)
   r.lane=(al,_,e)=>e?en(al,e.from.p[r.axis],e.to.p[r.axis]):al?ida:vuelta
   r.guide=(al,_,i,s)=>{const n=r.at(s)[r.axis];return en(al,n-9,n+9)}
 }
 for(const c of carriles)carril(...c)
 for(const id of [v.mohinoA,v.mohinoB,v.mohinoC,v.mohinoD,v.mohinoE,v.mohinoF,v.cami,v.mohinoG,v.mohinoOeste,v.ferroSur,v.ferroNorte,
  v.jaumeA,v.jaumeB,v.jaumeC,v.jaumeD,v.jaumeE,v.jaumeF,v.jaumeG])carril(id,1.75)
 losasMohino(runs)
 // El Palmeral: paños granates con cenefa clara en las dos aceras, de Z 2925 hacia el monte.
 const palmeral=runs.get(v.palmeral)
 if(palmeral)palmeral.tiles={color:'#d3cdc0',ink:'#96544c',step:3,tramo:2.1,entre:[palmeral.at(palmeral.length)[0]-1,palmeral.at(palmeral.chain(2925))[0]]}
 plan.singleLane=estrechas.filter(id=>runs.has(id)).map(id=>[id])
}
