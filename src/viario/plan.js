import {buildingIndex,rect} from '../geo.js'
import {inA,sections} from './sections.js'
import {curbs,footHeight} from './curbs.js'
import {reservations,park} from './parking.js'
import {fittings} from './sites.js'
import {pedestrianLines} from './peatones.js'
import {stationIsland} from './station.js'
import {corners} from './junctions.js'
import {joinCuts} from './lots.js'
import {planB1} from './b1/plan.js'
import {planB2} from './b2/plan.js'
import {planB3} from './b3/plan.js'
import {planB4} from './b4/plan.js'
import {planB5} from './b5/plan.js'
import {planC1} from './c1/plan.js'
import {planC2} from './c2/plan.js'
import {planC3} from './c3/plan.js'
import {planLote} from './lote.js'
import {siguientes} from './continuacion.js'
import {planC4} from './c4/plan.js'
import {stalls,tables} from '../shopStands.js'
import premises from '../../data/locales.json' with {type:'json'}
import {lotPlan} from '../parcelasA/parcelas.js'

export function viarioPlan(map,setbacks,obstacles,parked,torreon,corte){
 const plan=sections(map)
 if(!plan.runs.size)return
 // Cierres medidos de las parcelas de A. Donde uno entra en la banda
 // inferida de acera, la espera del paso y el itinerario peatonal ceden.
 plan.closures=buildingIndex(lotPlan(map).obstacles)
 Object.assign(plan,curbs(plan,map,setbacks))
 stationIsland(plan,obstacles)
 plan.corners=corners(plan.runs)
 plan.pavement=footHeight(plan.runs,plan.corners)
 const fronts=[...stalls,...tables(map,map.storefronts??premises)]
 const reserved=reservations(map,obstacles,plan,fronts)
 park(plan,map,parked,obstacles,reserved)
 fittings(plan,parked,obstacles,reserved,torreon,corte)
 const local=o=>o.p.some(q=>inA(...q))
 let indice
 const blocked=(x,z,r)=>(indice??=buildingIndex([...map.buildings.filter(local),...obstacles.filter(local),...fronts,{p:rect(.2,8,12.5,13)}]))(x,z,r)
 plan.walks=pedestrianLines(plan.runs,torreon,(x,z,r)=>blocked(x,z,r)||plan.closures(x,z,r),plan.closures)
 // B1 parks last, so every car, seed and obstacle of A stays as it was.
 plan.inside=inA
 plan.b1=planB1(map,setbacks,obstacles,parked)
 plan.b2=planB2(map,setbacks,obstacles,parked)
 plan.b3=planB3(map,setbacks,obstacles,parked)
 plan.b5=planB5(map,setbacks,obstacles,parked)
 plan.b4=planB4(map,setbacks,obstacles,parked)
 plan.c1=planC1(map,setbacks,obstacles,parked)
 plan.c2=planC2(map,setbacks,obstacles,parked)
 plan.c3=planC3(map,setbacks,obstacles,parked)
 plan.c4=planC4(map,setbacks,obstacles,parked)
 plan.lots=[plan.b1,plan.b2,plan.b3,plan.b5,plan.b4,plan.c1,plan.c2,plan.c3,plan.c4].filter(Boolean)
 for(const [id,lot] of Object.entries(siguientes)){
   plan[id]=planLote(lot,id,map,setbacks,obstacles,parked)
   if(plan[id])plan.lots.push(plan[id])
 }
 joinCuts(plan)
 plan.signals=[...plan.stops,...plan.lots.flatMap(l=>l.stops??[])]
 plan.channels=plan.lots.flatMap(l=>[...l.runs.values()].filter(r=>r.guide))
 // Solo sirve para trazar: jugando nadie pregunta por él.
 delete plan.closures
 return plan
}
