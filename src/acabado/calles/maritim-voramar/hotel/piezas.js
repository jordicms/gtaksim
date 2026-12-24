import * as T from 'three'
import {M} from '../../esglesia/materia.js'

// Piezas del hotel: balaustres, barandillas, huecos con postigos, celosía de
// óculos y letras de forja. `F` es un paño visto desde fuera: F(u, alto, vuelo).
const {cos,sin,PI,abs,max,round,hypot}=Math
export const C={crema:'#ede3cb',claro:'#f6f0df',sombra:'#dfd4ba',azul:'#b4bac0',losa:'#cfd2d2',cerco:'#4a382b',postigo:'#8a5d3a',oscuro:'#5e4838',cristal:'#53626a',visillo:'#a9b2b0',tubo:'#d3d8da',blanco:'#fbfaf4',tinta:'#33548c',barro:'#c08a66',teja:'#93725c',viga:'#7a5b45'}

// Barra maciza: como bulto, pero también cerrada por detrás.
export function barra(o,F,u0,u1,y0,y1,d0,d1,t,c,quita=''){
 o.bulto(F,u0,u1,y0,y1,d0,d1,t,c,quita)
 o.cara([F(u1,y0,d0),F(u0,y0,d0),F(u0,y1,d0),F(u1,y1,d0)],t,c)
}
// Prisma inclinado entre dos puntos: pasamanos, zancas y pares.
export function viga(o,A,B,w,h,t,c){
 const L=hypot(B[0]-A[0],B[2]-A[2])||1,n=[-(B[2]-A[2])/L*w/2,(B[0]-A[0])/L*w/2],P=(p,s,k)=>[p[0]+n[0]*s,p[1]+k*h/2,p[2]+n[1]*s]
 for(const [a,b] of [[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]],[[-1,-1],[1,-1]]])o.cara([P(A,...a),P(B,...a),P(B,...b),P(A,...b)],t,c)
 for(const p of [A,B])o.cara([P(p,-1,-1),P(p,1,-1),P(p,1,1),P(p,-1,1)],t,c)
}
// Pieza torneada, con las normales hacia fuera. Perfil [radio, alto].
export function torneado(o,x,y,z,perfil,lados,c,tipo=M.liso){
 const j0=o.p.length/3,q=new T.Color(c).toArray().map(v=>round(v*255)),w=lados+1
 for(const [r,h] of perfil)for(let i=0;i<=lados;i++){
   const a=(i+.5)/lados*2*PI,m=cos(a),n=sin(a)
   o.p.push(x+m*r,y+h,z+n*r);o.n.push(m,0,n);o.uv.push(a*.1,h);o.c.push(...q,h<.04?190:255);o.k.push(tipo,o.foco)
 }
 for(let k=1;k<perfil.length;k++)for(let i=0;i<lados;i++){const a=j0+(k-1)*w+i,b=a+w;o.i.push(a,b,b+1,a,b+1,a+1)}
}
const perfiles=[[[.062,0],[.062,.05],[.034,.08],[.05,.17],[.074,.27],[.06,.37],[.032,.52],[.03,.6],[.055,.63],[.055,.68]],[[.055,0],[.04,.08],[.076,.27],[.032,.55],[.055,.68]]]
export const balaustre=(o,x,y,z,fino,c=C.claro)=>torneado(o,x,y,z,perfiles[fino?0:1],fino?7:4,c)
// Balaustrada de obra con basa, pasamanos y pilastras en las puntas si se piden.
export function balaustrada(o,F,u0,u1,y,d,fino,{paso=.29,pilas=false,c=C.claro}={}){
 const a=u0+(pilas?.16:0),b=u1-(pilas?.16:0),n=max(1,round((b-a)/paso))
 barra(o,F,u0,u1,y,y+.12,d-.11,d+.11,M.liso,c,'s');barra(o,F,u0,u1,y+.8,y+.92,d-.13,d+.13,M.liso,c)
 for(let i=0;i<n;i++){const [x,h,z]=F(a+(b-a)*(i+.5)/n,y+.12,d);balaustre(o,x,h,z,fino,c)}
 if(pilas)for(const u of [u0,u1]){barra(o,F,u-.17,u+.17,y,y+.98,d-.17,d+.17,M.liso,c);barra(o,F,u-.22,u+.22,y+.98,y+1.06,d-.22,d+.22,M.liso,c)}
}
// La misma, bajando con una escalera: de A a B, puntos al pie de la basa.
export function rampa(o,A,B,fino,c=C.claro){
 const L=hypot(B[0]-A[0],B[2]-A[2]),n=round(L/.3),alto=h=>p=>[p[0],p[1]+h,p[2]]
 viga(o,...[A,B].map(alto(.06)),.24,.14,M.liso,c);viga(o,...[A,B].map(alto(.88)),.27,.12,M.liso,c)
 for(let i=0;i<n;i++){const f=(i+.5)/n;balaustre(o,A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f+.12,A[2]+(B[2]-A[2])*f,fino,c)}
}
// Barandilla de tubo, con los barrotes finos en una sola cara.
export function tubos(o,F,u0,u1,y,d,fino){
 const N=max(1,round((u1-u0)/1.6)),n=round((u1-u0)/(fino?.13:.22)),g=.011
 for(const [h,r] of [[1,.03],[.12,.02]])barra(o,F,u0,u1,y+h-r,y+h+r,d-r,d+r,M.liso,C.tubo)
 for(let i=0;i<=N;i++){const u=u0+(u1-u0)*i/N;barra(o,F,u-.02,u+.02,y,y+1,d-.02,d+.02,M.liso,C.tubo,'st')}
 for(let i=1;i<n;i++){const u=u0+(u1-u0)*i/n;o.rect(F,u-g,u+g,y+.12,y+.98,d,M.liso,C.tubo);if(fino)o.cara([F(u,y+.12,d-g),F(u,y+.12,d+g),F(u,y+.98,d+g),F(u,y+.98,d-g)],M.liso,C.tubo)}
}
// Hoja de lamas: la veta se pinta tumbada, cada ocho centímetros.
export function lamas(o,F,u0,u1,y0,y1,d,fino,c=C.postigo){
 const m=.06,k=2.4
 o.cara([F(u0+m,y0+m,d-.02),F(u1-m,y0+m,d-.02),F(u1-m,y1-m,d-.02),F(u0+m,y1-m,d-.02)],M.madera,c,[[y0*k,u0],[y0*k,u1],[y1*k,u1],[y1*k,u0]],[.8,.8,.8,.8])
 if(!fino)return
 for(const [a,b,e,f] of [[u0,u1,y0,y0+m],[u0,u1,y1-m,y1],[u0,u0+m,y0,y1],[u1-m,u1,y0,y1]])o.bulto(F,a,b,e,f,d-.03,d+.02,M.liso,c)
}
// Cristal con su cerco y sus travesaños. `luz`, lo que alumbra de noche.
export function cristal(o,F,u0,u1,y0,y1,d,fino,{luz=0,hojas=2,barrote=0,c=C.cerco,visillo=0}={}){
 o.rect(F,u0,u1,y0,y1,d,M.vidrio,C.cristal,[1,1,.72,.72],luz)
 if(visillo)o.rect(F,u0+.05,u0+.05+(u1-u0)*visillo,y0+.05,y1-.05,d+.004,M.vidrio,C.visillo,undefined,luz)
 const g=.055,b=(a,e,h,i)=>o.bulto(F,a,e,h,i,d,d+.05,M.liso,c)
 b(u0,u1,y0,y0+g);b(u0,u1,y1-g,y1);for(let i=0;i<=hojas;i++){const u=u0+(u1-u0-g)*i/hojas;b(u,u+g,y0,y1)}
 if(fino)for(let i=1;i<=barrote;i++){const y=y0+(y1-y0)*i/(barrote+1);b(u0,u1,y-.015,y+.015)}
}
// Antepecho de óculos: paño bajo, dos filas de agujeros de verdad y albardilla.
export function celosia(o,F,u0,u1,y,d,fino){
 const k=max(1,round((u1-u0)/3.1)),p=(u1-u0)/k,s=.3,n=fino?10:6
 o.rect(F,u0,u1,y,y+.4,d,M.liso,C.crema);o.rect(F,u0,u1,y+1,y+1.16,d,M.liso,C.crema)
 barra(o,F,u0-.05,u1+.05,y+1.16,y+1.27,d-.2,d+.07,M.liso,C.claro)
 for(let i=0;i<k;i++){
   const m=Math.floor((p-.5)/s),a=u0+(i+.5)*p-m*s/2
   o.rect(F,u0+i*p,a,y+.4,y+1,d,M.liso,C.crema);o.rect(F,a+m*s,u0+(i+1)*p,y+.4,y+1,d,M.liso,C.crema)
   for(let j=0;j<m;j++)for(let v=0;v<2;v++){
     const cu=a+(j+.5)*s,cv=y+.4+(v+.5)*s,q=(t,R)=>{const e=t/n*2*PI+PI/4,x=cos(e),z=sin(e),r=R?s/2/max(abs(x),abs(z)):.108;return [cu+x*r,cv+z*r]}
     for(let t=0;t<n;t++){
       const P=[q(t,1),q(t+1,1),q(t+1,0),q(t,0)]
       o.cara(P.map(([u,h])=>F(u,h,d)),M.liso,C.claro,P)
       if(fino)o.cara([F(...P[3],d),F(...P[2],d),F(...P[2],d-.1),F(...P[3],d-.1)],M.liso,C.sombra,undefined,[.8,.8,.6,.6])
     }
   }
 }
}
// «voramar» de un solo trazo, como la firma del hotel. Letras de un metro.
const a=x=>[[x+.42,.86],[x+.12,.84],[x,.42],[x+.16,.03],[x+.4,.32],[x+.5,.86],[x+.48,.2],[x+.64,.03],[x+.86,.4]]
const r=x=>[[x,.98],[x+.1,.72],[x+.36,.78],[x+.36,.32],[x+.5,.03],[x+.74,.36]]
const FIRMA=[[-1.5,.5],[-1.15,.86],[-.8,.5],[-.45,.62],[0,.92],[.18,.66],[.36,.05],[.6,.78],[.8,.8],[1.2,.9],[.94,.46],[1.2,.03],[1.5,.44],[1.26,.9],[1.62,.8],...r(1.9),...a(2.86),
 [3.92,.86],[3.98,.08],[4.1,.66],[4.3,.9],[4.42,.6],[4.42,.08],[4.54,.66],[4.74,.9],[4.86,.6],[4.88,.16],[5.04,.03],[5.26,.4],...a(5.44),...r(6.5),[7.6,.8],[8,.5],[8.4,.72]]
export function firma(o,F,u,y,largo,d,grueso,c,fino){
 const k=largo/9.9,curva=new T.CatmullRomCurve3(FIRMA.map(([x,h])=>new T.Vector3((x-3.45)*k,(h-.5)*k*1.15,0)),false,'catmullrom',.55)
 o.tubo(curva.getPoints(fino?190:150).map(p=>F(u+p.x,y+p.y,d)),grueso,M.liso,c,fino?6:3)
}
// HOTEL en palo seco, con las letras en relieve.
export function letrasHotel(o,F,u,y,h,d,c){
 const g=h*.11,b=(a,e,i,f)=>o.bulto(F,u+a*h,u+e*h,y+i*h,y+f*h,d,d+.05,M.liso,c),t=g/h
 let x=-1.75
 const H=()=>{b(x,x+t,0,1);b(x+.5,x+.5+t,0,1);b(x,x+.5,.46,.46+t);x+=.8}
 H()
 for(let i=0;i<20;i++){const q=(e,r,z)=>F(u+(x+.36+(.42-r)*cos(e))*h,y+(.5+(.5-r)*sin(e))*h,z),e=i/20*2*PI,f=(i+1)/20*2*PI,z=d+.05;o.cara([q(e,0,z),q(f,0,z),q(f,t,z),q(e,t,z)],M.liso,c);o.cara([q(e,0,d),q(f,0,d),q(f,0,z),q(e,0,z)],M.liso,c);o.cara([q(f,t,d),q(e,t,d),q(e,t,z),q(f,t,z)],M.liso,c)}
 x+=.92
 b(x,x+.6,1-t,1);b(x+.25,x+.25+t,0,1);x+=.76
 b(x,x+t,0,1);for(const v of [0,.46,1-t])b(x,x+.48,v,v+t);x+=.68
 b(x,x+t,0,1);b(x,x+.46,0,t)
}
// Toldo de rayas con su faldón.
export function toldo(o,F,u0,u1,y0,y1,d0,d1,[A,B]=['#f3ecd6','#d9b96a']){
 const n=round((u1-u0)/.2),q=i=>u0+(u1-u0)*i/n
 for(let i=0;i<n;i++){const c=i%2?A:B;o.cara([F(q(i),y0,d1),F(q(i+1),y0,d1),F(q(i+1),y1,d0),F(q(i),y1,d0)],M.liso,c);o.rect(F,q(i),q(i+1),y0-.2,y0,d1,M.liso,c)}
}
