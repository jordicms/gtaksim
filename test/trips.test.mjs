import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {simulation} from '../src/sim.js'
import {trips,tripIndex,jump,mapLink} from '../src/trips.js'
import {dist} from '../src/geo.js'
import {radar} from '../src/radar.js'
const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map);parking(map.street)

test('Catorce enlaces estables, diez llegadas en coche y cuatro a pie',()=>{
 const s=simulation(map)
 assert.equal(trips.length,14)
 assert.equal(trips[9].id,'impactos')
 assert.equal(new Set(trips.map(t=>t.id)).size,14)
 assert.equal(tripIndex('?vista=inventada'),-1)
 assert.equal(trips.filter(t=>t.visit!=null).length,3)
 for(const [i,t] of trips.entries()){
   assert.equal(tripIndex('?fps&vista='+t.id),i)
   s.start(1);s.crash=1;s.speed=30;s.steer=1
   jump(s,t)
   assert.equal(s.job,-1)
   assert.equal(s.timer,null)
   assert.ok(!s.goal&&!s.route.length&&!s.speed&&!s.crash&&!s.steer)
   assert.equal(!!s.foot,t.visit!=null||!!t.walk)
   assert.ok(s.safe(s.car)&&!s.blocked(...s.player(),.25))
   if(t.point)assert.ok(dist(t.point,s.car)<1)
   s.tick(1/60)
   assert.ok(Number.isFinite(s.angle))
 }
})
test('El mapa distingue marcadores y puntos libres con GPS y viaje rápido',()=>{
 const s=simulation(map)
 const ctx=new Proxy({},{get:()=>()=>{}})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const atlas=radar(map,s)
 delete globalThis.document
 const point=atlas.select(.38,.47)
 assert.ok(point.p&&point.e.from.main&&point.e.to.main)
 s.free(point)
 assert.deepEqual(s.route.at(-1),point.p)
 s.free();s.travel(point)
 assert.ok(s.safe(s.car)&&dist(s.car,point.p)<3)
 const linked=mapLink(new URLSearchParams({punto:point.p.map(v=>v.toFixed(2)).join(',')}),s)
 assert.ok(dist(point.p,linked.p)<.02)
 assert.equal(mapLink(new URLSearchParams('destino=1'),s),0)
 assert.equal(mapLink(new URLSearchParams('destino=26'),s),undefined)
 assert.equal(mapLink(new URLSearchParams('punto=0,Infinity'),s),undefined)
 const [x,z]=map.sites[10][1]
 assert.equal(atlas.select(.5+(x+2270)/7540,.5+(z-680)*540/(7540*950)),10)
})
test('Llegar a pie al Bassot deja libres la vista, el paso de cebra y el carril junto al GT',()=>{
 const s=simulation(map),trip=trips.find(t=>t.id==='playa-bassot')
 const mark=map.street.coastMarks.find(m=>m.z===3504.1)
 const w=s.crossers.find(w=>w.mark===mark)
 for(const dir of [-1,1]){
   w.dir=dir
   jump(s,trip)
   assert.ok(dist(s.foot,w.p)>6&&dist(mark.p,s.car)>8)
   assert.ok(s.safe(s.car,1.3)&&s.safe(s.foot,.32))
   const nearest=s.net.snap(s.car)
   assert.ok(nearest.d>2.6&&nearest.d<2.8)
   const {e}=nearest
   const car={p:[...e.from.p],a:s.parkAngle,from:e.from,to:e.to,e,seed:.3,v:8,pace:8,offset:0}
   const start=dist(car.p,mark.p)
   for(let i=0;i<150;i++){
     s.people=[];s.traffic=[car];s.tick(1/60)
     assert.ok(car.v>7.9&&!car.damage&&!s.damage)
   }
   assert.ok(dist(car.p,mark.p)<start&&car.p[1]<s.car[1])
 }
})
