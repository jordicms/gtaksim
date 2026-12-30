// Qué se recorta: rectángulos, sitios con nombre y cortes por baldosas.
import {SIZE} from '../../src/stream.js'
export const LADO=SIZE
// Las baldosas son los sectores de Brisa: cada casa va en la de su primera esquina.
export const baldosaDe=([x,z])=>[Math.floor(x/LADO),Math.floor(z/LADO)]
export const caja=(i,j)=>[i*LADO,j*LADO,(i+1)*LADO,(j+1)*LADO]
export const junta=([a,b,c,d],[e,f,g,h])=>[Math.max(a,e),Math.max(b,f),Math.min(c,g),Math.min(d,h)]
export const ancha=([l,t,r,b],m)=>[l-m,t-m,r+m,b+m]
export const dentro=([l,t,r,b],[x,z])=>x>=l&&x<r&&z>=t&&z<b
export function limites(p){
 let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
 for(const [x,z] of p){l=Math.min(l,x);t=Math.min(t,z);r=Math.max(r,x);b=Math.max(b,z)}
 return [l,t,r,b]
}
export const toca=([a,b,c,d],[e,f,g,h])=>a<=g&&c>=e&&b<=h&&d>=f

// Los trozos de una línea que caen en la caja. Partida por baldosas, casa punta con punta.
export function cortaLinea(p,[l,t,r,b]){
 const trozos=[]
 let hilo
 for(let i=1;i<p.length;i++){
   const [x,z]=p[i-1],dx=p[i][0]-x,dz=p[i][1]-z
   let a=0,c=1
   for(const [d,q] of [[-dx,x-l],[dx,r-x],[-dz,z-t],[dz,b-z]]){
     if(!d){if(q<0)c=-1}
     else if(d<0)a=Math.max(a,q/d)
     else c=Math.min(c,q/d)
   }
   if(a>=c){hilo=null;continue}
   const en=k=>k===0?p[i-1]:k===1?p[i]:[x+dx*k,z+dz*k]
   if(!hilo||a>0)trozos.push(hilo=[en(a)])
   hilo.push(en(c))
   if(c<1)hilo=null
 }
 return trozos
}
// Un recinto recortado por la caja, lado a lado.
export function cortaRecinto(p,[l,t,r,b]){
 for(const [k,tope,s] of [[0,l,1],[1,t,1],[0,r,-1],[1,b,-1]]){
   const q=[]
   for(let i=0;i<p.length;i++){
     const a=p[i],c=p[(i+1)%p.length],da=(a[k]-tope)*s,dc=(c[k]-tope)*s
     if(da>=0)q.push(a)
     if(da>=0!==dc>=0){const u=da/(da-dc);q.push([a[0]+(c[0]-a[0])*u,a[1]+(c[1]-a[1])*u])}
   }
   p=q
   if(p.length<3)return
 }
 return p
}

const llano=t=>t.normalize('NFD').replace(/[\u0300-\u036f’'·.]/g,'').toLowerCase().trim()
// El centro de un sitio por su nombre: los del mapa, un comercio o una calle.
export function busca(nombre,map,catalogo){
 const n=llano(nombre),igual=t=>llano(t)===n,lleva=t=>llano(t).includes(n)
 for(const vale of [igual,lleva]){
   const sitio=map.sites.find(([t])=>vale(t))
   if(sitio)return {nombre:sitio[0],p:sitio[1]}
   const local=catalogo.find(c=>[c.id,c.name,c.sign].some(t=>t&&vale(t)))
   if(local)return {nombre:local.name,p:local.p}
   const vias=map.roads.filter(r=>r.name&&vale(r.name))
   if(vias.length){
     // La calle con ese nombre que más mide, por su mitad.
     const largo=new Map()
     for(const r of vias)largo.set(r.name,(largo.get(r.name)??0)+r.p.length)
     const [calle]=[...largo].sort((a,b)=>b[1]-a[1])[0],p=vias.filter(r=>r.name===calle).flatMap(r=>r.p)
     const [l,t,r,b]=limites(p),c=[(l+r)/2,(t+b)/2]
     return {nombre:calle,p:p.reduce((a,q)=>Math.hypot(q[0]-c[0],q[1]-c[1])<Math.hypot(a[0]-c[0],a[1]-c[1])?q:a)}
   }
 }
 throw Error('No hay ningún sitio, comercio ni calle que se llame «'+nombre+'»')
}
