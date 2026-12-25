import {taller} from '../parcelasC/casco/fachada.js'
// Volúmenes que se ven en la ortofoto y que el mapa no trae, o trae mal colocados.
// Cada uno: {plot, source, p: contorno, levels, h, caras?, ...acabado}. `acabado` es lo
// que entiende `finca` (parcelasC/casco/fachada.js). Salen para src/parcelasA/frentes.js.
export function observa(vistas){
 const linea=({p,levels,caras},i)=>{
   const q=p.map(v=>v.map(n=>Math.round(n*10)))
   return [i,i,levels,q[0],q.slice(1).map((v,k)=>`${v[0]-q[k][0]} ${v[1]-q[k][1]}`).join(' '),caras??'f'.repeat(p.length)].join(':')
 }
 const casas=taller(vistas.map(linea).join('\n'))
 vistas.forEach(({source,acabado},i)=>casas.finca(i,source,{liso:true,cubierta:true,...acabado}))
 const filas=casas.filas()
 return vistas.map(({plot,source,p,levels,h},k)=>{
   const faces={}
   for(const [,i,,from,spec]of filas.filter(r=>r[0]===k)){
     if(spec.whole)for(let j=0;j<p.length;j++)faces[j]??={...spec.rest,source}
     faces[i]={...spec,source:from}
   }
   return {plot,source,p,levels,h,faces}
 })
}
