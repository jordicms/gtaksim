import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {buildingIndex,collides,dist,segment} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {lodgings,approachHotel} from '../src/lodgings.js'
import {hotelView} from '../src/hotelView.js'
import {restaurantView} from '../src/restaurantView.js'
import {hotelGardens} from '../src/hotelGardens.js'
import {hotelFinish} from '../src/hotelBlocks.js'
import {sportView} from '../src/sportView.js'
import {clubWalk,playingFields} from '../src/playingFields.js'
import {footprint} from '../src/ratlla.js'
import {trips,tripGroups} from '../src/trips.js'
import {shopPin} from '../src/shopRoutes.js'
import {hotelShops} from '../src/shopStyle.js'

const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)
const {hotels,sports}=map.street,s=simulation(map)
const ids=["entrada-frares","mas-frares","tenis-frares","padel-frares","minigolf","futbol-frares","carrerassa","guimera","sala-opera","gran-avinguda-217","terraza-barraques","jardin-bersoca","balcones-bersoca","gran-avinguda-258","fuente-montreal","balcones-montreal","parking-consum","hotel-orange","jardin-bonaire","hotel-bonaire"]
const shop=id=>trips.find(t=>t.id==='local-'+id)

test('La avenida, Frares y Gimeno Tomás tienen puertas, rótulos y llegadas independientes',()=>{
 assert.equal(hotelShops.length,13)
 assert.equal(Object.keys(lodgings).length,14)
 for(const id of Object.keys(lodgings)){
   const t=shop(id)
   assert.ok(hotelShops.includes(id)||id==='intelier-bonaire')
   assert.ok(dist(approachHotel(id),t.walk)<.008,id)
   assert.ok(s.safe(t.walk,.65)&&s.walkable(t.walk,.51),id)
   assert.ok(Math.abs((t.shop.wall[4]-t.shop.wall[3])-lodgings[id][1])<.08,id)
 }
 assert.match(shop('lopera').shop.address,/Salvador, 4$/)
 assert.match(shop('consum-gimeno-tomas').shop.address,/227$/)
 assert.ok(dist(shop('les-barraques').walk,shop('hotel-bersoca').walk)>20)
 assert.equal(new Set(ids).size,20)
 for(const id of ids){
   const t=trips.find(q=>q.id===id)
   assert.ok(t.first&&tripGroups.Costa.includes(id))
   assert.ok(s.walkable(t.walk,.475)&&s.safe(t.walk,.636),id)
   assert.ok(s.safe(t.point,1.35)&&dist(t.point,t.walk)>8.95,id)
 }
})

test('Las mesas y el jardín dejan camino hasta la recepción y las marquesinas mantienen libre la circulación',()=>{
 assert.equal(hotels.tables.length,21)
 assert.equal(hotels.tables.filter(t=>t.name==='barraques').length,18)
 assert.equal(hotels.guests.length,78)
 assert.equal(hotels.props.filter(t=>t.kind==='parking').length,9)
 const cars=map.street.parked.filter(t=>hotels.props.some(q=>q.kind==='parking'&&dist(t.p,q.q)<.01))
 assert.equal(cars.length,9)
 assert.ok(cars.every(t=>t.seed>=0&&t.seed<1))
 assert.equal(new Set(cars.map(t=>t.seed<.43?0:t.seed<.79?1:2)).size,3)
 const publicWays=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x>-900&&x<50&&z>830&&z<2400))
 for(const t of hotels.props){
   for(const p of footprint(t.q,t.w,t.l))for(const r of publicWays){
     for(let i=1;i<r.p.length;i++){
       assert.ok(segment(...p,r.p[i-1],r.p[i]).d>r.w/2+.18,t.name+' '+t.kind+' '+r.id)
     }
   }
 }
 const volumes=map.buildings.filter(b=>hotelFinish(b))
 assert.ok(volumes.length>50)
})

test('Los recintos de Frares y las pistas de la ciudad siguen el contorno de OpenStreetMap sin duplicar redes',()=>{
 const {courts,fixtures}=sports
 // El Club Torremar no está en los datos: sus ocho pistas se miden aparte.
 const torremar=new Set(courts.filter(c=>c.torremar).map(c=>c.way))
 assert.equal(torremar.size,8)
 assert.equal(courts.length-torremar.size,91)
 assert.equal(new Set(courts.map(q=>q.way)).size,courts.length)
 const club=courts.filter(c=>c.club)
 for(const [type,n] of Object.entries({tennis:8,padel:7,pickleball:1,pelota:2,futsal:2})){
   assert.equal(club.filter(c=>c.sport===type).length,n)
 }
 assert.equal(sports.golf.length,16)
 assert.equal(fixtures.filter(c=>c.kind==='net'&&!torremar.has(c.owner)).length,71)
 assert.equal(fixtures.filter(c=>c.kind==='rebound'&&club.some(q=>q.way===c.owner)).length,4)
 const reverse=playingFields({surfaces:map.surfaces.slice().reverse()})
 // The five new courts keep the same keys even though two parent
 // polygons now expand to groups of three and two children.
 const byId=rows=>new Map(rows.map(c=>[c.way,c]))
 assert.deepEqual(byId(reverse.courts),byId(courts))
 const built=buildingIndex(map.buildings)
 for(const c of courts){
   const [x,z]=c.p
   assert.ok(!built(x,z,.1)&&sports.reserved(x,z,.01))
   assert.ok(c.w>5&&c.l>10&&c.w<=c.l)
 }
 for(const f of fixtures){
   assert.ok(!built(f.p[0],f.p[1],.13))
   assert.ok(s.blocked(f.p[0],f.p[1],.04),f.kind)
 }
})

test('El itinerario al gimnasio sale de Frares y rodea las redes sin cruzar el campo municipal',()=>{
 const goal=shopPin(s,shop('gorilla-box-benicassim'))
 assert.match(goal.e.r.name,/Frares/)
 assert.ok(goal.metres>120&&goal.metres<200)
 assert.deepEqual(goal.trail.slice(1,-1),clubWalk.slice(1))
 const fields=sports.courts.filter(c=>c.club||c.way===297971704).map(c=>footprint(c.p,c.w,c.l))
 for(const [i,p] of goal.trail.entries())if(i){
   const a=goal.trail[i-1],n=Math.ceil(dist(a,p)/.18)
   for(let j=0;j<=n;j++){
     const q=a.map((x,k)=>x+(p[k]-x)*j/n)
     assert.ok(!fields.some(r=>collides(r,...q,.36)))
     assert.ok(s.walkable(q,.412))
   }
 }
})

test('Los tejados, el paisaje y las pistas se pueden dibujar con dimensiones finitas',()=>{
 const signs=[]
 let count=0,panels=0
 const v={
   map,height:map.street.height,plan:hotels,lights:[],plants:{Seto:true},glass:{},palm(){},pine(){},
   letter:(text,p,h,w,d)=>{assert.ok([...p,h,w,d].every(Number.isFinite));signs.push(text)},
   local:(p,shape,c,x,z,y,w,h,d,...rot)=>{
     assert.ok(shape&&c&&[...p,x,z,y,w,h,d,...rot].every(Number.isFinite))
     assert.ok(Math.min(w,h,d)>0)
     count++
   },
   paving:{
     tri(a,b,c){assert.ok([...a,...b,...c].every(Number.isFinite));panels++},
     quad(a,b,c,d){assert.ok([...a,...b,...c,...d].every(Number.isFinite));panels++}
   }
 }
 restaurantView(v);hotelGardens(v);hotelView(v);sportView({...v,plan:sports})
 assert.ok(count>10000&&panels>8000)
 for(const text of ['HOTEL MONTREAL','LES BARRAQUES','HOTEL BERSOCA','MAS DELS FRARES','SERVIVERD','LA ÓPERA','García','Orange','Bonaire'])assert.ok(signs.includes(text),text)
 assert.ok(!signs.some(k=>/art on you|dinamedia/i.test(k)))
})
