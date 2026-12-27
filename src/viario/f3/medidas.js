import {edge} from '../curbs.js'
import {linderos as catastro} from './linderos.js'

// Donde la tapia de verdad no sigue el lindero del Catastro se lee en la
// ortofoto: [vía, lado, metros del eje a la tapia].
const reales=[[24870443,1,5.4],[24870442,-1,3.6],[24870442,1,4.6],[134636760,-1,5]]
const linderos=new Map([...catastro].map(([id,l])=>[id,l.map((q,i)=>{const r=reales.find(v=>v[0]===id&&(v[1]<0?0:1)===i);return r?q.map(([n])=>[n,r[2]]):q})]))

// En estas calles la acera sigue a la tapia. Se lee el ancho de la acera y el
// bordillo sale del lindero medido, así no se corta ni entra en una finca.
export const lee=(t,n)=>{
 if(typeof t==='number')return t
 if(n<=t[0][0])return t[0][1]
 for(let i=1;i<t.length;i++)if(n<=t[i][0]){const [a,u]=t[i-1],[b,v]=t[i];return u+(v-u)*(n-a)/(b-a||1)}
 return t.at(-1)[1]
}
const lado=k=>k<0?0:1
// Secciones del límite con otro lote. La cota puede ser la X o la Z.
export const fijos=[]
const fijo=(id,k,n)=>{const f=fijos.find(f=>f[0]===id&&(Math.abs(f[1]-n)<3||Math.abs(f[2]-n)<3));return f&&f.slice(k<0?3:5,k<0?5:7)}
export const tapia=(id,k,n)=>{const l=linderos.get(id)?.[lado(k)];return l?.length?lee(l,n):undefined}

// calles: vía → [calzada, acera izquierda, acera derecha, tipo, tope, mínimo si no
// es la propia calzada].
// extra: [vía, lado, desde, hasta, bordillo] donde una bahía aparta el bordillo.
export function medidas(calles,extra=[]){
 const bordillo=(id,k,n)=>{
   const [w,izq,der,,tope,minimo=w]=calles.get(id),t=tapia(id,k,n),bahia=extra.find(e=>e[0]===id&&e[1]===k&&n>=e[2]&&n<=e[3]),f=fijo(id,k,n)
   if(f)return f[0]
   if(bahia)return bahia[4]
   return Math.min(Math.max(minimo/2,t===undefined?0:t-lee(k<0?izq:der,n)),tope?.[lado(k)]??9)
 }
 const fondo=(r,s,k)=>{
   const n=r.at(s)[r.axis],f=fijo(r.id,k,n)
   if(f)return f[1]
   const b=edge(r,s,k),[,izq,der,,tope]=calles.get(r.id),t=tapia(r.id,k,n)??0
   return Math.max(tope?Math.min(t,b+lee(k<0?izq:der,n)):t,b+.12)
 }
 const perfiles=new Map(),ensanches=[],aceras=[]
 for(const [id,[w,izq,der,tipo,tope]]of calles){
   const medio=(k,a)=>{const l=linderos.get(id)?.[lado(k)]?.map(q=>q[1]).sort((a,b)=>a-b);return a===0?0:+(l?.length?l[Math.floor(l.length*.35)]:w/2+lee(a,0)).toFixed(2)}
   perfiles.set(id,[w,medio(-1,izq),medio(1,der),tipo])
   for(const [k,a]of [[-1,izq],[1,der]]){
     const l=linderos.get(id)?.[lado(k)],propias=extra.filter(e=>e[0]===id&&e[1]===k)
     if(!l?.length){for(const [,,u,v,b]of propias)ensanches.push([id,k,u,v,+(b-w/2).toFixed(2)]);continue}
     if(a!==0)aceras.push([id,k,(r,s)=>fondo(r,s,k)])
     if(tipo==='b1-ras')continue
     // Escalones de tres metros: el bordillo acompaña a la tapia sin quiebros.
     const [n0,n1]=[l[0][0]-9,l.at(-1)[0]+9],n=Math.ceil((n1-n0)/3)
     let previo
     for(let i=0;i<n;i++){
       const u=n0+i*(n1-n0)/n,v=n0+(i+1)*(n1-n0)/n,e=+(bordillo(id,k,(u+v)/2)-w/2).toFixed(2)
       if(previo&&Math.abs(previo[4]-e)<(fijo(id,k,(u+v)/2)?.006:.035))previo[3]=v
       else ensanches.push(previo=[id,k,u,v,e])
     }
     // La tapia puede estar medida solo en un trozo: fuera de él, la bahía sigue.
     for(const [,,u,v,b]of propias)for(const [p,q]of [[u,Math.min(v,n0)],[Math.max(u,n1),v]])if(q-p>1)ensanches.push([id,k,p,q,+(b-w/2).toFixed(2)])
   }
 }
 const filas=[]
 // Fila junto al bordillo, entre dos puntos: usa el bordillo más estrecho.
 const fila=(id,k,a,b,{ancho=1.9,tipo='visto',borde}={})=>{
   let d=borde??9
   if(borde===undefined)for(let i=0;i<=12;i++)d=Math.min(d,bordillo(id,k,a+(b-a)*i/12))
   filas.push([id,k,Math.min(a,b)-1.2,Math.max(a,b)+1.2,d-ancho])
   return [id,k,a,b,ancho,tipo,+(d-calles.get(id)[0]/2-ancho).toFixed(2)]
 }
 // Centro del paso entre a y b: el deseado, salvo que un coche aparcado o el
 // bordillo queden a menos de 1,22 m del eje de la marcha.
 const paso=(id,a,b,deseo)=>{
   const libre=k=>{
     let d=9
     for(let i=0;i<=12;i++){
       const n=a+(b-a)*i/12
       d=Math.min(d,bordillo(id,k,n)+.2,...filas.filter(f=>f[0]===id&&f[1]===k&&n>=f[2]&&n<=f[3]).map(f=>f[4]))
     }
     return d
   }
   const [l,r]=[1.22-libre(-1),libre(1)-1.22]
   return l>r?(l+r)/2:Math.min(Math.max(deseo,l),r)
 }
 return {perfiles,paso,fondo,ensanches:ensanches.filter(e=>e[4]>.02),aceras,fila,bordillo}
}
