import {giroComba} from './comba.js'
import {clamp,dist} from '../../geo.js'
import {bodolz,puente,descenso,desert,via,ovalo,galileo} from './trazas.js'

// Los dos tramos de Bodolz tienen bordillos asimétricos. Las filas
// de coches y las dos direcciones ciclistas dejan un carril de motor.
export const motorNorte=-1.14,motorSur=1.24
const salida=[-1147.4,642.3]
const desvia=(p,i)=>p.slice(i,i+12).some(t=>dist(t,salida)<.1)
const cunya=(r,s)=>r.id===214434078?clamp((s-7)/40,0,1):1
const central=(r,s)=>r.id===puente?-.13-.49*s/r.length:
 r.id===170245647?-.62+.29*clamp(s/92,0,1):r.id===214434078?.14-.27*s/r.length:0

// Distancias desde el eje cartográfico. La vía de salida sobre la
// variante no es un carril de circulación libre hasta Castelló.
export function carrilN(r,s,ida,aparta){
 const eje=central(r,s)*(ida?1:-1)
 return eje+1.76+(aparta&&ida?3.48*cunya(r,s):0)
}
export function giros(plan){
 const r=id=>plan.runs.get(id)
 for(const id of [469217223,1536899607,170245645,170245646,214434078,puente,170245647]){
   const u=r(id)
   const sale=id===214434078||id===puente
   u.lane=(ida,seed,e)=>{
     const h=u.project(...e.from.p).s+e.l/2
     return carrilN(u,h,ida,sale&&seed<.31)
   }
   u.guide=(ida,p,i,s)=>carrilN(u,s,ida,sale&&desvia(p,i))
 }
 r(puente).turn={node:[-1145.9,633.4],accept:(id,z)=>id===(z<.31?170245651:170245647)}
 r(170245651).guide=(_,p,i)=>p[i][1]===633.4?r(puente).at(r(puente).length,4.64):0
 // Una circulación, dos posibles salidas en la corona de la glorieta.
 for(const id of ovalo)r(id).guide=r(id).lane=()=>.68
 for(const id of [24277651,via,descenso,desert,1553629398,586081318,
    586081323,23918629,170245642,170245643,23911006,705754432,
    173660883,173660884,586083763,263078643,24020194,24277288,24811688]){
   const u=r(id)
   u.lane=u.guide=()=>Math.min(id===descenso||id===via||id===24277651?1.58:1.72,u.w/4)
 }
 r(bodolz).lane=r(bodolz).guide=()=>motorNorte
 r(34379223).lane=r(34379223).guide=()=>motorSur
 r(galileo).lane=r(galileo).guide=()=>.28
 // V7. Desde la bajada no se gira a la derecha al paso del barranco.
 r(descenso).turn={node:[-1468.5,475],only:desert}
 // Abrir los dos carriles opuestos antes de alcanzar el vértice
 // común de Castelló y la embocadura del paso a las naves.
 for(const [id,lado,tope,ancho] of [[202962513,1,18,1.15],[586081107,-1,18,1.17],
    [373015195,-1,19,.979]]){
   const t=r(id)
   const aparta=s=>ancho*clamp(1-(lado>0?s:t.length-s)/tope,0,1)
   t.lane=(_,semilla,e)=>aparta(t.project(...e.to.p).s)
   t.guide=(_,camino,i,s)=>aparta(s)
 }
 // V29–32. El corto tramo de doble sentido entre las dos cuñas
 // no comparte carril. Sus extremos no son cruces ni lugares de
 // cambio de sentido. La tangencia continúa la separación central.
 const par=r(24020194),ida=r(24020195),vuelta=r(373015195)
 plan.dividers=[par.p[0],par.p.at(-1)]
 ida.turn={node:par.p[0],only:par.id,tangent:par.at(0,1.72)}
 vuelta.turn={node:par.p.at(-1),only:par.id,tangent:par.at(par.length,-1.72)}
 ida.lane=()=>1.15
 ida.guide=(_,p,i,s)=>s>ida.length-.01?ida.turn.tangent:1.15
 const guia=vuelta.guide
 vuelta.guide=(f,p,i,s)=>s>vuelta.length-.01?vuelta.turn.tangent:guia(f,p,i,s)
 for(const [id,d,c] of [[202962503,.975,.46],[373006095,.968,0]]){
   const u=r(id)
   u.lane=(_,semilla,e)=>u.project(...e.from.p).s<1?d:c
   u.guide=(_,camino,i,s)=>c+(d-c)*clamp(1-s/14,0,1)
 }
 // V29–30. Al salir bajo la variante desaparece el carril central.
 // La línea de triángulos está antes de la punta de la cuña.
 r(373006099).yieldTo=373015195
 r(373006099).hold=10.14
 // Reservar el radio de giro de Mediterrània hacia el puente
 // y formar la cola antes del ensanchamiento, en ambas aproximaciones.
 giroComba(plan)
 r(descenso).hold=8.33
 r(586081318).turnout=e=>e.from.p[0]===-1484.3
 // Los dos sentidos de Antonio Puerto solo se encuentran al girar
 // a Pere el Gran. No iniciar un coche dentro de los últimos metros
 // de la curva. Las dos llegadas siguen permitidas y comparten nudo.
 r(24020089).turnout=e=>dist(e.to.p,[-1182.1,361.3])<6
 r(563917378).turnout=()=>true
 // Evitar dos vehículos enfrentados en los pasillos sin anchura de cruce.
 plan.singleLane=[[133524476],[23972584],[galileo],[133524490,133524481,23972585]]
 plan.junctions=[
   [[-1097.9,432.5],[-1097.2,441.5]],
   [[-1020.2,404.3],[-1020.7,409.5],[-1021.2,415.6]],
   [[-1024.2,448.7],[-1025.2,460],[-1025.7,465.5]],
   [[-1028.4,491.1],[-1027,505.5],[-1020.1,503.6]],
   [[-1042.4,599.5],[-1040.7,599.1]],
   [[-1024.7,576.7],[-1025.4,571.4]],
   [[-1180.7,633.6],[-1186.6,612.4],[-1194.1,615.9]]
 ]
}
