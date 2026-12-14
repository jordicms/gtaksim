// Start on the road to Santa Àgueda. Keep the ordinary city traffic and
// the driver's on-screen route active. Use throttle, brake and steering.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {trafficLap} from '../src/trafficRun.js'
import {fleet} from '../src/vehicles.js'
import {initialize} from '../src/rapier.js'

const map=JSON.parse(await readFile('data/benicassim.json','utf8'))
map.street=survey(map)
const alt={...map,street:null,inland:inlandPlan(map)}
const impl=await initialize()
const results=[]
for(const [i,car] of fleet.entries()){
 let reference
 for(const rapier of [false,true]){
   const s=simulation(i%2?alt:map,()=>{},{},{id:car.id})
   if(rapier)await s.physics.select(async()=>impl)
   const lap=trafficLap(s)
   assert.ok(s.diversions.detour&&!s.diversions.detour.blocked)
   while(!lap.done)lap.step()
   const {routeMetres,maxDeviation,nearestDriver,nearestVan,rapier:stats}=lap.result()
   assert.ok(routeMetres>180&&routeMetres<188)
   assert.ok(maxDeviation<1&&nearestDriver>12&&nearestVan>22)
   if(rapier){
     assert.equal(stats.hits,0)
     assert.ok(stats.steps>0&&stats.peak>1)
     assert.deepEqual(lap.samples,reference)
   }else reference=lap.samples
   results.push({coche:car.name,motor:rapier?'Rapier':'Clásico',ruta:routeMetres,segundos:+s.t.toFixed(1),
     error:maxDeviation,distancia:nearestDriver,avería:nearestVan,pasos:stats?.steps||0})
   s.physics.clear()
 }
}
console.table(results)
