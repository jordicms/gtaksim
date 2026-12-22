import {box} from '../art.js'
import {plataforma} from './trazos.js'

// Avenida del Ferrocarril entre Joanot Martorell y Quatre Vents. Un carril de
// coche, una fila de separadores blancos y dos bandas de asfalto para bicis y
// peatones con un encintado bajo a poniente. Cada lote pinta su tramo.
// Lecturas del PNOA 2024-07 (±0,5 m): [z, borde oeste, raya central, borde este].
const bandas=[
 [540,-770.9,-769.4,-767.9],[560,-770.6,-768.7,-766.7],[600,-769.6,-767.2,-764.6],
 [616,-769.5,-766.9,-764.2],[640,-766.9,-764.8,-762.5],[652,-766.3,-763.6,-761.3]
]
const bordes=r=>z=>{
 if(z<bandas.at(-1)[0]){
   let i=1
   while(i<bandas.length-1&&z>bandas[i][0])i++
   const p=bandas[i-1],q=bandas[i],t=(z-p[0])/(q[0]-p[0])
   return p.map((v,j)=>v+(q[j]-v)*t).slice(1)
 }
 const s=r.chain(z)
 return [z<690?-7.1:-6.6,-4.1,-2.05].map(d=>r.at(s,d)[0])
}
export function sendaFerrocarril({asphalt,paving,height,batch},{linea,marca},r,desde,hasta){
 const en=bordes(r),filas=[]
 for(let z=desde;z<hasta;z+=4)filas.push(z)
 filas.push(hasta)
 plataforma(filas.map(z=>{const [a,,c]=en(z);return [z,a,c]}),asphalt,height,'#ffffff',.012)
 plataforma(filas.map(z=>{const [a]=en(z);return [z,a-.3,a]}),paving,height,'#c9c0ad',.07)
 for(let i=1;i<filas.length;i++){
   const [y,z]=[filas[i-1],filas[i]],[a,b]=[en(y),en(z)]
   for(const [j,d] of [[0,.12],[1,0]])linea([a[j]+d,y],[b[j]+d,z],.11)
 }
 // Un separador cada 1,1 m. No se pisa en la cebra ni en las salidas.
 const lo=Math.max(desde,653),s0=r.chain(hasta),s1=r.chain(lo)
 for(let s=Math.min(s0,s1)+.5;s<Math.max(s0,s1);s+=1.1){
   const [x,z]=r.at(s,-1.95)
   if(r.openings.some(o=>o.k<=0&&s>o.lo&&s<o.hi))continue
   batch.add(box,'#efeee6',x,height(x,z)+.05,z,.2,.1,.72,-r.angle(s))
 }
 marca(r.id,1.55,{a:hasta,b:Math.max(desde,650)})
}
