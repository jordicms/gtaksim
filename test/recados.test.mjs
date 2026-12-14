import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {simulation,jobs,hhmm} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {itinerary,distance} from '../src/coastRoute.js'
import {bends,schoolRoute} from '../src/guidance.js'
import {move,yaw,diff,segment,dist} from '../src/geo.js'
import {fleet} from '../src/vehicles.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const other={...map,street:null,inland:inlandPlan(map)}
const dt=1/60
function game(data=map,id='pinar',notify){
 const s=simulation(data,notify,{},{id})
 s.net.nearby=()=>[]
 return s
}
function frames(s,n){
 for(let i=0;i<n;i++)s.tick(dt)
}
function sample(path,visit){
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],l=dist(a,b),dir=yaw(a,b)
   const steps=Math.max(1,Math.ceil(l/.25))
   for(let j=0;j<=steps;j++)visit(move(a,dir,j*l/steps),dir)
 }
}
test('Postales de la torre aparca al sur de Farcha. Se puede bajar, cruzar y recuperar el coche sin perder el segundo objetivo',()=>{
 for(const data of [map,other]){
   const s=game(data),bay=itinerary(data).car.at(-1)
   s.start(4)
   assert.deepEqual(s.car,bay)
   frames(s,1)
   assert.match(s.hint,/Baja/)
   for(const step of [0,1]){
     assert.equal(s.step,step)
     s.toggle()
     assert.ok(s.foot)
     assert.ok(distance(s.route)>160)
     sample(s.route,p=>assert.ok(s.walkable(p,.4),'A pie en '+p))
     const ahead=s.route.find(p=>dist(p,s.foot)>2)
     assert.ok(Math.abs(diff(s.angle,yaw(s.foot,ahead)))<1e-8)
     s.foot=s.goal.p;frames(s,41)
     if(!step){
       s.rescue();assert.ok(!s.foot)
       assert.deepEqual(s.car,bay)
     }
   }
   assert.equal(s.job,-1)
   assert.ok(s.records[4])
 }
})
test('El control de Farcha espera al ramal de entrada y la vuelta a la avenida despeja el morro y la zaga de la Pinar',()=>{
 for(const data of [map,other]){
   const s=game(data)
   s.start(3);s.car=s.goal.p;frames(s,1)
   assert.equal(s.step,1)
   const goal=s.goal
   assert.equal(goal,s.stops[13])
   s.car=move(goal.p,goal.yaw,-7);s.angle=goal.yaw
   frames(s,1)
   assert.equal(s.step,1)
   s.car=move(goal.p,goal.yaw,-3.9)
   frames(s,1)
   assert.equal(s.step,2)
   const exit=s.route.findIndex(q=>q[1]>165)
   assert.ok(exit>32)
   const path=s.route.slice(0,exit+1)
   for(let i=1;i<path.length-1;i++){
     const a=yaw(path[i-1],path[i]),b=yaw(path[i],path[i+1])
     assert.ok(Math.abs(diff(a,b))<1.6,'Giro en '+path[i])
   }
   sample(path,(p,a)=>{
     for(const tip of [-1.306,0,1.306])assert.ok(s.safe(move(p,a,tip),1.08),'Farcha en '+p)
   })
 }
})
test('Los empalmes de dos curvas no retroceden en el segmento compartido',()=>{
 for(const car of fleet){
   const path=bends([[0,11],[0,0],[8,0],[8,-11]],car,()=>true)
   assert.ok(path.length>18)
   for(let i=1;i<path.length;i++){
     assert.ok(path[i][0]>=path[i-1][0]-1e-8&&path[i][1]<=path[i-1][1]+1e-8)
   }
 }
})
test('La guía escolar deja libre la doble fila, mantiene el origen y respeta las vías de doble sentido',()=>{
 const s=game()
 s.start(1)
 for(const i of [5,4]){
   const goal=s.goal
   assert.equal(goal,s.stops[i])
   assert.deepEqual(s.route[0],s.car)
   const end=s.route.at(-1)
   assert.ok(dist(end,goal.p)<1.15)
   const spaces=(i===5?[-1,1,2,3]:[-2,-1,1,2]).map(n=>move(goal.p,goal.yaw,n*7,goal.e.r.w/2-.65))
   sample(s.route,p=>{
     if(dist(p,goal.p)>30)return
     assert.ok(s.safe(p,1.12),'Mobiliario en '+p)
     for(const space of spaces)assert.ok(dist(p,space)>2.24,'Doble fila en '+p)
   })
   s.car=end;s.angle=goal.yaw;frames(s,41)
 }
 assert.ok(s.records[1])
 const twoway=s.stops[8],points=[twoway.e.from.p,twoway.p,twoway.e.to.p]
 assert.deepEqual(schoolRoute(points,[twoway],s.vehicle,s.safe),points)
})
test('El límite escolar coincide con las nueve y los tiempos de oro antiguos mantienen la recompensa única',()=>{
 const messages=[],s=game(map,'gt',t=>messages.push(t))
 for(const [i,gold,limit] of [[1,240,480],[3,340,720]]){
   const finish=elapsed=>{
     s.start(i)
     assert.equal(s.timer,limit)
     assert.equal(jobs[i].gold,gold)
     s.began=s.t-elapsed+.8*jobs[i].steps.length
     for(const step of jobs[i].steps){
       s.car=s.goal.p
       frames(s,48)
     }
     assert.equal(s.job,-1)
     return messages.at(-1)
   }
   assert.match(finish(gold+10),/€/)
   assert.ok(s.records[i]>gold)
   const title=finish(gold-1)
   assert.match(title,/Oro/)
   assert.doesNotMatch(title,/€/)
   const best=s.records[i]
   assert.ok(best<=gold)
   finish(gold+4);assert.equal(s.records[i],best)
 }
 s.start(1)
 s.time=9*60-1.1*(40/jobs[1].time);s.timer=1.1
 frames(s,60)
 assert.equal(hhmm(s.time),'08:59')
 assert.equal(s.job,1)
 frames(s,7)
 assert.equal(s.job,-1)
 assert.equal(hhmm(s.time),'09:00')
 assert.match(messages.at(-1),/Tiempo agotado/)
})
test('Retos de oro esperan al pedal, mantienen peatones y doble fila y reinician sin regalar segundos ni dinero',()=>{
 for(const index of [1,3]){
   const notifications=[]
   const s=simulation(map,(msg,save)=>{if(save)notifications.push(msg)})
   function grid(){
     const j=jobs[index],t=s.t,p=s.car
     s.toggle()
     for(let i=0;i<120;i++)s.tick(dt,{left:true,brake:true})
     assert.equal(s.t,t)
     assert.equal(s.time,j.clock)
     assert.equal(s.timer,j.gold)
     assert.ok(!s.foot&&s.goldRun&&s.readyToGo)
     assert.deepEqual(s.car,p)
     s.tick(dt,{up:true})
     assert.ok(!s.readyToGo)
     assert.ok(s.speed>0&&s.timer<j.gold)
     assert.ok(s.people.length>0)
     assert.ok(s.traffic.every(v=>v.waiting))
   }
   s.start(index,true)
   grid()
   s.timer=dt
   frames(s,1)
   assert.ok(s.goldRun)
   frames(s,1)
   assert.equal(s.dialog.name,'Tiempo agotado')
   assert.equal(s.records[index],undefined)
   assert.equal(s.job,-1)
   assert.equal(notifications.length,0)
   s.choose(0)
   for(let round=0;round<2;round++){
     grid()
     s.speed=0
     for(const [i,step] of jobs[index].steps.entries()){
       s.car=s.goal.p
       frames(s,step[2]?1:41)
       if(index===1&&i===0)assert.equal(s.traffic.filter(v=>v.waiting).length,4)
     }
     assert.equal(s.dialog.name,'Medalla de oro')
     assert.ok(s.records[index]<=jobs[index].gold)
     assert.equal(notifications.length,round+1)
     assert.equal(notifications.at(-1).includes('€'),!round)
     assert.equal(s.dialog.line.includes('€'),!round)
     s.choose(round)
   }
   assert.equal(s.job,-1)
   assert.ok(!s.dialog&&!s.goldRun&&!s.readyToGo)
   frames(s,10)
   assert.ok(s.traffic.some(v=>!v.waiting))
   s.start(index,true);s.free()
   const t=s.t
   frames(s,2)
   assert.ok(s.t>t&&!s.readyToGo&&s.timer===null)
   s.start(0,true)
   assert.ok(!s.goldRun&&!s.readyToGo)
 }
})
