import {dist} from '../../geo.js'
import {pisoSenda} from '../viaVerde.js'
import {ferro,senda,pista,xarq,jordi,tarregaSur,jaume,jaumeSur,gimeno,gimenoPuente,gimenoCurva,gimenoRecta,gimenoPinos,
 barraques,barraquesMar,callejon,azahar,astoria,astoriaMar,enE2} from './secciones.js'

export function configura(plan,map){
 const {runs,repainted,marks,footpaths}=plan,r=id=>runs.get(id)
 for(const t of runs.values()){
   t.lit=true
   t.tiles={color:'#cbc6ba'}
   if(!t.left||!t.right)t.walkSide=t.left?-1:t.right?1:0
 }
 for(const id of [jaume,jaumeSur])r(id).tiles={color:'#d3c0ae'}
 for(const id of [gimenoPuente,gimenoCurva,gimenoRecta])r(id).tiles={color:'#b9b5ab'}
 r(astoria).tiles={color:'#cba798'}
 // Al sur de Z 1620 siguen calles sin sección propia todavía.
 for(const [id,z] of [[jaume,1608.4],[callejon,1620],[gimenoPinos,1607.4]]){const t=r(id);t.cuts.push({s:t.chain(z)<t.length/2?0:t.length,width:.44,joined:true})}
 for(const [x,z] of map.crossings)if(enE2(x,z)&&marks.some(m=>dist(m.p,[x,z])<3.6))repainted.add(x+','+z)
 const carril=(id,ida,vuelta=ida)=>{
   r(id).lane=al=>al?ida:vuelta
   r(id).guide=al=>al?ida:vuelta
 }
 carril(ferro,.6);carril(xarq,-.15);carril(jordi,.45);carril(tarregaSur,-.85)
 carril(jaume,2.05);carril(jaumeSur,3.2);carril(gimeno,2.1)
 carril(gimenoPuente,0);carril(gimenoCurva,0);carril(gimenoRecta,-.25);carril(gimenoPinos,0)
 carril(barraques,-.95);carril(barraquesMar,-.3);carril(callejon,-.12)
 carril(azahar,-.3,.3);carril(astoria,-.2);carril(astoriaMar,0)
 // Azahar es un fondo de saco con un solo carril para los dos sentidos.
 plan.singleLane=[[azahar]]
 pisoSenda(plan,[senda,pista].filter(id=>footpaths.get(id)).map(id=>({id,w:id===senda?2.6:3,p:footpaths.get(id)})))
}
