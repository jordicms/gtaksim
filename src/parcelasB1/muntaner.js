import {plantas} from './plantas.js'
import {terraces} from '../parcelasB2/piezas.js'
import {pane} from '../parcelasB3/casas.js'

// CP 5264: three rows of new houses between Teresa Tárrega, Ramón Muntaner
// and Cuarter. White bodies, a tobacco panel beside each first-floor window
// and a lower wing two metres deep towards the street.
const blanco='#f3f2ee',tabaco='#c3a684',plomo='#4b5157',barra=['barras',0,.913,'#6d7479']
const win=(t,w,b=.913,h=2.313)=>pane(t,w,'carbon',b,h,plomo)
const panel=(t,w)=>[t,w,4.013,1.413,tabaco]
const zocalo=[tabaco,2.713]
// Rows of the wings: which way each of the three rows faces.
const este=new Set([18484,18487,18491,18495,18496,18500,18501,18506,18507,18512,18513,18516,18517,18520,18521,18523,18524,18525,18526,18527])
const rumbo=id=>este.has(id)?[.966,.259]:id>18481?[.24,-.97]:[-.24,.97]
const mira=({id,normal})=>{const v=rumbo(id);return normal[0]*v[0]+normal[1]*v[1]}
function style(f){
 const {levels,length}=f,calle=mira(f)
 if(levels===2){
   if(calle<.9)return length>1.4&&length<3?{cap:barra}:undefined
   return {trim:blanco,dado:zocalo,ground:[pane(.2,1.013,'liston',.06,2.313,plomo),win(.68,1.813,.713)],upper:[win(.7,1.713)],patches:[panel(.27,length*.42)],cap:barra}
 }
 if(calle>.9)return {trim:blanco,rows:[[],[win(.32,1.513),win(.78,.813)]],cap:['ático',0,.613,blanco]}
 if(calle<-.9)return {trim:blanco,dado:zocalo,ground:[pane(.33,2.213,'galeria',.06,2.413,plomo),pane(.8,1.013,'liston',.06,2.313,plomo)],
   upper:[win(.3,1.513),win(.76,.813)],patches:[panel(.55,length*.2)],cap:['ático',0,.613,blanco]}
 // Gable ends of the rows.
 if(length>5)return {trim:blanco,dado:zocalo,ground:[],upper:[win(.3,.713),win(.72,.713)],cap:['ático',0,.613,blanco]}
}
const casas=plantas[5264].map(([id,levels,ring])=>[id,levels,ring])
export const muntaner=terraces(casas,'F5264',()=>blanco,n=>[n,n*3.113],style)
