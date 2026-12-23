import {tube,box} from '../../art.js'
import {cortes} from './vista.js'

// Puente de carretera sobre un `paso` (tramo() de d1/rasante.js): losa con su
// canto e imposta, frentes de los estribos en esviaje y pilas si las hay.
//   cota(s)  rasante del tablero; canto, grosor de la losa; vuelo, lo que
//            sobresale la imposta de cada borde.
//   suelo    (x, z) → terreno del nivel inferior.
//   pilas    [{s, d:[…], radio, ancho}]: fustes a `s` y `d`, con su dintel.
export function tablero(v,{paso:p,cota,canto=.9,vuelo=.12,suelo,pilas=[],cemento='#b5b1a5',claro='#cbc7ba'}){
 const o=v.obra,punto=(s,d,y)=>{const [x,z]=p.at(s,d);return [x,y,z]}
 // s del plano de un estribo a `d` metros del eje: sigue el esviaje.
 const e=p.portal(...p.at(1,0))-p.portal(...p.at(0,0)),frente=(borde,d)=>(borde-p.portal(...p.at(0,d)))/e
 const w=p.semi+vuelo
 for(const [a,b] of cortes(-w,w,2.5).slice(1).map((b,i,l)=>[i?l[i-1]:-w,b])){
   // Intradós y frentes de estribo por franjas, para que sigan el esviaje.
   const [i,j,k,l]=[frente(p.desde,a),frente(p.desde,b),frente(p.hasta,b),frente(p.hasta,a)]
   o.quad(punto(i,a,cota(i)-canto),punto(j,b,cota(j)-canto),punto(k,b,cota(k)-canto),punto(l,a,cota(l)-canto),'#96938a')
   for(const [s,t] of [[i,j],[l,k]]){
     const [q,r]=[p.at(s,a),p.at(t,b)]
     o.quad([q[0],suelo(...q)-.5,q[1]],[r[0],suelo(...r)-.5,r[1]],punto(t,b,cota(t)-canto),punto(s,a,cota(s)-canto),cemento)
   }
 }
 for(const k of [-1,1]){
   const d=k*w,[a,b]=[frente(p.desde,d),frente(p.hasta,d)].sort((x,y)=>x-y)
   for(const [s,t] of cortes(a-.8,b+.8,3).slice(1).map((t,i,l)=>[i?l[i-1]:a-.8,t])){
     o.quad(punto(s,d,cota(s)-canto),punto(t,d,cota(t)-canto),punto(t,d,cota(t)+.12),punto(s,d,cota(s)+.12),claro)
     o.quad(punto(s,d,cota(s)+.12),punto(t,d,cota(t)+.12),punto(t,k*(p.semi-.35),cota(t)+.12),punto(s,k*(p.semi-.35),cota(s)+.12),claro)
     o.quad(punto(s,k*(p.semi-.35),cota(s)),punto(t,k*(p.semi-.35),cota(t)),punto(t,k*(p.semi-.35),cota(t)+.12),punto(s,k*(p.semi-.35),cota(s)+.12),claro)
   }
 }
 for(const {s,d,radio=.45,ancho=1} of pilas){
   for(const u of d){
     const [x,z]=p.at(s,u),y=suelo(x,z)-.3,h=cota(s)-canto-.7-y
     v.batch.add(tube,cemento,x,y+h/2,z,radio,h,radio)
   }
   const [x,z]=p.at(s,0)
   v.batch.add(box,claro,x,cota(s)-canto-.36,z,2*w-.6,.72,ancho,-p.angle)
 }
}
