import {tube,box} from '../art.js'
import {footprint,offset} from '../ratlla.js'
import {trazos,amarillo} from './trazos.js'

// La placeta de juegos de les Oliveres con Mossén Oliver y el aparcamiento cubierto del
// Ajuntament, en Metge Segarra. Sitio y tamaño, por la vista aérea pública; alturas y
// colores, por las fotos de la calle de noviembre de 2024.

// Marco de cada marquesina: el lado -Z local mira al monte. [centro, giro], plazas, fondo.
const marquesinas=[
 {p:[-1074.6,-276.2,-.0558],n:9,fondo:4.6,vacias:[3,7]},
 {p:[-1072.6,-285.6,-.0225],n:11,fondo:4.4,vacias:[1,4,8]}
]
const paso=2.6
const plazaDe=(m,i)=>offset(m.p,(i-(m.n-1)/2)*paso,0)
const postes=m=>Array.from({length:Math.floor(m.n/2)+1},(_,i)=>offset(m.p,(i-m.n/4)*2*paso,-m.fondo/2+.12))

// Árboles de la placeta: [x, z, copa]. Los olivos grandes, aparte.
const platanos=[[-1098.3,-216.2,3.9],[-1098.2,-205.5,1.6],[-1104.3,-190.1,3.6],[-1097.4,-195.4,3.6]]
const olivos=[[-1083.6,-206.4,1.7],[-1077.2,-217.5,1.7],[-1068.3,-218.8,1.6]]
const placeta=[[-1095.2,-220.6],[-1062.5,-224.6],[-1103.2,-189.5]]
const recinto=[-1092,-208.4,.06],largo=8.2,ancho=6.8
// La valla azul deja un hueco a levante, junto a la fuente.
const valla=[[0,-ancho/2,largo,0],[0,ancho/2,largo,0],[-largo/2,0,ancho,1],[largo/2,-2,ancho-4,1]]
const bancos=[[-1088.5,-216.6,.1],[-1081.5,-212.6,.72],[-1073,-222,.1]]
const bolardos=Array.from({length:12},(_,i)=>[-1097.2+i*2.9*.756-1.67,-188.9-i*2.9*.655-1.93])

export function oliverMetgePlan(map,obstacles,parked){
 if(!map.roads.some(r=>r.id===766512566))return
 const solido=(p,w,l,extra)=>obstacles.push({p:footprint(p,w,l),casco:'oliver',...extra})
 for(const [j,m] of marquesinas.entries()){
   for(let i=0;i<m.n;i++){
     if(m.vacias.includes(i))continue
     const p=plazaDe(m,i)
     parked.push({p:p.slice(0,2),a:Math.PI-p[2]+(i%3===1?Math.PI:0),v:0,parked:true,seed:((i*31+j*17+7)%97)/97})
     solido(p,1.88,4.29,{parked:true})
   }
   for(const p of postes(m))solido(p,.16,.16)
 }
 for(const [x,z] of [...platanos,...olivos])solido([x,z],.34,.34)
 for(const [x,z,w,giro] of valla){const p=offset(recinto,x,z);giro?solido(p,.08,w):solido(p,w,.08)}
 for(const p of bancos)solido(p,1.7,.5)
 for(const p of bolardos)solido(p,.14,.14)
}

export function oliverMetge({batch,props,plants,height,strip,paving,asphalt,paint,viario}){
 const caja=(c,p,dx,y,dz,w,h,d)=>{const [x,z,a]=offset(p,dx,dz);batch.add(box,c,x,height(x,z)+y,z,w,h,d,a)}
 for(const m of marquesinas){
   const medio=m.n*paso/2,cabo=k=>offset(m.p,k*medio,0)
   strip(asphalt,cabo(-1),cabo(1),m.fondo+.5,0,.012,'#8d8f90')
   for(let i=0;i<=m.n;i++){const x=(i-m.n/2)*paso;strip(paint,offset(m.p,x,-m.fondo/2),offset(m.p,x,m.fondo/2),.1,0,.036,'#efe9d6')}
   // Lona clara tensada por tramos, con el canto oscuro y los pies en el lado del monte.
   for(let i=0;i<m.n;i++){
     const x=(i-(m.n-1)/2)*paso
     caja('#e9e4d6',m.p,x,2.62,0,paso+.02,.07,m.fondo+.4)
     caja('#dcd6c6',m.p,x,2.48,m.fondo/2+.17,paso+.02,.3,.05)
     caja('#4b4f52',m.p,x,2.68,m.fondo/2+.2,paso+.02,.06,.06)
   }
   for(const [x,z,a] of postes(m)){
     const y=height(x,z);batch.add(tube,'#c9cccb',x,y+1.3,z,.06,2.6,.06)
     const [u,v]=offset([x,z,a],0,m.fondo/2);batch.add(box,'#c9cccb',u,height(u,v)+2.55,v,.07,.08,m.fondo,a)
   }
 }
 // Losa rosada de la placeta, por franjas; se mete bajo la acera de Mossén Oliver.
 const [A,B,C]=placeta,entre=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),n=26,vuelo=[2.4,-.3]
 for(let i=0;i<n;i++){
   const t=(i+.5)/n,p=entre(C,A,t),q=entre(C,B,t).map((v,k)=>v+vuelo[k]),alto=Math.hypot(A[0]-C[0],A[1]-C[1])/n
   if(Math.hypot(p[0]-q[0],p[1]-q[1])>1)strip(paving,p,q,alto*1.05,0,.02,i%5?'#cdb5a8':'#c39a8b')
 }
 const suelo=(x,z,w,l,c)=>{const a=offset(recinto,x,z-l/2),b=offset(recinto,x,z+l/2);strip(paving,a,b,w,0,.034,c)}
 suelo(-1.75,0,3.5,5.4,'#5b7f9e');suelo(1.75,0,3.5,5.4,'#94745c')
 for(const [x,z,w,giro] of valla){
   const p=offset(recinto,x,z);if(giro)p[2]+=Math.PI/2
   for(const y of [.22,.86])caja('#3767a8',p,0,y,0,w,.05,.05)
   const barras=Math.round(w/.32)
   for(let i=0;i<=barras;i++)caja('#3767a8',p,(i/barras-.5)*w,.5,0,i%6?.025:.06,i%6?.66:1,.025)
 }
 for(const p of bancos){
   caja('#7d8f9b',p,0,.45,0,1.7,.06,.46);caja('#7d8f9b',p,0,.76,-.24,1.7,.36,.05)
   for(const k of [-1,1])caja('#4d565c',p,k*.7,.22,0,.06,.44,.4)
 }
 for(const [x,z] of bolardos)batch.add(tube,'#2f3335',x,height(x,z)+.45,z,.06,.9,.06)
 for(const [x,z,copa] of platanos){
   const y=height(x,z),t=copa/2.3,h=2.9+.2*copa
   batch.add(tube,'#8d8674',x,y+h/2,z,.11,h+.14,.11);batch.add(box,'#7f6d54',x,y+.05,z,1,.09,1)
   for(let i=0;i<5;i++){
     const a=i*2.39+z,u=Math.sin(a)*t,v=Math.cos(a)*t
     batch.add(tube,'#857d6b',x+u*.35,y+h+.2,z+v*.35,.05,1.3*Math.sqrt(t),.05,a,.54)
     batch.add(plants.Seto,i%2?'#b3b878':'#93a86c',x+u*.82,y+h+1+(i*.37%.46),z+v*.82,1.85*t,1.55*t,1.9*t,a)
   }
 }
 for(const [x,z,w] of olivos)batch.add(props.Olivo,0xffffff,x,height(x,z)-.05,z,w,w*.95,w,z)
 marcas({viario,strip,paint})
 botones({viario,strip,paving})
}

// Pavimento rojo de aviso a los dos lados del paso del aparcamiento, visto en la calle en 2024.
function botones({viario,strip,paving}){
 const r=viario.runs.get(23958106)
 if(!r)return
 for(const [k,de,ancho,a,b] of [[1,.25,1.55,-1074.2,-1067.8],[-1,.25,.95,-1073.4,-1068.2]]){
   const s0=r.chain(a),s1=r.chain(b),n=Math.ceil(Math.abs(s1-s0)/.4)
   for(let i=0;i<n;i++){
     const s=s0+(s1-s0)*i/n,t=s0+(s1-s0)*(i+1)/n,d=k*(r.w/2+de+ancho/2),p=r.at(s,d),q=r.at(t,d),[x,z]=r.at((s+t)/2,d)
     strip(paving,p,q,ancho,0,Math.max(viario.pavement(x,z),viario.pavement(...p),viario.pavement(...q))+.016,'#96675d',.02)
   }
 }
}

// Bordillos amarillos y zigzag leídos en las mismas fotos.
function marcas({viario,strip,paint}){
 const metge=trazos({viario,strip,paint}),norte=viario.c3&&trazos({viario:viario.c3,strip,paint})
 metge.marca(23958106,1.5,{a:-1073.5,b:-1085,c:amarillo})
 if(norte){
   norte.marca(23977351,2.05,{a:-520.5,b:-505,c:amarillo})
   norte.marca(67497964,1.95,{a:-593,b:-606,c:amarillo})
   norte.marca(67497964,-1.95,{a:-576.5,b:-590,c:amarillo})
 }
}
