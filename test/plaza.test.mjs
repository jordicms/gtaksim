import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,dist,nearRoad,yaw} from '../src/geo.js'
import {footprint,offset,maresHome} from '../src/ratlla.js'
import {linkAirport,marjal} from '../src/airfield.js'
import {plazaSites,plazaDoors,approachPlaza} from '../src/plaza.js'
import {plazaFinish} from '../src/plazaFinish.js'
import {plazaShops} from '../src/shopStyle.js'
import {stalls} from '../src/shopStands.js'
import {trips,tripGroups,jump,matchingTrips} from '../src/trips.js'

const map=JSON.parse(read('data/benicassim.json'))
linkAirport(map)
const street=map.street=survey(map)
const shop=id=>trips.find(t=>t.id==='local-'+id)
const views=[
 'porches-del-paseo','calle-torre-sant-vicent','helados-al-sol','noche-garnatxa','jardin-farmacia',
 'entrada-pardo','entrada-consum','paseo-del-torreon','cena-del-torreon','sombrillas-torreon',
 'tramontana-paseo','pasaje-india','terraza-saona','noche-saona','habanero-playa',
 'balcones-geminis','jaume-i-175','bajos-268','patio-etrusquino','jardines-308','bajada-maui','mirador-senillar','marquesina-308',
 'terraza-mares','atardecer-mares'
]

test('Las 22 fachadas del Torreón y el sur coinciden con la pared, el ancho y la entrada a pie',()=>{
 const s=simulation(map)
 assert.equal(plazaShops.length,22)
 assert.deepEqual(plazaShops,Object.keys(plazaDoors))
 assert.equal(map.buildings.filter(b=>plazaFinish(b)).length,85)
 for(const [id,[key,width]] of Object.entries(plazaDoors)){
   const t=shop(id),w=t.shop.wall
   assert.ok(dist(plazaSites[key],t.shop.p)<.019,id)
   assert.ok(dist(approachPlaza(id),t.walk)<.01,id)
   assert.ok(Math.abs(width-(w[4]-w[3]))<.038,id)
   const road=nearRoad(map.roads,...t.walk,r=>!r.walk)
   assert.ok(road.d>road.r.w*.5+.15,id)
   jump(s,t)
   assert.ok(s.walkable(s.foot,.52),id)
 }
})
test('Las vistas de la costa conservan una llegada en coche y espacio para caminar',()=>{
 const s=simulation(map)
 for(const id of views){
   assert.ok(tripGroups.Costa.includes(id),id)
   const t=trips.find(t=>t.id===id)
   assert.ok(t.first&&t.point?.every(Number.isFinite),id)
   jump(s,t)
   assert.ok(s.walkable(s.foot,.52),id)
   assert.ok(dist(t.walk,s.foot)<.02,id)
 }
})
test('Buscar por letrero, nombre antiguo, finca o número da prioridad al comercio',()=>{
 for(const [query,id] of [['Saura','farmacia-saura'],['Farmacia El Torreón','farmacia-saura'],
   ['Géminis II','viceversa'],['Consum 87','consum-torre-sant-vicent'],['Rogesmar 175','rogesmar-gran-av-jaume-i-17'],
   ['Giulianis Beach','giulianis-beach'],['Mares','mares-benicassim'],['Saona','saona'],
   ['Maui','maui-sup-surf'],['B&V','b-v'],['Vicente Bayo','vicente-bayo'],['Pizzeria L’Etrusquino','pizzeria-l-etrusquino']])
   assert.equal(matchingTrips(tripGroups.Todos,query)[0],'local-'+id,query)
})
test('Mesas, sillas y jardines quedan fuera de las casas, piscinas y demás obstáculos',()=>{
 const {props,dining,shades,guests}=street.plaza
 assert.deepEqual([props.length,dining.length,shades.length,guests.length],[121,51,7,209])
 const house=buildingIndex(map.buildings.concat(stalls)),water=buildingIndex(map.pools.map(p=>({p})))
 const others=buildingIndex(street.obstacles.filter(o=>!o.plaza))
 for(const o of street.obstacles.filter(o=>o.plaza)){
   const middle=[0,1].map(i=>o.p.reduce((n,p)=>n+p[i],0)/o.p.length)
   for(const p of [middle,...o.p]){
     const msg=o.plaza+' '+p
     assert.ok(!house(...p,.1),msg)
     assert.ok(!water(...p,.1),msg)
     assert.ok(!others(...p,.1),msg)
   }
 }
})
test('Dos escaleras suben al mirador del 308 y otra baja al patio de la escuela y la pizzería',()=>{
 const s=simulation(map),c=street.plaza.surf
 assert.deepEqual(c.steps.map(t=>t.up),[false,true,true])
 const at=(x,z)=>offset(c.origin,x,z).slice(0,2)
 const top=p=>street.height(...p)+street.pavement(p)
 for(const {u,w,up,run} of c.steps){
   for(const k of [-1,1])assert.ok(!s.safe(at(-run*.5,u+k*w/2),.23))
   const from=at(1.047,u),to=at(-7.627,u)
   s.foot=from;s.near=s.net.snap(from);s.angle=yaw(from,to)
   const steps=168,dt=dist(from,to)/(steps*4)
   for(const [keys,dest,h] of [[{up:true},to,c.datum+(up?c.deck:c.floor)],[{down:true},from,top(from)]]){
     for(let i=0;i<steps;i++){
       const prev=top(s.foot)
       s.tick(dt,keys)
       assert.ok(Math.abs(top(s.foot)-prev)<.18,[u,i,prev,top(s.foot)])
     }
     assert.ok(dist(s.foot,dest)<.001,[u,dest,s.foot])
     assert.ok(Math.abs(top(s.foot)-h)<.002)
   }
 }
 for(const id of ['maui-sup-surf','pizzeria-l-etrusquino']){
   jump(s,shop(id))
   assert.ok(Math.abs(top(s.foot)-c.land)<.01,id)
 }
 const tables=street.plaza.dining.filter(t=>t.venue==='pizzeria-l-etrusquino')
 assert.equal(tables.length,8)
 for(const {q,origin,y} of tables)assert.ok(Math.abs(top(q)-street.height(...origin)-y)<.018)
})
test('El edificio de Mares ocupa con dos plantas la misma parcela que la Marjaleria',()=>{
 const homes=marjal.homes.filter(maresHome)
 assert.equal(homes.length,1)
 const [x,z,a,w,d,h]=homes[0],opening=stalls.find(o=>o.id==='mares-benicassim')
 assert.equal(opening.levels,h)
 assert.ok(plazaFinish(opening))
 for(const p of footprint([x,z,-a],w,d))assert.ok(opening.p.some(t=>dist(t,p)<.0001))
})
