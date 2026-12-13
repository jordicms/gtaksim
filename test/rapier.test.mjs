import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {simulation} from '../src/sim.js'
import {jump,trips} from '../src/trips.js'
import {survey} from '../src/survey.js'
import {initialize} from '../src/rapier.js'
import {activate,runs} from '../src/lab.js'
import {overlap} from '../src/contact.js'

const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map),create=await initialize()
const trial=trips.find(t=>t.id==='impactos')
function reset(rapier=true){
 jump(s,trial)
 const l=s.lab
 if(rapier)l.engine=create(s,l)
 return l
}
function run(hz,rapier=true){
 const l=reset(rapier)
 l.auto=true
 for(let i=0;i<Math.ceil(runs*hz/60);i++){
   s.tick(1/hz)
   assert.ok(s.speed>=0)
   assert.equal(s.lab,l)
 }
 assert.ok(l.result)
 assert.ok(!overlap(s.car,s.angle,l.target))
 return l.result
}
test('El mismo ensayo de Mohino se reproduce a 30, 60 y 144 Hz',()=>{
 const r=run(60)
 assert.ok(r.distance>8&&r.distance<20&&r.yaw>45)
 assert.equal(s.damage,1);assert.equal(s.lab.target.damage,1)
 assert.deepEqual(run(30),r)
 assert.deepEqual(run(144),r)
 const classic=run(60,false)
 assert.ok(Math.abs(r.speed-classic.speed)<=1) // Contact may start one 60 Hz step earlier.
 assert.ok(classic.distance>5&&classic.yaw>45)
})
test('Muros de Mohino y dos coches. Los cuerpos se actualizan por proximidad',()=>{
 const l=reset(),n=l.engine.count()
 assert.ok(n>2&&n<l.walls.length+2)
 assert.ok(l.engine.debug().length>0)
 for(let i=0;i<165;i++)s.tick(1/60,{up:true})
 assert.notEqual(l.engine.count(),n)
 assert.ok(l.engine.debug().every(Number.isFinite))
})
test('El muro frena el coche sin activar el daño del vehículo de prueba',()=>{
 const l=reset()
 for(let i=0;i<250;i++)s.tick(1/60,{up:true,left:i>65&&i<118})
 const side=(s.car[0]-l.start[0])*Math.cos(l.angle)+(s.car[1]-l.start[1])*Math.sin(l.angle)
 assert.ok(side< -2&&side> -6)
 assert.ok(s.damage>.1)
 assert.equal(l.impact,null)
 assert.ok(!l.target.damage)
})
test('La descarga tardía no modifica la partida y un error de carga permite conducir',async()=>{
 const l=reset(false)
 let finish
 const task=activate(s,()=>new Promise(resolve=>{finish=resolve}),assert.fail)
 s.tick(1/60,{up:true});assert.equal(s.speed,0)
 jump(s,trips[0]);finish(()=>assert.fail('Llegada obsoleta'))
 await task
 assert.ok(!l.engine&&!s.lab)
 let message=''
 reset(false)
 await activate(s,async()=>{throw Error('offline')},e=>{message=e.message})
 assert.equal(message,'offline')
 assert.equal(s.lab.pending,false)
 s.tick(1/60,{up:true});assert.ok(s.speed>0)
})
test('Repetir, salir y rescatar liberan el mundo y restauran el tráfico normal',()=>{
 let freed=0
 for(const exit of [()=>jump(s,trial),s.rescue,()=>s.start(0),s.free,()=>{s.car[0]+=16;s.tick(1/60)}]){
   const l=reset(),dispose=l.engine.dispose
   l.engine.dispose=()=>{freed++;dispose()}
   exit();assert.ok(s.lab!==l)
   assert.ok(!s.traffic.includes(l.target))
 }
 assert.equal(freed,5)
 assert.ok(!s.lab&&s.traffic.length>0)
})
test('Cambiar el motor tras el ensayo conserva el resultado y repite la entrada',async()=>{
 const {labControls}=await import('../src/labUI.js')
 const elements=new Map()
 const el=id=>{
   if(!elements.has(id))elements.set(id,{setAttribute(){}})
   return elements.get(id)
 }
 globalThis.document={getElementById:el}
 globalThis.location={search:'?motor=clasico'}
 try{
   const lab=reset(false),restarts=[]
   const ui=labControls(s,auto=>restarts.push(auto),assert.fail)
   ui.start(true)
   for(let i=0;i<runs;i++)s.tick(1/60)
   assert.ok(lab.result)
   ui.key('KeyX')
   assert.deepEqual(restarts,[true])
   reset()
   ui.hud(false)
   assert.match(el('compare').textContent,/Clásico.*km\/h/)
   assert.equal(el('motor').textContent,'Rapier')
 }finally{
   delete globalThis.location;delete globalThis.document
   s.free()
 }
})

test('La suspensión sigue la pendiente y los cuatro apoyos quedan en contacto sin saltos',()=>{
 const l=reset()
 for(let i=0;i<165;i++){
   s.tick(1/60,{up:true})
   if(i>10){
     assert.equal(l.pose.wheels,4)
     assert.ok(Math.abs(l.pose.y-l.height(...s.car))<.025)
   }
 }
 assert.ok(l.maxTilt>.2&&l.maxTilt<2)
 assert.ok(l.maxLift<.02)
})
test('Las ruedas suben al paseo, comprimen la suspensión y recuperan el apoyo',()=>{
 const l=reset()
 let compression=0,raised=false
 for(let i=0;i<190&&s.lab;i++){
   s.tick(1/60,{up:i<90,right:i>40&&i<66,brake:i>=90})
   compression=Math.max(compression,...l.pose.travel)
   if(l.pose.y-l.height(...s.car)>.09)raised=true
 }
 assert.equal(s.lab,l)
 assert.ok(raised&&compression>.025)
 assert.ok(l.pose.wheels>=3)
 assert.ok(Math.abs(l.pose.y-l.height(...s.car)-.105)<.02)
})
test('Vuelco físico, vuelo sin tracción y aterrizaje. La prueba no deja rampa al salir',async()=>{
 const {scenario}=await import('../src/lab.js')
 const l=reset(false)
 scenario(s,'vuelco');l.engine=create(s,l);l.auto=true
 let air=0
 for(let i=0;i<runs;i++){
   s.tick(1/60)
   if(!l.pose.wheels)air++
   assert.ok(Number.isFinite(l.pose.y)&&l.pose.y>-.1)
 }
 assert.ok(air>30&&l.result.rolled&&l.result.tilt>100)
 assert.ok(l.result.lift>1.5&&l.result.lift<6)
 assert.equal(l.pose.wheels,4)
 assert.ok(l.pose.up>.98)
 s.rescue();assert.ok(!s.lab&&!s.damage&&!s.speed)
 assert.ok(!reset().ramp)
})
test('El impulso pasa por los cuatro vehículos del ensayo en cadena',async()=>{
 const {scenario}=await import('../src/lab.js')
 const l=reset(false)
 scenario(s,'cadena');l.engine=create(s,l);l.auto=true
 const hits=new Set()
 for(let i=0;i<runs;i++){
   s.tick(1/60)
   for(const [index,v] of l.queue.entries())if(v.damage)hits.add(index)
 }
 assert.deepEqual([...hits],[0,1,2,3])
 assert.equal(l.result.hits,4)
 assert.ok(l.result.last>.25)
 assert.ok(l.queue.every(v=>Number.isFinite(v.pose.y)&&v.pose.up>.9))
})
