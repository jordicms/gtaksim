import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,collides,dist,yaw} from '../src/geo.js'
import {offset,footprint} from '../src/ratlla.js'
import {ribaltaDoors,approachRibalta,floridaBoundary} from '../src/ribalta.js'
import {ribaltaFinish} from '../src/ribaltaFinish.js'
import {ribaltaShops} from '../src/shopStyle.js'
import {ribaltaStalls,tieredDoors} from '../src/arcades.js'
import {trips,tripGroups,jump,matchingTrips} from '../src/trips.js'

const map=JSON.parse(read('data/benicassim.json'))
const street=map.street=survey(map)
const {ribalta:r,height,pavement}=street
const at=(q,x,z)=>offset(q,x,z).slice(0,2)
const top=p=>height(...p)+pavement(p)
const shop=id=>trips.find(t=>t.id==='local-'+id)

test('Las entradas de los jardines, el camping y el hotel coinciden con las fachadas de Ribalta',()=>{
 const s=simulation(map)
 assert.equal(ribaltaShops.length,13)
 assert.equal(map.buildings.filter(b=>ribaltaFinish(b)).length,48)
 for(const [id,[,width]] of Object.entries(ribaltaDoors)){
   const t=shop(id),w=t.shop.wall
   assert.ok(dist(approachRibalta(id),t.walk)<.01,id)
   assert.ok(Math.abs(width-(w[4]-w[3]))<.038,id)
   jump(s,t)
   assert.ok(s.walkable(s.foot,.52),id)
 }
 for(const id of ["palmeral-montemar","portal-montemar","senia-sevilla","galeria-152","terrazas-152","bajada-paradis","pasaje-152","balcon-sergio","palapas-158","paso-thelma","frente-158","teja-verde","azulmar","cruz-azulmar","porton-florida","entrada-florida","arcos-ribalta","entrada-ribalta","piscina-trinimar","trinimar","jardin-trinimar","tarde-trinimar","piscina-florida","parcelas-florida","acampada-florida"])assert.ok(tripGroups.Costa.includes(id),id)
 for(const [id,bi] of [['farmacia-azulmar',13970],['servigroup-trinimar',13388],['thelma',14306],['lucuma-beach',14305],['coaliment',15096]])
   assert.equal(shop(id).shop.wall[0],bi)
})

test('El nombre del comercio lleva al local antes que a los puntos de vista del mismo edificio',()=>{
 for(const [text,id] of [['Thelma 158','thelma'],['Lúcuma','lucuma-beach'],['BI Ptanegra','b-i-ptanegra'],
    ['Hula Hula','hula-hula-bar'],['Casa Sergio','casa-sergio'],['Serviverd 258','serviverd'],['Serviverd plantas','serviverd']])
   assert.equal(matchingTrips(tripGroups.Todos,text)[0],'local-'+id,text)
 assert.equal(matchingTrips(tripGroups.Todos,'Galería del 152')[0],'galeria-152')
 assert.ok(matchingTrips(tripGroups.Todos,'Thelma 158').includes('frente-158'))
})

test('Cuatro escaleras del 152 y una del 170 llevan al escaparate en ambos sentidos',()=>{
 assert.equal(r.annex.length,2)
 assert.equal(ribaltaStalls.length,7)
 const s=simulation(map)
 let n=0
 for(const c of r.annex){
   const {origin:o}=c
   for(const step of c.steps){
     const {u,end,w,up,run}=step
     const from=at(o,1.08,u),to=at(o,-end+(up?.746:-1.067),u)
     const count=Math.ceil(dist(from,to)/.059),time=dist(from,to)/(count*4)
     for(const k of [-1,1])assert.ok(!s.safe(at(o,-run*.56,u+k*w/2),.24))
     s.foot=from
     s.near=s.net.snap(from)
     s.angle=yaw(from,to)
     for(const [keys,dest] of [[{up:true},to],[{down:true},from]]){
       for(let j=0;j<count;j++){
         const prev=top(s.foot)
         s.tick(time,keys)
         assert.ok(Math.abs(top(s.foot)-prev)<.18,[u,j])
       }
       assert.ok(dist(s.foot,dest)<.001,[u,dest,s.foot])
     }
     n++
   }
 }
 assert.equal(n,5)
 for(const data of [map,{...map,street:null,inland:inlandPlan(map)}]){
   const player=simulation(data)
   for(const b of ribaltaStalls){
     const t=shop(b.id),target=tieredDoors.get(b.id)
     assert.ok(dist(t.walk,target)<.009)
     jump(player,t)
     assert.ok(player.walkable(player.foot,.46),b.id)
     assert.ok(Math.abs(top(player.foot)-height(...b.arcade.datum)-b.arcade.base)<.003,b.id)
   }
 }
})

test('Los dos recortes siguen el perímetro de cada galería sin tapar las plantas inferiores',()=>{
 const {land}=street.eurosol
 for(const c of r.annex){
   const [x0,z0]=c.origin
   let remaining=0,total=0
   const pt=(x,z)=>[x,height(x,z),z]
   const mesh={tri(a,b,d){
     const x=(a[0]+b[0]+d[0])/3,z=(a[2]+b[2]+d[2])/3
     assert.ok(!collides(c.plans[0],x,z,0))
     remaining+=Math.abs((b[0]-a[0])*(d[2]-a[2])-(b[2]-a[2])*(d[0]-a[0]))*.5
   }}
   for(let x=Math.floor(x0)-30;x<x0+30;x+=6)for(let z=Math.floor(z0)-30;z<z0+30;z+=6){
     if(!land.near(x+3,z+3))continue
     total+=36
     land.cut(mesh,pt(x,z),pt(x,z+6),pt(x+6,z+6),pt(x+6,z))
   }
   assert.ok(Math.abs(total-remaining-(c.hi-c.lo)*c.depth)<1e-6)
 }
})

test('Las mesas superiores permiten andar por debajo y las sillas coinciden con sus comensales',()=>{
 assert.equal(r.dining.length,38)
 const occupied=buildingIndex(street.obstacles)
 for(const table of r.dining){
   const p=table.q.slice(0,2)
   assert.equal(occupied(...p,.12),table.y<1,table.venue)
   if(table.y>1)assert.ok(top(p)<height(...p)-1.21)
 }
 const player=simulation(map)
 assert.equal(r.guests,player.ribaltaGuests)
 for(const w of r.guests){
   const t=r.dining.find(t=>dist(t.q,w.table)<.001)
   assert.ok(t&&w.venue===t.venue)
   assert.ok(Math.abs(w.sitting-t.y-.51)<.001)
   assert.ok(Math.abs(dist(w.p,t.q)-.747)<.001)
 }
 for(let hour=8;hour<24;hour+=.25){
   const guests=r.guests.filter(w=>w.from<=hour&&hour<w.to)
   assert.equal(new Set(guests.map(w=>w.p.join())).size,guests.length)
 }
})

test('Las parcelas caben dentro del recinto del Florida y los jardines dejan libres todas las piscinas',()=>{
 const building=buildingIndex(map.buildings)
 const water=buildingIndex(map.pools.map(p=>({p})))
 const camp=r.props.filter(t=>t.name==='florida')
 for(const t of camp)assert.ok(collides(floridaBoundary,...t.p.slice(0,2),0),t.kind)
 for(const t of r.props)for(const p of footprint(t.p,t.w,t.d)){
   assert.ok(!building(...p,.015)&&!water(...p,.015),[t.name,t.kind,p])
 }
 for(const [kind,n] of [['tent',6],['camper',9],['bungalow',11],['pine',51]])
   assert.equal(camp.filter(t=>t.kind===kind).length,n)
})
