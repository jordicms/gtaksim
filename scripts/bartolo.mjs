// Two complete runs of the actual timed event per car. No position,
// velocity, timing, checkpoint or damage injection.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {simulation,jobs} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {dist,segment} from '../src/geo.js'
import {steer} from './volante.mjs'
import {fleet} from '../src/vehicles.js'
import {course,loadBests,timeLabel} from '../src/hill.js'

const data=JSON.parse(await readFile('data/benicassim.json','utf8'))
data.street=survey(data)
parking(data.street)
const profile=data.street.height.corridor.profiles.find(p=>p.kind==='bartolo')
const {path,length}=course(profile)
const id=jobs.findIndex(j=>j.hill)
const result=[]
let saved={},awards=0
for(const car of fleet){
 const s=simulation(data,(_msg,store)=>{if(store&&_msg.includes('€'))awards++},{},{id:car.id})
 s.bests=loadBests(saved)
 s.onBest=all=>{saved=JSON.parse(JSON.stringify(all))}
 s.start(id)
 let best=Infinity
 for(const pace of [10,14]){
   const race=s.race
   assert.equal(s.vehicle,car)
   for(let i=0;i<120;i++)s.tick(1/60)
   assert.equal(race.elapsed,0)
   let i=0,count=0,ghost=0,offset=0
   for(;count<33000&&s.race;count++){
     while(i<path.length-2&&segment(...s.car,path[i],path[i+1]).d>=segment(...s.car,path[i+1],path[i+2]).d)i++
     const q=segment(...s.car,path[i],path[i+1])
     const keys=steer(s,path,i,q,pace)
     s.tick(1/60,keys)
     if(race.ghost){
       if(count%10===0)assert.ok(profile.distance(...race.ghost.p)<1.9)
       ghost++
     }
     offset=Math.max(offset,q.d)
     assert.ok(!s.traffic.length&&!s.damage&&!race.penalty,car.name+' en '+i+' · '+race.metres)
   }
   assert.equal(s.dialog?.at,'finish',car.name+' · '+i+' · '+race.metres)
   assert.ok(Math.abs(race.metres-length)<.5)
   const {splits,trail}=saved[car.id],ms=splits.at(-1)
   assert.ok(ms<best)
   best=ms
   assert.equal(splits.length,12)
   assert.ok(splits.every((v,k)=>v>(splits[k-1]||0)))
   assert.equal(s.records[id],Math.ceil(ms/1000))
   assert.ok(trail.length>2100)
   if(pace===10)assert.equal(ghost,0)
   else assert.ok(ghost>=count-1)
   result.push({coche:car.name,ritmo:pace,tiempo:timeLabel(ms),arcos:splits.length,desvío:+offset.toFixed(3),
     pasos:count,referencia:ghost,daño:s.damage})
   s.choose(pace===10?0:1)
 }
 assert.ok(!s.dialog&&!s.race&&s.job===-1)
}
console.table(result)
assert.equal(awards,fleet.length)
assert.equal(Object.keys(loadBests(saved)).length,fleet.length)
console.log(JSON.stringify(saved).length,'caracteres para las cuatro marcas y sus trayectorias')
