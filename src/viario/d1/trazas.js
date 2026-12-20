import {ejeMontemolino} from './montemolino.js'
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
export const ejes=new Map([[galileo,[[-1308.12,387.84],[-1299.74,387.62],[-1295.15,387.74],
   [-1277.4,386.365],[-1275.12,384.85],
   [-1245.77,381.77],[-1234.18,380.42],[-1230.85,380.56],[-1227,381.2]]]])
export function traza(id,p){
 // El camino no corta en diagonal el murete a la entrada de la
 // recta. Los dos quiebros se distinguen en el borde de la ortofoto.
 if(id===23972584)return p.slice(0,-1).concat([
   [-1430.96,602.31],[-1430.24,595.38],[-1429.67,577.29],p.at(-1)
 ])
 const vuelta=ejeMontemolino(id,p)
 if(vuelta)return vuelta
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

// El suelo une los cortes transversales de r.at(), oblicuos en los
// vértices. Sobre la acera, la proyección perpendicular al eje adelanta
// los vados y puede caer en el hueco de dos tangentes. Invertimos el
// mismo trapecio a distancia d. El GPS sigue proyectando sobre el eje.
export function proyeccionAcera(r){
 const tramos=[]
 for(let i=1;i<r.stations.length;i++){
   const a=r.stations[i-1],b=r.stations[i],l=b-a
   const [x,z]=r.p[i-1],u=(r.p[i][0]-x)/l,w=(r.p[i][1]-z)/l
   // Adelanto longitudinal por metro de desplazamiento lateral.
   const avance=s=>{
     const [px,pz]=r.at(s),[qx,qz]=r.at(s,1)
     return (qx-px)*u+(qz-pz)*w
   }
   const inicio=avance(a)
   tramos.push({x,z,u,w,a,l,inicio,delta:avance(b)-inicio})
 }
 return (x,z)=>{
   let hit
   for(const t of tramos){
     const u=x-t.x,v=z-t.z,d=v*t.u-u*t.w
     if(hit&&Math.abs(d)>=hit.d)continue
     const longitud=t.l+d*t.delta
     if(longitud<=0)continue
     const f=(u*t.u+v*t.w-d*t.inicio)/longitud
     if(f>=-1e-8&&f<=1+1e-8)
       hit={s:t.a+Math.max(0,Math.min(f,1))*t.l,d:Math.abs(d),offset:d}
   }
   return hit
 }
}
