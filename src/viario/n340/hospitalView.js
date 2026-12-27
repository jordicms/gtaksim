import {vista} from '../carretera/vista.js'
import {franja,calzada} from '../carretera/calzada.js'
import {linea,paralela} from '../carretera/marcas.js'
import {bionda,barandilla,solidoLineal} from '../carretera/barreras.js'
import {muro} from '../carretera/muros.js'
import {cartel,panel} from '../carretera/senales.js'
import {tablero} from '../carretera/tablero.js'
import {trazado} from '../carretera/trazado.js'
import {ejeNacional,cotaNacional,calle,paso,portal,cotaPuente,semi,vano} from './hospital.js'

// Paso inferior de Santa Àgueda bajo la N-340.
const enZ=z=>ejeNacional.project(-1106,z).s
const defensas=[[enZ(-852),enZ(-765),semi-.5,-1],[enZ(-843),enZ(-765),-semi+.5,1],[enZ(-700),enZ(-642),-semi+.5,1]]
const junto=(x,z)=>Math.abs(portal(x,z))<vano+1.2&&Math.abs(paso.d(x,z))<semi+1
export const solidosHospital=()=>defensas.flatMap(([desde,hasta,d])=>solidoLineal(ejeNacional,{desde,hasta,d,ancho:.26,falta:junto}))
// Lo que se pinta sobre el vano va a la cota del tablero.
export const alturaTramos=height=>(x,z)=>x> -1118&&x< -1094&&z> -822&&z< -792&&Math.abs(portal(x,z))<vano+.6&&Math.abs(paso.d(x,z))<semi+.7?
 cotaPuente(paso.s(x,z)):height(x,z)

export function dibujaHospital(base,n){
 const v=vista(base,base.height,n.obra),eje=trazado([paso.at(-paso.l/2,0),paso.at(paso.l/2,0)])
 calzada(n,eje,{desde:0,hasta:eje.length,izq:5.3,der:5.3,berma:0})
 // El pie de un estribo se mide medio metro hacia dentro: en su cara ya empieza
 // la plataforma de la nacional.
 const dentro=(x,z)=>base.height(...paso.at(paso.s(x,z)-Math.sign(portal(x,z))*.6,paso.d(x,z)))
 tablero(v,{paso,cota:cotaPuente,canto:.75,vuelo:.12,suelo:dentro})
 // La malla del terreno no pasa bajo el firme: un asiento seguido tapa las cuñas
 // que quedan en los quiebros y al borde de la nacional.
 franja(v,v.asphalt,calle,{desde:0,hasta:calle.length,de:-3.15,a:3.15,y:-.002})
 for(const k of [-1,1])franja(n,v.gravel,ejeNacional,{desde:3,hasta:ejeNacional.length-3,de:k*5.2,a:s=>k*(Math.abs(portal(...ejeNacional.at(s,k*6.5)))<17?6.8:7.2),y:-.045,color:'#bfb094',tope:6.5})
 // Donde se unen dos tramos de la nacional se abría una raya de lado a lado.
 for(const z of [-636,-610.8,-567])franja(n,v.asphalt,ejeNacional,{desde:enZ(z)-1.5,hasta:enZ(z)+1.5,de:-5.2,a:5.2,y:-.012})
 // Bermas, que siguen entre los estribos, donde no llega la malla del terreno.
 for(const k of [-1,1]){
   franja(v,v.gravel,calle,{desde:0,hasta:calle.length,de:k*2.9,a:k*4.5,y:-.04,color:'#c2b69f',tope:4.2})
   franja(v,v.gravel,calle,{desde:20,hasta:46,de:k*4.4,a:k*6,y:.1,color:'#c2b69f',tope:4.2})
 }
 franja(v,v.paving,calle,{desde:3,hasta:calle.length-2,de:3.3,a:4.3,y:.11,color:'#cfc8b8'})
 franja(v,v.paving,calle,{desde:3,hasta:calle.length-2,de:3.2,a:3.34,y:.115,color:'#ebe5d4'})
 for(const k of [-1,1]){
   barandilla(n,eje,{desde:3,hasta:paso.l-3,d:k*(semi-.12),color:'#8d9698',tubos:[.4,.75,1.05],alto:1.05,base:.1})
   const e=portal(...paso.at(1,0))-portal(...paso.at(0,0)),boca=q=>(q-portal(...paso.at(0,k*semi)))/e
   for(const [desde,hasta] of [[boca(-vano)-13.2,boca(-vano)],[boca(vano),boca(vano)+13.2]])
     muro(v,{...eje,at:(s,q)=>paso.at(s,q)},{desde,hasta,d:k*(semi+.15),mira:k,obra:'hormigon',alto:(x,z)=>cotaNacional(z)+.1,
       pie:(x,z)=>base.height(...paso.at(paso.s(x,z),k*(semi+.35)))})
 }
 // Entrada norte al pueblo, tras la bionda.
 cartel(n,{p:[-1087.7,-646],a:-.067,ancho:3,libre:1.5,lineas:['BENICÀSSIM (nord) ↗','BENICASIM (norte) ↗'],renglon:.44,tipo:'blanca'})
 panel(n,{p:[-1087.7,-646],a:-.067,ancho:1,y:n.en([-1087.7,-646])[1]+2.62,lineas:['200 m'],renglon:.28,tipo:'blanca'})
 for(const [desde,hasta,q,mira] of defensas)bionda(n,ejeNacional,{desde,hasta,d:q,mira})
 linea(v,paralela(calle,0,4,calle.length,4),{ancho:.11,trazo:2,hueco:3.4})
 for(const k of [-1,1])linea(v,paralela(calle,k*2.95,4,calle.length,4),{ancho:.1})
}
