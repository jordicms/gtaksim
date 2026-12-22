import {dist} from '../../geo.js'
import {pisoSenda} from '../viaVerde.js'
import {terrers,terrersOeste,vallet,faro,jaumeNorte,jaume,jaumeSur,vives,sufera,albacete,
 albaceteFin,enlace,ferro,senda,enD6} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks,footpaths}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 for(const id of [jaumeNorte,jaume,jaumeSur])r(id).tiles={color:'#d3c0ae'}
 for(const id of [vallet,faro])r(id).tiles={color:'#c9a794'}
 // Al sur de Z 1260 y al oeste sigue la calle sin sección propia todavía.
 r(jaumeSur).cuts.push({s:0,width:.44,joined:true})
 r(ferro).cuts.push({s:0,width:.44,joined:true})
 for(const [x,z] of map.crossings)if(enD6(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,d)=>{r(id).lane=()=>d;r(id).guide=()=>d}
 // Un sentido, con coches a la derecha. El carril va junto al otro bordillo.
 carril(terrers,-.55);carril(terrersOeste,1.2);carril(vives,-.3);carril(sufera,.2)
 carril(ferro,.85)
 for(const id of [vallet,faro,albacete,albaceteFin,enlace])carril(id,0)
 for(const id of [jaumeNorte,jaume,jaumeSur])carril(id,1.55)
 if(footpaths.get(senda))pisoSenda(plan,[{id:senda,w:2.6,p:footpaths.get(senda)}])
}
