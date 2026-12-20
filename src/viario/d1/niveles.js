import {segment} from '../../geo.js'
import {nacional,ferrocarril,cotaN,cotaCV,cercaDesnivel} from './rasante.js'

// Los dos cortes se resuelven sin obstáculos 2D entre pisos. El resto
// de la ciudad conserva las reglas de la Comba y de las rampas privadas.
const a={...nacional,id:170245644,cota:cotaN,desde:-7.35,hasta:9.96,
 rampas:new Set([214434078,170245647,170245651,1536899606]),
 inferiores:new Set([373006095,373006099,373015195]),nombre:'Enlace de la N-340'}
const b={...ferrocarril,id:23926801,cota:cotaCV,desde:-15.3,hasta:15.3,
 rampas:new Set([24277651,24030353]),inferiores:new Set(),nombre:'Pont del ferrocarril'}
for(const p of [a,b])p.altura=(x,z)=>p.cota(p.s(x,z))

const zona=p=>{
 if(!p||p[1]<563||p[1]>646)return
 const x=p[0]
 if(x> -1183&&x< -1115)return a
 if(x> -1615&&x< -1539)return b
}
const bajo=(p,x,z)=>p===a?p.s(x,z):x+1578.18-(z-595.35)*.04
const portal=(p,x,z)=>p===a?bajo(p,x,z):bajo(p,x,z)/.727
const superior=(p,r)=>r?.id===p.id

export function niveles(s,base,terreno){
 if(!base)return base
 const enlaces=s.net.edges.filter(e=>superior(a,e.r)||superior(b,e.r)||a.inferiores.has(e.r.id))
 const lugar=v=>!v||v===s?s.car:v.p||v
 let coche=false,pie=false
 const llega=(pos,arriba)=>{
   const p=zona(pos)
   if(!p||Math.abs(p.d(...pos))>p.semi||Math.abs(p.s(...pos))>p.l*.5+3)return false
   const c=portal(p,...pos)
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
   const q=lugar(arriba?v:u),g=portal(p,...q)
   return g>=p.desde-1&&g<=p.hasta+1&&Math.abs(p.d(...q))<=p.semi+5.4
 }
 function heightFor(v){
   const p=zona(lugar(v))
   return p&&high(v)&&Math.abs(p.s(...lugar(v)))<=p.l/2+.24?p.altura:base.heightFor(v)
 }
 function under(v){
   const q=lugar(v),p=zona(q)
   if(!p)return base.under(v)
   const t=portal(p,...q)
   return !high(v)&&Math.abs(p.d(...q))<p.semi+1.91&&t>p.desde&&t<p.hasta
 }
 function routeHeight(u,v){
   const p=zona(u)??zona(v)
   if(!p)return base.routeHeight(u,v)
   const t=p.s(...u),j=p.s(...v)
   if(Math.min(Math.abs(t),Math.abs(j))<p.l/2+.03&&
     Math.max(Math.abs(p.d(...u)),Math.abs(p.d(...v)))<=p.semi&&
     Math.abs(t-j)>Math.abs(p.d(...u)-p.d(...v)))return p.altura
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
   if(w>p.semi+2.6||Math.abs(t)>p.l/2)return true
   if(high(v))return w+r<=p.semi-.39
   const g=portal(p,...q),k=p===a?r:r/.727
   return g-k>=p.desde&&g+k<=p.hasta
 }
 return {...base,update,high,under,different,heightFor,routeHeight,matches,linkFor,allows,
   passage(q){return zona(q)?.nombre},
   grade(q){if(cercaDesnivel(...q,0))return heightFor(s)},
   travel(r){base.travel(r);coche=superior(a,r)||superior(b,r);pie=false;update()},
   exit(){base.exit();pie=coche},
   board(v){base.board(v);coche=high(v);pie=false;update()}}
}
