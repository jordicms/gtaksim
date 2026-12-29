import {box} from '../../art.js'
import {vallas,puertas} from './orillas.js'

// Vallado de alambre a los dos lados, tres metros más allá del pie del terraplén o
// de la cabeza del desmonte. Se corta en cada camino, casa y paso, y cada medio
// kilómetro lleva una cancela abierta, estimada, para el servicio de carretera.
const tramos=vallas.flatMap(p=>p.slice(1).map((b,i)=>[p[i],b]))
export const solidosValla=()=>tramos.map(([a,b])=>{
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/l*.1,v=(b[1]-a[1])/l*.1
 return [[a[0]-v,a[1]+u],[b[0]-v,b[1]+u],[b[0]+v,b[1]-u],[a[0]+v,a[1]-u]]
})
// Postes cada cuatro metros y cuatro hilos. `v.batch` debe ser el de lo menudo, que
// desaparece de lejos.
export function dibujaVallas(v){
 const pon=(a,b,cortes)=>{
   const q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],giro=-Math.atan2(b[0]-a[0],a[1]-b[1])
   for(const t of cortes){const [x,y,z]=v.en(q(t));v.batch.add(box,'#9aa09c',x,y+.46,z,.07,2.12,.07,giro)}
   return q
 }
 for(const [a,b] of tramos){
   const q=pon(a,b,[0,1/3,2/3])
   for(let i=0;i<3;i++)for(const y of [.3,.7,1.1,1.42])v.barra(v.en(q(i/3),y),v.en(q((i+1)/3),y),.022,.022,'#a7aca8')
 }
 for(const [a,b] of puertas)pon(a,b,[0,2/3])
}
