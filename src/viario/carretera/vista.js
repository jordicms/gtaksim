import {box,Surface} from '../../art.js'
import {plantador} from './plantas.js'

// Vista de dibujo a otra cota. `altura(x, z)` manda en todo lo que se pinta con
// ella: así las líneas y la bionda de un puente van por el tablero y no caen al
// vano. `obra` es una lámina lisa para hormigón, muros y chapas largas.
export function vista(view,altura=view.height,obra=new Surface()){
 function strip(capa,a,b,w,offset,y,color,extend=0){
   const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
   if(l<.01)return
   if(l>5){
     const m=[(a[0]+b[0])/2,(a[1]+b[1])/2]
     strip(capa,a,m,w,offset,y,color,Math.min(.1,extend));strip(capa,m,b,w,offset,y,color,Math.min(.1,extend));return
   }
   const u=dx/l,v=dz/l,p=(t,d)=>{const x=a[0]+u*t-v*d,z=a[1]+v*t+u*d;return [x,altura(x,z)+y,z]}
   capa.quad(p(-extend,offset-w/2),p(l+extend,offset-w/2),p(l+extend,offset+w/2),p(-extend,offset+w/2),color,l/6,1)
 }
 // Barra entre dos puntos con cota: tubos, vigas y pasamanos.
 function barra(p,q,w,h,color){
   const l=Math.hypot(q[0]-p[0],q[2]-p[2]),e=Math.hypot(l,q[1]-p[1])
   if(e>.01)view.batch.add(box,color,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,w,h,e,-Math.atan2(q[0]-p[0],p[2]-q[2]),Math.atan2(q[1]-p[1],l))
 }
 const en=([x,z],y=0)=>[x,altura(x,z)+y,z]
 const v={...view,height:altura,strip,barra,en,obra}
 v.planta=plantador(v)
 return v
}
// `obra` en el material: el acabado le pone juntas y aguas (src/acabado/piloto/hormigon.js).
const levanta=(view,obra)=>{const m=obra.flush(view.scene,null,true);if(m)m.material.userData.obra=true;return m}
export const cierraObra=(view,obra)=>obra.p.length?levanta(view,obra):undefined

// Estaciones cada `paso` metros, con los dos extremos.
export function cortes(a,b,paso){
 const n=Math.max(1,Math.ceil((b-a)/paso-1e-6))
 return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)
}

// Obra de varios kilómetros: una lámina por sector, para que la cámara descarte los
// que no ve. Se usa igual que una `Surface`.
export function obraLarga(lado=360){
 const celdas=new Map(),en=a=>{const k=Math.floor(a[0]/lado)*1000+Math.floor(a[2]/lado);if(!celdas.has(k))celdas.set(k,new Surface());return celdas.get(k)}
 return {quad(a,...r){en(a).quad(a,...r)},tri(a,...r){en(a).tri(a,...r)},cierra(view){for(const c of celdas.values()){const m=levanta(view,c);m?.geometry.computeBoundingSphere()}}}
}
