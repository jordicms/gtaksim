import {edge} from '../curbs.js'
import {resultado} from '../../trazado/cinta.js'

// Sección de una calle entre tapias, en metros desde el comienzo de cada vía.
// Es la de ../f1/medidas.js para los lotes que se miden por recorrido: la
// avenida de Montemolino da la vuelta y repite la X y la Z.
export const lee=(t,n)=>{
 if(typeof t==='number')return t
 if(n<=t[0][0])return t[0][1]
 for(let i=1;i<t.length;i++)if(n<=t[i][0]){const [a,u]=t[i-1],[b,v]=t[i];return u+(v-u)*(n-a)/(b-a||1)}
 return t.at(-1)[1]
}
const lado=k=>k<0?0:1

// calles: vía → [calzada mínima, acera izquierda, acera derecha, tipo, tope].
// linderos: vía → distancia medida del eje a la finca, por lados.
// fijos: [vía, desde, hasta, bordillo y trasdós izquierdos, y derechos].
// minimos: vía → bordillo mínimo, si aquí es mayor que el del ancho que comparte con otro lote.
export function medidas(calles,linderos,fijos=[],minimos=new Map()){
 const fijo=(id,k,s)=>{const f=fijos.find(f=>f[0]===id&&s>=f[1]&&s<=f[2]);return f&&f.slice(k<0?3:5,k<0?5:7)}
 const tapia=(id,k,s)=>{const l=linderos.get(id)?.[lado(k)];return l?.length?lee(l,s):undefined}
 const bordillo=(id,k,s)=>{
   const [w,izq,der,,tope]=calles.get(id),t=tapia(id,k,s),f=fijo(id,k,s)
   if(f)return f[0]
   return Math.max(minimos.get(id)??w/2,Math.min(t===undefined?0:t-lee(k<0?izq:der,s),lee(tope?.[lado(k)]??9,s)))
 }
 const fondo=(r,s,k)=>{
   const f=fijo(r.id,k,s)
   if(f)return f[1]
   const [,izq,der]=calles.get(r.id),a=lee(k<0?izq:der,s)
   return a?edge(r,s,k)+Math.max(.12,Math.min(a,(tapia(r.id,k,s)??99)-edge(r,s,k))):0
 }
 const perfiles=new Map(),ensanches=[],aceras=[]
 for(const [id,[w,izq,der,tipo]]of calles){
   const medio=(k,a)=>a===0?0:+(bordillo(id,k,20)+lee(a,20)).toFixed(2)
   perfiles.set(id,[w,medio(-1,izq),medio(1,der),tipo])
   for(const [k,a]of [[-1,izq],[1,der]]){
     const l=linderos.get(id)?.[lado(k)]
     if(a!==0)aceras.push([id,k,(r,s)=>fondo(r,s,k)])
     if(!l?.length)continue
     // Escalones de tres metros: el bordillo acompaña a la tapia sin quiebros.
     // Con mínimo propio, los dos lados llegan hasta donde se midió el más largo.
     const fin=minimos.has(id)?Math.max(...linderos.get(id).map(q=>q?.at(-1)?.[0]??0)):l.at(-1)[0]
     const n1=fin+9,n=Math.ceil(n1/3)
     let previo
     for(let i=0;i<n;i++){
       const u=i*n1/n,v=(i+1)*n1/n,e=+(bordillo(id,k,(u+v)/2)-w/2).toFixed(2)
       if(previo&&Math.abs(previo[4]-e)<.021)previo[3]=v
       else ensanches.push(previo=[id,k,u,v,e])
     }
   }
 }
 const filas=[]
 // Fila junto al bordillo, entre dos puntos: usa el bordillo más estrecho.
 const fila=(id,k,a,b,{ancho=1.9,tipo='visto'}={})=>{
   let d=9
   for(let i=0;i<=12;i++)d=Math.min(d,bordillo(id,k,a+(b-a)*i/12))
   filas.push([id,k,a-1.2,b+1.2,d-ancho])
   return [id,k,a,b,ancho,tipo,+(d-calles.get(id)[0]/2-ancho).toFixed(2)]
 }
 // Centro del paso entre a y b: el deseado, salvo que un coche aparcado o el
 // bordillo queden a menos de 1,22 m del eje de la marcha.
 const paso=(id,a,b,deseo)=>{
   const libre=k=>{
     let d=9
     for(let i=0;i<=12;i++){
       const s=a+(b-a)*i/12
       d=Math.min(d,bordillo(id,k,s)+.2,...filas.filter(f=>f[0]===id&&f[1]===k&&s>=f[2]&&s<=f[3]).map(f=>f[4]))
     }
     return d
   }
   const [l,r]=[1.22-libre(-1),libre(1)-1.22]
   return l>r?(l+r)/2:Math.min(Math.max(deseo,l),r)
 }
 return {perfiles,paso,ensanches:ensanches.filter(e=>e[4]>.02),aceras,fila,bordillo,fondo}
}

// En los cruces oblicuos la acera entra en la otra calzada antes de la boca recta.
// Se abre también cada tramo cuyo fondo pisa la calle vecina. Como en F1.
export function abreOblicuas(runs,perfiles,borde,trasdos){
 for(const [id,k,lo,hi]of resultado(()=>oblicuas(runs,perfiles,borde,trasdos)))runs.get(id).openings.push({k,lo,hi})
}
export function oblicuas(runs,perfiles,borde,trasdos){
 const vias=[...runs.values()].filter(r=>perfiles.has(r.id)),nuevas=[]
 const caja=r=>[0,1].flatMap(j=>[Math.min(...r.p.map(q=>q[j]))-12,Math.max(...r.p.map(q=>q[j]))+12])
 const cajas=new Map(vias.map(r=>[r,caja(r)]))
 for(const r of vias){
  // Los puntos del eje, una vez para todas las vías con las que se compara.
  const eje=[];for(let s=.25;s<r.length;s+=.5)eje.push([s,...r.at(s)])
  for(const q of vias){
   if(q===r)continue
   const [a,b,c,d]=cajas.get(q)
   if(!eje.some(([,x,z])=>x>=a&&x<=b&&z>=c&&z<=d))continue
   for(const k of [-1,1]){
     let tramo
     for(const [s,x,z] of eje){
       if(x<a||x>b||z<c||z>d)continue
       const lo=borde(r,s,k),hi=trasdos(r,s,k)
       const pisa=hi>lo&&[0,.25,.5,.75,1].map(t=>lo+(hi-lo)*t).some(e=>{
         const h=q.project(...r.at(s,k*e))
         return h.s>.05&&h.s<q.length-.05&&h.d<borde(q,h.s,h.offset<0?-1:1)+.2
       })
       if(!pisa)continue
       if(tramo&&s-tramo.hi<.8)tramo.hi=s+.5
       else nuevas.push([r,tramo={k,lo:s-.5,hi:s+.5}])
     }
   }
  }
 }
 return nuevas.map(([r,o])=>[r.id,o.k,o.lo,o.hi])
}
