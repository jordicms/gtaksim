// Fixed input, same road, time and physics step. Excludes GPU and loading time.
import {readFileSync} from 'node:fs'
import {simulation,move} from '../src/sim.js'
import {jump,trips} from '../src/trips.js'
import {survey} from '../src/survey.js'
import {initialize} from '../src/rapier.js'
import {runs,scenario,fleet} from '../src/lab.js'

import {cpus,arch,platform} from 'node:os'
console.log(platform(),arch(),cpus()[0]?.model,process.version)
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

// Additional load test with a line of vehicles in the same lane. These are
// stationary at the start. This is not a benchmark of traffic pathfinding.
const loads=[]
for(const n of [5,16])for(const mode of ['Cadena','Parada','En marcha']){
 const samples=[]
 let damaged=0
 for(let run=0;run<8;run++){
   jump(s,trial)
   const lab=s.lab
   if(mode==='Cadena'){
     scenario(s,'cadena')
     for(let j=4;j<n-1;j++){
       s.traffic.push({p:move(s.car,s.angle,58.3+(j-3)*5.35,.2),a:s.angle,seed:.3,v:0,waiting:true,trial:true})
     }
   }else{
     scenario(s,'trafico','libre')
     fleet(s,n,mode==='En marcha')
   }
   lab.engine=create(s,lab);lab.auto=true
   for(let frame=0;frame<runs;frame++){
     const start=performance.now()
     s.tick(1/60)
     if(run>=2)samples.push(performance.now()-start)
   }
   if(s.lab!==lab||s.traffic.length!==n-1)throw Error('Ensayo interrumpido')
   damaged=s.traffic.filter(v=>v.damage).length
   if(mode==='En marcha'&&s.traffic.some(v=>!v.travelled||v.travelled<20||v.damage))throw Error('Fila interrumpida')
   s.free()
 }
 samples.sort((a,b)=>a-b)
 const q=p=>samples[Math.floor(samples.length*p)].toFixed(4)
 loads.push({coches:n,ensayo:mode,'otros con daños':damaged,'mediana ms/paso':q(.5),'p95 ms/paso':q(.95)})
}
console.table(loads)
