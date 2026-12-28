import {box} from '../../art.js'
import {move} from '../../geo.js'
import {cortes,obraLarga,vista} from '../../viario/carretera/vista.js'
import {franja} from '../../viario/carretera/calzada.js'
import {solidoLineal} from '../../viario/carretera/barreras.js'
import {marco,aletas,enPaso,pisoDe,solidosAletas} from '../../viario/carretera/marco.js'
import {muro} from '../../viario/carretera/muros.js'
import {tramos,tierras,pasos,muros,cauces} from './nivel.js'

// Viaducto, bóvedas y cajones de la vía del tren. Vistos en la calle y desde el aire: tablero en
// cajón sobre pilas cuadradas, barandilla verde, y bocas de hormigón con aletas abiertas.
// Barandilla de tubos hecha de láminas de dos caras: son 800 m y se ve de lejos.
function verja(v,eje,{desde,hasta,d,color,alto,base=0,tubos,paso,largo=paso}){
 const f=typeof d==='function'?d:()=>d,q=(s,y)=>v.en(eje.at(s,f(s)),base+y),cara=(a,b,c,e)=>{v.obra.quad(a,b,c,e,color);v.obra.quad(e,c,b,a,color)}
 for(const s of cortes(desde,hasta,paso)){const [a,b]=[Math.max(desde,s-.04),Math.min(hasta,s+.04)];cara(q(a,0),q(b,0),q(b,alto),q(a,alto))}
 const e=cortes(desde,hasta,largo)
 for(let i=1;i<e.length;i++)for(const y of tubos)cara(q(e[i-1],y-.06),q(e[i],y-.06),q(e[i],y),q(e[i-1],y))
}
const claro='#c9c4b7',gris='#aeaa9f',sombra='#8f8c83',verde='#3f7a5c',CANTO=2.1
const nord=tramos[0],[z0,z1]=nord.viaducto,[S0,S1]=[z0,z1].map(nord.s)
// Pilas, por Z: cada treinta metros, corridas lo justo para no pisar caminos ni cauces.
const pilas=[-1337,-1361.5,-1390,-1414.5,-1439,-1463.5,-1488,-1512.5,-1537,-1561.5,-1586,-1610.5,-1635,-1659.5,-1684,-1708.5,-1733,-1757.5,-1788,-1812.5,-1832,-1856.5,-1881,-1902.5,-1927,-1951.5,-1976,-2000.5,-2025,-2049.5,-2074]
 .map(z=>{const s=nord.s(z);return {s,p:nord.eje.at(s),a:nord.eje.angle(s)}})
// Los muros se parten en la boca de cada paso, donde siguen las aletas.
const partes=muros.flatMap(({t,lado,desde,hasta})=>{
 const libre=s=>!pasos.some(p=>p.t===t&&Math.abs(p.paso.portal(...t.eje.at(s,lado*t.semi(s,lado))))<p.ancho/2+.3),o=[];let a
 for(let s=desde;s<=hasta+.05;s+=.1){if(libre(s)&&s<hasta-.05)a??=s;else if(a!==undefined){o.push({t,lado,desde:a,hasta:s});a=undefined}}
 return o
})
const [PA,PF]=[3.6,1.9]
export const solidosTren=()=>[
 ...pilas.map(({p,a})=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>move(p,a,i*PA/2,j*PF/2))),
 ...pasos.flatMap(p=>solidosAletas(p.paso,p.bajo,p.aleta)),
 ...partes.flatMap(m=>solidoLineal(m.t.eje,{desde:m.desde,hasta:m.hasta,d:s=>m.lado*(m.t.semi(s,m.lado)-.18),ancho:.4}))
]

// Sección del tablero, de un borde al otro: imposta, voladizo, alma y fondo.
const seccion=[[-5.2,.38],[-5.5,.38],[-5.5,-.42],[-2.9,-.85],[-2.5,-CANTO],[2.5,-CANTO],[2.9,-.85],[5.5,-.42],[5.5,.38],[5.2,.38],[5.2,-.22],[-5.2,-.22]]
function viaducto(v,o,suelo){
 const e=cortes(S0,S1,12),en=(s,[d,y])=>{const [x,z]=nord.eje.at(s,d);return [x,nord.cota(s)+y,z]}
 const tono=[claro,claro,gris,sombra,sombra,sombra,gris,claro,claro,claro,'#948b7d',claro]
 for(let i=1;i<e.length;i++)for(let j=0;j<seccion.length;j++){
   const [p,q]=[seccion[j],seccion[(j+1)%seccion.length]]
   o.quad(en(e[i-1],p),en(e[i],p),en(e[i],q),en(e[i-1],q),tono[j])
 }
 // Cierre de cada extremo contra el terraplén.
 for(const s of [S0,S1])for(let j=1;j<4;j++)o.quad(en(s,seccion[j]),en(s,seccion[j+1]),en(s,seccion[8-j]),en(s,seccion[9-j]),gris)
 for(const {s,p:[x,z],a} of pilas){
   const y=suelo(x,z)-.6,h=nord.cota(s)-CANTO-y
   if(h<.8)continue
   v.batch.add(box,claro,x,y+h/2,z,PA,h,PF,-a)
   v.batch.add(box,gris,x,y+h-.35,z,PA+1.2,.7,PF+.5,-a)
 }
 for(const k of [-1,1])verja(v,nord.eje,{desde:S0,hasta:S1,d:k*5.35,color:verde,alto:1,base:.38,tubos:[.35,.68,1],paso:4,largo:12})
}
// La vía sobre un paso, donde no hay terreno: balasto de lado a lado.
function lomo(v,p,d){
 const g=p.ancho/2+1.2,e=cortes(-d,d,2.6)
 for(let i=1;i<e.length;i++){
   const y=(x,z)=>p.paso.tapa(x,z)-.09,q=(g,d)=>{const [x,z]=enPaso(p.paso,g,d);return [x,y(x,z),z]}
   v.gravel.quad(q(-g,e[i-1]),q(g,e[i-1]),q(g,e[i]),q(-g,e[i]),'#94897a')
 }
}
// Bóveda de medio punto rebajada, con el frente de piedra.
function boveda(v,p){
 const o=v.obra,w=p.ancho/2,D=p.fondo,piso=pisoDe(p.paso,v.height),n=10,arranque=p.alto*.38,G=w+1
 const en=(g,d,y)=>{const [x,z]=enPaso(p.paso,g,d);return [x,y(x,z),z]}
 const arco=[[-w,-.4],...Array.from({length:n+1},(_,i)=>{const t=Math.PI*(1-i/n);return [w*Math.cos(t),arranque+(p.alto-arranque)*Math.sin(t)]}),[w,-.4]]
 const e=cortes(-D,D,4.2),h=y=>(x,z)=>piso(x,z)+y,coron=(x,z)=>p.paso.tapa(x,z)+.35
 for(let i=1;i<e.length;i++)for(let j=1;j<arco.length;j++){
   const [[g,y],[f,t]]=[arco[j-1],arco[j]]
   o.quad(en(g,e[i-1],h(y)),en(g,e[i],h(y)),en(f,e[i],h(t)),en(f,e[i-1],h(t)),j%2?'#a5a197':'#a09c92')
 }
 for(const k of [-1,1]){
   const [f,t]=[k*D,k*(D+.4)]
   for(let j=1;j<arco.length;j++){
     const [[g,y],[u,r]]=[arco[j-1],arco[j]]
     o.quad(en(g,f,h(y)),en(g,t,h(y)),en(u,t,h(r)),en(u,f,h(r)),gris)
     // Dovelas y, encima, la piedra del frente.
     if(j>1&&j<arco.length-1){
       const m=1+.45/w,c=(g,y)=>[g*m,y+.42]
       o.quad(en(g,t,h(y)),en(u,t,h(r)),en(c(u,r)[0],t,h(c(u,r)[1])),en(c(g,y)[0],t,h(c(g,y)[1])),j%2?claro:'#beb9ac')
       o.quad(en(c(g,y)[0],t,h(c(g,y)[1])),en(c(u,r)[0],t,h(c(u,r)[1])),en(c(u,r)[0],t,coron),en(c(g,y)[0],t,coron),j%2?'#a99f8c':'#a19784')
     }
   }
   for(const j of [-1,1])o.quad(en(j*w,t,h(-.4)),en(j*G,t,h(-.4)),en(j*G,t,coron),en(j*w,t,coron),'#a99f8c')
   o.quad(en(-G,f,coron),en(G,f,coron),en(G,t,coron),en(-G,t,coron),claro)
   o.quad(en(-G,f,(x,z)=>p.paso.tapa(x,z)-.5),en(G,f,(x,z)=>p.paso.tapa(x,z)-.5),en(G,f,coron),en(-G,f,coron),claro)
 }
 aletas(v,p.paso,{bajo:p.bajo,pie:p.aleta,suelo:v.height,obra:'piedra'})
}
export function dibujaTren(base){
 const o=obraLarga(),v=vista(base,base.height,o)
 // Por arriba, a la cota de los carriles.
 const alto=t=>vista(base,(x,z)=>t.cota(t.eje.project(x,z).s),o),nivel=new Map(tramos.map(t=>[t,alto(t)]))
 viaducto(nivel.get(nord),o,base.height)
 // Balasto de toda la plataforma: el terreno se corta debajo y sobre los pasos no lo hay.
 for(const {t,q,eje,semi} of tierras){
   const cota=(x,z)=>{const {s}=t.eje.project(x,z);return pasos.some(p=>p.t===t&&Math.abs(s-p.s0)<14)?t.cota(s):base.height(x,z)}
   franja(vista(base,cota,o),v.gravel,eje,{de:s=>-semi[0](s)-.05,a:s=>semi[1](s)+.05,y:-.1,color:'#94897a',paso:7,ancho:12,tope:s=>Math.min(semi[0](s),semi[1](s))-.12})
 }
 for(const p of pasos){
   const w=p.ancho/2,a=nivel.get(p.t)
   if(p.arco)boveda(v,p)
   else marco(v,p.paso,{suelo:base.height,alto:p.alto,bajo:p.bajo,pie:p.pie,aleta:p.aleta,semi:p.semi,tierra:'#94897a'})
   if(p.arco)lomo(v,p,p.fondo)
   // Piso del camino: allí no se dibuja el terreno.
   franja(v,v.gravel,p.bajo,{de:-w-.35,a:w+.35,y:-.12,color:p.via?'#b3a68f':'#a89d88',paso:2.5,tope:w-.25})
   if(!p.via)continue
   const seno=Math.max(.5,Math.abs(p.paso.portal(...p.paso.at(1,0))-p.paso.portal(...p.paso.at(0,0)))),l=w/seno+5
   if(p.id==='molinas'){
     // Pantallas verdes sobre los dos muros.
     for(const k of [-1,1])verja(a,p.t.eje,{desde:p.s0-26,hasta:p.s0+26,d:s=>k*(p.t.semi(s,k)-.2),color:verde,alto:1.9,base:.1,tubos:[.3,.55,.8,1.05,1.3,1.55,1.8],paso:3.25})
   }else for(const k of [-1,1])verja(a,p.t.eje,{desde:p.s0-l,hasta:p.s0+l,d:k*(p.t.semi(p.s0)-.35),color:verde,alto:1.05,tubos:[.4,.72,1.05],paso:2.6})
 }
 for(const m of partes)muro(v,m.t.eje,{desde:m.desde,hasta:m.hasta,d:s=>m.lado*m.t.semi(s,m.lado),mira:m.lado,grueso:.35,obra:'hormigon',minimo:.25,
   alto:(x,z)=>m.t.cota(m.t.eje.project(x,z).s)+.12,
   pie:(x,z)=>{const {s}=m.t.eje.project(x,z);return base.height(...m.t.eje.at(s,m.lado*(m.t.semi(s,m.lado)+.5)))}})
 // Caño de hormigón de cada barranco que cruza el terraplén.
 for(const {t,s,d,a} of cauces)for(const k of [-1,1]){
   const [x,z]=t.eje.at(s,k*d),y=base.height(...t.eje.at(s,k*(d+3.5))),[u,w]=move([x,z],t.eje.angle(s),k*1.05,0),g=-t.eje.angle(s)
   v.batch.add(box,claro,x,y+.8,z,2,2.1,a+1.4,g);v.batch.add(box,'#2b2a27',u,y+.65,w,.06,1.4,a,g)
 }
 o.cierra(base)
}
