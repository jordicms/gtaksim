import {playground} from './corts.js'
import {offset} from './ratlla.js'

// Van en la tanda de cajas y tubos de su casilla: no suman ningún dibujo.
export function dibujaJuego(batch,{tipo,x,z,a},height){
 const y=height(x,z)
 playground({local(p,g,color,dx,dz,dy,w,h,l,ry=0,rx=0,rz=0){
   const [u,v]=offset(p,dx,dz)
   batch.add(g,color,u,y+dy,v,w,h,l,a+ry,rx,rz)
 }},[x,z,a],tipo,{rail:'#d0483c'})
}
// Postes en dos filas, vigas a lo largo y listones a través.
export function pergola(batch,[x,z,ancho,largo,giro],height){
 const y=height(x,z),c=Math.cos(giro),s=Math.sin(giro)
 const pon=(u,v,h,w,t,l)=>batch.block('#8a7a68',x+u*c+v*s,y+h,z-u*s+v*c,w,t,l,giro)
 const n=Math.max(1,Math.round(largo/3.8)),m=Math.round(largo/.95)
 for(const u of [-ancho/2,ancho/2]){
   for(let i=0;i<=n;i++)pon(u,largo*(i/n-.5),1.2,.14,2.6,.14)
   pon(u,0,2.55,.1,.2,largo+.4)
 }
 for(let i=0;i<=m;i++)pon(0,largo*(i/m-.5),2.7,ancho+.5,.12,.07)
}
// Losa fina de goma en la tanda de cajas: el rectángulo que mejor cubre el contorno.
function rectangulo(p){
 let a=0,m=0
 for(let i=0;i<p.length;i++){const [x,z]=p[i],[u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-z);if(l>m){m=l;a=Math.atan2(v-z,u-x)}}
 const c=Math.cos(a),s=Math.sin(a),U=p.map(([x,z])=>x*c+z*s),V=p.map(([x,z])=>z*c-x*s)
 const medio=l=>{const q=[...l].sort((a,b)=>a-b),n=q.length>>1,k=r=>r.reduce((a,b)=>a+b)/r.length;return [k(q.slice(0,n)),k(q.slice(-n))]}
 const [u0,u1]=medio(U),[v0,v1]=medio(V),punto=(u,v)=>[u*c-v*s,u*s+v*c],centro=punto((u0+u1)/2,(v0+v1)/2)
 return {a,centro,ancho:u1-u0,fondo:v1-v0,puntos:[centro,punto(u0,v0),punto(u1,v0),punto(u0,v1),punto(u1,v1)]}
}
const cota=(r,height)=>Math.max(...r.puntos.map(q=>height(...q)))
// El color leído ya lleva el sol: se apaga un poco para que no salga chillón al iluminarlo.
const apaga=color=>{
 const q=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)),g=q[0]*.3+q[1]*.59+q[2]*.11
 return '#'+q.map(v=>Math.round((v+(g-v)*.4)*.95).toString(16).padStart(2,'0')).join('')
}
export function goma(batch,[color,p,solera],height){
 const r=rectangulo(p)
 // Sobre una solera, la goma sigue el nivel de la solera y sobresale tres centímetros.
 const y=solera?cota(rectangulo(solera),height)+.03:cota(r,height)
 batch.block(apaga(color),r.centro[0],y-.3,r.centro[1],r.ancho,.7,r.fondo,-r.a)
}
