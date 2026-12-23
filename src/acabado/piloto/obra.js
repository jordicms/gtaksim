// Trabajos largos repartidos entre cuadros. Cada uno es un generador que para
// a menudo; al arrancar la partida se acaban de golpe, antes de jugar.
export function obras(){
 const cola=[]
 function trabajar(hasta){
   while(cola.length&&performance.now()<hasta)if(cola[0].next().done)cola.shift()
   return !cola.length
 }
 return {trabajar,poner(g){if(g?.next)cola.push(g)},acabar(){trabajar(Infinity)},get pendientes(){return cola.length}}
}
