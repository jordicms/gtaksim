import {fila} from '../parcelasC/casco/cierres.js'

// Cierres medidos de una zona de G. `abiertos`: frentes ('finca/n') que no llevan
// muro. `pasos`: [finca, x, z, medio ancho], calles que cruzan el linde.
export function tramos(zona,vallas,lindes,abiertos,pasos){
 // Un frente con un paso se parte en los trozos que quedan a cada lado.
 const trozos=(cp,[a,b],gates)=>{
   const l=Math.hypot(b[0]-a[0],b[1]-a[1]),en=u=>a.map((v,i)=>+(v+(b[i]-v)*u/l).toFixed(2))
   let q=[[0,l]]
   for(const [c,x,z,r]of pasos){
     if(c!==cp)continue
     const u=((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/l,d=Math.abs((x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0]))/l
     if(d<r){const m=Math.sqrt(r*r-d*d);q=q.flatMap(([s,t])=>[[s,Math.min(t,u-m)],[Math.max(s,u+m),t]]).filter(([s,t])=>t-s>.6)}
   }
   return q.map(([s,t])=>[s||t<l?[en(s),en(t)]:[a,b],gates.filter(g=>g[1]>s&&g[1]<t).map(g=>[g[0],+(g[1]-s).toFixed(2),g[2]])])
 }
 return [...lindes].flatMap(([cp,[lines,gates,yards]])=>lines.flatMap((line,j)=>abiertos.has(cp+'/'+j)?[]:
   trozos(cp,line,gates.filter(g=>g[0]===j)).map(([l,g],n)=>{
     const r=fila(cp,vallas.get(cp),l,j,g,n?undefined:yards[j],zona)
     return n?{...r,id:r.id+'b'}:r
   })))
}
