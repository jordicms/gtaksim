import {Cuerpo,M} from '../esglesia/materia.js'
import {random} from '../../../geo.js'

// Ajuntament: dos plantas de oficinas en travertino que vuelan sobre un bajo
// retranqueado, con ménsulas cada dos ventanas y un alero grande de hormigón.
// La planta es la del Catastro; el orden de la fachada, el de las fotos públicas.
// La escalinata de la foto no está: el terreno del juego es llano en ese lado.
const {PI,hypot,atan2}=Math
export const anillo=[[-1042.7,-287],[-1022.9,-278.7],[-1013.2,-301.8],[-1032.9,-310.1]]
const travertino='#d8cab0',oscuro='#c6b698',hormigon='#7f766a',marco='#e6e6e1',cristal='#39464d',poste='#d4d6d4'
const lados=anillo.map((a,i)=>{const b=anillo[(i+1)%4],w=hypot(b[0]-a[0],b[1]-a[1]);return {a,w,rumbo:atan2(-(b[1]-a[1])/w,(b[0]-a[0])/w)}})
// Dentro de la planta ensanchada `m` metros: lo antiguo que sobra.
export const ocupa=(x,z,m)=>lados.every(({a,rumbo})=>(x-a[0])*Math.sin(rumbo)+(z-a[1])*Math.cos(rumbo)<m)
export const enFrente=(u,v)=>{const {a,rumbo:r}=lados[0];return [a[0]+u*Math.cos(r)+v*Math.sin(r),a[1]-u*Math.sin(r)+v*Math.cos(r)]}
export const ancho=lados[0].w
export function* edifici(height,small){
 const o=new Cuerpo(),r=random(4417),banda=(p,c=travertino,t=M.travertino)=>o.moldura(anillo,p,t,c,true),fino=!small
 o.foco=.1
 // Antepechos corridos: vuelan sobre el bajo y dan la vuelta a las esquinas.
 banda([[.2,3.3],[1.25,3.3]],hormigon,M.liso);banda([[1.25,3.28],[1.25,4.55],[.5,4.56]])
 o.foco=.05;banda([[.6,6.62],[1.25,6.62],[1.25,7.78],[.5,7.79]]);banda([[.6,9.86],[1.15,9.86],[1.15,10.95],[.9,10.96]])
 // Vigas de dintel, algo metidas, y la sombra que dejan arriba.
 for(const y of [6.1,9.34]){banda([[.5,y],[1.02,y],[1.02,y+.3],[.62,y+.3]],oscuro);banda([[.62,y+.3],[.62,y+.54]],hormigon)}
 banda([[.9,10.93],[2.1,11.16],[2.1,11.42],[-.6,11.5]],hormigon,M.liso)
 o.cara(anillo.map(([x,z])=>[x,11.47,z]).reverse(),M.liso,'#aaa397')
 for(const [i,{a,w,rumbo}] of lados.entries()){
   yield
   const F=o.pano(a[0],a[1],rumbo),n=2*Math.round(w/3.2),p=w/n,puerta=i===0?[w/2-3.2,w/2+3.2]:null
   for(const [k,y0] of [4.55,7.79].entries()){
     const y1=y0+1.55
     for(let j=0;j<n;j++){
       const u0=j*p+.15,u1=(j+1)*p-.15,m=(u0+u1)/2,luz=r()<.3?.35+.4*r():0,estor=r()
       o.rect(F,u0,u1,y0,y1,.56,M.vidrio,cristal,undefined,luz)
       if(estor<.45)o.rect(F,u0+.05,u1-.05,y1-.42-.75*r(),y1-.36,.565,M.liso,'#8d8676',undefined,luz*.7)
       // Carpintería blanca: travesaño alto y dos hojas.
       for(const [b,c,d,e] of [[u0,u1,y1-.42,y1-.34],[u0,u1,y0,y0+.06],...fino?[[u0,u1,y1-.05,y1],[u0,u0+.05,y0,y1],[u1-.05,u1,y0,y1]]:[],[m-.03,m+.03,y0,y1-.4]])o.bulto(F,b,c,d,e,.56,.62,M.liso,marco,fino?'':'idst')
     }
     for(let j=0;j<=n;j++){const u=j*p;o.bulto(F,u-.15,u+.15,y0,y1,.5,j%2?.95:1.02,M.travertino,travertino,'st')}
     for(let j=0;j<=n;j+=2)o.bulto(F,j*p-.21,j*p+.21,y1-.04,y1+.74,.6,1.44,M.travertino,travertino)
   }
   for(let j=0;j<=n;j+=2)o.bulto(F,j*p-.21,j*p+.21,9.3,9.98,.6,1.36,M.travertino,travertino)
   // Bajo: muro de travertino, ventana corrida y pilares bajo las ménsulas.
   o.foco=.16
   o.muro(F,.0,w,-1.6,3.3,.28,M.travertino,oscuro,puerta?[{u:w/2,w:6.4,y0:-.2,y1:2.95}]:[],.02)
   const tramos=puerta?[[.6,puerta[0]-.6],[puerta[1]+.6,w-.6]]:[[.6,w-.6]]
   for(const [u0,u1] of tramos){
     o.rect(F,u0,u1,1.35,2.75,.3,M.vidrio,cristal,undefined,.12);const m=Math.round((u1-u0)/1.5)
     for(let j=0;j<=m;j++)o.bulto(F,u0+(u1-u0)*j/m-.035,u0+(u1-u0)*j/m+.035,1.35,2.75,.28,.36,M.liso,marco,'st')
     o.bulto(F,u0-.05,u1+.05,1.27,1.35,.28,.42,M.travertino,travertino);o.bulto(F,u0-.05,u1+.05,2.75,2.8,.28,.36,M.liso,marco)
   }
   for(let j=0;j<=n;j+=2){
     const u=j*p;if(!puerta||u<puerta[0]||u>puerta[1])o.bulto(F,u-.24,u+.24,-1.6,2.62,.28,.72,M.travertino,travertino,'t')
     // Ménsula de canto inclinado.
     const V=(u,y,d)=>F(u,y,d);o.bulto(F,u-.21,u+.21,3.28,3.95,1.2,1.42,M.travertino,travertino,'s')
     for(const s of [-1,1]){const P=[V(u+s*.21,2.55,.28),V(u+s*.21,2.62,.72),V(u+s*.21,3.3,1.42),V(u+s*.21,3.3,.28)];o.cara(s<0?P:[...P].reverse(),M.travertino,oscuro,[[0,0],[.44,0],[1.1,.7],[0,.7]])}
     o.cara([V(u-.21,2.62,.72),V(u+.21,2.62,.72),V(u+.21,3.3,1.42),V(u-.21,3.3,1.42)],M.travertino,oscuro,undefined,[.7,.7,.8,.8])
   }
   if(puerta){
     // Entrada acristalada, con luces en el techo del vuelo.
     o.rect(F,...puerta,-.2,2.95,.3,M.vidrio,'#46535a',undefined,.5)
     for(let j=0;j<=6;j++){const u=puerta[0]+6.4*j/6;o.bulto(F,u-.04,u+.04,-.2,2.95,.28,.38,M.liso,marco,'st');if(j===3||j===2||j===4)o.bulto(F,u+(j===3?-.13:.09),u+(j===3?-.09:.13),.85,1.45,.38,.43,M.hierro,'#8c9296')}
     o.bulto(F,...puerta,2.12,2.2,.28,.38,M.liso,marco)
     for(let j=0;j<4;j++){const u=puerta[0]+.9+j*1.53;o.cara([F(u-.12,3.29,.75),F(u+.12,3.29,.75),F(u+.12,3.29,.98),F(u-.12,3.29,.98)],M.bombilla,'#f4ecd8')}
     // El rótulo de siempre queda sobre esta placa.
     o.bulto(F,w/2-3.1,w/2+3.1,3.02,3.84,1.2,1.5,M.travertino,'#e0d3ba')
   }
 }
 return o
}
// Mástiles con las banderas valenciana, española y europea, caídas sin viento.
const paños=[['#1f4f9e',.24,...Array.from({length:9},(_,i)=>[i%2?'#c62f2c':'#f0c23a',.085]).flat()],['#c0272d',.25,'#f1bf2f',.5,'#c0272d',.25],['#21469b',1]]
export function* mastiles(height,small){
 const o=new Cuerpo()
 for(let i=0;i<3;i++){
   const [x,z]=enFrente(ancho/2+4.6+i*1.35,3.1),y=height(x,z)
   o.torno([[.14,y-.05],[.14,y+.04],[.05,y+.06],[.038,y+7.2],[.07,y+7.24],[.07,y+7.32],[.01,y+7.36]],x,z,small?6:10,M.liso,poste)
   let v=0
   // Cada franja cae plegada: el paño se recoge junto al mástil.
   const tela=paños[i],n=small?4:8,P=(f,t)=>{const s=.06+.5*f*(1-.45*t),q=Math.sin(f*9+t*2+i)*.07*(.4+t);return [x+s,y+7-1.55*t-.55*f*(1-t*.4),z+q]}
   for(let k=0;k<tela.length;k+=2){const a=v,b=v+tela[k+1];v=b;for(let j=0;j<n;j++)for(let m=0;m<2;m++){const t=j/n,t2=(j+1)/n,g=a+(b-a)*m/2,g2=a+(b-a)*(m+1)/2,Q=(c,d)=>P(d,c);o.cara([Q(g2,t),Q(g2,t2),Q(g,t2),Q(g,t)],M.liso,tela[k],undefined,[.8,1,1,.9])}}
 }
 yield
 return o
}
