import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {simulation,move} from '../src/sim.js'
import {jump,trips} from '../src/trips.js'
import {survey} from '../src/survey.js'
import {initialize} from '../src/rapier.js'
import {activate,runs,scenario,fleet} from '../src/lab.js'
import {tyre} from '../src/tyres.js'
import {body,overlap} from '../src/contact.js'
import {laneAt} from '../src/mohinoTraffic.js'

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
 // With the longer stopping distance, the full turn now reaches the
 // pavement beyond the cycle lane. Check both landings against the map.
 for(const [until,height] of [[53,.105],[66,.125]]){
   const l=reset()
   let compression=0,raised=false,split=false
   for(let i=0;i<190&&s.lab;i++){
     s.tick(1/60,{up:i<90,right:i>40&&i<until,brake:i>=90})
     compression=Math.max(compression,...l.pose.travel)
     if(l.pose.y-l.height(...s.car)>.09)raised=true
     if(l.pose.grips.includes(1)&&l.pose.grips.some(g=>g>0&&g<1))split=true
   }
   assert.equal(s.lab,l)
   assert.ok(raised&&compression>.025&&split)
   assert.ok(l.pose.wheels>=3)
   assert.equal(map.street.pavement(s.car),height)
   assert.ok(Math.abs(l.pose.y-l.height(...s.car)-height)<.01)
 }
})
test('Vuelco físico, vuelo sin tracción y aterrizaje. La prueba no deja rampa al salir',async()=>{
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

function maneuver(mode,hz=60,noHand=false){
 const l=reset(false)
 scenario(s,mode)
 l.engine=create(s,l);l.noHand=noHand;l.auto=true
 for(let i=0;i<Math.ceil(runs*hz/60);i++)s.tick(1/hz)
 assert.equal(l,s.lab)
 assert.ok(l.result)
 assert.ok(l.speed<.05)
 assert.equal(s.damage,0)
 return l.result
}
test('El GT transfiere carga al acelerar y al frenar. La parada se mide desde el pedal',()=>{
 const l=reset(false)
 scenario(s,'frenada');l.engine=create(s,l)
 for(let i=0;i<120;i++)s.tick(1/60,{up:true})
 assert.ok(l.front<.38&&l.front>.16)
 assert.ok(!l.stop)
 for(let i=0;i<28;i++)s.tick(1/60,{brake:true})
 assert.ok(l.front>.64&&l.front<.9)
 assert.ok(l.stop.distance>5&&!l.stop.done)
 s.tick(1/60)
 assert.ok(!l.stop)
 const r=maneuver('frenada')
 assert.equal(r.speed,72)
 assert.ok(r.done&&r.distance>15&&r.distance<19&&r.time>1.5&&r.time<2)
 for(const hz of [30,144])assert.deepEqual(maneuver('frenada',hz),r)
})
test('Con la misma curva, el bloqueo trasero produce deriva y el contravolante permite parar',()=>{
 const normal=maneuver('derrape',60,true),locked=maneuver('derrape')
 assert.ok(normal.degrees<8&&normal.distance===0)
 assert.ok(locked.degrees>20&&locked.degrees<40&&locked.distance>3)
 for(const hz of [30,144])assert.deepEqual(maneuver('derrape',hz),locked)
})
test('Cada rueda reparte el agarre entre frenada y giro y pierde tracción en vuelo',()=>{
 const hub={front:true,load:7,grip:.8}
 const controls={brake:true}
 const combined=tyre(hub,14,4,controls,1/120)
 const straight=tyre(hub,14,0,controls,1/120)
 assert.ok(combined.drive<0&&combined.corner<0&&straight.drive<combined.drive)
 assert.ok(Math.hypot(combined.drive,combined.corner)<=hub.load*hub.grip*1.36+1e-6)
 assert.deepEqual(tyre({...hub,load:0},8,6,{accel:1},1/120),{drive:0,corner:0})
})
test('El pedal detiene la marcha atrás sin lanzar el coche hacia delante',()=>{
 const l=reset()
 for(let i=0;i<60;i++)s.tick(1/60,{down:true})
 assert.ok(s.speed< -5)
 for(let i=0;i<100;i++){
   s.tick(1/60,{brake:true})
   assert.ok(s.speed<=.05)
 }
 assert.ok(l.speed<.05)
})
test('El panel de conducción no tapa ni sustituye la pantalla de arranque',()=>{
 const html=read('src/page.html','utf8').replace('<!--LOADING-->',read('src/loading.html','utf8'))
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
 assert.equal(ids.length,new Set(ids).size)
 assert.match(html,/<div id="load" [^>]+>/)
 assert.ok(html.indexOf('id="load"')<html.indexOf('id="gameUI"'))
 assert.match(html,/<span role="status">Preparando Benicàssim/)
 for(const [,name] of read('src/labUI.js','utf8').matchAll(/\bel\('([^']+)'\)/g))assert.ok(ids.includes(name),name)
})

test('Tráfico libre en Mohino. El coche delantero circula sin dormir ni recibir un golpe',()=>{
 const l=reset(false)
 scenario(s,'trafico','libre')
 const v=l.target,from=v.p.slice()
 l.engine=create(s,l);l.auto=true
 for(let i=0;i<runs;i++){
   s.tick(1/60)
   assert.ok(v.v>6.8&&v.v<7.2,'velocidad de crucero')
   assert.ok(!v.waiting&&!v.slide&&!v.damage)
   assert.equal(s.lab,l)
 }
 assert.ok(Math.hypot(v.p[0]-from[0],v.p[1]-from[1])>36)
 assert.equal(l.impact,null)
 assert.equal(l.result.status,'libre')
})

function trafficRun(variant,hz){
 const l=reset(false),v=l.target
 scenario(s,'trafico',variant)
 l.engine=create(s,l);l.auto=true
 let impacts=0,slide=false
 for(let i=0;i<Math.ceil(runs*hz/60);i++){
   const p=v.p,car=s.car,damage=v.damage
   s.tick(1/hz)
   const steps=Math.ceil(60/hz)
   assert.ok(Math.hypot(v.p[0]-p[0],v.p[1]-p[1])<.37*steps)
   assert.ok(Math.hypot(s.car[0]-car[0],s.car[1]-car[1])<.55*steps)
   assert.ok(v.v>-.1&&s.speed>-.1)
   if(v.slide)slide=true
   if(v.damage!==damage)impacts++
   assert.equal(s.lab,l)
 }
 assert.equal(impacts,variant==='libre'?0:1)
 assert.equal(slide,variant!=='libre')
 assert.equal(s.traffic.length,1)
 assert.ok(!overlap(s.car,s.angle,v))
 return l.result
}
for(const variant of ['libre','leve','grave'])test('Tráfico '+variant+' a 30, 60 y 144 Hz',()=>{
 const r=trafficRun(variant,60)
 for(const hz of [30,144])assert.deepEqual(trafficRun(variant,hz),r)
 const v=s.lab.target
 if(variant==='libre'){
   assert.equal(r.speed,0);assert.ok(r.offset<.05&&!v.damage)
 }else if(variant==='leve'){
   assert.equal(r.status,'recuperado')
   assert.ok(r.speed>40&&r.speed<50&&r.offset>.4&&r.recovery>1&&r.recovery<3)
   assert.ok(v.damage>.1&&v.damage<.6&&!v.waiting&&!v.slide&&v.v>6.8)
 }else{
   assert.equal(r.status,'averia')
   assert.ok(r.speed>95&&v.waiting&&v.damage===1&&!v.slide)
   const p=v.p
   for(let i=0;i<180;i++)s.tick(1/60)
   assert.ok(Math.hypot(v.p[0]-p[0],v.p[1]-p[1])<.02)
   assert.ok(Math.abs(v.v)<.02)
   assert.ok(overlap(v.p,v.a,v))
 }
})

test('Tráfico manual espera al acelerador y se desmonta incluso al bajar antes de salir',()=>{
 for(const exit of [s.toggle,s.rescue,()=>jump(s,trips[0]),()=>jump(s,trial)]){
   const l=reset(false)
   scenario(s,'trafico')
   l.engine=create(s,l)
   const start=l.target.p.slice()
   for(let i=0;i<60;i++)s.tick(1/60)
   assert.deepEqual(l.target.p,start)
   let disposed=0
   const dispose=l.engine.dispose
   l.engine.dispose=()=>{disposed++;dispose()}
   exit()
   assert.equal(disposed,1)
   assert.ok(!s.traffic.includes(l.target))
   if(!s.lab){s.tick(1/60);assert.ok(s.traffic.length>0)}
 }
})
test('Si no se descarga Rapier, Tráfico vuelve al Alcance clásico con su coche detenido',async t=>{
 const {labControls}=await import('../src/labUI.js')
 const warning=t.mock.method(console,'warn',()=>{})
 const l=reset(false),point=l.target.p.slice()
 const globals={document:{getElementById:()=>({})},location:{search:'?prueba=trafico&caso=grave'},window:{},fetch:async()=>({ok:false,status:503})}
 const originals=Object.fromEntries(Object.keys(globals).map(k=>[k,globalThis[k]]))
 Object.assign(globalThis,globals)
 try{
   let notice=''
   labControls(s,assert.fail,t=>notice=t).start(true)
   await new Promise(resolve=>setImmediate(resolve))
   assert.equal(warning.mock.callCount(),1)
   assert.match(warning.mock.calls[0].arguments[0].message,/Rapier 503/)
   assert.match(notice,/clásico/)
   assert.ok(!l.engine&&!l.pending&&l.target.waiting&&l.target.v===0)
   assert.equal(l.mode,'alcance')
   assert.deepEqual(l.target.p,point)
   for(let i=0;i<runs;i++)s.tick(1/60)
   assert.ok(l.result.yaw>45)
 }finally{
   for(const [k,v] of Object.entries(originals))if(v===undefined)delete globalThis[k];else globalThis[k]=v
 }
})

test('Tramo de Mohino a tres frecuencias. El conductor conserva el coche, el daño y la trayectoria',()=>{
 for(const hz of [30,60,144]){
   const l=reset(false),v=l.target
   scenario(s,'trafico','tramo')
   v.damage=.34
   l.engine=create(s,l);l.auto=true
   assert.equal(l.engine.vehicles(),1)
   for(let i=0;i<Math.ceil(runs*hz/60);i++){
     const {p,a,v:speed,travelled=0}=v
     s.tick(1/hz)
     assert.equal(new Set(s.traffic).size,4)
     assert.equal(s.traffic[0],v)
     assert.equal(v.damage,.34)
     assert.equal(l.engine.vehicles(),1+l.proximity.active)
     assert.equal(!!v.pose,l.proximity.active===1)
     assert.ok(Math.abs(speed-v.v)<.01&&Math.abs(v.a-a)<.005)
     const distance=Math.hypot(p[0]-v.p[0],p[1]-v.p[1])
     assert.ok(Math.abs(distance-((v.travelled||0)-travelled))<.0001)
     assert.ok(Math.abs((v.travelled||0)-8.5*Math.floor(60*(i+1)/hz+1e-8)/60)<.01)
   }
   assert.deepEqual(l.result,{entered:1,left:1,active:0})
   assert.equal(l.engine.vehicles(),1)
   assert.equal(l.impact,null)
 }
})
test('Tramo. Treinta entradas y salidas del mismo vehículo no acumulan cuerpos ni colisionadores',()=>{
 const l=reset(false),v=l.target
 scenario(s,'trafico','tramo')
 // The walls have independent activation radii. Isolate the moving bodies.
 l.walls=[]
 v.v=0;v.waiting=true;v.damage=1
 s.traffic=[v]
 l.engine=create(s,l)
 const initial=l.engine.count(),vertices=l.engine.debug().length
 const setDistance=d=>{v.p=l.start.map((x,i)=>x+d*(i?-Math.cos(l.angle):Math.sin(l.angle)))}
 // Move the radius relative to a stationary test fixture between simulation steps.
 for(let i=1;i<=30;i++){
   setDistance(17)
   s.tick(1/60,{brake:true,up:i===1})
   assert.equal(l.engine.vehicles(),2)
   assert.ok(v.pose&&v.waiting&&v.damage===1)
   const position=s.car
   s.car=l.start.map((x,k)=>x-9*(k?-Math.cos(l.angle):Math.sin(l.angle)))
   s.tick(1/60)
   assert.ok(!v.pose&&v.waiting&&v.damage===1)
   assert.deepEqual(l.proximity,{entered:i,left:i,active:0})
   assert.equal(l.engine.count(),initial)
   assert.equal(l.engine.debug().length,vertices)
   s.car=position
 }
})
test('El conductor frena y espera si el carril de retorno está ocupado',async()=>{
 const {guidance}=await import('../src/mohinoTraffic.js')
 const v={p:[2.4,3200],a:0,v:6,pace:7}
 const lane={angle:0,side:2.4}
 const other={p:[0,3199]}
 const state={traffic:[v,other],car:[0,3220]}
 assert.deepEqual(guidance(state,v,lane),{blocked:true,pace:0,turn:0})
 other.p=[0,3160]
 const clear=guidance(state,v,lane)
 assert.ok(!clear.blocked&&clear.pace===7&&clear.turn<0)
})

test('Un coche desplazado espera a que pase otro y se reincorpora en la curva de Mohino',()=>{
 for(const hz of [30,60,144]){
   const l=reset(false),v=l.target
   scenario(s,'trafico','libre')
   const z=3395,a=-l.axis(z)[2]
   Object.assign(v,{p:l.axis(z,-2.36).slice(0,2),a,offset:0,damage:.22})
   const pass={trial:true,a,pace:12,v:12,offset:0,p:move(l.axis(z),a,-3),seed:.6}
   s.traffic.push(pass)
   l.engine=create(s,l);l.started=true
   for(let i=0;i<6*hz;i++){
     s.tick(1/hz,{brake:true})
     assert.ok(!overlap(v.p,v.a,pass,body(v)))
     assert.equal(v.damage,.22)
     assert.ok(!pass.damage&&v.v>0)
     if(i===hz-1){
       assert.ok(v.v<2&&v.braking)
       assert.ok(laneAt(l.axis,v.p).side< -2)
     }
   }
   const lane=laneAt(l.axis,v.p)
   assert.ok(Math.abs(a-lane.angle)>.1)
   assert.ok(Math.abs(lane.side)<.1&&Math.abs(v.a-lane.angle)<.05)
   assert.ok(Math.abs(v.v-7)<.1&&pass.p[1]<v.p[1]-20)
 }
})

test('Las filas de carga arrancan en las mismas posiciones, sin impactos ni salidas de la carretera',()=>{
 for(const n of [5,16]){
   let positions
   for(const moving of [false,true]){
     const l=reset(false)
     scenario(s,'trafico','libre')
     fleet(s,n,moving)
     const grid=s.traffic.map(v=>[...v.p,v.a,v.seed])
     if(!positions)positions=grid
     else assert.deepEqual(grid,positions)
     l.engine=create(s,l);l.auto=true
     assert.equal(l.engine.vehicles(),n)
     for(let i=0;i<runs;i++)s.tick(1/60)
     assert.equal(l.result.status,'libre')
     assert.ok(s.traffic.every(v=>v.pose.up>.98&&!v.damage&&v.p[1]>3135))
     for(const v of s.traffic)assert.ok(moving?v.travelled>20:v.travelled<.08)
   }
 }
})

test('Doble alcance. El golpe trasero conserva el frontal y solo desprende las piezas correspondientes',()=>{
 for(const hz of [30,60,144]){
   const l=reset(false)
   scenario(s,'trafico','doble')
   l.engine=create(s,l);l.auto=true
   let front
   for(let i=0;i<Math.ceil(runs*hz/60);i++){
     s.tick(1/hz)
     if(!front&&s.panels?.[0]){
       front={...s.panels[0]}
       assert.ok(!s.panels[1])
       assert.deepEqual(s.furniture.scraps.map(b=>b.face),[0,4])
     }
   }
   assert.deepEqual(s.panels[0],front)
   assert.ok(l.result.front>53&&l.result.rear>60)
   assert.equal(l.result.parts,3)
   assert.equal(s.dentVersion,2)
   assert.equal(s.damage,1)
   assert.ok(s.furniture.scraps.every(b=>b.y>=0&&Number.isFinite(b.x+b.z)))
   if(hz===60)jump(s,trips.find(t=>t.id==='desert'))
   else s.rescue()
   assert.ok(!s.panels&&!s.detached&&!s.furniture.scraps.length&&!s.lab)
   assert.ok(!s.traffic.some(v=>v.trial))
   s.tick(1/60)
   assert.ok(!s.damage&&!s.furniture.scraps.length)
 }
})
