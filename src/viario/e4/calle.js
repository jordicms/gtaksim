import {dist} from '../../geo.js'
import {pisoSenda} from '../viaVerde.js'
import {senda,pista,sagunt,ferro,jaumeNorte,jaume,punta,puntaMar,columbretes,columbretesMedio,columbretesMar,columbretesFondo,roig,vicent,xivert,
 almenara,almenaraSur,almenaraFin,almenaraNorte,alfondeguilla,algimia,torreblanca,gimenoMar,gimenoSur,gimenoNorte,enE4} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks,footpaths}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 for(const id of [jaumeNorte,jaume,almenaraNorte])r(id).tiles={color:'#d3c0ae'}
 // Al sur de Z 1980 acaban las casillas del encargo.
 for(const id of [ferro,jaume,vicent,xivert,almenaraFin,torreblanca])r(id).cuts.push({s:0,width:.44,joined:true})
 r(columbretesMar).cuts.push({s:0,width:.44,joined:true})
 for(const [x,z] of map.crossings)if(enE4(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   r(id).lane=al=>al?ida:vuelta
   r(id).guide=al=>al?ida:vuelta
 }
 carril(ferro,-1.75);carril(jaumeNorte,2.05,2.1);carril(jaume,1.95);carril(punta,-.15);carril(puntaMar,0)
 carril(columbretes,-.65);carril(columbretesMedio,0);carril(columbretesMar,.2);carril(vicent,-.6);carril(xivert,-.65)
 carril(almenara,-.6);carril(almenaraSur,.2);carril(almenaraFin,0);carril(almenaraNorte,0)
 carril(gimenoMar,.4);carril(gimenoSur,-1.3);carril(gimenoNorte,0)
 // Los dos ramales de Columbretes esperan antes: quien gira en la avenida barre su boca.
 for(const id of [columbretes,columbretesMedio])r(id).hold=9.4
 const unCarril=[roig,columbretesFondo,alfondeguilla,algimia,torreblanca]
 for(const id of [roig,columbretesFondo])carril(id,.3)
 carril(alfondeguilla,0);carril(algimia,0);carril(torreblanca,-.4,.4)
 plan.singleLane=unCarril.map(id=>[id])
 const ancho={[senda]:2.6,[pista]:3,[sagunt]:2.4}
 pisoSenda(plan,[senda,pista,sagunt].filter(id=>footpaths.get(id)).map(id=>({id,w:ancho[id],p:footpaths.get(id)})))
}
