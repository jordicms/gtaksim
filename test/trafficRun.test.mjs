import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {initialize} from '../src/rapier.js'
import {trafficLap,lapClock,sameRoute} from '../src/trafficRun.js'

test('El cronómetro mide los fotogramas entregados y limita la recuperación a seis pasos por pantalla',()=>{
 let ticks=0
 const clock=lapClock({step:()=>ticks++,result:()=>({ticks})})
 const drive=(ms,time)=>{clock.advance(ms);clock.present(time)}
 drive(8000,8012);assert.equal(ticks,0)
 drive(8010,8018);assert.equal(ticks,0)
 drive(8020,8038);assert.equal(ticks,1)
 drive(8630,8650);assert.equal(ticks,7)
 assert.deepEqual(clock.report(),{ticks:7,frames:3,seconds:.64,fps:4.7,medianMs:20,p95Ms:612,p99Ms:612,over50Ms:1,worstMs:612,capped:1})
})

test('Un cambio en una trayectoria o un tramo incompleto invalida la comparación',()=>{
 const first=[[1,4,0],[1,1,1]]
 assert.ok(sameRoute(first,first))
 assert.ok(!sameRoute([],[]))
 assert.ok(!sameRoute(first,first.slice(1)))
 assert.ok(!sameRoute(first,[[1,4,0],[1,1,2]]))
 assert.ok(!sameRoute(first,[[1,4,0],[1,1]]))
 assert.ok(!sameRoute(first,[[1,4,0],[1,1,NaN]]))
})

test('La misma partida reproduce el tráfico en ambos órdenes, con ritmos distintos y sin tocar el progreso',async()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 map.street=survey(map)
 const s=simulation(map,()=>{},{0:60,9:99}),api=await initialize()
 let baseline,world
 for(const [hz,rapier] of [[30,false],[90,true],[60,true],[144,false]]){
   await s.physics.select(rapier?async()=>api:null)
   const lap=trafficLap(s),clock=lapClock(lap)
   for(let i=0;i<45*hz&&!lap.done;i++){
     clock.advance(i*1000/hz);clock.present(i*1000/hz+4)
   }
   assert.ok(lap.done)
   const report=clock.report()
   assert.equal(report.ticks,1695)
   assert.equal(report.simulationSeconds,28.25)
   assert.equal(report.fps,hz)
   assert.equal(report.capped,0)
   assert.ok(report.routeMetres>183&&report.routeMetres<184)
   assert.ok(report.maxDeviation<.91)
   assert.ok(report.nearestDriver>16)
   assert.ok(report.nearestVan>25)
   if(rapier){
     assert.ok(report.rapier.peak>=6&&report.rapier.steps>800)
     assert.equal(report.rapier.hits,0)
   }else assert.equal(report.rapier,null)
   const visible=s.traffic.map(v=>[...v.p,v.seed])
   if(!baseline){baseline=lap.samples;world=visible}
   assert.ok(sameRoute(baseline,lap.samples))
   assert.ok(sameRoute(world,visible))
   assert.deepEqual(s.records,{0:60,9:99})
 }
 s.physics.clear()
})
