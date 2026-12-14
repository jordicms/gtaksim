import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {simulation,jobs,yaw,diff} from '../src/sim.js'
import {course,loadBests,playback,timeLabel,splitLabel} from '../src/hill.js'
import {survey,inlandPlan} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {dist} from '../src/geo.js'
import {jump,trips} from '../src/trips.js'
const data=JSON.parse(read('data/benicassim.json'))
data.street=survey(data);parking(data.street)
const track=course(data.street.height.corridor.profiles.find(p=>p.kind==='bartolo'))
const id=jobs.findIndex(j=>j.id==='bartolo')
const launch=(map=data)=>{
 const s=simulation(map)
 s.start(id)
 return s
}

test('Los doce arcos caben a ambos lados de la calzada y miran en el sentido de la subida',()=>{
 for(const map of [data,{...data,street:null,inland:inlandPlan(data)}]){
   const s=launch(map)
   assert.deepEqual(s.car,track.start.p)
   assert.equal(s.race.gates.length,12)
   assert.ok(Math.abs(s.race.length-2936)<1)
   for(const {i,p,a} of s.race.gates){
     assert.ok(Math.abs(diff(a,yaw(track.path[i-1],track.path[i+1])))<.01)
     assert.ok(s.safe(p,1.38))
     for(const side of [-2.52,2.52]){
       assert.ok(s.safe([p[0]+Math.cos(a)*side,p[1]+Math.sin(a)*side],.12))
     }
   }
   assert.ok(track.turns.some(t=>t.turn< -1.16))
   assert.ok(track.turns.some(t=>t.turn>1.16))
 }
})
test('El tiempo empieza al acelerar, el coche se puede elegir en parrilla y queda fijo hasta salir',()=>{
 const s=launch()
 for(let i=0;i<180;i++)s.tick(1/60,{brake:true})
 assert.equal(s.race.elapsed,0)
 assert.equal(s.equip('pinar',3),'')
 assert.equal(s.vehicle.name,'Pinar')
 s.tick(1/60,{up:true})
 assert.ok(s.race.running)
 assert.match(s.equip('gt',0),/antes de iniciar/)
 s.toggle();assert.ok(!s.foot)
 for(let i=0;i<59;i++)s.tick(1/60)
 assert.equal(s.race.elapsed,1000)
 s.rescue();assert.equal(s.race.elapsed,6000)
 assert.equal(s.race.penalty,5000)
 assert.ok(!s.damage&&!s.traffic.length)
 assert.deepEqual(s.car,track.start.p)
 s.free();assert.ok(!s.race&&!s.goal)
 assert.equal(s.equip('gt',0),'')
})
test('Saltar arcos o abandonar la pista no da crédito. El rescate conserva el último control',()=>{
 const s=launch()
 s.tick(1/60,{up:true})
 s.car=track.gates[4].p
 for(let i=0;i<122;i++)s.tick(1/60)
 assert.equal(s.step,0)
 assert.deepEqual(s.car,track.start.p)
 assert.equal(s.race.penalty,5000)
 for(let i=0;i<=track.gates[0].i+1;i++){
   s.car=track.path[i]
   s.angle=yaw(s.car,track.path[i+1])
   s.tick(1/60,{up:true})
 }
 assert.equal(s.step,1)
 s.rescue();assert.deepEqual(s.car,track.gates[0].p)
 assert.deepEqual(s.goal.p,track.gates[1].p)
 assert.equal(s.race.penalty,10000)
 assert.deepEqual(s.bests,{})
 assert.deepEqual(s.records,{})
 s.start(5);assert.ok(s.foot&&!s.race)
 s.start(id);jump(s,trips[0]);assert.ok(!s.race&&!s.goal)
 s.start(id);s.start(0);assert.ok(!s.race&&s.goal)
})
test('Los parciales usan el reloj del juego a 30, 60 y 144 Hz',()=>{
 for(const hz of [30,60,144]){
   const s=launch()
   for(let i=0;i<hz*2;i++){
     let rest=1/hz
     while(rest>0){s.tick(Math.min(1/60,rest),{up:true});rest-=1/60}
   }
   assert.equal(s.race.elapsed,2000)
   assert.equal(s.race.penalty,0)
   assert.equal(s.step,0)
 }
 assert.equal(timeLabel(61039),'01:01,03')
 assert.equal(timeLabel(240077),'04:00,07')
 assert.equal(splitLabel(-1903),'−1,90 s')
 assert.equal(splitLabel(1200),'+1,20 s')
})
test('La referencia interpola la orientación al cruzar el norte y no atraviesa la montaña tras un rescate',()=>{
 const path=[0,0,3120,100,200,-3120,24000,23000,0]
 const start=[3,5],p=playback(path,start,100)
 assert.ok(Math.abs(Math.abs(p.a)-Math.PI)<.00001)
 assert.ok(dist(p.p,[3.5,6])<1e-10)
 assert.deepEqual(playback(path,start,330).p,[4,7])
 assert.equal(playback(path,start,660),null)
 assert.equal(playback([],start,0),null)
 assert.equal(playback(path,start,-1),null)
})
test('La carga de récords ignora tiempos corruptos y limita el tamaño de la trayectoria',()=>{
 const splits=Array.from({length:12},(_,i)=>(i+1)*20000),trail=[100,10,20]
 const raw={
   gt:{splits,trail},serra:{splits,trail:new Array(30000).fill(0)},
   pinar:{splits:[...splits.slice(0,11),15]},cala:{splits:[0]},otro:{splits,trail}
 }
 assert.deepEqual(loadBests(raw),{gt:{splits,trail},serra:{splits,trail:[]}})
 assert.deepEqual(loadBests(null),{})
 assert.deepEqual(loadBests({gt:{splits,trail:[1,Infinity,2]}}).gt.trail,[])
})
test('El acceso desde el desvío exige paseo libre, estar al volante y detenerse',()=>{
 const s=launch()
 jump(s,trips.find(t=>t.id==='cruce-bartolo'))
 assert.ok(s.nearStart())
 s.toggle();assert.ok(!s.nearStart())
 s.toggle();assert.ok(s.nearStart())
 s.free(4);assert.ok(!s.nearStart())
 s.free()
 for(let n=0;n<21;n++)s.tick(1/60,{up:true})
 assert.ok(!s.nearStart())
 s.start(id);assert.ok(!s.nearStart())
})
