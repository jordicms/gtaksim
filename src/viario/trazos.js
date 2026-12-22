import {move} from '../geo.js'
import {edge,outer} from './curbs.js'
import {roadArrow,roadStop} from './markings.js'

export const blanco='#f4f1e4',amarillo='#dcae45'

// Pintura común de los lotes D4 y siguientes. Todas las marcas se dan en la
// coordenada larga de la vía (X en las transversales, Z en las demás) y en
// metros desde el eje, a la derecha del sentido almacenado.
export function trazos({viario:v,paint,strip}){
 const run=id=>v.runs.get(id)
 const linea=(p,q,w=.12,c=blanco,h=.041)=>strip(paint,p,q,w,0,h,c)
 const flecha=roadArrow(linea),letras=roadStop(linea)
 // Un trazo por intervalo. No cruza las cebras ni las bocas indicadas.
 function marca(id,d,{w=.12,trazo=0,paso=2.4,a,b,corta=0,c}={}){
   const r=run(id),[lo,hi]=a===undefined?[0,r.length]:[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   for(let s=lo;s<hi-.05;s+=paso){
     const e=Math.min(hi,s+(trazo||paso)),m=(s+e)/2
     if(r.marks.some(t=>Math.abs(t.s-m)<2.3+(e-s)/2))continue
     if(corta&&r.openings.some(o=>(!o.k||o.k===corta)&&m>o.lo&&m<o.hi))continue
     linea(r.at(s,d),r.at(e,d),w,c)
   }
 }
 const barra=(id,n,a,b,w=.4,c)=>{const r=run(id),s=r.chain(n);linea(r.at(s,a),r.at(s,b),w,c)}
 const rumbo=(id,n,d,giro=0,vuelta=false)=>{
   const r=run(id),s=r.chain(n)
   flecha(r.at(s,d),r.angle(s)+(vuelta?Math.PI:0),giro,.95)
 }
 const alto=(id,n,a,b,vuelta=false)=>{
   const r=run(id),s=r.chain(n),k=vuelta?1:-1
   barra(id,n,a,b,.36)
   letras(r.at(s+k*2.4,(a+b)/2),r.angle(s)+(vuelta?Math.PI:0),.9)
 }
 const ceda=(id,n,a,b,vuelta=false)=>{
   const r=run(id),s=r.chain(n),k=vuelta?-1:1
   for(let d=a+.35;d<b-.2;d+=.72)for(const j of [-1,1])linea(r.at(s-k*.55,d),r.at(s,d+j*.24),.12)
 }
 // Círculo de velocidad con el 30 dentro, de unos tres metros.
 function treinta(id,n,d,vuelta=false){
   const r=run(id),s=r.chain(n),c=r.at(s,d),g=r.angle(s)+(vuelta?Math.PI:0)
   const aro=i=>move(c,g+i*Math.PI/12,1.4)
   for(let i=0;i<24;i++)linea(aro(i),aro(i+1),.17)
   const glifos=[[[0,1],[1,1],[1,.5],[.3,.5],[1,.5],[1,0],[0,0]],[[0,0],[0,1],[1,1],[1,0],[0,0]]]
   glifos.forEach((l,i)=>{
     const q=([x,z])=>move(c,g,(z-.5)*1.5,(i-.5)*.86+(x-.5)*.56)
     for(let j=1;j<l.length;j++)linea(q(l[j-1]),q(l[j]),.14)
   })
 }
 // Cuadro con aspa delante de un vado o de los contenedores.
 function aspa(id,a,b,d,e,c=amarillo){
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   const p=[r.at(lo,d),r.at(hi,d),r.at(hi,e),r.at(lo,e)]
   for(const [i,j] of [[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]])linea(p[i],p[j],.13,c)
 }
 function zigzag(id,a,b,d,e,paso=2.4,c=amarillo){
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   for(let s=lo;s<hi-.6;s+=paso){
     linea(r.at(s,d),r.at(Math.min(hi,s+paso/2),e),.11,c)
     if(s+paso/2<hi)linea(r.at(s+paso/2,e),r.at(Math.min(hi,s+paso),d),.11,c)
   }
 }
 // Franjas oblicuas entre dos distancias al eje, constantes o variables.
 function cebreado(id,a,b,d,e,{paso=1.5,sesgo=1,w=.32}={}){
   const r=run(id),[lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y)
   const en=(f,s)=>typeof f==='function'?f(s):f
   for(let s=lo;s<hi;s+=paso){
     const t=Math.max(0,Math.min(r.length,s+sesgo))
     linea(r.at(s,en(d,s)),r.at(t,en(e,t)),w)
   }
 }
 return {run,linea,flecha,marca,barra,rumbo,alto,ceda,treinta,aspa,zigzag,cebreado}
}

// En los lados sin acera publicSurfaces solo pinta el ancho de la vía. Este
// firme llega hasta el borde ensanchado y hasta el fondo de la fila de coches.
export function firmeSinAcera({viario:v,asphalt,gravel,height},ids=[...v.runs.keys()]){
 const en=([x,z],h)=>[x,height(x,z)+h,z]
 for(const id of ids){
   const r=v.runs.get(id)
   if(!r)continue
   const tierra=r.kind==='b1-hormigon',capa=tierra?gravel:asphalt,h=tierra?.016:.006
   const cortes=[0,r.length]
   for(const {lo,hi} of [...r.wides||[],...r.bays])cortes.push(lo-.78,lo,hi,hi+.78)
   for(let s=2.4;s<r.length;s+=2.4)cortes.push(s)
   const l=[...new Set(cortes.filter(s=>s>=0&&s<=r.length))].sort((a,b)=>a-b)
   for(let i=1;i<l.length;i++)for(const k of [-1,1]){
     const [a,b]=[l[i-1],l[i]],m=(a+b)/2
     if(b-a<.001||outer(r,m,k)||edge(r,m,k)<=r.w/2+.001)continue
     // El ensanche acaba en un corte recto. Se mide por dentro del intervalo.
     const [e,f]=[edge(r,a+.0005,k),edge(r,b-.0005,k)]
     capa.quad(en(r.at(a,k*r.w/2),h),en(r.at(b,k*r.w/2),h),en(r.at(b,k*f),h),en(r.at(a,k*e),h),tierra?r.ground??'#bab7ae':'#ffffff')
   }
 }
}

// Superficie entre dos bordes medidos cada pocos metros sobre un mismo eje de
// coordenadas: [[z, oeste, este], …]. Sigue el terreno sin triángulos largos.
export function plataforma(filas,capa,height,color='#ffffff',h=.007){
 const en=(x,z)=>[x,height(x,z)+h,z]
 for(let i=1;i<filas.length;i++){
   const [z0,a0,b0]=filas[i-1],[z1,a1,b1]=filas[i],n=Math.max(1,Math.ceil((z1-z0)/2)),m=Math.max(1,Math.ceil(Math.max(b0-a0,b1-a1)/3))
   for(let j=0;j<n;j++)for(let k=0;k<m;k++){
     const p=(t,u)=>{
       const f=t/n,w=a0+(a1-a0)*f,e=b0+(b1-b0)*f
       return en(w+(e-w)*u/m,z0+(z1-z0)*f)
     }
     capa.quad(p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1),color)
   }
 }
}

// Banda de grava o tierra entre el borde de la calzada y el campo:
// [vía, lado, desde, hasta, ancho].
export function margenes({viario:v,gravel,height},bandas,color='#c4b190'){
 const en=([x,z])=>[x,height(x,z)+.011,z]
 for(const [id,k,a,b,m] of bandas){
   const r=v.runs.get(id)
   if(!r)continue
   const [lo,hi]=[r.chain(a),r.chain(b)].sort((x,y)=>x-y),n=Math.max(1,Math.ceil((hi-lo)/2.2))
   for(let i=0;i<n;i++){
     const [s,t]=[lo+(hi-lo)*i/n,lo+(hi-lo)*(i+1)/n],d=s=>k*edge(r,s,k)
     gravel.quad(en(r.at(s,d(s))),en(r.at(t,d(t))),en(r.at(t,d(t)+k*m)),en(r.at(s,d(s)+k*m)),color)
   }
 }
}

// Calzada de adoquín gris sobre el firme, entre las dos aceras a ras.
export function adoquin({paving,height},r,desde,hasta,izq,der,color){
 const en=(s,d)=>{const [x,z]=r.at(s,d);return [x,height(x,z)+.03,z]}
 const [a,b]=[r.chain(desde),r.chain(hasta)].sort((x,y)=>x-y),n=Math.ceil((b-a)/2)
 for(let i=0;i<n;i++){
   const [s,t]=[a+(b-a)*i/n,a+(b-a)*(i+1)/n]
   paving.quad(en(s,izq),en(t,izq),en(t,der),en(s,der),color)
 }
}
