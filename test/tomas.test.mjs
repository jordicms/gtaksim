import test from 'node:test'
import assert from 'node:assert/strict'
import map from '../data/benicassim.json' with {type:'json'}
import {buildingIndex,dist,segment,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {tomasSites as sites,tomasDoors,approachTomas,tomasRoofs} from '../src/santTomas.js'
import {tomasView} from '../src/tomasView.js'
import {tomasFinish} from '../src/tomasFinish.js'
import {jump,trips,tripGroups,walkingPlace,tripIndex} from '../src/trips.js'
import {tripSearch} from '../src/tripSearch.js'
import {stalls,shopMap} from '../src/shopStands.js'
import {footprint,offset} from '../src/ratlla.js'
import {Surface,box} from '../src/art.js'
import {retailBlocks,catalog} from '../src/shops.js'
import {recipe,details,skyline,shell} from '../src/blocks.js'
import {suspended} from '../src/civic.js'

map.street=survey(map)
const {tomas,obstacles,height}=map.street
const game=simulation(map)
const alternate=simulation({...map,street:null,inland:inlandPlan(map)})
const at=(name,x,z)=>offset(sites[name],x,z).slice(0,2)

test('Las vistas de Sant Tomàs dejan sitio al coche y al peatón en las dos ediciones',()=>{
 const center=tripGroups.Centro
 const ids=center.slice(center.indexOf('esquina-sant-antoni'),center.indexOf('terraza-charquito')+1)
 assert.equal(ids.length,36)
 assert.equal(Object.keys(tomasDoors).length,55)
 for(const id of [...ids,...Object.keys(tomasDoors).map(key=>'local-'+key)]){
   const t=trips.find(q=>q.id===id)
   if(t.shop)assert.ok(dist(approachTomas(t.shop.id),t.walk)<.01,id)
   for(const s of [game,alternate]){
     jump(s,t)
     assert.equal(walkingPlace(s.foot,t),t.name,id)
     assert.ok(s.walkable(s.foot,.6),id)
     assert.ok(s.safe(s.car,1.35),id)
   }
 }
})

test('Un solo destino por local aunque la dirección o el nombre hayan cambiado',()=>{
 const search=tripSearch(trips),ids=trips.map(t=>t.id)
 const first=text=>search(ids,text)[0]
 for(const [text,goal] of [['AEDAS Homes','aedas-homes'],['Aloha Deco Beach','aedas-homes'],
   ['Madre Superiora','madre-superiora'],['Alfredo Marqués','madre-superiora'],
   ['Opticalia','opticaudio'],['Gambrinus','la-reserva-benicassim'],['Melchor Zapata','melchor-zapata']]){
   assert.equal(first(text),'local-'+goal,text)
 }
 for(const [old,id] of [['alfredo-marques','madre-superiora'],['aloha-deco-beach','aedas-homes']]){
   assert.equal(tripIndex('?vista=local-'+old),tripIndex('?vista=local-'+id))
   assert.ok(!ids.includes('local-'+old))
 }
 assert.match(trips[tripIndex('?vista=local-guringure')].detail,/Referencia histórica/)
 assert.ok(!tomas.dining.some(q=>q.venue==='guringure'))
})

test('Rótulos secundarios en ambas aceras y separación de los dos bancos del 115',()=>{
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 const row=(i,j)=>fronts.get(buildings[i])[j].stores
 assert.deepEqual(row(21410,0).map(t=>[t.id,t.corner]),[['fotoestudi-marti',true]])
 assert.ok(row(21464,3).some(t=>t.id==='fotoestudi-marti'&&!t.corner))
 assert.equal(catalog.filter(t=>t.id==='fotoestudi-marti').length,1)
 const banks=row(21711,7).slice().sort((a,b)=>a.left-b.left)
 assert.deepEqual(banks.map(t=>t.id),['banco-sabadell','bbva'])
 assert.ok(banks[0].right<=banks[1].left)
 assert.equal(row(21716,52)[0].id,'banco-sabadell')
 assert.equal(row(21716,39)[0].id,'la-boutique')
 assert.equal(row(21716,40)[0].id,'merca-euro-sant-tomas')
 assert.equal(row(21716,37)[0].id,'benicassim-consultors')
 assert.equal(row(21871,3)[0].panel,'seguros-side')
 assert.ok(row(22632,0)[0].right>17)
})

test('El color de las dos aceras se conserva al simplificar edificios y preparar las vistas lejanas',()=>{
 const simple=shopMap(map).buildings
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 assert.equal(map.buildings.filter(tomasFinish).length,65)
 assert.equal(simple.filter(tomasFinish).length,65)
 for(const [i,b] of map.buildings.entries()){
   const finish=tomasFinish(b)
   if(!finish)continue
   assert.equal(tomasFinish(buildings[i]),finish)
   const f=fronts.get(buildings[i])
   if(f)for(const e of Object.values(f))assert.equal(e.tint,finish.body)
 }
 for(const i of [21980,21982,21716,20071,22632]){
   const data=recipe([buildings[i]],0,0,height,()=>0,fronts)
   const b=data.group[0]
   assert.equal(b.hotel,tomasFinish(buildings[i]))
   if(suspended(buildings[i]))assert.ok(b.foot===b.base&&b.overhang)
   else assert.ok(shell(data).shops&&details(data).length>0)
   assert.ok(skyline(data).tops)
 }
})

test('Las esquinas de los puestos y las mesas quedan en la acera, fuera del tráfico y las plazas',()=>{
 const lanes=map.roads.filter(r=>!['track','path','footway'].includes(r.kind)
    &&r.p.some(([x,z])=>z<40&&z> -552&&x> -1104&&x< -860)).flatMap(r=>r.p.slice(1).map((b,i)=>[r,r.p[i],b]))
 const built=buildingIndex([...map.buildings,...stalls,...obstacles.filter(x=>!x.tomas)])
 const solid=buildingIndex([...map.buildings,...stalls,...obstacles.filter(o=>o.tomas!=='table')])
 const check=(name,p,w,d,atTable=false)=>{
   for(const [x,z] of [p,...footprint(p,w,d)]){
     assert.ok(!built(x,z,.021),name)
     if(atTable)assert.ok(!solid(x,z,.018),name)
     for(const [r,a,b] of lanes)assert.ok(segment(x,z,a,b).d>r.w/2+.15,name+' · '+r.id)
   }
 }
 assert.equal(tomas.dining.length,35)
 assert.equal(tomas.guests.length,142)
 assert.equal(tomas.shades.length,1)
 assert.equal(tomas.props.length,59)
 for(const {q,venue,origin} of tomas.dining){
   assert.ok(dist(q,origin)<.001,venue)
   check(venue,q,1.04,2.067,true)
 }
 for(const {kind,p,w,d} of tomas.props)check(kind,p,w,d)
 for(const {name,x,z} of tomas.shades)check('Sombrilla',offset(sites[name],x,z),.14,.14)
})

function follow(s,point){
 let i=0
 for(;i<512&&dist(s.foot,point)>.057;i++){
   s.angle=yaw(s.foot,point)
   s.tick(1/60,{up:true,pace:3})
 }
 assert.ok(i<512,'Bloqueo en '+s.foot+' hacia '+point)
}
test('Se puede entrar y salir a pie entre los dos bancos de mesas y bajo las pérgolas',()=>{
 for(const s of [game,alternate])for(const [id,[key]] of Object.entries(tomasDoors)){
   if(!['cafe','mamma','tasca','jose','crema','carne','taj','reserva','pons'].includes(key))continue
   const dest=trips.find(t=>t.id==='local-'+id)
   jump(s,dest)
   follow(s,at(key,0,3.717))
   follow(s,at(key,0,.817))
   follow(s,at(key,0,3.717))
 }
 for(const s of [game,alternate]){
   jump(s,trips.find(t=>t.id==='local-mogano'))
   follow(s,at('mogano',-.527,4.418))
   follow(s,at('mogano',-.527,8.314))
   follow(s,at('mogano',-.527,3.737))
 }
})

test('Los rótulos propios y los elementos de la acera tienen dimensiones positivas',()=>{
 const labels=new Set(),paving=new Surface()
 const local=(p,shape,c,x,z,y,w,h,d,...rot)=>{
   assert.ok(shape&&c&&[...p,x,z,y,w,h,d,...rot].every(Number.isFinite))
   assert.ok(Math.min(w,h,d)>0)
 }
 const letter=(text,p,y,w,h)=>{assert.ok([...p,y,w,h].every(Number.isFinite));labels.add(text)}
 tomasView({plan:tomas,paving,height,local,letter,plants:{Seto:box,Flor:box},glass:box,pine(){},palm(){}})
 assert.equal(tomasRoofs.length,8)
 for(const name of ['José María','Los Jijonencos','MOGANO','Cervecería','EL CHARQUITO','Marhhe','Cafetería Pons'])assert.ok(labels.has(name),name)
})
