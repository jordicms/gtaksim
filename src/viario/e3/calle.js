import {dist} from '../../geo.js'
import {pisoSenda} from '../viaVerde.js'
import {senda,pista,ferro,severo,puntaOeste,punta,gimeno,gimenoHotel,entrada,salida,llegaEste,saleEste,gimenoMar,jaumeNorte,jaumeSur,
 norteBaja,norteSube,surSube,surBaja,callejon,losa,losaSur,santRoc,almenara,ramales,glorietas,enE3} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks,footpaths}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 for(const id of [jaumeNorte,jaumeSur,...ramales,almenara])r(id).tiles={color:'#d3c0ae'}
 for(const id of [losa,losaSur])r(id).tiles={color:'#d6d2c6'}
 for(const [x,z] of map.crossings)if(enE3(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   r(id).lane=al=>al?ida:vuelta
   r(id).guide=al=>al?ida:vuelta
 }
 carril(ferro,-1.75);carril(severo,.3);carril(puntaOeste,0);carril(punta,-.15)
 carril(gimeno,.2,2.48);carril(gimenoHotel,1.05,2);carril(gimenoMar,.4)
 carril(jaumeNorte,2.05);carril(jaumeSur,2.05,2.1)
 // Los dos ramales de cada lado comparten nudo. En ese extremo cada coche va
 // por su derecha para no quedarse de morro con el que viene.
 const nudo=glorietas[0].c,abanico={[norteBaja]:1.4,[norteSube]:1.9,[surBaja]:1.9,[surSube]:1.2,[entrada]:1.1,[salida]:1.1}
 for(const id of ramales){
   carril(id,0)
   const d=abanico[id],t=r(id),tope=Math.max(...t.p.map(p=>dist(p,nudo))),lejos=p=>dist(p,nudo)>tope-.5
   if(d)t.lane=(al,semilla,e)=>e&&(lejos(e.from.p)||lejos(e.to.p))?d:0
 }
 // Quien entra cede a quien ya gira y espera sin asomar el morro al anillo.
 for(const [id,anillo] of [[norteBaja,690922365],[entrada,690922367],[surSube,690922366],[llegaEste,690922372]])Object.assign(r(id),{yieldTo:anillo,hold:8.2})
 carril(callejon,-.12);carril(losa,.5);carril(losaSur,.5);carril(santRoc,.1,-.1);carril(almenara,0)
 // Al sur de Z 1800 siguen calles sin sección propia todavía.
 for(const id of [ferro,jaumeSur,almenara,gimenoMar])r(id).cuts.push({s:0,width:.44,joined:true})
 // Sant Roc es un fondo de saco con un solo carril para los dos sentidos.
 plan.singleLane=[[santRoc]]
 pisoSenda(plan,[senda,pista].filter(id=>footpaths.get(id)).map(id=>({id,w:id===senda?2.6:3,p:footpaths.get(id)})))
}
