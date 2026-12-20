import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {trips,tripIndex,jump,mapLink,tripGroups,nextTripIndex,walkingPlace} from '../src/trips.js'
import {dist} from '../src/geo.js'
import {radar} from '../src/radar.js'
const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)

test('Enlaces estables y llegadas seguras en coche y a pie',()=>{
 const s=simulation(map)
 assert.equal(trips.filter(t=>!t.shop).length,921)
 assert.equal(trips.filter(t=>t.shop).length,552)
 assert.ok(trips.some(t=>t.id==='local-sapa-nails'&&t.shop?.wall?.[0]===21321))
 assert.ok(trips.some(t=>t.id==='local-cosa-mia'&&t.shop?.wall?.[0]===21525))
 assert.equal(tripGroups.Calles.length,79)
 assert.equal(tripGroups.Casas.length,199)
 for(const id of ['los-balcones-del-33','las-puertas-del-37','pizza-y-tasca']){
   assert.ok(tripGroups.Centro.includes(id))
   assert.ok(!tripGroups.Casas.includes(id))
 }
 assert.equal(trips[9].id,'impactos')
 assert.equal(new Set(trips.map(t=>t.id)).size,trips.length)
 assert.equal(tripIndex('?vista=inventada'),-1)
 assert.equal(trips.filter(t=>t.visit!=null).length,7)
 for(const [i,t] of trips.entries()){
   assert.equal(tripIndex('?fps&vista='+t.id),i)
   s.start(1);s.crash=1;s.speed=30;s.steer=1
   jump(s,t)
   assert.equal(s.job,-1)
   assert.equal(s.timer,null)
   assert.ok(!s.goal&&!s.route.length&&!s.speed&&!s.crash&&!s.steer)
   assert.equal(!!s.foot,t.visit!=null||!!t.walk)
   assert.ok(s.safe(s.car)&&!s.blocked(...s.player(),.25),t.id)
   if(t.point)assert.ok(dist(t.point,s.car)<1,t.id)
   s.tick(1/60)
   assert.ok(Number.isFinite(s.angle))
 }
})
test('Los filtros cubren todos los viajes y mantienen los diez atajos y el ciclo en ambos sentidos',()=>{
 const {Todos,...groups}=tripGroups
 assert.deepEqual(Todos.slice(0,10),['mohino','desert','heliopolis','ferrandis','torreon','sant-tomas','villa-elisa','bartolo','colegio','impactos'])
 assert.deepEqual(new Set(Object.values(groups).flat()),new Set(Todos))
 for(const [name,ids] of Object.entries(tripGroups)){
   assert.equal(new Set(ids).size,ids.length)
   for(const dir of [-1,1]){
     let i=-1
     for(const id of dir<0?[...ids].reverse():ids){
       i=nextTripIndex(i,dir,name)
       assert.equal(trips[i].id,id)
       assert.equal(nextTripIndex(nextTripIndex(i,dir,name),-dir,name),i)
     }
     assert.equal(nextTripIndex(i,dir,name),nextTripIndex(-1,dir,name))
   }
 }
 assert.equal(trips[nextTripIndex(0,1,'Luz')].id,'amanecer')
 assert.equal(trips[nextTripIndex(0,-1,'Luz')].id,'centro-noche')
})
test('El rótulo a pie distingue la ermita, la estación y la arena de la carretera cercana',()=>{
 const place=id=>walkingPlace(trips.find(t=>t.id===id).walk)
 assert.equal(place('cima'),'Ermita de Sant Miquel')
 assert.equal(place('estacion'),'Estació de Benicàssim')
 assert.equal(place('amanecer'),'Platja d’Heliòpolis')
 assert.equal(place('playa-bassot'),undefined)
 for(const id of ['marquesina','playa-senillar','socorrismo','ratlla','piruli'])
   assert.equal(place(id),trips.find(t=>t.id===id).name)
 assert.equal(walkingPlace([0,0]),undefined)
})
test('Dos vistas desde la misma baldosa mantienen su rótulo al llegar y al dar el primer paso',()=>{
 for(const [a,b]of [['tras-los-arboles-del-jardi','el-arbol-del-jardi'],['la-esquina-de-sirio','por-la-acera-de-sirio'],['la-piscina-del-faro','a-un-paso-del-faro']]){
   const [first,other]=[a,b].map(id=>trips.find(t=>t.id===id))
   assert.deepEqual(first.walk,other.walk)
   for(const t of [first,other]){
     assert.equal(walkingPlace(t.walk,t),t.name)
     assert.equal(walkingPlace([t.walk[0]+.23,t.walk[1]],t),t.name)
   }
   assert.equal(walkingPlace(other.walk),first.name)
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
