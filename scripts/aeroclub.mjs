// Full, unmodified player controls. No positioning, initial velocity,
// orientation, mission progress or aircraft state are set by the replay.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {simulation} from '../src/sim.js'
import {startTour} from '../src/coastTour.js'
import {survey,inlandPlan} from '../src/survey.js'
import {fleet} from '../src/vehicles.js'
import {diff,dist} from '../src/geo.js'
import {sightseeing} from '../src/airPath.js'
import {jump,trips,tripIndex} from '../src/trips.js'
import {atPlane,atParking,canWalkBack} from '../src/flight.js'
import {wing,planeStand,standAngle,linkAirport,gate,coastLength,coastalCoordinates} from '../src/airfield.js'
import {initialize} from '../src/rapier.js'

const data=JSON.parse(await readFile('data/benicassim.json','utf8'))
linkAirport(data)
data.street=survey(data)
const alt={...data,street:null,inland:inlandPlan(data)}
const impl=await initialize()
const runs=[]
for(const [i,model] of fleet.entries())for(const rapier of [false,true]){
 const hz=[30,60,90,144][i],map=rapier&&i%2?alt:data
 const s=simulation(map,()=>{},{},{id:model.id})
 if(rapier)await s.physics.select(async()=>impl)
 const tick=(keys={})=>{
   for(let left=1/hz;left>1e-10;left-=1/60)s.tick(Math.min(left,1/60),keys)
 }
 let arrived=0
 s.onTourEnd=(tour,finished)=>{
   assert.ok(finished,tour.label+' · '+s.player()+' · '+tour.metres+' m · error '+tour.error)
   arrived++
 }
 const row={coche:model.id,hz,motor:rapier?'Rapier':'Clásico'}
 for(const walk of [false,true]){
   const tour=startTour(s,map,walk,walk,true)
   const end=walk?wing:gate
   let pause=false,j=0
   while(s.tour&&++j<150*hz){
     tick(walk&&i%2?{run:true}:{})
     if(!pause&&tour.metres>tour.total*.43){
       tour.pause()
       for(let n=0;n<3*hz;n++)tick()
       assert.equal(s.speed,0)
       const pos=s.player(),time=s.time
       for(let n=0;n<hz;n++)tick()
       assert.deepEqual(s.player(),pos);assert.equal(s.time,time)
       tour.pause();pause=true
     }
   }
   assert.equal(arrived,walk?2:1)
   assert.ok(tour.error<.62&&dist(s.player(),end)<(walk?.55:1.75))
   assert.equal(s.damage,0)
   if(rapier&&!walk)assert.equal(s.physics.stats.hits,0)
   row[walk?'aPie':'calzada']=+tour.metres.toFixed(2)
 }
 assert.ok(atPlane(s))
 const parked=[...s.car],person=[...s.foot],angle=s.parkAngle
 s.toggle()
 const f=s.flight
 assert.ok(f&&dist(s.player(),planeStand)<.01)
 const guided=!rapier
 if(guided)s.pilot.tour()
 else tick({up:true})
 let turn=false,climb=false,forced=false,home=false
 const phases=new Set(),legs=new Set()
 let max=0,vertical=0
 for(let j=0;j<hz*690&&!f.completed;j++){
   const p=s.player(),h=f.h
   let keys={}
   if(!guided){
     if(f.t>=37&&f.t<42){keys.right=true;turn=true}
     if(f.t>=42&&f.t<53){keys.up=true;climb=true}
     if(f.t>=53&&f.t<56)keys.down=true
     if(f.t>=56&&f.t<60){keys.left=true;keys.run=true}
     if(f.t>=60&&!home){s.rescue();home=true}
     if(f.mode==='manual')forced=true
   }
   phases.add(f.mode)
   if(f.mode==='cruise')legs.add(f.leg)
   tick(keys)
   assert.ok(f.h>=0&&Number.isFinite(s.angle)&&dist(s.player(),p)<59/hz)
   max=Math.max(max,f.h)
   vertical=Math.max(vertical,Math.abs(h-f.h)*hz)
 }
 assert.equal(f.mode,'stand')
 assert.equal(f.completed,1)
 for(const name of ['taxi','roll','home','final','rollout','park'])assert.ok(phases.has(name),name)
 if(guided)assert.equal(legs.size,sightseeing.length)
 else assert.ok(forced&&turn&&climb&&home&&phases.has('manual'))
 assert.ok(max>115&&vertical<15,model.id+' · '+max+' m · '+vertical+' m/s')
 assert.ok(dist(s.player(),planeStand)<.015&&Math.abs(diff(f.a,standAngle))<.005)
 assert.equal(f.h,0);assert.equal(s.speed,0)
 s.toggle()
 assert.ok(!s.flight&&atPlane(s))
 assert.deepEqual(person,s.player())
 assert.deepEqual(s.car,parked);assert.equal(angle,s.parkAngle)
 assert.ok(canWalkBack(s))
 const back=startTour(s,map,true,true,'parking')
 for(let j=0;s.tour&&j<35*hz;j++)tick(i%2?{run:true}:{})
 assert.equal(arrived,3)
 assert.ok(dist(s.player(),s.car)<4.4)
 assert.equal(s.flight,null)
 s.toggle();assert.equal(s.foot,null)
 assert.deepEqual(s.car,parked);assert.equal(s.angle,angle)
 Object.assign(row,{regreso:+back.metres.toFixed(2),vuelo:guided?'Costa':'Libre',segundos:+f.t.toFixed(1),metros:+f.metres.toFixed(1),altura:+max.toFixed(1),vertical:+vertical.toFixed(1)})
 console.log(model.id,row.motor,row.vuelo,row.segundos,row.metros,row.altura,row.vertical)
 runs.push(row)
 s.physics.clear()
}
console.table(runs)

// Separately keep driving when the on-screen GPS starts in La Ratlla.
// Use normal throttle and brake with moving traffic. After parking, the
// player can hold forward through the gate without an automatic walk.
for(const model of fleet){
 const s=simulation(data,()=>{},{},{id:model.id})
 jump(s,trips[tripIndex('?vista=aeroclub')])
 assert.ok(s.goal.airfield&&!s.tour&&dist(s.car,gate)>1710)
 let stopped=0,traffic=0
 for(let j=0;j<90*60&&stopped<16;j++){
   const left=coastLength-coastalCoordinates(s.car)[0]
   const brake=left<s.speed*s.speed/(2*s.vehicle.stop)+.53||left<.6
   s.tick(1/60,{up:!brake,brake})
   traffic=Math.max(traffic,s.traffic.length)
   stopped=s.speed<.01?stopped+1:0
 }
 assert.equal(s.speed,0)
 assert.equal(s.damage,0)
 assert.ok(traffic>0&&atParking(s)&&dist(s.car,gate)<2.5)
 s.toggle()
 for(let j=0;j<60*23&&dist(s.foot,wing)>1;j++)s.tick(1/60,{up:true})
 assert.ok(atPlane(s)&&dist(s.foot,wing)<=1)
 console.log('GPS desde la Ratlla ·',model.id,'· sin daños ·',dist(s.foot,wing).toFixed(2),'m del ala')
}
