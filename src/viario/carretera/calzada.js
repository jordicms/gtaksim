import {cortes} from './vista.js'

const num=f=>typeof f==='function'?f:()=>f
// Franja entre dos distancias al eje (positivas a la derecha), números o funciones
// de s. Se parte a lo ancho y a lo largo para seguir el terreno.
// `tope(s)` es la distancia desde la que la altura ya no se toma: junto a un muro, el
// borde de la berma no debe subirse a la tierra de detrás. `ancho` es el corte a lo
// ancho: una plataforma llana se cubre de una vez.
export function franja(v,capa,eje,{desde=0,hasta=eje.length,de,a,y=.006,color='#ffffff',paso=3,tope=Infinity,ancho=3}){
 const [p,q]=[num(de),num(a)],e=cortes(desde,hasta,paso)
 for(let i=1;i<e.length;i++){
   const [s,t]=[e[i-1],e[i]],n=Math.max(1,Math.ceil(Math.max(Math.abs(q(s)-p(s)),Math.abs(q(t)-p(t)))/ancho))
   const m=(s,j)=>{const d=p(s)+(q(s)-p(s))*j/n,[x,,z]=v.en(eje.at(s,d)),k=num(tope)(s);return [x,v.en(eje.at(s,Math.max(-k,Math.min(k,d))),y)[1],z]}
   for(let j=0;j<n;j++)capa.quad(m(s,j),m(t,j),m(t,j+1),m(s,j+1),color)
 }
}
// Calzada de carretera sobre su plataforma: asfalto con arcenes y una berma de
// zahorra hasta el borde de la explanación.
export function calzada(v,eje,{desde,hasta,izq,der,berma=.6,tierra='#b9ab90',y=.006}){
 const [i,d]=[num(izq),num(der)]
 franja(v,v.asphalt,eje,{desde,hasta,de:s=>-i(s),a:d,y})
 if(!berma)return
 franja(v,v.gravel,eje,{desde,hasta,de:s=>-i(s)-berma,a:s=>-i(s)+.05,y:y-.06,color:tierra,tope:s=>i(s)+berma-.2})
 franja(v,v.gravel,eje,{desde,hasta,de:s=>d(s)-.05,a:s=>d(s)+berma,y:y-.06,color:tierra,tope:s=>d(s)+berma-.2})
}
// Relleno de un contorno convexo o casi: la cuña de asfalto de una bifurcación.
export function cuna(v,capa,p,{y=.005,color='#ffffff'}={}){
 const c=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
 for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],m=2
   const q=(e,f)=>v.en(e.map((x,k)=>c[k]+(x-c[k])*f),y)
   capa.tri(v.en(c,y),q(a,1/m),q(b,1/m),color);capa.quad(q(a,1/m),q(b,1/m),q(b,1),q(a,1),color)
 }
}
