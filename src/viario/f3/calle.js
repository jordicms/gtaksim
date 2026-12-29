import {dist} from '../../geo.js'
import * as v from './secciones.js'
import {vias,ejeFleming} from './fleming.js'
import {losaMohino} from '../f2/mohino.js'

// Carril por el que se circula, desde el eje y a la derecha de la marcha.
const carriles=[[v.apostol,-.8],[v.flemingN,0],[v.mohinoMar,.3],[v.hierro,0],[v.curva,.05],[v.senillar,-.35],[v.chapi,1.1],[v.asensio,1],[v.rodrigo,1],[v.serrano,1.1],[v.iturbi,1.3],[v.fortea,1.2],[v.espla,1.3],[v.marjal,1],[v.jardi,-.8],[v.millars,-.8],[v.jardiA,0],[v.jardiB,0],[v.jardiC,0],[v.porcar,-1],[v.porcarMar,1.1],[v.sorolla,1.1],[v.jardiMar,.6],[v.arrossars,-.4],[v.toll,.5],[v.moro,0],[v.machado,.3],[v.delibes,-1],[v.nino,-.6],[v.villahermosa,.7],[v.castellfort,0],[v.castellnovo,0],[v.bellido,1],[v.enlace,-.8],[v.ribera,1],[v.riberaMar,1],[v.vega,.6],[v.vegaMar,1.1],[v.calderon,1],[v.calderonMar,1.2],[v.blaumar,1],...v.ramales.map(id=>[id,0]),
 // Sin acera ni línea en el centro: cada coche va por su lado y cede donde no caben dos.
 ...[v.turina,v.sarasate,v.falla,v.granados,v.maza,v.penella,v.murillo,v.cati,v.montanejos,v.tamarits,v.peman,v.blasco,v.azorinE,v.miro,v.miroE,v.benaventeE].map(id=>[id,1]),
 ...[v.torroba,v.servicio,v.soler,v.zuloaga,v.calig,v.orpesa,v.costur,v.tamaritsS,v.pemanO,v.neruda,v.azorin,v.benavente,v.balaguerO,v.balaguerT,v.villamalur].map(id=>[id,.5]),
 [v.tenerife,-.1,.1],[v.sorita,-.3,.3],[v.zucaina,-.1,.1],[v.alcudia,0],[v.torralba,-.5,.5],[v.arrossarsN,0],[v.arrossarsE,.2],
 [v.blaumarN,.1],[v.calderonE,0],[v.tamaritsN,-.2],[v.camaron,.5],[v.riberaN,-.2],
 [v.ratllaN,.8],[v.ratllaS,-.4],[v.flemingR,.6],[v.ratllaGira,.8]]
export const estrechas=[v.hierro,v.chapi,v.asensio,v.rodrigo,v.serrano,v.iturbi,v.fortea,v.espla,v.jardiA,v.jardiB,v.jardiC,v.porcar,v.porcarMar,v.sorolla,v.castellfort,v.castellnovo,v.ribera,v.riberaMar,v.vega,v.vegaMar,v.calderon,v.calderonMar,v.blaumar,
 v.turina,v.sarasate,v.falla,v.granados,v.maza,v.torroba,v.tenerife,v.servicio,v.penella,v.murillo,v.soler,v.zuloaga,v.cati,v.calig,v.orpesa,v.montanejos,v.costur,v.sorita,
 v.tamarits,v.tamaritsS,v.peman,v.pemanO,v.blasco,v.neruda,v.azorin,v.azorinE,v.miro,v.miroE,v.benavente,v.benaventeE,v.balaguerO,v.balaguerT,v.villamalur,v.zucaina,v.alcudia,v.torralba,v.arrossarsN]
export const dobles=[v.flemingC,v.flemingB1,v.flemingB2,v.flemingB3,v.flemingB4,v.flemingS,v.mohinoB,v.bassot,v.tasio,v.balaguer,v.serradalN,v.serradal,v.serradalP,v.mohinoC,v.mohinoD,v.moroB,v.moroC,v.moroD,v.serradalS,v.palmeral,v.camiRE,v.camiR]
const fleming=new Set(vias)
export function configura(plan,map){
 const {runs,repainted,marks}=plan
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cfc9bc'}
   if(t.kind==='b1-hormigon')t.ground=[v.murillo,v.balaguerT,v.zucaina].includes(t.id)?'#aba08c':t.id===v.penella?'#c2c0b9':t.id===v.jardi?'#b5b7b8':'#c4b190'
   // Fleming: losa clara con paños rojizos, vistos en la calle; su compás es estimado.
   // A poniente la acera es lisa. Desde Z 3922 lo rojo es una franja junto al bordillo, con bandas claras.
   if(fleming.has(t.id)){t.tiles={color:'#d9cfbc',ink:'#b4735f',step:4.6,tramo:1.5,lado:1};t.rayado=ejeFleming(t)}
   if(t.id===v.flemingS)t.tiles={color:'#d9cfbc',band:'#b4735f',desde:.5,franjas:[[.08,.5]],ink:'#ebe3d2',step:6.6,tramo:1.6,lado:1,entre:[590,685]}
   if(t.id===v.mohinoC||t.id===v.mohinoD)t.tiles=losaMohino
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
 // Tasio espera a Fleming detrás de su cebra, y los dos ramales de Balaguer unos metros antes de lo corriente:
 // más cerca tapaban la boca al que entra.
 for(const [id,m]of [[v.tasio,12.2],[v.balaguer,10.5],[v.giraBalaguer,10.5]])if(runs.has(id))runs.get(id).hold=m
 // Fleming ante Balaguer, según sus flechas: hacia el norte se va por fuera del carril de
 // giro; hacia el sur se sigue por poniente o se entra en él para torcer a Balaguer.
 const [cuna,giro,llega]=[v.flemingB1,v.flemingB2,v.flemingC].map(id=>runs.get(id))
 if(cuna&&giro){
   // Al entrar en el carril el coche va cruzado: entre él y el que baja de frente hacen falta 2,8 m.
   const gira=-.6,recto=2.1,sube=3.4,tuerce=(p,i)=>p.slice(i,i+9).some(q=>dist(q,[532.5,3802.4])<.1)
   for(const [r,norte]of [[cuna,sube],[giro,3.6]]){
     r.lane=(al,semilla)=>al?norte:semilla<.31?gira:recto
     r.guide=(al,p,i)=>al?norte:tuerce(p,i)?gira:recto
   }
   giro.turn={node:[513.6,3804.1],accept:(id,semilla)=>id===v.balaguer===(semilla<.31)}
   // En el nudo donde empieza la cuña la guía todavía va por fuera.
   const antes=llega?.guide
   if(antes)llega.guide=(al,p,i,s)=>dist(p[i],[482.4,3756.2])<.1?al?sube:recto:antes(al,p,i,s)
 }
 plan.singleLane=estrechas.filter(id=>runs.has(id)).map(id=>[id])
}
