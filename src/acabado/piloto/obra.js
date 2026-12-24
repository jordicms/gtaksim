// Trabajos largos repartidos entre cuadros. Cada uno es un generador que para
// a menudo; al arrancar la partida se acaban de golpe, antes de jugar.
// Milisegundos por cuadro mientras se llega de un viaje, detrás del velo. Con
// cero, cada parte lleva su propio paso.
export const ritmo={prisa:0}
// Hasta dónde se espera a que esté hecho antes de levantar el velo.
const AQUI=70
export function obras(){
 const cola=[]
 function trabajar(hasta){
   while(cola.length&&performance.now()<hasta)if(cola[0].g.next().done)cola.shift()
   return !cola.length
 }
 // `lejos`: a cuántos metros cae. Lo más próximo va antes, pero lo empezado se acaba.
 function poner(g,lejos=0){
   if(!g?.next)return
   let i=cola.length
   while(i>1&&cola[i-1].lejos>lejos)i--
   cola.splice(i,0,{g,lejos})
 }
 return {trabajar,poner,acabar(){trabajar(Infinity)},get pendientes(){return cola.length},
   get cerca(){let n=0;for(const o of cola)if(o.lejos<AQUI)n++;return n}}
}
