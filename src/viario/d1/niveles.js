import {collides,segment} from '../../geo.js'
import {nacional,ferrocarril,cotaN,cotaCV,cercaDesnivel,defensasBajas} from './rasante.js'

// Los dos cortes se resuelven sin obstáculos 2D entre pisos. El resto
// de la ciudad conserva las reglas de la Comba y de las rampas privadas.
const a={...nacional,id:170245644,cota:cotaN,pretil:.425,
 rampas:new Set([214434078,170245647,170245651,1536899606]),
 inferiores:new Set([373006095,373006099,373015195]),nombre:'Enlace de la N-340'}
const b={...ferrocarril,id:23926801,cota:cotaCV,pretil:.37,
 rampas:new Set([24277651,24030353]),inferiores:new Set(),nombre:'Pont del ferrocarril'}

const zona=p=>{
 if(!p||p[1]<563||p[1]>646)return
 const x=p[0]
 if(x> -1183&&x< -1115)return a
 if(x> -1615&&x< -1539)return b
}
const superior=(p,r)=>r?.id===p.id

export function niveles(s,base,terreno){
 if(!base)return base
 const enlaces=s.net.edges.filter(e=>superior(a,e.r)||superior(b,e.r)||a.inferiores.has(e.r.id))
 // Consultar la cota en la rueda, no la del centro del vehículo.
 // Al pasar una junta, el otro eje aún puede estar sobre el vano.
 const tablero=p=>(x,z)=>{
   const t=p.s(x,z)
   return Math.abs(t)<=p.l/2?p.cota(t):terreno(x,z)
 }
 const n340=tablero(a),cv147=tablero(b)
 const superiorEn=p=>p===a?n340:cv147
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
   const w=Math.abs(p.d(...q)),t=p.s(...q)
   if(w>p.ancho+r||Math.abs(t)>p.l/2+r)return true
   if(high(v)){
     const u=Math.max(0,Math.abs(t)-p.l/2)
     return w+Math.sqrt(Math.max(0,r*r-u*u))<=p.semi-p.pretil
   }
   // Los aleros de la boca y los extremos de las defensas no son
   // paredes invisibles más allá del último poste.
   const g=p.portal(...q)
   if(p===a&&g>=p.desde&&g<=p.hasta){
     const u=Math.max(0,Math.min(g-defensasBajas[0],defensasBajas[1]-g)-.071)
     if(u*u+Math.max(0,w-p.ancho)**2<r*r)return false
   }
   if(g>p.desde+r*1.001&&g<p.hasta-r*1.001)return true
   return !p.estribos.some(m=>collides(m,...q,r))
 }
 return {...base,update,high,under,different,heightFor,routeHeight,matches,linkFor,allows,
   passage(q){return zona(q)?.nombre},
   grade(q){if(cercaDesnivel(...q,0))return heightFor(s)},
   travel(r){base.travel(r);coche=superior(a,r)||superior(b,r);pie=false;update()},
   exit(){base.exit();pie=coche},
   board(v){base.board(v);coche=high(v);pie=false;update()}}
}
