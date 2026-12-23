import {box,tube,label} from '../../art.js'
import {move} from '../../geo.js'

const acero='#a3a9aa'
const placa={azul:['#1c4f9c','#ffffff'],blanca:['#f5f4ee','#1b2226'],verde:['#1d6b45','#ffffff'],rosa:['#c98a9a','#1b2226']}

// Panel con una o varias líneas de texto. `a` es el rumbo del conductor que lo
// lee. `lineas` = [texto, …]; la flecha va en el propio texto (↑ ↗ →).
export function panel(v,{p,a,y,ancho=3,lineas,tipo='azul',renglon=.5}){
 const [fondo,tinta]=placa[tipo],alto=lineas.length*renglon+.16,[x,,z]=v.en(p)
 v.batch.add(box,tinta,x,y+alto/2,z,ancho+.1,alto+.1,.05,-a)
 const [u,w]=move(p,a,-.03)
 v.batch.add(box,fondo,u,y+alto/2,w,ancho,alto,.04,-a)
 const [b,c]=move(p,a,.05)
 v.batch.add(box,'#8f9799',b,y+alto/2,c,ancho-.05,alto-.05,.04,-a)
 const [q,r]=move(p,a,-.065)
 // El texto llena el alto del renglón. Una palabra corta no se estira.
 lineas.forEach((t,i)=>label(v.scene,t,q,y+alto-.08-renglon*(i+.5),r,-a,Math.min(ancho-.12,renglon*4),renglon*.94,fondo,tinta))
 return alto
}
// Panel de carretera sobre dos postes, al borde.
export function cartel(v,{p,a,ancho=2.4,libre=2,...resto}){
 const y=v.en(p)[1]
 const alto=panel(v,{p,a,ancho,y:y+libre,...resto})
 for(const k of [-1,1]){
   const [x,z]=move(p,a,.12,k*ancho*.32)
   v.batch.add(box,acero,x,y+(libre+alto)/2-.1,z,.1,libre+alto+.2,.14,-a)
 }
}
// Banderola: un fuste con brazo hacia la calzada (`brazo` a la izquierda si es
// negativo) y sus paneles colgados. Pórtico: dos fustes y dintel de lado a lado.
export function banderola(v,{p,a,brazo=-6,libre=5.6,paneles}){
 const [x,y,z]=v.en(p),alto=libre+1.2
 v.batch.add(tube,acero,x,y+alto/2,z,.17,alto,.17)
 v.batch.add(box,'#b9b4a6',x,y+.1,z,.8,.35,.8,-a)
 for(const h of [libre+.35,libre+1.05]){const [u,w]=move(p,a,0,brazo/2);v.batch.add(box,acero,u,y+h,w,Math.abs(brazo),.14,.14,-a)}
 for(const {d,...t} of paneles)panel(v,{...t,p:move(p,a,-.16,d),a,y:y+libre})
}
export function portico(v,{izq,der,a,libre=5.8,paneles}){
 const c=[0,1].map(k=>(izq[k]+der[k])/2),y=Math.max(v.en(izq)[1],v.en(der)[1]),l=Math.hypot(izq[0]-der[0],izq[1]-der[1])
 for(const p of [izq,der]){
   const [x,b,z]=v.en(p),h=y+libre+1.3-b
   v.batch.add(box,acero,x,b+h/2,z,.28,h,.28,-a);v.batch.add(box,'#b9b4a6',x,b+.12,z,.9,.4,.9,-a)
 }
 for(const h of [libre+.3,libre+1.15])v.batch.add(box,acero,c[0],y+h,c[1],l,.14,.14,-a)
 for(const {d,...t} of paneles)panel(v,{...t,p:move(c,a,-.2,d),a,y:y+libre})
}

// Baliza flexible verde de las narices e isletas, e hito de arista del arcén.
export function baliza(v,p){
 const [x,y,z]=v.en(p)
 v.batch.add(tube,'#2f7d54',x,y+.4,z,.1,.8,.1)
 for(const h of [.5,.68])v.batch.add(tube,'#eef0e8',x,y+h,z,.104,.09,.104)
}
export function hito(v,p,a){
 const [x,y,z]=v.en(p)
 v.batch.add(box,'#efeee6',x,y+.45,z,.13,1,.06,-a)
 v.batch.add(box,'#24292b',x,y+.76,z,.135,.2,.066,-a)
}
