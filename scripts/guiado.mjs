import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {survey,inlandPlan} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {fleet} from '../src/vehicles.js'
import {simulation} from '../src/sim.js'
import {dist} from '../src/geo.js'
import {initialize} from '../src/rapier.js'
import {itinerary,startTour} from '../src/coastTour.js'

const data=JSON.parse(await readFile('data/benicassim.json','utf8'))
data.street=survey(data)
parking(data.street)
const alt={...data,street:null,inland:inlandPlan(data)}
const {car,foot}=itinerary(data)
const impl=await initialize()
const runs=[]
for(const [i,model] of fleet.entries()){
 for(const rapier of [false,true]){
   const map=rapier&&i%2?alt:data
   const hz=[30,60,90,144][i],s=simulation(map,()=>{},{},{id:model.id})
   if(rapier)await s.physics.select(async()=>impl)
   let arrived=0
   s.onTourEnd=(tour,finished)=>{
     assert.ok(finished,tour.label+' · '+s.player()+' · '+tour.metres+' m · error '+tour.error)
     arrived++
   }
   for(const walk of [false,true]){
     const before=s.car
     const tour=startTour(s,map,walk,walk)
     const end=(walk?foot:car).at(-1)
     if(walk){
       assert.deepEqual(s.car,before)
       assert.ok(s.walkable(s.foot)&&dist(s.foot,s.car)<3)
     }
     let frame=0,stops=0
     const keys=walk&&i%2?{run:true}:{}
     const step=()=>{
       for(let left=1/hz;left>1e-10&&s.tour;left-=1/60)s.tick(Math.min(left,1/60),keys)
     }
     const markers=walk?[63,813,1660]:[443,2118,3023,4140]
     while(s.tour&&++frame<550*hz){
       step()
       if(tour.metres>=markers[stops]){
         tour.pause()
         for(let j=0;j<hz*2;j++)step()
         assert.equal(s.speed,0)
         const p=s.player().slice(),time=s.time
         for(let j=0;j<hz;j++)step()
         assert.deepEqual(s.player(),p)
         assert.equal(s.time,time)
         tour.pause();stops++
       }
     }
     assert.equal(stops,markers.length)
     assert.equal(arrived,walk?2:1)
     assert.equal(s.traffic.length,0)
     assert.equal(s.damage,0)
     assert.equal(s.speed,0)
     assert.ok(tour.error<.68&&dist(s.player(),end)<.52)
     if(rapier&&!walk)assert.equal(s.physics.stats.hits,0)
     const row={coche:model.id,hz,motor:rapier?'Rapier':'Clásico',modo:walk?(keys.run?'correr':'andar'):'coche',
       metros:+tour.metres.toFixed(2),segundos:+tour.elapsed.toFixed(1),error:+tour.error.toFixed(3),paradas:stops}
     runs.push(row)
     console.log(model.id,row.motor,row.modo,row.metros,row.error,row.segundos)
   }
   s.physics.clear()
 }
}
console.table(runs)
