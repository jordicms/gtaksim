// Trabajos largos repartidos entre cuadros. Cada uno es un generador que para
// a menudo; al arrancar la partida se acaban de golpe, antes de jugar.
// Milisegundos por cuadro mientras se llega de un viaje, detrás del velo. Con
// cero, cada parte lleva su propio paso.
export const ritmo={prisa:0}
// Varias partes montan cosas en marcha: calles, fachadas, tiendas y los mapas del
// suelo. Cada una con su tiempo, juntas pasaban del cuadro. En cada cuadro trabaja
// una: de las que lo pidieron en el anterior, la que lleva más sin hacerlo.
let cuadro=0,suyo=null,espera=0
const piden=new Map(),ultima=new Map()
export const turnos={
 // Llevan un rato esperando varias: probar entonces con más puntos sale mal, y el
 // fallo se paga un minuto entero sin volver a probar. En marcha coinciden dos de
 // vez en cuando, y eso no cuenta.
 get montando(){return espera>.4},
 cuadro(){
   cuadro++;suyo=null
   espera+=((piden.size>1?1:0)-espera)*.02
   // Lo que más se ve va un cuadro sí y otro no; los demás se reparten el resto.
   const edad=k=>{const u=ultima.get(k)??-1;return piden.get(k)&&u<cuadro-1?-2:u}
   for(const k of piden.keys())if(suyo===null||edad(k)<edad(suyo))suyo=k
   piden.clear()
 },
 // `urge`: lo que ya hace falta no espera. `antes`: un turno de cada dos.
 toca(k,urge=false,antes=false){
   piden.set(k,antes)
   if(!urge&&!ritmo.prisa&&(suyo??=k)!==k)return false
   ultima.set(k,cuadro);return true
 }
}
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
