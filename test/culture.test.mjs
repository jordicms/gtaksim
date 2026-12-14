import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {venues,stopsIn,allowed,interaction,walkRoom,venue} from '../src/venues.js'
import {visible,walkingRoute,bends} from '../src/guidance.js'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation,jobs} from '../src/sim.js'
import {parking} from '../src/coastal.js'
import {jump,trips} from '../src/trips.js'
import {dist} from '../src/geo.js'
import {fleet} from '../src/vehicles.js'
const data=JSON.parse(read('data/benicassim.json'))
data.street=survey(data);parking(data.street)
const terraces={...data,street:null,inland:inlandPlan(data)}
const start=(s,id)=>s.start(jobs.findIndex(j=>j.id===id))
function act(s,where,reply){
 s.room.p=where
 assert.ok(allowed(s.room.place,where))
 assert.ok(s.culture.act())
 if(reply!=null){assert.ok(s.dialog);s.choose(reply)}
}
test('Todos los puestos, láminas y salidas se alcanzan sin atravesar muebles ni personajes',()=>{
 for(const v of venues){
   assert.ok(allowed(v,v.spawn))
   assert.ok(!allowed(v,v.host))
   for(const [,x,z] of v.solids)assert.ok(!allowed(v,[x,z]))
   for(const [id,,p] of stopsIn(v)){
     const clear=q=>allowed(v,q,.322)
     const path=walkingRoute(v.spawn,p,clear,id==='talk'?1.76:id==='exit'?1.23:1.55)
     for(let i=1;i<path.length;i++)assert.ok(visible(path[i-1],path[i],clear))
     const room={place:v,p:path.at(-1),travel:0}
     assert.equal(interaction(room)?.[0],id,v.name+' '+id)
     for(let i=0;i<200;i++)walkRoom(room,i*.033,.077)
     assert.ok(allowed(v,room.p))
   }
 }
})
test('Las tres puertas dejan al coche en la red vial y al jugador en una entrada libre en ambas ediciones',()=>{
 for(const map of [data,terraces]){
   const s=simulation(map)
   for(const v of venues){
     s.free();s.culture.visit(v)
     const {car,foot,parkAngle}=s
     assert.ok(s.walkable(foot,.398))
     assert.ok(s.safe(car,1.22))
     assert.ok(s.net.snap(car,true).d<2)
     assert.equal(s.culture.nearby()?.[0],'enter')
     assert.ok(s.culture.act());assert.equal(s.room.place,v)
     for(let j=0;j<90;j++)s.tick(1/60,{up:true})
     s.toggle()
     assert.ok(!s.room);assert.equal(s.foot,foot)
     assert.equal(s.parkAngle,parkAngle);assert.equal(s.car,car)
     assert.ok(s.culture.enter(v))
     s.rescue();assert.ok(!s.foot&&!s.room)
   }
 }
})
test('La consigna es accesible delante de cada columna de taquillas',()=>{
 const place=venue('estacion')
 for(const z of [-3.1,-2.36,-1.63,-.88,-.14,.6]){
   assert.equal(interaction({place,p:[4.14,z]})?.[0],'locker')
   assert.equal(interaction({place,p:[2.42,z]})?.[0],undefined)
 }
 assert.equal(interaction({place,p:[4,3.8]})?.[0],undefined)
})
test('La consigna exige hablar y acertar la pista. Los diálogos detienen la marcha',()=>{
 const s=simulation(data)
 start(s,'lata')
 s.culture.act()
 act(s,[4.49,-1.3])
 assert.ok(!s.dialog);assert.equal(s.step,1)
 act(s,[0,-2.61])
 const {p}=s.room,t=s.t
 for(let j=0;j<120;j++)s.tick(1/60,{down:true})
 assert.equal(s.t,t);assert.equal(s.room.p,p)
 s.choose(8);assert.ok(s.dialog)
 s.choose(0);assert.equal(s.step,2)
 act(s,[4.49,-1.3],0);assert.equal(s.step,2)
 act(s,[4.49,-1.3],1);assert.equal(s.step,3)
 assert.equal(s.culture.focus()[0],'exit')
 s.toggle();assert.equal(s.goal.p,s.car)
 s.toggle();assert.ok(!s.foot);assert.ok(s.route.length>40)
 assert.match(s.goal.e.r.name,/Bayer/)
 s.rescue();assert.equal(s.step,3)
 jump(s,trips[0]);assert.ok(!s.room&&!s.goal&&!s.dialog)
 assert.equal(s.culture.pass.size,1);assert.deepEqual(s.records,{})
})
test('Los focos admiten un error, un reintento y una repetición sin duplicar la recompensa',()=>{
 let rewards=0,writes=[]
 const s=simulation(data,(msg,save)=>{if(save&&msg.includes('€'))rewards++})
 s.onStamp=arr=>writes.push(arr)
 for(let i=0;i<2;i++){
   start(s,'telon');s.culture.act()
   act(s,[1,5],0);act(s,[-1.85,5.08],1)
   assert.equal(s.room.book.cue,0)
   for(const button of [2,0,1,0])s.choose(button)
   assert.ok(!s.dialog&&s.room.book.opened)
   assert.equal(s.job,-1)
   assert.equal(s.records[6],1)
 }
 assert.equal(rewards,1)
 assert.deepEqual(writes.at(-1),['teatre'])
 s.culture.load(['teatre','nada','moll','moll'])
 assert.equal(s.culture.pass.size,2)
})
test('Se puede dejar la galería a mitad del tríptico y regresar sin perder el orden',()=>{
 const s=simulation(data)
 start(s,'tintas');s.culture.act()
 act(s,[-1,4.93],0)
 act(s,[4.94,-.66]);assert.equal(s.step,2)
 act(s,[0,-6.29]);assert.equal(s.step,3)
 s.toggle();assert.equal(s.goal.p,venue('moll').door);s.culture.act()
 assert.equal(s.room.book.stamps,1);assert.equal(s.culture.focus()[0],'poble')
 act(s,[-4.67,-.89]);act(s,[4.94,-.66])
 assert.equal(s.job,-1);assert.equal(s.culture.pass.size,1)
 assert.ok(s.records[7])
})
test('La indicación del teatro rodea la jardinera y los giros respetan los obstáculos',()=>{
 const s=simulation(data)
 const dest=venue('teatre').door,start=[-910.5,-267.93]
 const safe=p=>s.walkable(p,.37)
 const path=walkingRoute(start,dest,safe,.48)
 assert.ok(path.length>2)
 assert.ok(dist(path.at(-1),dest)<.49)
 for(let i=1;i<path.length;i++)assert.ok(visible(path[i-1],path[i],safe))
 const square=[[0,0],[0,-19],[19,-19]]
 for(const model of fleet){
   assert.deepEqual(bends(square,model,()=>false),square)
   const arc=bends(square,model,()=>true)
   assert.ok(arc.length>12)
   assert.equal(arc[0],square[0]);assert.equal(arc.at(-1),square.at(-1))
 }
})
test('El GPS de paseo lleva desde cada vista de calle hasta la puerta y solo se completa al entrar',()=>{
 const s=simulation(data)
 for(const place of venues){
   jump(s,trips.find(t=>t.id===place.id))
   const parked=s.car,street=s.foot
   s.toVenue(place)
   assert.equal(s.job,-1)
   assert.equal(s.foot,street)
   assert.equal(s.goal.p,place.door)
   assert.ok(dist(s.route.at(-1),place.door)<.49)
   for(let i=1;i<s.route.length;i++)assert.ok(visible(s.route[i-1],s.route[i],p=>s.walkable(p,.37)))
   s.foot=s.route.at(-1)
   for(let i=0;i<60;i++)s.tick(1/60)
   assert.equal(s.entrance.place,place)
   assert.ok(s.culture.act())
   assert.ok(s.room&&!s.entrance&&!s.goal)
   assert.equal(s.room.place,place)
   assert.equal(s.car,parked)
   s.toggle()
   s.toVenue(place);s.rescue()
   assert.ok(!s.foot&&s.goal.e)
   assert.equal(s.entrance.place,place)
   s.toggle()
   assert.ok(s.foot)
   assert.equal(s.goal.p,place.door)
   s.free()
   assert.ok(!s.entrance&&!s.goal)
 }
 assert.deepEqual(s.records,{})
})
