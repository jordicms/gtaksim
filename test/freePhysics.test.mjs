import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {initialize} from '../src/rapier.js'
import {freePhysics} from '../src/freePhysics.js'
import {simulation,move,yaw} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {contacts,glide,overlap} from '../src/contact.js'
import {dist} from '../src/geo.js'
import {fleet} from '../src/vehicles.js'
import {breakdown} from '../src/incidents.js'

const factory=await initialize()
const clear=()=>true
const state=(vehicle=fleet[0])=>({
 car:[-1168.88,-100.88],angle:.71,speed:30,vehicle,traffic:[],parked:[],
 crash:0,skid:0,yawKick:0,damage:0,job:-1
})

function pileup(vehicle,speed=30){
 const s=state(vehicle)
 s.speed=speed
 const row=Array.from({length:4},(_,i)=>({p:move(s.car,s.angle,15+4.54*i),seed:.1,parked:true,a:s.angle,v:0}))
 s.parked=row
 const last=row[3].p,engine=factory.street(s)
 let depth=0,transferred=false
 try{
   for(let i=0;i<240;i++){
     const dt=1/60
     engine.begin()
     if(s.damage)s.speed=Math.sign(s.speed)*Math.max(0,Math.abs(s.speed)-dt*18)
     s.angle+=s.yawKick*dt;s.yawKick*=.95
     s.car=move(s.car,s.angle,s.speed*dt,s.skid*dt);s.skid*=.92
     for(const u of row)glide(u,dt,clear)
     engine.step(dt,clear)
     const velocity=s.speed
     contacts(s,clear,engine.handles)
     assert.equal(s.speed,velocity,'El motor clásico no debe repetir el impulso')
     if(row[0].slide&&velocity>0&&velocity<speed)transferred=true
     depth=Math.max(depth,overlap(s.car,s.angle,row[0],vehicle.size)?.depth||0)
     for(const v of row)assert.ok([...v.p,v.a,v.v].every(Number.isFinite))
   }
   return {s,row,depth,transferred,last:dist(last,row[3].p),hits:engine.stats.hits}
 }finally{engine.dispose()}
}
for(const model of fleet)test(model.name+' transmite el impacto al cuarto coche a 108 km/h',()=>{
 const {s,row,depth,transferred,last,hits}=pileup(model)
 assert.ok(s.damage===1&&s.panels[0].depth>.9)
 assert.ok(!s.panels[1])
 assert.ok(row[0].panels[1].depth>.9)
 assert.ok(transferred&&last>.2)
 assert.equal(hits,4)
 assert.ok(row.every(v=>v.damage>0))
 assert.ok(depth<.04,'Solapamiento en el primer contacto '+depth)
 assert.equal(s.speed,0)
})

test('Un coche entra a 24 m, se mantiene hasta 31 m y se libera del mundo sin retener cuerpos',()=>{
 const s=state(),car={p:move(s.car,s.angle,28),seed:.58,a:s.angle,v:0}
 s.traffic.push(car)
 const engine=factory.street(s)
 try{
   for(let i=0;i<32;i++){
     for(const [d,active] of [[27,0],[23,1],[29,1],[32,0]]){
       car.p=move(s.car,s.angle,d)
       engine.begin();engine.step(1/60,clear)
       assert.equal(engine.count(),1+active)
       assert.equal(engine.stats.active,active)
     }
   }
   assert.equal(engine.stats.entered,32)
   assert.equal(engine.stats.left,32)
   assert.equal(engine.stats.steps,0)
   assert.equal(engine.stats.hits,0)
 }finally{engine.dispose()}
})
test('Separación en altura y paso de dos carriles sin correcciones de posición',()=>{
 for(const bridge of [true,false]){
   const s=state()
   s.car=[0,5];s.angle=0
   const other={p:[bridge?0:3,0],a:0,seed:.5,parked:true,v:0}
   s.parked.push(other)
   const engine=factory.street(s,(_x,z)=>bridge&&z<2?5:0)
   try{
     engine.begin()
     const target=[0,4]
     s.car=target
     engine.step(1/60,clear)
     assert.equal(s.car,target)
     assert.equal(s.speed,30)
     assert.equal(s.damage,0)
     assert.equal(engine.stats.hits,0)
   }finally{engine.dispose()}
 }
})
test('El solver no corrige una carrocería hacia el interior de un edificio',()=>{
 const s=state()
 s.car=[0,5];s.angle=0
 const other={p:[0,.5],a:0,seed:.5,parked:true,v:0}
 s.parked.push(other)
 const engine=factory.street(s)
 try{
   engine.begin()
   s.car=[0,4.6]
   engine.step(1/60,([,z])=>z>1)
   assert.deepEqual(other.p,[0,.5])
   assert.equal(other.v,0)
   assert.ok(s.speed<30)
 }finally{engine.dispose()}
})

test('Salir durante la carga descarta el resultado. Una avería recupera el motor clásico sin dejar recursos',async()=>{
 const s=state(),alerts=[]
 let done,disposed=0
 const control=freePhysics(s,undefined,t=>alerts.push(t))
 const late=control.select(()=>new Promise(resolve=>{done=resolve}))
 assert.ok(control.pending)
 await control.select(null)
 done(factory)
 await late
 assert.ok(!control.selected&&!control.pending)
 const warn=console.warn
 console.warn=()=>{}
 try{
   await control.select(()=>Promise.reject(Error('sin red')))
   assert.ok(!control.selected&&!control.pending)
   await control.select(async()=>({street:()=>({
     begin(){},step(){throw Error('interrupción')},dispose(){disposed++}
   })}))
   control.before()
   assert.equal(control.after(1/60,clear),undefined)
   assert.equal(disposed,1)
   assert.ok(!control.selected)
   assert.equal(alerts.length,2)
 }finally{console.warn=warn}
})

let data
function game(){
 if(!data){
   data=JSON.parse(readFileSync('data/benicassim.json'))
   data.street=survey(data)
   parking(data.street)
 }
 return simulation(data)
}

test('El tráfico de Ausiàs March atraviesa la zona física con y sin Rapier y sin contacto',async()=>{
 const trajectories=[]
 for(const on of [false,true]){
   const s=game()
   const {passing,wreck,other}=breakdown(s)
   if(on)await s.physics.select(async()=>factory)
   try{
     const run=[]
     for(let i=0;i<840;i++){
       s.tick(1/60)
       if(i%30===0)run.push([...s.car,...passing.p,...wreck.p,...other.p])
     }
     if(on){
       assert.ok(s.physics.stats.entered>=2)
       assert.ok(s.physics.stats.steps>0)
       assert.equal(s.physics.stats.hits,0)
     }
     assert.ok(!s.damage&&!passing.damage&&!other.damage)
     trajectories.push(run)
   }finally{s.physics.clear()}
 }
 assert.deepEqual(trajectories[1],trajectories[0])
})

test('El paso fijo da el mismo alcance a 30, 60 y 144 Hz en una calle fuera de Mohino',async()=>{
 const s=game()
 await s.physics.select(async()=>factory)
 const a=[213,3342.6],end=[320.9,3507.6],angle=yaw(a,end)
 const results=[]
 s.net.nearby=()=>[]
 for(const hz of [30,60,144]){
   s.free();s.time=695;s.travel(s.net.snap(move(a,angle,19)))
   s.car=move(a,angle,19,1.53);s.angle=angle;s.near=s.net.snap(s.car)
   const car={p:move(s.car,angle,35),a:angle,v:0,seed:.18,parked:true}
   s.parked.push(car)
   for(let i=0;i<hz*5;i++)s.tick(1/hz,{up:true})
   assert.equal(s.near.e.r.name,'Carrer del Doctor Fleming')
   assert.ok(s.damage>.5&&car.damage>.5)
   assert.ok(s.physics.stats.hits>0)
   results.push([...s.car,...car.p,car.a,s.angle,s.damage,car.damage])
 }
 assert.deepEqual(results[0],results[1])
 assert.deepEqual(results[1],results[2])
 s.rescue();assert.ok(!s.physics.stats&&s.physics.selected)
 s.tick(1/60);assert.ok(s.physics.stats)
 s.toggle();assert.ok(s.foot)
 s.tick(1/60);assert.ok(!s.physics.stats)
 s.start(5);s.tick(1/60)
 assert.ok(!s.physics.stats&&s.job===5)
 s.start(8);s.tick(1/60)
 assert.ok(!s.physics.stats&&s.race)
 await s.physics.select(null)
})
