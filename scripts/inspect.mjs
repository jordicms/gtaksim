import fs from 'node:fs'
import {simulation,jobs} from '../src/sim.js'
import {dist} from '../src/geo.js'
const m=JSON.parse(fs.readFileSync('data/benicassim.json'))
const s=simulation(m)
console.log('Inicio',s.car,s.angle,s.route.slice(0,4))
for(let i=0;i<jobs.length;i++){
 s.start(i)
 for(let j=0;j<jobs[i].steps.length;j++){
  const goal=s.goal
  if(!goal)break
  let l=0,bad=[],rev=0
  for(let k=1;k<s.route.length;k++){
   let p=s.route[k-1],q=s.route[k],d=dist(p,q); l+=d
   for(let u=0;u<d;u+=2){
    let a=p.map((v,t)=>v+(q[t]-v)*u/d)
    if(!s.safe(a,1.04))bad.push(a.map(Math.round))
   }
  }
  console.log(i,j,goal.e.r.name,Math.round(l),bad.length,bad.slice(0,3))
  if(i===4)s.foot=goal.p
  else s.car=goal.p
  for(let u=0;u<45;u++)s.tick(1/60)
 }
}
