import * as T from 'three'
import {tube,box,ball,cone,PI} from '../art.js'
import {footprint,offset} from '../ratlla.js'

// La placeta de la Font del Senyor: el monumento con su pila, el jardín de poniente y
// el suelo que los une. Forma, colores y despiece, por la vista pública de la calle de
// noviembre de 2024; el sitio, por la vista aérea, con un metro de margen. Las alturas
// y la especie de las palmeras son estimadas.
const giro=-.09
export const monumento=[-991.78,-259.6,giro]
const tarima=[3,3.6]
const cesped=[[-1001.5,-253.2],[-1001.5,-259],[-1000.5,-260],[-996.9,-260],[-995.4,-259.2],[-995.9,-254],[-998.8,-251.9]]
const palmera=[-999.6,-257.6],cicas=[[-998.6,-253.1,.8],[-1000.7,-254.7,1]],mata=[-997.5,-255.2],jardinera=[-999.7,-253.7,.3]
const contenedores=[[-1001.5,-249.2,-.72,'#c9a93c'],[-1000,-250.6,-.72]]
// Eje de Mossén Oliver a su paso por la placeta, y los bolardos del bordillo norte.
const A=[-1004.4,-241.3],u=[.7513,-.66]
const junto=(s,d)=>[A[0]+u[0]*s-.66*d,A[1]+u[1]*s-.7513*d]
export const bolardos=[3.2,6.2,9.2,12.2,15.2].map(s=>junto(s,2.5))

export function fontSenyorPlan(obstacles){
 const solido=(p,w,l)=>obstacles.push({p:footprint(p,w,l),casco:'font'})
 for(const p of [palmera,...bolardos])solido(p,.16,.16)
 solido(jardinera,1.2,.8)
 for(const p of contenedores)solido(p,.72,.72)
}

// Media vuelta de hierro del pie del farol, [radio, altura].
const voluta=[[.03,3.09],[.2,3.08],[.33,3.12],[.41,3.21],[.42,3.32],[.35,3.4],[.26,3.39],[.22,3.32],[.27,3.26]]
// Faldón cóncavo de cuatro caras, de media anchura 1 abajo y .5 arriba.
const faldon=new T.LatheGeometry(Array.from({length:9},(_,i)=>{const t=i/8;return new T.Vector2((.5+.5*(1-t)**1.9)*Math.SQRT2,t)}),4,PI/4).toNonIndexed()
faldon.computeVertexNormals()

export function fontSenyor({batch,props,plants,height,strip,paving,lights}){
 const pieza=(forma,c,p,dx,y,dz,w,h,d,g=0,rx=0,rz=0)=>{const [x,z,a]=offset(p,dx,dz);batch.add(forma,c,x,height(p[0],p[1])+y,z,w,h,d,a+g,rx,rz)}
 suelo({strip,paving})
 // Monumento de piedra gris sobre una tarima de hormigón lavado.
 const m=monumento,piedra='#c4c3bd',sombra='#a9a9a4',hierro='#2c3231',bronce='#7a6038'
 pieza(box,'#a69c8e',m,-.12,.13,0,tarima[0]-.3,.36,tarima[1])
 pieza(box,'#998f82',m,1.38,.05,0,.3,.2,tarima[1]*.55)
 for(const [dx,dz,r,s] of [[.72,0,.62,.9],[-.72,0,.5,.8]]){
   pieza(tube,sombra,m,dx,.4,dz,r*.86,.2,s*.86);pieza(tube,piedra,m,dx,.58,dz,r,.24,s)
   pieza(tube,'#5d8583',m,dx,.695,dz,r*.86,.025,s*.88)
 }
 pieza(box,sombra,m,0,.86,0,.8,1.12,.86)
 for(const i of [-1,1])for(const k of [-.62,0,.62])pieza(tube,piedra,m,i*.4,.92,k*.55,.12,1,.13)
 for(const k of [-1,1])for(const i of [-.6,0,.6])pieza(tube,piedra,m,i*.5,.92,k*.43,.13,1,.11)
 for(const k of [-.34,.34])pieza(tube,bronce,m,.62,.98,k,.035,.34,.035,0,0,PI/2)
 pieza(box,sombra,m,0,1.46,0,1.3,.12,1.34)
 for(let i=0;i<9;i++)for(const k of [-1,1]){pieza(box,piedra,m,(i-4)*.155,1.54,k*.72,.09,.1,.09);pieza(box,piedra,m,k*.7,1.54,(i-4)*.16,.09,.1,.09)}
 pieza(box,piedra,m,0,1.64,0,1.62,.12,1.66)
 pieza(faldon,'#cfcec8',m,0,1.7,0,.76,.6,.78)
 pieza(box,piedra,m,0,2.58,0,.62,.62,.64)
 for(const i of [-1,1])for(const y of [2.4,2.78]){pieza(tube,'#d3d2cc',m,i*.34,y,0,.12,.62,.12,0,PI/2);pieza(tube,'#d3d2cc',m,0,y,i*.35,.12,.6,.12,0,0,PI/2)}
 pieza(box,piedra,m,0,2.95,0,.86,.12,.88);pieza(box,sombra,m,0,3.03,0,.7,.06,.72)
 // Farol de hierro con vidrios verdes y ámbar sobre cuatro volutas.
 for(let i=0;i<4;i++){
   const g=i*PI/2+PI/4,x=Math.sin(g),z=Math.cos(g)
   for(const [j,[r,y]] of voluta.entries())if(j){const [s,t]=voluta[j-1],n=(r+s)/2;pieza(box,hierro,m,x*n,(y+t)/2,z*n,.03,.035,Math.hypot(r-s,y-t)+.02,g,-Math.atan2(y-t,r-s))}
 }
 pieza(tube,hierro,m,0,3.3,0,.045,.5,.045)
 pieza(cone,hierro,m,0,3.52,0,.2,.16,.2,0,PI)
 for(let i=0;i<6;i++){
   const g=i*PI/3,x=Math.sin(g),z=Math.cos(g)
   pieza(box,i%2?'#75914a':'#a98a3c',m,x*.195,3.86,z*.195,.215,.34,.02,g)
   pieza(box,i%2?'#a98a3c':'#75914a',m,x*.195,4.12,z*.195,.215,.16,.02,g)
   const q=g+PI/6;pieza(box,hierro,m,Math.sin(q)*.23,3.9,Math.cos(q)*.23,.03,.66,.03,q)
 }
 for(const y of [3.6,4.02,4.22])pieza(tube,hierro,m,0,y,0,.245,.03,.245)
 pieza(cone,hierro,m,0,4.36,0,.29,.28,.29);pieza(ball,hierro,m,0,4.54,0,.05,.09,.05)
 lights.push([m[0],height(m[0],m[1])+3.95,m[1],'tomas'])

 // Jardín: palmera alta, dos cicas, una mata y la jardinera de ladrillo.
 const planta=(x,z,h,talla,especie,grueso)=>props.palmeral?.planta({x,y:height(x,z)+.08,z,h,especie,talla,grueso,giro:x*3,vence:.02})
 planta(...palmera,5.2,.86,'datilera')
 for(const [x,z,t] of cicas)planta(x,z,.7*t,.42*t,'canaria',.6)
 pieza(plants.Seto,'#7f9a5c',mata,0,.75,0,1.3,1.35,1.2);pieza(plants.Seto,'#8ba565',jardinera,0,.95,0,1,.7,.7)
 pieza(box,'#93604b',jardinera,0,.3,0,1.2,.6,.8);pieza(box,'#7a4f3e',jardinera,0,.61,0,1.26,.05,.86)
 for(let i=0;i<cesped.length;i++){
   const a=cesped[i],b=cesped[(i+1)%cesped.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),p=[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[0]-a[0],b[1]-a[1])]
   pieza(box,'#8a6250',p,0,.05,0,.2,.26,l+.18)
 }
 for(const [i,p] of contenedores.entries()){
   pieza(box,'#4a4f52',p,0,.56,0,.66,1.12,.66);pieza(box,'#6b7174',p,0,1.15,.02,.7,.08,.72,0,.16)
   pieza(box,p[3]??'#5f7d4e',p,0,.72,.335,.44,.42,.02);pieza(box,'#8d8a84',p,0,.03,0,1.5,.06,1.4)
   if(!i)pieza(box,'#23282a',p,0,1.02,.335,.4,.1,.03)
 }
 for(const [x,z] of bolardos)batch.add(tube,'#2f3335',x,height(x,z)+.45,z,.055,.9,.055)
}

// Ladrillo rosado de la fachada de poniente a la fuente, y el césped.
function suelo({strip,paving}){
 const paso=.4
 for(let i=0;i<50;i++){
   const z=-261.9+(i+.5)*paso,borde=-1004.4-(3.05+.7513*(z+241.3))/.66
   const x0=-1004.7,x1=Math.min(-990.1,borde)
   if(x1-x0>.3)strip(paving,[x0,z],[x1,z],paso*1.02,0,.03,i%12>1?'#c99785':'#ad7565')
 }
 const n=12,zs=cesped.map(p=>p[1]),a=Math.min(...zs),b=Math.max(...zs)
 for(let i=0;i<n;i++){
   const z=a+(b-a)*(i+.5)/n,x=[]
   cesped.forEach((p,k)=>{const q=cesped[(k+1)%cesped.length];if((p[1]>z)!==(q[1]>z))x.push(p[0]+(q[0]-p[0])*(z-p[1])/(q[1]-p[1]))})
   strip(paving,[Math.min(...x),z],[Math.max(...x),z],(b-a)/n*1.02,0,.1,'#7fa04e')
 }
}
