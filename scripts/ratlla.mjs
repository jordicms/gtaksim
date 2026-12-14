// The same legal one-way route with both contact modes. Keep parked
// vehicles, the kerbs and all fixed obstacles. Close the road to passers-by.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {simulation,yaw} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {dist,segment} from '../src/geo.js'
import {steer} from './volante.mjs'
import {fleet} from '../src/vehicles.js'

const data=JSON.parse(await readFile('data/benicassim.json','utf8'))
data.street=survey(data)
parking(data.street)
const [south,north]=[664892697,55378185].map(id=>data.roads.find(r=>r.id===id))
assert.ok(south.one&&north.one)
assert.deepEqual(south.p.at(-1),north.p[0])
const path=[...south.p,...north.p.slice(1).filter(([,z])=>z>=2805.5)]
const metres=path.slice(1).reduce((total,p,i)=>total+dist(path[i],p),0)
assert.ok(Math.abs(metres-1724.236)<.01)
const impl=await initialize()
const runs=[]
for(const car of fleet){
 let trace=[]
 for(const on of [false,true]){
   const s=simulation(data,()=>{},{},{id:car.id})
   s.free()
   const start=s.net.edges.find(e=>e.r===south&&dist(e.from.p,path[0])<.01)
   s.travel({p:start.from.p,e:start,yaw:yaw(...path.slice(0,2))})
   s.net.nearby=()=>[]
   s.crossers=[]
   if(on)await s.physics.select(async()=>impl)
   let i=0,steps=0,driven=0,off=0
   while(steps<12000&&dist(s.car,path.at(-1))>.25){
     while(i<path.length-2&&segment(...s.car,path[i],path[i+1]).d>=segment(...s.car,path[i+1],path[i+2]).d)i++
     const q=segment(...s.car,path[i],path[i+1])
     off=Math.max(off,q.d)
     s.tick(1/60,steer(s,path,i,q,12))
     driven+=Math.abs(s.speed)/60
     assert.ok(!s.crash&&!s.damage&&!s.traffic.length,car.name+' junto a '+path[i])
     if(steps%30===0){
       const sample=[...s.car,s.angle,s.speed]
       if(on)assert.deepEqual(sample,trace[steps/30])
       else trace.push(sample)
     }
     steps++
   }
   assert.equal(i,path.length-2)
   assert.ok(steps<12000&&off<.45&&Math.abs(driven-metres)<1.9)
   const {entered,hits,peak}=s.physics.stats||{}
   if(on){
     assert.ok(entered>=30&&peak>0)
     assert.equal(hits,0)
   }
   runs.push({coche:car.name,motor:on?'Rapier':'Clásico',pasos:steps,metros:+driven.toFixed(2),
     desvío:+off.toFixed(3),daño:s.damage,contactos:hits??0,activados:entered??0})
   s.physics.clear()
 }
}
console.table(runs)
