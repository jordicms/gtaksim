import {collides,segment} from '../../geo.js'
import {nacional,ferrocarril,cotaN,cotaCV,cercaDesnivel,defensasBajas} from './rasante.js'

import {paso,cotaPaso,cercaPaso} from '../d8/rasante.js'
import {pilares} from '../d8/puente.js'
import {paso as gimeno,calzada} from '../e2/rasante.js'
import {paso as parreta,cotaPuente,cercaObra} from '../n340/nivel.js'
import * as hospital from '../n340/hospital.js'
import {paso as parretaAP,cotaPuente as cotaAP} from '../h1/nivel.js'
import {niveles as pasosAP} from '../ap7/nivel.js'
import {nivelesTren} from '../../campo/via/nivel.js'
import {puente,bajoPuente,norteTronco,surTronco} from '../n340/trazas.js'

// Los tres cortes se resuelven sin obstáculos 2D entre pisos. El resto
// de la ciudad conserva las reglas de la Comba y de las rampas privadas.
const a={...nacional,id:170245644,cota:cotaN,pretil:.425,
 rampas:new Set([214434078,170245647,170245651,1536899606]),
 inferiores:new Set([373006095,373006099,373015195]),nombre:'Enlace de la N-340',
 caja:[-1183,-1115,563,646]}
const b={...ferrocarril,id:23926801,cota:cotaCV,pretil:.37,
 rampas:new Set([24277651,24030353]),inferiores:new Set(),nombre:'Pont del ferrocarril',
 caja:[-1615,-1539,563,646]}
// Seixa, sobre la misma vía. Las dos sendas verdes salen de sus extremos.
const c={...paso,id:23972586,cota:cotaPaso,pretil:.34,
 rampas:new Set([24260216,671904213,133524498,586081122]),inferiores:new Set(),nombre:'Pont de Seixa',
 caja:[-1592,-1516,1190,1258],muros:[...paso.estribos,...pilares.map(t=>t.p)]}
// Gimeno Tomás, sobre la senda del antiguo ferrocarril. La acera sigue por
// arriba. `acera` es su resalte, `bionda` la separa y `suelo` da la cota en los dos ejes.
const d={...gimeno,id:101972181,suelo:calzada,pretil:.41,
 rampas:new Set([23945574,101972176]),inferiores:new Set(),nombre:'Pont de Gimeno Tomàs',
 caja:[-771,-738,1428,1462],acera:(t,d)=>d>1.4&&d<3.55?.12:0,bionda:1.63}
// Enlace de Heliòpolis: la nacional sobre la Carrerassa de la Parreta.
const e={...parreta,id:puente,cota:cotaPuente,pretil:.55,
 rampas:new Set([norteTronco,surTronco]),inferiores:new Set([bajoPuente]),nombre:'Enllaç d’Heliòpolis',
 caja:[-1360,-1340,3076,3122]}
// Junto al hospital: la nacional sobre el Carrer de Santa Àgueda.
const f={...hospital.paso,id:hospital.puenteHospital,cota:hospital.cotaPuente,pretil:.55,
 rampas:new Set(hospital.rampasHospital),inferiores:new Set([hospital.bajoHospital]),nombre:'Pas inferior de Santa Àgueda',
 caja:[-1117,-1095,-820,-793.9]}
// La Carrerassa de la Parreta sobre la autopista.
const g={...parretaAP,id:32790520,cota:cotaAP,pretil:.36,
 rampas:new Set([1017018022,586081108]),inferiores:new Set([24278432,116614659]),nombre:'Pont de la Parreta',
 caja:[-2174,-2094,3228,3268]}
// Los de la autopista: catorce cruces entre Z −2365 y 4593. `ids` son las vías que van
// por arriba y `bandas`, las calzadas de un tablero con hueco en medio.
const pasos=[a,b,c,d,e,f,g,...pasosAP,...nivelesTren]

// Se pregunta miles de veces por cuadro: sin listas ni funciones de paso.
function zona(p){
 if(p&&p[0]< -580)for(let i=0;i<pasos.length;i++){
   const c=pasos[i].caja
   if(p[0]>c[0]&&p[0]<c[1]&&p[1]>=c[2]&&p[1]<=c[3])return pasos[i]
 }
}
const superior=(p,r)=>!!r&&(p.ids?p.ids.has(r.id):r.id===p.id)

export function niveles(s,base,terreno){
 if(!base)return base
 const enlaces=s.net.edges.filter(e=>pasos.some(p=>superior(p,e.r)||p.inferiores.has(e.r.id)))
 // Consultar la cota en la rueda, no la del centro del vehículo.
 // Al pasar una junta, el otro eje aún puede estar sobre el vano.
 const tablero=p=>(x,z)=>{
   const t=p.s(x,z)
   if(p.suelo)return Math.abs(t)<=p.l/2?p.suelo(x,z):terreno(x,z)
   return Math.abs(t)<=p.l/2?p.cota(t):terreno(x,z)
 }
 const tableros=new Map(pasos.map(p=>[p,tablero(p)]))
 const superiorEn=p=>tableros.get(p)
 const lugar=v=>!v||v===s?s.car:v.p||v
 let coche=false,pie=false
 const llega=(pos,arriba)=>{
   const p=zona(pos)
   if(!p||Math.abs(p.d(...pos))>p.semi||Math.abs(p.s(...pos))>p.l*.5+3)return false
   const c=p.portal(...pos)
   return arriba||c<p.desde-1||c>p.hasta+1
 }
 function update(){
   base.update()
   coche=llega(s.car,coche)
   pie=llega(s.foot,pie)
 }
 function high(v){
   const p=zona(lugar(v))
   if(!p)return base.high(v)
   if(!v||v===s||v===s.car)return coche
   if(v===s.foot)return pie
   // Quien pasea por la acera de un viaducto no lleva arista.
   if(v.line&&p.suelo)return Math.abs(p.d(...v.p))<=p.semi
   // El centro del coche ya cambia de arista cuando el otro eje
   // sigue sobre el tablero. La rampa pertenece al mismo nivel.
   return v.onBridge??(superior(p,v.e?.r)||p.rampas.has(v.e?.r.id))
 }
 function different(u,v){
   const p=zona(lugar(u))
   if(!p)return base.different(u,v)
   const arriba=high(u)
   if(p!==zona(lugar(v))||arriba===high(v))return false
   // El tráfico aún lleva la arista de la rampa al cruzar el apoyo.
   // Sólo se separan los dos pisos dentro de la boca inferior.
   const q=lugar(arriba?v:u),g=p.portal(...q)
   return g>=p.desde-1&&g<=p.hasta+1&&Math.abs(p.d(...q))<=p.semi+5.4
 }
 function heightFor(v){
   const p=zona(lugar(v))
   return p&&high(v)&&Math.abs(p.s(...lugar(v)))<=p.l/2+3?superiorEn(p):base.heightFor(v)
 }
 function under(v){
   const q=lugar(v),p=zona(q)
   if(!p)return base.under(v)
   const t=p.portal(...q)
   return !high(v)&&Math.abs(p.d(...q))<p.semi+1.91&&t>p.desde&&t<p.hasta
 }
 function routeHeight(u,v){
   const p=zona(u)??zona(v)
   if(!p)return base.routeHeight(u,v)
   const t=p.s(...u),j=p.s(...v)
   if(Math.min(Math.abs(t),Math.abs(j))<p.l/2+.03&&
     Math.max(Math.abs(p.d(...u)),Math.abs(p.d(...v)))<=p.semi&&
     Math.abs(t-j)>Math.abs(p.d(...u)-p.d(...v)))return superiorEn(p)
   return terreno
 }
 function matches(v,r){
   const p=zona(lugar(v))
   if(!p)return base.matches(v,r)
   return !superior(p,r)&&!p.inferiores.has(r.id)||high(v)===superior(p,r)
 }
 function linkFor(q){
   const p=zona(q)
   if(!p)return base.linkFor(q)
   if(q!==s.car&&q!==s.foot||Math.abs(p.d(...q))>p.semi+1.5||Math.abs(p.s(...q))>p.l/2-.05)return
   const arriba=high(q)
   let r,d=Infinity
   for(const e of enlaces){
     if(!(arriba?superior(p,e.r):p.inferiores.has(e.r.id)))continue
     const g=segment(...q,e.from.p,e.to.p).d
     if(g<d){r=e.r;d=g}
   }
   return r
 }
 function allows(q,r,v=s){
   const p=zona(q)
   if(!p)return base.allows(q,r,v)
   const w=Math.abs(p.d(...q)),t=p.s(...q),g=p.portal(...q)
   if(w>p.ancho+r||Math.abs(t)>p.l/2+r)return true
   if(high(v)){
     if(p.bandas&&!p.bandas.some(([a,b])=>p.d(...q)-r>=a&&p.d(...q)+r<=b)&&g>p.desde&&g<p.hasta)return false
   if(p.bionda&&g>p.desde&&g<p.hasta&&Math.abs(p.d(...q)-p.bionda)<r+.08)return false
   const u=Math.max(0,Math.abs(t)-p.l/2)
     return w+Math.sqrt(Math.max(0,r*r-u*u))<=p.semi-p.pretil
   }
   // Los aleros de la boca y los extremos de las defensas no son
   // paredes invisibles más allá del último poste.
   // Entre muros, el terreno ya está a la cota de la calle fuera del vano. Desde
   // la senda solo se tocan las dos caras del vano.
   if(p.suelo)return w>p.semi+r||g<=p.desde||g>=p.hasta||g>p.desde+r&&g<p.hasta-r
   if(p===a&&g>=p.desde&&g<=p.hasta){
     const u=Math.max(0,Math.min(g-defensasBajas[0],defensasBajas[1]-g)-.071)
     if(u*u+Math.max(0,w-p.ancho)**2<r*r)return false
   }
   if(!p.muros&&g>p.desde+(p.aparta||0)+r*1.001&&g<p.hasta-(p.aparta||0)-r*1.001)return true
   return !(p.muros??p.estribos).some(m=>collides(m,...q,r))
 }
 return {...base,update,high,under,different,heightFor,routeHeight,matches,linkFor,allows,
   passage(q){return zona(q)?.nombre},
   pavement(q){
     const p=zona(q)
     if(!p)return base.pavement?.(q)??0
     return p.acera&&Math.abs(p.s(...q))<=p.l/2?p.acera(p.s(...q),p.d(...q)):0
   },
   grade(q){if(cercaDesnivel(...q,0)||cercaPaso(...q,0)||cercaObra(...q))return heightFor(s)},
   travel(r){base.travel(r);coche=pasos.some(p=>superior(p,r));pie=false;update()},
   exit(){base.exit();pie=coche},
   aPie(v){const era=[base.aPie(v===undefined?v:v?.[0]??null),pie];if(v!==undefined)pie=!!v?.[1];return era},
   board(v){base.board(v);coche=high(v);pie=false;update()}}
}
