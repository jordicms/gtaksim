import {dist,move,yaw} from '../../geo.js'

export const peral=23972494,galileo=24883036,desert=23926802,puente=170245644,descenso=24030353,via=23926801
export const bodolz=24020082,jutge=24020175,gual=24020118,castello=23911006,camp=23920893,carles=24020090,puerto=24020089
export const querol=40850411,estadi=24736327,lateral=24736330
export const ovalo=[23905673,1499723838,664892715,664892736,664892716,1499723752]

// Desplazar el centro de circulación dentro del firme medido. Las
// intersecciones y los extremos de cada fragmento siguen siendo nudos.
const ajustes=new Map([
 // El chaflán queda retranqueado respecto a la acera de Carles Salvador.
 [carles,[[],[[4,-.17],[9,-.51],[13,-.29]],[[8,-.4],[14,-.38],[23,-.27]]]],
 [estadi,[[],[],[[5.77,.45],[41.8,.49],[49,.42]],[[5.1,.37],[38,.31]]]],
 [lateral,[[[6.1,.18],[24.4,.15],[45.4,.34],[86,.31],[106.8,.14]]]]
])
 // El fondo ciego queda antes del testero. El grafo conserva la
 // conexión con la Cierva y no entra en la nave 16863.
export const ejes=new Map([[galileo,[[-1308.12,387.84],[-1299.74,387.62],[-1294.44,387.66],
   [-1280.8,386.29],[-1277.58,386.3],[-1275.12,384.85],
   [-1245.77,381.77],[-1234.18,380.42],[-1230.85,380.56],[-1227,381.2]]]])
export function traza(id,p){
 // El camino no corta en diagonal el murete a la entrada de la
 // recta. Los dos quiebros se distinguen en el borde de la ortofoto.
 if(id===23972584)return p.slice(0,-1).concat([
   [-1430.96,602.31],[-1430.24,595.38],[-1429.67,577.29],p.at(-1)
 ])
 if(id===1150499669)return [p[0],[-1616.27,615.56],[-1612.49,613.72],[-1611.33,610.86],p.at(-1)]
 // V85–87. La misma tangente a ambos lados del cambio de nombre
 // cierra la curva sin crear un triángulo entre las dos aceras.
 if(id===puerto)return [p[0],move(p[0],-.636,.92),...p.slice(1)]
 const cambios=ajustes.get(id)
 if(!cambios)return
 const linea=[p[0]]
 for(let j=1;j<p.length;j++){
   const a=p[j-1],b=p[j],l=dist(a,b)
   for(const [s,d] of cambios[j-1]??[])if(s>0&&s<l-.08)linea.push(move(a,yaw(a,b),s,d))
   linea.push(b)
 }
 if(id===carles)linea.splice(-1,0,move(linea.at(-1),-.636,-.92))
 return linea
}
