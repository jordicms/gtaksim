import {dist} from '../../geo.js'
import * as v from './secciones.js'

// Carril por el que se circula, desde el eje y a la derecha de la marcha.
const carriles=[
 [v.palmeral,0],[v.sigaleroMar,0],[v.sigalero,1.7,1.7],[v.sigaleroAlto,.6],[v.sigaleroCarriles,-.4],[v.sigaleroOeste,1.8],[v.sigaleroCigaler,.4],
 [v.fondo,-.3],[v.senia,0],[v.seniaOeste,1.3,1.6],[v.columbretes,.3],[v.florida,0],[v.floridaNorte,1.5],[v.andreus,-.6],[v.enric,-.1],
 [v.viver,-.5],[v.vilanova,-.3],[v.benlloch,-.2],[v.alcora,-.5],[v.alcoraSur,0],[v.useres,0],[v.polpis,.1],
 [v.culla,.5],[v.cabanes,.4],[v.borriol,.5],[v.vinaros,.5],[v.vinarosMar,.5],[v.agustina,.9],[v.bailen,1.4],
 [v.xivert,-.8],[v.vicent,-.8],[v.vicentSur,-.9],[v.pou,-.5],[v.quevedo,-.6],[v.espada,.6],[v.mechain,.4],[v.salines,0],[v.elena,-.4],
 [v.albors,.5],[v.alborsNorte,.9],[v.almenara,-.8],[v.ain,0],[v.serveiJaume,.8],[v.torreblanca,0],[v.cigaler,1.3],[v.ferro,-.9],
 ...[...v.estrechas,...v.ramales].map(id=>[id,0])
]
export function configura(plan,map){
 const {runs,repainted,marks}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cfc9bc'}
   // Castell de Polpís: losa rojiza, vista en la calle.
   if(t.id===v.polpis)t.tiles={color:'#cfa391'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
   // Donde el eje sale del ámbito el bordillo baja hasta la calle general.
   for(const s of [0,t.length]){
     const q=t.at(s),via=map.roads.find(r=>r.id===t.id)
     if(![via.p[0],via.p.at(-1)].some(p=>dist(p,q)<.3))t.cuts.push({s,width:.44,joined:true})
   }
 }
 for(const [x,z]of map.crossings)if(v.enF1(x,z)&&marks.some(m=>dist(m.p,[x,z])<4.5))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   const r=runs.get(id)
   if(!r)return
   const en=(al,a,b)=>al?v.paso(id,a,b,ida):-v.paso(id,a,b,-vuelta)
   r.lane=(al,_,e)=>e?en(al,e.from.p[r.axis],e.to.p[r.axis]):al?ida:vuelta
   r.guide=(al,_,i,s)=>{const n=r.at(s)[r.axis];return en(al,n-9,n+9)}
 }
 for(const c of carriles)carril(...c)
 for(const id of [...v.jaumes,v.ferroAncho,v.ferroMedio,v.ferroGlorieta,v.ferroSale,v.ferroSur,v.ribaltaSur])carril(id,1.75)
 plan.singleLane=v.estrechas.filter(id=>runs.has(id)).map(id=>[id])
}
