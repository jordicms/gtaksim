import {sections} from '../sections.js'
import {curbs,footHeight} from '../curbs.js'
import {reservations,park} from '../parking.js'
import {perfiles,acceso,sustituidas,limites,enB1,aparcamiento,pasos,bocas} from './secciones.js'

// El lote B1 es un plan aparte con la misma forma que el de A. Así el
// plan de A conserva sus tramos, pasos, vados, plazas y recuentos.
export const loteB1={profiles:perfiles,access:acceso,replaced:sustituidas,bounds:limites,inside:enB1,
 parking:aparcamiento,crossings:pasos,mouths:bocas}

export function planB1(map,setbacks,obstacles,parked){
 const plan=sections(map,loteB1)
 if(!plan.runs.size)return
 Object.assign(plan,curbs(plan,map,setbacks,loteB1))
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
