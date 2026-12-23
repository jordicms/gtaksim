import {dist,move} from '../geo.js'

// Giros que la guía no puede redondear en el nudo del mapa. Quien llega al
// nudo por el lado de `desde` y sale por el de `hacia` sigue los puntos en vez del
// nudo. `pasa` es un segundo nudo, pegado al primero, que también se salta. Los nudos no se mueven y el tráfico no cambia. El
// hueco de cada giro sale de la ortofoto PNOA de 2024-07; la trazada, no: es la
// que cabe con el radio de la furgoneta.
// Arco a izquierdas de radio r alrededor de c, del rumbo a al rumbo b.
const arco=(c,r,a,b,n=Math.ceil((a-b)*r/.6))=>Array.from({length:n+1},(_,i)=>move(c,a+(b-a)*i/n,0,r))
export const maniobras=[
 // Ferrandis Salvador hacia la Corte, para quien se ha pasado el ramal de la
 // izquierda. El mapa pone un pico de 145° en la punta pintada de la isleta.
 {desde:[-195.2,370],nudo:[-185.1,341.5],pasa:[-191.5,346.6],hacia:[-203.6,345.7],puntos:arco([-193.2,347.6],5.6,.34,-1.62),entero:true},
 // Magnòlia y Gladiol, ida y vuelta: la furgoneta se abre antes de la esquina
 {desde:[-561.5,291.6],nudo:[-486.8,294.5],hacia:[-485.2,373.4],
  puntos:[[-496,293.6],[-485.8,293.4],[-485.8,303.6]]},
 {desde:[-485.2,373.4],nudo:[-486.8,294.5],hacia:[-561.5,291.6],
  puntos:[[-485.8,303.6],[-485.8,293.4],[-496,293.6]]},
 // Plaza hacia Gregal: el nudo del Passeig, a 1,8 m, no deja sitio a la curva
 {desde:[-251.1,169.4],nudo:[-237.9,98.6],hacia:[-367.9,89.3],puntos:[[-237.9,98.6]],pasa:[-239.7,98.4]}
]
const igual=(a,b)=>Math.abs(a[0]-b[0])<.06&&Math.abs(a[1]-b[1])<.06
const hacia=(p,a,b)=>{
 const d=dist(p,a)*dist(p,b)
 return d>.001&&((a[0]-p[0])*(b[0]-p[0])+(a[1]-p[1])*(b[1]-p[1]))/d>.96
}
export function maniobra(path){
 for(const {desde,nudo,hacia:meta,puntos,pasa,entero} of maniobras){
   const i=path.findIndex((p,i)=>i&&i<path.length-1&&igual(p,nudo))
   if(i<0||!hacia(nudo,path[i-1],desde))continue
   const salta=pasa&&igual(path[i+1],pasa),j=i+(salta?2:1)
   // Solo si la ruta sigue por la salida del giro y queda recorrido
   const sale=pasa??nudo
   if(pasa&&!salta||j>=path.length||!hacia(sale,path[j],meta))continue
   // Un punto que ya queda detrás del coche o pasada la meta no se añade
   const antes=dist(path[i-1],nudo),luego=dist(path[j],sale)
   if(entero&&antes<dist(puntos[0],nudo)-.3)continue
   const lista=puntos.filter(p=>hacia(nudo,p,desde)?dist(p,nudo)<antes-1:hacia(sale,p,meta)?dist(p,sale)<luego-1:true)
   path=[...path.slice(0,i),...lista,...path.slice(j)]
 }
 return path
}
