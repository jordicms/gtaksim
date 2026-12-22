import {dist} from '../../geo.js'
import {pisoSenda} from '../viaVerde.js'
import {ferro,senda,matilde,xarq,jordi,tarrega,tarregaSur,eivissa,eivissaMar,cid,felip,
 jaumeNorte,jaumeCuna,jaumeGiro,jaumeSur,enE1} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks,footpaths}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 for(const id of [jaumeNorte,jaumeCuna,jaumeGiro,jaumeSur])r(id).tiles={color:'#d3c0ae'}
 r(cid).tiles={color:'#c9a794'}
 // Al sur de Z 1440 siguen calles sin sección propia todavía.
 for(const id of [ferro,xarq,jordi,tarregaSur,jaumeSur])r(id).cuts.push({s:0,width:.44,joined:true})
 for(const [x,z] of map.crossings)if(enE1(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,d)=>{r(id).lane=()=>d;r(id).guide=()=>d}
 // Un sentido, con los coches a un lado. El carril va junto al otro bordillo.
 carril(ferro,.6);carril(matilde,.7);carril(xarq,-.15);carril(jordi,.45);carril(tarrega,.9)
 carril(tarregaSur,-.85);carril(eivissa,0);carril(eivissaMar,-.35);carril(cid,0);carril(felip,-.6)
 carril(jaumeNorte,1.55);carril(jaumeCuna,2.1);carril(jaumeGiro,3.2);carril(jaumeSur,3.2)
 if(footpaths.get(senda))pisoSenda(plan,[{id:senda,w:2.6,p:footpaths.get(senda)}])
}
