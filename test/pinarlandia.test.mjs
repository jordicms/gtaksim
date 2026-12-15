import test from 'node:test'
import assert from 'node:assert/strict'
import map from '../data/benicassim.json' with {type:'json'}
import {buildingIndex,dist,segment,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {pinarSites as sites,pinarDoors,approachPinar} from '../src/pinarlandia.js'
import {pinarView} from '../src/pinarView.js'
import {pinarFinish} from '../src/pinarFinish.js'
import {jump,trips,tripGroups,walkingPlace,tripIndex} from '../src/trips.js'
import {tripSearch} from '../src/tripSearch.js'
import {footHeight} from '../src/paseo.js'
import {stalls} from '../src/shopStands.js'
import {footprint,offset} from '../src/ratlla.js'
import {Surface,box} from '../src/art.js'
import {retailBlocks} from '../src/shops.js'
import {recipe,details,skyline,shell} from '../src/blocks.js'
import {poolIndex,poolGeometry} from '../src/pools.js'

map.street=survey(map)
const {pinar,obstacles,parked,height}=map.street
const game=simulation(map)
const other={...map,street:null,inland:inlandPlan(map)}
const alternate=simulation(other)
const at=(name,x,z)=>offset(sites[name],x,z).slice(0,2)

test('Los 27 frentes revisados y las 28 paradas de la avenida dejan un paso y una plaza libre',()=>{
 const coast=tripGroups.Costa
 const ids=coast.slice(coast.indexOf('paso-bisbe-serra'),coast.indexOf('pasaje-bisbe')+1)
 assert.equal(ids.length,28)
 assert.equal(Object.keys(pinarDoors).length,27)
 assert.equal(map.buildings.filter(pinarFinish).length,56)
 for(const id of [...ids,...Object.keys(pinarDoors).map(key=>'local-'+key)]){
   const t=trips.find(q=>q.id===id)
   if(t.shop)assert.ok(dist(approachPinar(t.shop.id),t.walk)<.01,id)
   for(const s of [game,alternate]){
     jump(s,t)
     assert.equal(walkingPlace(s.foot,t),t.name,id)
     assert.ok(s.walkable(s.foot,.6),id)
     assert.ok(s.safe(s.car,1.35),id)
   }
 }
})

test('Una sola ficha para el 10, nombres anteriores localizables y cierres diferenciados',()=>{
 const search=tripSearch(trips),ids=trips.map(t=>t.id)
 const first=text=>search(ids,text)[0]
 assert.equal(first('Cafetería Churrería Benicasim'),'local-pizzeria-pinarlandia')
 assert.equal(first('Tobiko'),'local-tobiko')
 assert.equal(first('Tasca Instinto'),'local-tobiko')
 assert.equal(first('Kassimrent'),'local-kassimrent')
 assert.equal(first('Secretos de India Bisbe Serra'),'local-india-bisbe')
 assert.equal(tripIndex('?vista=local-cafeteria-churreria'),tripIndex('?vista=local-pizzeria-pinarlandia'))
 assert.equal(tripIndex('?vista=local-tasca-instinto'),tripIndex('?vista=local-tobiko'))
 assert.match(trips[tripIndex('?vista=local-consultorio-vilamar')].detail,/Cerrado/)
 assert.match(trips[tripIndex('?vista=local-tobiko')].detail,/Cierre temporal/)
 assert.match(trips[tripIndex('?vista=local-india-bisbe')].detail,/Recuerdo/)
})

test('La huella de Princicasim queda partida a ambos lados del pasaje en los dos niveles de detalle',()=>{
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 const parcel=buildings[2193]
 const data=recipe([parcel],0,0,height,()=>0,fronts)
 assert.equal(data.group.length,2)
 const list=[...data.group].flatMap(b=>Object.values(b.fronts).flatMap(f=>f.stores.map(s=>s.id)))
 assert.equal(list.length,8)
 assert.ok(list.includes('bierzo-galicia')&&list.includes('super-princi')&&list.includes('angelo-bisbe-serra'))
 const detailed=shell(data)
 assert.ok(detailed.shops&&skyline(data).tops&&details(data).length>0)
 for(const entries of [[parcel],data.group]){
   const solid=buildingIndex(entries)
   for(let z=6;z> -18;z-=.184)assert.ok(!solid(...at('serra',36.42,z),1.348))
   assert.ok(solid(...at('serra',29.566,-2.16),.243))
   assert.ok(solid(...at('serra',48.6,-10.1),.259))
 }
})

function follow(s,point,visit){
 let i=0
 for(;i<512&&dist(s.foot,point)>.057;i++){
   s.angle=yaw(s.foot,point)
   s.tick(1/60,{up:true,pace:3})
   visit?.()
 }
 assert.ok(i<512,'Bloqueo en '+s.foot+' hacia '+point)
}
test('El paseo de Bisbe Serra llega a la rampa y a ambos portillos de las terrazas',()=>{
 for(const s of [game,alternate]){
   jump(s,trips.find(t=>t.id==='pasaje-bisbe'))
   follow(s,at('serra',36.639,6.212))
   for(const [id,x,z] of [['portillo-pinarlandia',-1.621,1.179],['trattoria-serra',17.621,1.377],['rampa-pinarlandia',27.817,-4.443],['churros-pinarlandia',41.771,-4.48]]){
     jump(s,trips.find(t=>t.id===id))
     s.foot=at('galeria',x,7.445)
     follow(s,at('galeria',x,z))
   }
 }
})

test('Tres niveles desde el jardín a la entrada del Vista Alegre y vuelta',()=>{
 for(const [s,paved] of [[game,map.street.pavement],[alternate,footHeight(other,other.inland.height)]]){
   jump(s,trips.find(t=>t.id==='escalones-vista'))
   const level=()=>height(...s.foot)+paved(s.foot)
   let last=level(),up=0,down=0
   function measure(){
     const y=level()
     if(y-last>.089)up++
     if(last-y>.089)down++
     assert.ok(Math.abs(y-last)<.183)
     last=y
   }
   follow(s,at('vista',-2.89,-1.192),measure)
   assert.ok(Math.abs(last-height(...sites.vista.slice(0,2))-.411)<.005)
   follow(s,at('vista',-2.89,6.43),measure)
   assert.deepEqual([up,down],[3,3])
 }
})

test('Quedan fuera de los carriles las mesas, los coches, los juegos y los elementos del paseo',()=>{
 const lanes=map.roads.filter(r=>!['track','path','footway'].includes(r.kind)
    &&r.p.some(([x,z])=>z< -419&&z> -1650&&x> -972&&x< -102)).flatMap(r=>r.p.slice(1).map((b,i)=>[r,r.p[i],b]))
 const built=buildingIndex([...map.buildings,...stalls,...obstacles.filter(x=>!x.pinar)])
 const solid=buildingIndex([...map.buildings,...stalls,...obstacles.filter(o=>o.pinar!=='table')])
 const pool=poolIndex(map)
 const check=(name,p,w,d,atTable=false)=>{
   for(const [x,z] of [p,...footprint(p,w,d)]){
     assert.ok(!built(x,z,.021)&&!pool(x,z,.112),name)
     if(atTable)assert.ok(!solid(x,z,.018),name)
     for(const [r,a,b] of lanes)assert.ok(segment(x,z,a,b).d>r.w/2+.15,name+' · '+r.id)
   }
 }
 assert.equal(pinar.dining.length,81)
 assert.ok(pinar.guests.length>=300)
 assert.equal(pinar.shades.length,7)
 for(const {q,venue,origin} of pinar.dining){
   assert.ok(dist(q,origin)<.001,venue)
   check(venue,q,1.04,2.067,true)
 }
 for(const {name,p,kind,w,d} of pinar.props)check(name+' '+kind,p,w,d)
 const cars=parked.filter(t=>t.avenida)
 assert.equal(cars.length,14)
 for(const v of cars)check('Aparcamiento',[...v.p,-v.a],1.91,4.52)
})

test('Dos piscinas en la misma terraza y la fuente y parada de Vilamar en sus puntos de mapa',()=>{
 for(const i of [179,180]){
   const ring=map.pools[i]
   assert.ok(obstacles.some(o=>o.pinar==='basin'&&o.p===ring))
   for(const p of ring)assert.ok(Math.abs(height(...p)-6.236)<.001)
   const floor=pinar.poolFloor(ring)
   const water=poolGeometry([ring],(x,z)=>height(x,z)-.23,pinar.poolFloor)
   assert.ok(floor>6.25&&Math.abs(water.p[1]-floor-.046)<.002)
   const center=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
   assert.ok(game.blocked(...center,.26))
 }
 for(const [type,kind] of [['drinking_water','basin'],['bus_stop','bus']]){
   const [,p]=map.features.find(([k,p])=>type===k&&dist(p,sites.paella)<42)
   const item=pinar.props.find(t=>t.kind===kind)
   assert.ok(dist(p,item.p)<.02)
   assert.ok(pinar.reserved(...p))
 }
})

test('Los rótulos propios y la geometría tienen medidas válidas en el paseo de la avenida',()=>{
 const labels=new Set(),paving=new Surface()
 const local=(p,shape,c,x,z,y,w,h,d,...rot)=>{
   assert.ok(shape&&c&&[...p,x,z,y,w,h,d,...rot].every(Number.isFinite))
   assert.ok(Math.min(w,h,d)>0)
 }
 const letter=(text,p,y,w,h)=>{assert.ok([...p,y,w,h].every(Number.isFinite));labels.add(text)}
 pinarView({plan:pinar,paving,height,local,letter,plants:{Seto:box,Flor:box},glass:box,pine(){},palm(){}})
 assert.ok(paving.p.length>0&&paving.p.every(Number.isFinite))
 for(const name of ['Restaurante Pinarlandia','Cafetería Churrería Benicasim','FARMACIA VILAMAR','VISTA ALEGRE','BONTERRA RESORT','MERCADONA','SELMA JUNIOR','LAVALU'])assert.ok(labels.has(name),name)
})
