import {dist} from '../../geo.js'
import {vila,cervantesMar,cervantesPlaza,cervantes,ametlers,ametlersJaume,santes,albaceteNorte,
 albacete,albaceteSur,vents,ferro,salida,jaume,romeretsFin,pasqual,enD5} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 for(const id of [jaume,albacete,albaceteSur,albaceteNorte,vents])r(id).tiles={color:'#d3c0ae'}
 // En D2 la acera de Quatre Vents va a ras de calzada.
 r(vents).cuts.push({s:r(vents).length,width:.44,joined:true})
 for(const [x,z] of map.crossings)if(enD5(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   r(id).lane=al=>al?ida:vuelta
   r(id).guide=al=>al?ida:vuelta
 }
 for(const id of [ferro,albacete,albaceteSur,pasqual,romeretsFin,ametlersJaume])carril(id,0)
 // Un sentido, con coches a la derecha. El carril va junto al otro bordillo.
 carril(vila,-.75);carril(cervantesMar,-.85);carril(vents,.35)
 // Dos sentidos sobre calzadas que no están centradas en el eje.
 carril(cervantesPlaza,1.67,.95);carril(cervantes,1.32);carril(jaume,1.6)
 // Un solo carril para los dos sentidos.
 carril(santes,-.12,.12);carril(albaceteNorte,.35,-.35)
 // Ametlers: el primer tramo pasa entre dos tapias a levante del eje.
 const paso=(al,s)=>(s<53?.21:-.1)*(al?1:-1)
 r(ametlers).lane=(al,seed,e)=>paso(al,e?r(ametlers).project((e.from.p[0]+e.to.p[0])/2,(e.from.p[1]+e.to.p[1])/2).s:99)
 r(ametlers).guide=(al,p,i,s)=>paso(al,s??99)
 if(r(salida).lane===undefined)carril(salida,0)
 plan.singleLane=[[ametlers],[ametlersJaume],[santes],[albaceteNorte]]
}
