import {sections} from '../sections.js'
import {curbs,footHeight} from '../curbs.js'
import {reservations,park} from '../parking.js'
import {clamp} from '../../geo.js'
import {perfiles,acceso,sustituidas,limites,enB1,aparcamiento,pasos,bocas,aceras} from './secciones.js'

// El lote B1 es un plan aparte con la misma forma que el de A. Así el
// plan de A conserva sus tramos, pasos, vados, plazas y recuentos.
export const loteB1={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB1,
 parking:aparcamiento,crossings:pasos,mouths:bocas,
 // El tráfico conserva la anchura cartográfica y las reglas generales
 // de carril, prioridad y giro. Con la sección dibujada en la red, los
 // coches de Ferran d'Aragó y Montevideo quedaban frente a frente.
 mapped:true}

export function planB1(map,setbacks,obstacles,parked){
 const plan=sections(map,loteB1)
 if(!plan.runs.size)return
 Object.assign(plan,curbs(plan,map,setbacks,loteB1))
 // Ninguna bahía atraviesa una boca. El bordillo vuelve a la calzada
 // a cada lado del encuentro y no se aparca delante de otra calle.
 for(const r of plan.runs.values()){
   const partes=[]
   for(const bay of r.bays){
     let tramos=[[bay.lo,bay.hi]]
     for(const o of r.openings){
       if(o.k&&o.k!==bay.k)continue
       tramos=tramos.flatMap(([lo,hi])=>o.hi+1<=lo||o.lo-1>=hi?[[lo,hi]]:[[lo,o.lo-1],[o.hi+1,hi]].filter(([u,v])=>v-u>4.5))
     }
     for(const [lo,hi] of tramos)partes.push({...bay,lo,hi})
   }
   r.bays=partes
 }
 for(const [id,lado,ancho] of aceras){
   const r=plan.runs.get(id)
   if(!r)continue
   const fijo=lado<0?r.left:r.right
   // Mismo abocinado de 0,78 m que el bordillo de la bahía.
   r.back=(s,k)=>{
     if(k!==lado)return k<0?r.left:r.right
     let d=fijo
     for(const b of r.bays)if(b.k===k)d=Math.max(d,fijo+b.width*clamp(Math.min(s-b.lo+.78,b.hi+.78-s)/.78,0,1))
     return d
   }
 }
 plan.corners=[]
 plan.sites=[]
 plan.pavement=footHeight(plan.runs,plan.corners)
 const reserved=reservations(map,obstacles,plan,[],enB1)
 const coches=parked.length,solidos=obstacles.length
 park(plan,map,parked,obstacles,reserved)
 // Las pruebas de A cuentan sus propios coches por la marca `viario`.
 for(const lista of [parked.slice(coches),obstacles.slice(solidos)])for(const o of lista){
   delete o.viario
   o.lote='b1'
 }
 return plan
}
