import {box,Surface} from '../../art.js'
import {limestone} from '../../limestone.js'
import {paso,en,cota,largo,izquierda,derecha,grueso} from './rasante.js'

// Muros de mampostería con coronación de hormigón, baranda blanca de tres tubos
// y bionda a los dos lados, vistos a pie de calle (2024-11). La separación entre
// postes y el canto del tablero son estimados.
const lados=[[-1,izquierda],[1,derecha]]
// Bionda: a la izquierda va pegada al muro. A la derecha separa la acera.
const bionda={'-1':s=>izquierda(s)-.28,1:()=>2.3}
const paso2=2
const tramosDe=(desde,hasta,n=paso2)=>{
 const c=[desde]
 for(let s=Math.ceil((desde+.01)/n)*n;s<hasta-.01;s+=n)c.push(s)
 return [...c,hasta]
}
// Metros de la rasante donde empieza y acaba el vano en cada cara del muro.
const cara=(k,t)=>{
 let lo=80,hi=115
 const d=s=>paso.s(...en(s,k*4))-t
 for(let i=0;i<30;i++){const m=(lo+hi)/2;d(m)<0?lo=m:hi=m}
 return lo
}
export const vano=k=>[cara(k,paso.desde),cara(k,paso.hasta)]
const alza=10,final=228,quitamiedos=[30,212]

export function solidos(){
 const l=[],tira=(cortes,a,b)=>{
   for(let i=1;i<cortes.length;i++){
     const [u,v]=[cortes[i-1],cortes[i]]
     l.push([en(u,a(u)),en(v,a(v)),en(v,b(v)),en(u,b(u))])
   }
 }
 for(const [k,d] of lados){
   const [u,v]=vano(k)
   for(const [a,b] of [[alza,u],[v,final]])tira(tramosDe(a,b,4),s=>k*d(s),s=>k*(d(s)+grueso))
 }
 // Sobre el vano la bionda la guarda `niveles.js`: aquí cortaría la senda.
 const [u,v]=vano(.575)
 for(const [a,b] of [[quitamiedos[0],u],[v,quitamiedos[1]]])tira(tramosDe(a,b,4),()=>2.22,()=>2.38)
 return l
}

export function muros({batch,paving,scene,height}){
 const lecho=height.lecho??height,piedra=new Surface()
 const alto=(s,d,h)=>{const [x,z]=en(s,d);return [x,cota(s)+h,z]}
 const pie=(s,d)=>{const [x,z]=en(s,d);return [x,lecho(x,z)-.5,z]}
 const cemento='#cbc5b6',blanco='#e4e0d6',chapa='#a9aeae'
 const barra=(a,b,w,h,c)=>{
   const l=Math.hypot(b[0]-a[0],b[2]-a[2])
   batch.add(box,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,h,Math.hypot(l,b[1]-a[1])+.02,-Math.atan2(b[0]-a[0],a[2]-b[2]),Math.atan2(b[1]-a[1],l))
 }
 for(const [k,d] of lados){
   const f=s=>k*(d(s)+grueso),i=s=>k*(d(s)-.45),[u,v]=vano(k)
   for(const [a,b] of [[2,u],[v,largo-2]]){
     const c=tramosDe(a,b,2)
     for(let j=1;j<c.length;j++){
       const [s,t]=[c[j-1],c[j]],p=pie(s,f(s)),q=pie(t,f(t)),r=alto(t,f(t),0),o=alto(s,f(s),0)
       // Textura en metros reales, continua a lo largo y con la hilada llana.
       const m=2.6,uv=(n,y)=>[n/m,y/m]
       piedra.tri(p,q,r,'#efe6d6',[uv(s,p[1]),uv(t,q[1]),uv(t,r[1])])
       piedra.tri(p,r,o,'#efe6d6',[uv(s,p[1]),uv(t,r[1]),uv(s,o[1])])
     }
   }
   const c=tramosDe(2,largo-2)
   for(let j=1;j<c.length;j++){
     const [s,t]=[c[j-1],c[j]],e=s=>f(s)+k*.08
     paving.quad(alto(s,i(s),.13),alto(t,i(t),.13),alto(t,e(t),.13),alto(s,e(s),.13),cemento)
     paving.quad(alto(s,e(s),.13),alto(t,e(t),.13),alto(t,e(t),-.16),alto(s,e(s),-.16),cemento)
     paving.quad(alto(s,e(s),-.16),alto(t,e(t),-.16),alto(t,f(t),-.16),alto(s,f(s),-.16),'#a5a094')
   }
   const g=s=>k*(d(s)+.18)
   for(let s=alza;s<=final;s+=2){const [x,y,z]=alto(s,g(s),.64);batch.add(box,blanco,x,y,z,.09,1.02,.05)}
   const b=tramosDe(alza,final,4)
   for(let j=1;j<b.length;j++)for(const h of [.42,.76,1.12])barra(alto(b[j-1],g(b[j-1]),h),alto(b[j],g(b[j]),h),.055,.055,blanco)
   const q=s=>k*bionda[k](s),n=tramosDe(...quitamiedos,4)
   for(let s=quitamiedos[0];s<=quitamiedos[1];s+=4){const [x,y,z]=alto(s,q(s)+k*.09,.38);batch.add(box,chapa,x,y,z,.1,.74,.1)}
   for(let j=1;j<n.length;j++)for(const [h,w] of [[.52,.06],[.62,.09],[.72,.06]])barra(alto(n[j-1],q(n[j-1]),h),alto(n[j],q(n[j]),h),w,.1,chapa)
 }
 // Tablero y las dos caras del vano.
 const [a,b]=[paso.desde-.3,paso.hasta+.3],D=paso.semi
 const canto=(t,d,h)=>{const [x,z]=paso.at(t,d);return [x,cota(95+t)+h,z]}
 const losa=-.62
 paving.quad(canto(a,-D,losa),canto(b,-D,losa),canto(b,D,losa),canto(a,D,losa),'#a39e92')
 for(const k of [-1,1])paving.quad(canto(a,k*D,losa),canto(b,k*D,losa),canto(b,k*D,.02),canto(a,k*D,.02),'#b9b3a5')
 for(const t of [paso.desde,paso.hasta]){
   const n=(d,y)=>{const [x,z]=paso.at(t,d);return [x,y??lecho(x,z)-.5,z]},m=2.6
   const p=n(-D),q=n(D),y=cota(95+t)+losa+.05
   piedra.tri(p,q,n(D,y),'#e2d9c9',[[0,p[1]/m],[2*D/m,q[1]/m],[2*D/m,y/m]])
   piedra.tri(p,n(D,y),n(-D,y),'#e2d9c9',[[0,p[1]/m],[2*D/m,y/m],[0,y/m]])
 }
 limestone(piedra,scene)
}
