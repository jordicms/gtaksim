import {dist} from '../../geo.js'
import {joanot,joanotEste,villa,argentina,miravet,alcala,romerets,curva,romeretsSur,
 romeretsFin,martos,anna,nou,bateria,enlace,ramal,ferro,jaume,jaumeNorte,jaumeCruce,
 jaumeNudo,enD4} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 r(anna).tiles={color:'#bdb7aa'}
 for(const id of [jaume,jaumeNorte,jaumeCruce,jaumeNudo])r(id).tiles={color:'#d9c3b0'}
 for(const [x,z] of map.crossings)if(enD4(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   r(id).lane=al=>al?ida:vuelta
   r(id).guide=al=>al?ida:vuelta
 }
 for(const id of [joanotEste,romerets,curva,romeretsFin,martos,anna,enlace,ramal,ferro,miravet])carril(id,0)
 // Un carril junto a la acera, con la fila aparcada al otro lado.
 carril(joanot,.55)
 carril(argentina,-1)
 carril(bateria,-.5)
 carril(romeretsSur,-.35)
 carril(villa,.3)
 carril(alcala,.2)
 // Dos sentidos sobre calzadas que no están centradas en el eje.
 carril(nou,1.42,1.2)
 for(const id of [jaumeNorte,jaumeCruce,jaumeNudo])carril(id,1.75,1.6)
 carril(jaume,1.65)
 plan.singleLane=[[miravet],[alcala],[martos],[anna]]
}
