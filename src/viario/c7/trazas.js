import {dist,move,yaw} from '../../geo.js'

// Descentramiento del carril respecto al eje del firme completo.
// Por cada tramo recto entre nudos, metros desde el principio y
// desplazamiento a la derecha. Se conservan las bocas y los límites.
const ajustes=new Map([
 // El pasillo de Sardana se desplaza más de un metro en el último
 // tercio. El final de Puig llega al mismo nodo que el tramo de C6.
 // Se conserva el acceso de la finca IPLG en X −411,77, Z −1313,71.
 [356914243,[[[4,.14],[14,.02],[28,-.38],[45,-.66],[54.058,.09],[66.058,-.51],[76,-.28],
   [94,-.54],[108,-.81],[122,-1.16],[132,-1.37],[136,-1.22]]]],
 [24883584,[[[3.3,-.83],[12,-.91],[21.5,-.71],[27,-.55],[31.7,-.43]]]],
 // Holanda, Dinamarca y Suècia. Fila de coches junto a las casas.
 [24031272,[[[6,.55],[19,.64]]]],
 [71810130,[[[6.1,.94],[46.9,.94]]]],
 [24031273,[[[6,.84],[47.3,.83]],[],[]]],
 [24031274,[[[5.6,.89],[35.8,.89]],[[6.2,.88],[28,.89]],[]]],
 // Noruega y Vistabella aparcan al lado contrario.
 [24031303,[[[6.25,-.85],[50.18,-.86]]]],
 [24031305,[[],[],[],[[7.14,-.91],[44.76,-.88]]]],
 [24031413,[[],[[6.17,.77],[40.07,.84]],[[6.12,.87],[30.07,.85]]]],
 [24031212,[[[6,.91],[32.5,.9]],[[5.4,.84],[87,.85]],[]]],
 [519116966,[[],[[5.2,.75],[32.12,.86]],[[5.02,.86],[29.21,.86]],[]]],
 // La banda de plazas queda a la izquierda según se sale hacia
 // Barcelona. Hay un único carril hasta que se divide para el giro.
 [24030904,[[[8.3,.87],[63.2,.97],[79.8,.48]]]],
 [24030906,[[[8.5,.57],[43.2,.76],[62.49,0]]]],
 // Estellés termina en ambos sentidos antes del muro transversal.
 // El dibujo llega al pie del muro, los coches paran a 3,04 m.
 [24031178,[[],[],[],[],[],[[-3.04,0]],[[3.04,0],[11.52,2.1],[21.9,2.12]]]]
])
export function traza(id,p){
 const pasos=ajustes.get(id)
 if(!pasos)return
 const linea=[p[0]]
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],l=dist(a,b)
   for(const [d,k] of pasos[i-1]??[]){
     const s=d<0?l+d:d
     if(s>0&&s<l)linea.push(move(a,yaw(a,b),s,k))
   }
   linea.push(b)
 }
 return linea
}
