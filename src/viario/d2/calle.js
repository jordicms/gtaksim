import {clamp,dist} from '../../geo.js'
import {pisoSenda} from '../viaVerde.js'
import {lateral,aquarama,frares,urbana,mar,tren,ramal,bici,pasillo,vents,albacete,
 vuelta,ida,pasqual,torres,sufera,vives,explanada,nacional,jaume,ramales} from './secciones.js'

// Líneas de detención, en la coordenada larga de cada vía. Todas miran al
// final del sentido almacenado.
export const detenciones=[[frares,-1053.4],[tren,950.9],[sufera,1039.6],[mar,-143.4]]
export const cedas=[[vents,966],[vuelta,-471.5],[ida,-424.6]]

export function configura(plan,map){
 const {runs,footpaths,repainted,marks}=plan
 for(const r of runs.values()){
   r.lit=true
   r.tiles={color:'#c9c4b8'}
   if(!r.left||!r.right)r.walkSide=r.left?-1:r.right?1:0
 }
 const losa={color:'#ddd0ba',ink:'#b5715c',band:'#b8705c',step:4.1}
 for(const id of [urbana,albacete,1551509162,vuelta,ida,...jaume,...ramales,torres,sufera,vives,mar])
   runs.get(id).tiles=losa
 // En Frares la franja roja sigue recta junto a los aparcamientos.
 for(const id of [vuelta,ida])runs.get(id).tiles={...losa,recta:true}
 runs.get(frares).tiles={color:'#bdb9ae'}
 // Al otro lado de cada límite la acera general está a ras de tierra.
 for(const [id,z] of [[lateral,720],[urbana,0],[vents,900]]){
   if(!z)continue
   const r=runs.get(id)
   r.cuts.push({s:Math.abs(r.p[0][1]-z)<.01?0:r.length,width:.44,joined:true})
 }
 for(const [id,n] of detenciones){
   const r=runs.get(id),s=r.chain(n)
   r.stop=r.at(s,id===frares?1.8:id===mar?.25:id===tren?.3:0)
   r.stopFromStart=true
   // La espera adelantada vale solo para el cruce del STOP. En los demás
   // nudos de la calle rige la distancia general.
   const espera=r.length-s+2.61,fin=map.roads.find(t=>t.id===id).p.at(-1)
   r.queue=(v,node)=>{
     if(dist(node.p,fin)<.1)return {distance:Math.max(0,r.length-r.project(...v.p).s-espera)}
   }
 }
 // Las cebras desplazadas al borde de calzada sustituyen a las del mapa.
 for(const [x,z] of map.crossings)if(plan.inside(x,z)&&marks.some(m=>
   Math.hypot(m.p[0]-x,m.p[1]-z)<3.1))repainted.add(x+','+z)
 // Bici y pasillo del mar. La ruta a pie no cambia de trazado.
 pisoSenda(plan,[{id:bici,w:3,p:footpaths.get(bici)},{id:pasillo,w:1.55,p:footpaths.get(pasillo)}])
 giros(plan)
}

function giros(plan){
 const r=id=>plan.runs.get(id)
 const carril=(id,d)=>{r(id).lane=r(id).guide=()=>d}
 for(const id of nacional)carril(id,1.8)
 carril(lateral,1.72)
 carril(aquarama,1.32)
 carril(frares,1.78)
 // De Aquarama a Frares se gira más de 90°. La guía dobla donde se cortan
 // los dos carriles, sin llegar al eje y volver.
 const nudoT=r(frares).p.at(-1),esquina=[-1061.07,875.68]
 for(const id of [aquarama,frares]){
   const d=r(id).guide()
   r(id).guide=(ida,p,i)=>p&&dist(p[i],nudoT)<.1&&p[i-1]&&p[i+1]&&
     r(aquarama).project(...p[i-1]).d<.03&&p[i-1][1]>nudoT[1]+1&&r(frares).project(...p[i+1]).d<.03&&p[i+1][0]>nudoT[0]+1?esquina:d
 }
 carril(urbana,1.52)
 for(const id of jaume)carril(id,1.55)
 carril(mar,.25)
 // Calzada para un coche, con la fila aparcada a un lado.
 for(const id of [albacete,pasqual,torres])carril(id,0)
 // V30–32. El coche va a la derecha de la pista y se centra en el STOP.
 const u=r(tren),aparta=s=>.95-.65*clamp((s-(u.chain(990)))/20,0,1)
 u.lane=(ida,semilla,e)=>aparta(u.project(...e.from.p).s+e.l/2)
 u.guide=(ida,p,i,s)=>aparta(s)
 // Calles de doble sentido donde no caben dos coches a la vez.
 // Albacete sigue estrecha hacia el norte hasta la primera salida.
 plan.singleLane=[[586081277,albacete],[pasqual,torres],[explanada]]
 // La pista de poniente dobla a doce metros de la salida de la gasolinera.
 plan.elbows=[[[-1127.5,912.5],[-1120.7,922.9]]]
 // Quien sale de Repsol espera sin meter el morro en el carril de la N-340.
 plan.holds=[[469217220,10]]
 // En el lado norte y sur de la glorieta, la isleta separa entrar de salir.
 // El mapa une los dos ramales en un punto y los coches se quedaban de morro.
 for(const id of ramales){
   const t=r(id),bocas=[[-412.4,990.8],[-411.2,1052]]
   t.lane=(al,semilla,e)=>e&&[e.from.p,e.to.p].some(p=>bocas.some(q=>dist(p,q)<.1))?1.12:0
 }
}
