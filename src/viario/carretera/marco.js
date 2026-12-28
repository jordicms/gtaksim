import {tramo} from '../d1/rasante.js'
import {cortes} from './vista.js'
import {muro} from './muros.js'
import {solidoLineal} from './barreras.js'

// Paso inferior bajo un terraplén: un cajón de hormigón con sus dos bocas, las
// aletas que retienen la tierra y el manto que lo tapa. Sirve para cualquier
// carretera elevada con su `explanacion`.
//   eje, s0    planta de la carretera de arriba y estación del cruce.
//   cota(s)    su rasante. talud y semi, los del terraplén.
//   a, b       dos puntos del camino de abajo, que cruza recto.
//   ancho      luz libre entre hastiales. fondo, del eje a cada boca.
export function pasoMarco({eje,s0,cota,semi,talud,a,b,ancho,fondo}){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
 const [p,q]=[eje.at(s0-1),eje.at(s0+1)],c=eje.at(s0),dx=(q[0]-p[0])/2,dz=(q[1]-p[1])/2
 // Distancia al eje del camino de abajo, con el signo de quien avanza por arriba.
 const signo=dx*-v+dz*u<0?-1:1,portal=(x,z)=>signo*((x-a[0])*-v+(z-a[1])*u)
 const seno=Math.abs(dx*-v+dz*u),largo=fondo*Math.sqrt(1-seno*seno)/seno+ancho/2/seno+4
 const n=Math.hypot(dx,dz),extremo=k=>[c[0]+dx/n*largo*k,c[1]+dz/n*largo*k]
 const paso=tramo(...extremo(-1),...extremo(1),fondo,-ancho/2,ancho/2,portal)
 // Cara de arriba: la plataforma y, hacia las bocas, su talud.
 const tapa=(x,z)=>cota(s0+paso.s(x,z))-talud*Math.max(0,Math.abs(paso.d(x,z))-semi)
 return {...paso,ancho:fondo+.2,suelo:tapa,cota:t=>cota(s0+t),tapa,
   enVano:(x,z)=>Math.abs(portal(x,z))<ancho/2&&Math.abs(paso.d(x,z))<fondo}
}
// Punto a `g` metros del camino de abajo y a `d` del eje de arriba.
export function enPaso(p,g,d){
 const e=p.portal(...p.at(1,0))-p.portal(...p.at(0,0))
 return p.at((g-p.portal(...p.at(0,d)))/e,d)
}

// Suelo del camino de abajo, tomado siempre dentro del vano: en la misma cara del
// muro la altura ya es la de arriba.
export const pisoDe=(p,suelo)=>(x,z)=>{const g=p.portal(x,z),w=p.hasta-.4;return Math.abs(g)<=w?suelo(x,z):suelo(...enPaso(p,Math.sign(g)*w,p.d(x,z)))}

// `suelo(x, z)` es el piso del cajón; `alto`, su gálibo; `bajo`, trazado del camino
// con `pie(s, lado)`, lo que retienen las tierras a cada lado; `aleta`, lo mismo con
// el alto de muro que se dibuja.
export function marco(v,p,{suelo,alto,bajo,pie,aleta=pie,semi,cemento='#b5b1a5',claro='#cbc7ba',tierra='#a3967f'}){
 const o=v.obra,w=p.hasta,D=p.semi,en=(g,d,y)=>{const [x,z]=enPaso(p,g,d);return [x,typeof y==='function'?y(x,z):y,z]}
 const piso=pisoDe(p,suelo),techo=(x,z)=>piso(x,z)+alto,tapa=(x,z)=>p.tapa(x,z)
 const e=cortes(-D,D,5)
 for(let i=1;i<e.length;i++){
   const [a,b]=[e[i-1],e[i]]
   o.quad(en(-w,a,techo),en(w,a,techo),en(w,b,techo),en(-w,b,techo),'#8d8a81')
   for(const g of [-w,w])o.quad(en(g,a,(x,z)=>piso(x,z)-.4),en(g,b,(x,z)=>piso(x,z)-.4),en(g,b,techo),en(g,a,techo),i%2?'#a5a197':'#a29e94')
 }
 // Manto de tierra entre la plataforma y cada boca.
 for(const k of [-1,1])for(const [a,b] of cortes(semi-.4,D,2.5).slice(1).map((b,i,l)=>[i?l[i-1]:semi-.4,b])){
   if(D-semi<.3)break
   const g=w+1.2,y=(x,z)=>tapa(x,z)-.05
   v.gravel.quad(en(-g,k*a,y),en(g,k*a,y),en(g,k*b,y),en(-g,k*b,y),tierra)
 }
 for(const k of [-1,1]){
   // Frente de la boca: dintel, imposta y las dos jambas.
   const cara=.35,g=w+cara,[f,t]=[k*D,k*(D+.3)],coron=(x,z)=>tapa(x,z)+.3
   o.quad(en(-g,t,techo),en(g,t,techo),en(g,t,coron),en(-g,t,coron),claro)
   o.quad(en(-g,f,coron),en(g,f,coron),en(g,t,coron),en(-g,t,coron),claro)
   o.quad(en(-w,f,techo),en(w,f,techo),en(w,t,techo),en(-w,t,techo),cemento)
   o.quad(en(-g,f,(x,z)=>tapa(x,z)-.3),en(g,f,(x,z)=>tapa(x,z)-.3),en(g,f,coron),en(-g,f,coron),claro)
   for(const j of [-1,1]){
     o.quad(en(j*w,t,(x,z)=>piso(x,z)-.4),en(j*g,t,(x,z)=>piso(x,z)-.4),en(j*g,t,coron),en(j*w,t,coron),claro)
     o.quad(en(j*w,f,(x,z)=>piso(x,z)-.4),en(j*w,t,(x,z)=>piso(x,z)-.4),en(j*w,t,techo),en(j*w,f,techo),cemento)
   }
 }
 aletas(v,p,{bajo,pie:aleta,suelo})
}
// Tramos del camino, a cada lado, en los que la aleta levanta más de un palmo.
export function tramosAleta(p,bajo,pie){
 const r=[]
 for(const k of [-1,1]){
   let a=null
   const e=cortes(0,bajo.length,.6)
   for(const s of e){
     const [x,z]=bajo.at(s,k*p.hasta),si=Math.abs(p.d(x,z))>p.semi+.05&&Math.abs(p.d(x,z))<p.semi+22&&pie(s,k)>.18
     if(si&&a===null)a=s
     if((!si||s===e.at(-1))&&a!==null){if(s-a>1)r.push([k,...[a,s].map(t=>Math.abs(Math.abs(p.d(...bajo.at(t,k*p.hasta)))-p.semi)<1?t+(t===a?-.6:.6):t)]);a=null}
   }
 }
 return r
}
export function aletas(v,p,{bajo,pie,suelo,obra='hormigon'}){
 const cota=(k,extra)=>(x,z)=>{const h=bajo.project(x,z);return suelo(...bajo.at(h.s))+extra(h.s,k)}
 for(const [k,desde,hasta] of tramosAleta(p,bajo,pie))
   muro(v,bajo,{desde,hasta,d:k*(p.hasta-.05),mira:-k,grueso:.32,obra,alto:cota(k,(s,k)=>pie(s,k)+.12),pie:cota(k,()=>0)})
}
export const solidosAletas=(p,bajo,pie)=>tramosAleta(p,bajo,pie).flatMap(([k,desde,hasta])=>solidoLineal(bajo,{desde,hasta,d:k*(p.hasta+.2),ancho:.36,paso:3}))
