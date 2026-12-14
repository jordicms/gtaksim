// Start on the road to Santa Àgueda. Keep the ordinary city traffic and
// the driver's on-screen route active. Use throttle, brake and steering.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {detour} from '../src/incidents.js'
import {fleet} from '../src/vehicles.js'
import {initialize} from '../src/rapier.js'
import {dist,segment} from '../src/geo.js'
import {distance} from '../src/coastRoute.js'
import {steer} from './volante.mjs'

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
   const {driver,van,goal}=detour(s)
   const path=s.route.slice(),route=distance(path)
   assert.ok(s.diversions.detour&&!s.diversions.detour.blocked)
   assert.ok(route>180&&route<188)
   let k=0,error=0,steps=0,gap=Infinity,closest=Infinity,remaining=route
   const samples=[]
   while(steps++<45*60&&s.goal){
     while(k<path.length-2&&segment(...s.car,path[k],path[k+1]).d>=segment(...s.car,path[k+1],path[k+2]).d)k++
     const q=segment(...s.car,path[k],path[k+1])
     error=Math.max(error,q.d)
     gap=Math.min(gap,dist(driver.p,s.car))
     closest=Math.min(closest,dist(s.car,van.p))
     s.tick(1/60,steer(s,path,k,q,6.6))
     assert.ok(!s.damage&&!driver.damage&&!s.diversions.detour?.blocked,car.name+' en '+s.car)
     const now=distance(s.route)
     assert.ok(now<remaining+4,'Cambio de ruta inesperado en '+s.car)
     remaining=now
     if(steps%30===0)samples.push([...s.car,s.angle,...driver.p])
   }
   assert.ok(!s.goal&&dist(s.car,goal.p)<12)
   assert.ok(error<1&&gap>12&&closest>22)
   if(rapier){
     assert.equal(s.physics.stats.hits,0)
     assert.deepEqual(samples,reference)
   }else reference=samples
   results.push({coche:car.name,motor:rapier?'Rapier':'Clásico',ruta:+route.toFixed(2),segundos:+s.t.toFixed(1),
     error:+error.toFixed(2),distancia:+gap.toFixed(2),avería:+closest.toFixed(2)})
   s.physics.clear()
 }
}
console.table(results)
