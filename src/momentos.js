// La luz del día, en unos pocos momentos fijos. Aquí se decide todo:
//  · `momentos` son las posiciones del sol. `ponMomentos` las cambia por otras.
//  · `s.ponHora(minutos)` pone la hora. La ciudad la deja ahí, quieta.
//  · `s.reloj=true` hace correr la hora. Cambian poco a poco el cielo y el color
//    de la luz, pero las sombras se quedan en su momento y pasan al siguiente
//    bajo una nube corta.
export const momentos=[
 // Desde qué hora vale, nombre y la hora a la que se pone el sol.
 [6.25,'Amanecer',7.1],[8.25,'Mañana',9.25],[10.25,'Media mañana',11.25],[12.25,'Mediodía',13.5],[14.75,'Tarde',16],
 [17.25,'Media tarde',18.25],[19.5,'Atardecer',20.25],[20.9,'Anochecer',21.1],[21.5,'Noche',23.5]
].map(([desde,nombre,h])=>({desde,nombre,h}))
// Antes de la primera vale la última: la noche pasa de un día a otro.
export const momentoDe=(h,lista=momentos)=>lista.findLast(m=>h>=m.desde)??lista.at(-1)
// Antes de abrir el juego: el menú enseña los que haya entonces.
export function ponMomentos(lista){
 const suyos=lista.map(m=>({...m})).sort((a,b)=>a.desde-b.desde)
 if(!suyos.length||suyos.some(m=>!(m.h>=0&&m.h<24)||momentoDe(m.h,suyos)!==m))throw Error('Cada momento lleva desde, nombre y h, y la h cae dentro de él')
 momentos.splice(0,Infinity,...suyos)
}

// Elegir otra hora la cambia de golpe; el reloj nunca avanza tanto en un cuadro.
export function saltaHora(a,b){const d=Math.abs(a-b);return Math.min(d,24-d)>.4}
// Lo que tarda la nube en llegar y en irse, y lo que se queda mientras se
// rehacen las dos sombras, la de cerca y la de lejos.
const NUBE=1.2,QUIETA=.2
// A qué hora está puesto el sol que hace sombra y cuánta de su luz llega.
export function solQuieto(){
 let puesto=null,antes=0,tapa=0,espera=0
 return (hora,dt)=>{
   const {h}=momentoDe(hora)
   if(puesto===null||saltaHora(antes,hora)){puesto=h;tapa=espera=0}
   antes=hora
   if(h!==puesto){
     tapa=Math.min(1,tapa+dt/NUBE)
     if(tapa===1){puesto=h;espera=QUIETA}
   }else if(espera>0)espera-=dt
   else tapa=Math.max(0,tapa-dt/NUBE)
   return {h:puesto,luz:1-tapa*tapa*(3-2*tapa)}
 }
}
