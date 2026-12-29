import {bordillo} from '../glorieta.js'
import {ratllaS} from './secciones.js'

// La Ratlla: mediana verde y baja entre las dos calzadas, de cebra a cebra, en la
// ortofoto y en la foto de noviembre de 2024. Metros desde el eje de la calzada del sur.
export const centro=5.3
const medio=.45,desde=771,hasta=869.2
const lados=(r)=>{
 const [a,b]=[r.chain(desde),r.chain(hasta)],n=Math.ceil((b-a)/6)
 return [-1,1].map(k=>Array.from({length:n+1},(_,i)=>r.at(a+(b-a)*i/n,-centro+k*medio)))
}
export function mediana({runs}){
 const r=runs.get(ratllaS)
 if(!r)return []
 const [u,w]=lados(r)
 return [[...u,...w.reverse()]]
}
export function dibujaMediana(view){
 const r=view.viario.runs.get(ratllaS)
 if(!r)return
 const [u,w]=lados(r),en=([x,z])=>[x,view.height(x,z)+.13,z]
 bordillo(view,[...u,...[...w].reverse()],{tipo:'#dfdcd6',alto:.14,ancho:.16,cerrado:true,dentro:1,paso:3})
 for(let i=1;i<u.length;i++)view.gravel.quad(en(u[i-1]),en(u[i]),en(w[i]),en(w[i-1]),'#7f9a5c')
}
