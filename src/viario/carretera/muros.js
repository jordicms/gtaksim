import {cortes} from './vista.js'

// Muro entre dos cotas a lo largo de un eje. `alto(x, z)` da la coronación y
// `pie(x, z)` el suelo al que baja; donde no hay desnivel no se dibuja. La piedra
// alterna tonos por hiladas; el hormigón lleva juntas y una albardilla.
const tonos={piedra:['#b7a68a','#a89678','#c2b196','#9c8b70'],hormigon:['#bdb9ad','#b7b3a7']}
export function muro(v,eje,{desde=0,hasta=eje.length,d=0,grueso=.35,mira=1,alto,pie,obra='piedra',albardilla='#d2ccbd',minimo=.12}){
 const g=typeof d==='function'?d:()=>d,e=cortes(desde,hasta,obra==='piedra'?1.4:2.4),c=tonos[obra]
 for(let i=1;i<e.length;i++){
   const [a,b]=[e[i-1],e[i]],cara=s=>eje.at(s,g(s)),tras=s=>eje.at(s,g(s)-mira*grueso)
   const [p,q,r,t]=[cara(a),cara(b),tras(b),tras(a)],[h,k]=[alto(...p),alto(...q)],[m,n]=[pie(...p),pie(...q)]
   if(Math.max(h-m,k-n)<minimo)continue
   const en=([x,z],y)=>[x,y,z],[f,u]=[m-.35,n-.35]
   const filas=obra==='piedra'?Math.max(1,Math.round(Math.max(h-f,k-u)/.55)):1
   for(let j=0;j<filas;j++){
     const [y,w]=[j/filas,(j+1)/filas]
     v.obra.quad(en(p,f+(h-f)*y),en(q,u+(k-u)*y),en(q,u+(k-u)*w),en(p,f+(h-f)*w),c[(i*7+j*3+(i*j)%5)%c.length])
   }
   v.obra.quad(en(t,f),en(r,u),en(r,k),en(t,h),c[0])
   const z=.07
   v.obra.quad(en(p,h+z),en(q,k+z),en(r,k+z),en(t,h+z),albardilla)
   v.obra.quad(en(p,h),en(q,k),en(q,k+z),en(p,h+z),albardilla)
   v.obra.quad(en(t,h),en(r,k),en(r,k+z),en(t,h+z),albardilla)
 }
}
