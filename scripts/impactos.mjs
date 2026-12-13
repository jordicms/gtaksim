// Fixed input, same road, time and physics step. Excludes GPU and loading time.
import {readFileSync} from 'node:fs'
import {simulation} from '../src/sim.js'
import {jump,trips} from '../src/trips.js'
import {survey} from '../src/survey.js'
import {initialize} from '../src/rapier.js'
import {runs} from '../src/lab.js'

const create=await initialize()
const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const trial=trips.find(t=>t.id==='impactos')
const s=simulation(map)
const stats=[[],[]],results=[]
for(let i=0;i<28;i++)for(const motor of [i%2,1-i%2]){
 jump(s,trial)
 const lab=s.lab
 if(motor)lab.engine=create(s,lab)
 lab.auto=true
 const t=performance.now()
 for(let frame=0;frame<runs;frame++)s.tick(1/60)
 if(i>=4)stats[motor].push((performance.now()-t)/runs)
 results[motor]=lab.result
 s.free()
}
console.table(stats.map((samples,i)=>{
 const r=results[i]
 samples.sort((a,b)=>a-b)
 return {motor:i?'Rapier':'Clásico','km/h':r.speed,'metros':r.distance.toFixed(2),'giro °':r.yaw,
  'mediana ms/paso':samples[12].toFixed(4),'p95 ms/paso':samples[22].toFixed(4)}
}))
