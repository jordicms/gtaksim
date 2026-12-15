import test from 'node:test'
import assert from 'node:assert/strict'
import map from '../data/benicassim.json' with {type:'json'}
import {buildingIndex,dist,segment,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {bayerSites as sites,bayerDoors,approachBayer,bayerRoofs} from '../src/bayer.js'
import {bayerView} from '../src/bayerView.js'
import {bayerFinish} from '../src/bayerFinish.js'
import {jump,trips,tripGroups,walkingPlace,tripIndex} from '../src/trips.js'
import {tripSearch} from '../src/tripSearch.js'
import {stalls,shopMap} from '../src/shopStands.js'
import {footprint,offset} from '../src/ratlla.js'
import {Surface,box} from '../src/art.js'
import {retailBlocks,catalog} from '../src/shops.js'
import {recipe,details,skyline,shell} from '../src/blocks.js'
import {suspended} from '../src/civic.js'

map.street=survey(map)
const {bayer,obstacles,height}=map.street
const game=simulation(map)
const alternate=simulation({...map,street:null,inland:inlandPlan(map)})
const at=(name,x,z)=>offset(sites[name],x,z).slice(0,2)

test('Las vistas de Bayer, La Pau y Els Dolors dejan sitio al coche y al peatón en las dos ediciones',()=>{
 const center=tripGroups.Centro
 const ids=center.slice(center.indexOf('arboles-del-paseo'),center.indexOf('ventanas-dolors')+1)
 assert.equal(ids.length,41)
 assert.equal(Object.keys(bayerDoors).length,51)
 for(const id of [...ids,...Object.keys(bayerDoors).map(key=>'local-'+key)]){
   const t=trips.find(q=>q.id===id)
   if(t.shop)assert.ok(dist(approachBayer(t.shop.id),t.walk)<.01,id)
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
 for(const [text,goal] of [['Dinamic','dinamic'],['Coworking Dynamic','dinamic'],['Dynamic','dinamic'],['Nou Café','nou-cafe'],
   ['Paquita Bayer','el-patio-de-la-masia'],['Pass4word','adrian-fernandez'],
   ['Paola Sánchez','natura'],['Català Tapa','denny-s-bar'],['Taina','viatges-taina'],['Denny','denny-s-bar']]){
   assert.equal(first(text),'local-'+goal,text)
 }
 for(const [old,id] of [['paquita-baier-59','el-patio-de-la-masia'],['pass4word','adrian-fernandez']]){
   assert.equal(tripIndex('?vista=local-'+old),tripIndex('?vista=local-'+id))
   assert.ok(!ids.includes('local-'+old))
 }
 assert.ok(search(ids,'Panadería Paquita').includes('local-paquita-secretari-chornet'))
 for(const id of ['paquita-secretari-chornet','pinturas-benicassim','viatges-taina']){
   const q=trips[tripIndex('?vista=local-'+id)]
   assert.match(q.detail,/Cerrado|Referencia histórica/)
   assert.ok(!bayer.dining.some(t=>t.venue===id))
 }
})

test('El paseo y Bayer comparten restaurante y La Pau recibe el retorno de El Mejillón',()=>{
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 const row=(i,j)=>fronts.get(buildings[i])[j].stores
 for(const [id,panel,front,corner] of [
   ['la-pimienta-rosa','pimienta-side',[21808,6],[21764,0]],
   ['el-mejillon','mejillon-side',[21197,1],[21197,0]]]){
   assert.equal(catalog.filter(t=>t.id===id).length,1)
   assert.ok(row(...front).some(t=>t.id===id&&!t.corner))
   assert.deepEqual(row(...corner).map(t=>[t.id,t.panel,t.corner]),[[id,panel,true]])
 }
 const side=row(21197,0)[0]
 assert.ok(Math.abs(side.left)<.001&&Math.abs(side.right-8.4)<.001)
 assert.equal(row(21365,13)[0].id,'la-guindilla')
 assert.equal(row(21365,16)[0].id,'clementina')
 assert.equal(row(21858,9).length,1)
 assert.equal(row(21858,9)[0].id,'el-patio-de-la-masia')
 assert.equal(row(21645,1)[0].id,'adrian-fernandez')
})

test('El color de las dos aceras se conserva al simplificar edificios y preparar las vistas lejanas',()=>{
 const simple=shopMap(map).buildings
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 assert.equal(map.buildings.filter(bayerFinish).length,64)
 assert.equal(simple.filter(bayerFinish).length,64)
 for(const [i,b] of map.buildings.entries()){
   const finish=bayerFinish(b)
   if(!finish)continue
   assert.equal(bayerFinish(buildings[i]),finish)
   const f=fronts.get(buildings[i])
   if(f)for(const e of Object.values(f))assert.equal(e.tint,finish.body)
 }
 for(const i of [21365,21368,21373,21417,21643,21865,21672,21197,20688]){
   const data=recipe([buildings[i]],0,0,height,()=>0,fronts)
   const b=data.group[0]
   assert.equal(b.hotel,bayerFinish(buildings[i]))
   if(suspended(buildings[i]))assert.ok(b.foot===b.base&&b.overhang)
   else assert.ok(shell(data).shops&&details(data).length>0)
   assert.ok(skyline(data).tops)
 }
})

test('Las esquinas de los puestos y las mesas quedan en la acera, fuera del tráfico y las plazas',()=>{
 const lanes=map.roads.filter(r=>!['track','path','footway'].includes(r.kind)
    &&r.p.some(([x,z])=>z<258&&z> -590&&x> -1204&&x< -780)).flatMap(r=>r.p.slice(1).map((b,i)=>[r,r.p[i],b]))
 const built=buildingIndex([...map.buildings,...stalls,...obstacles.filter(x=>!x.bayer)])
 const solid=buildingIndex([...map.buildings,...stalls,...obstacles.filter(o=>o.bayer!=='table')])
 const check=(name,p,w,d,atTable=false)=>{
   for(const [x,z] of [p,...footprint(p,w,d)]){
     assert.ok(!built(x,z,.021),name)
     if(atTable)assert.ok(!solid(x,z,.018),name)
     for(const [r,a,b] of lanes)assert.ok(segment(x,z,a,b).d>r.w/2+.15,name+' · '+r.id)
   }
 }
 assert.equal(bayer.dining.length,56)
 assert.equal(bayer.guests.length,229)
 assert.equal(bayer.shades.length,0)
 assert.equal(bayer.props.length,117)
 for(const {q,venue,origin,width,high,y} of bayer.dining){
   assert.ok(dist(q,origin)<.001,venue)
   assert.equal(width,high?.496:1.04)
   check(venue,q,width,2.067,true)
   const guests=bayer.guests.filter(w=>dist(w.table,q)<.001)
   assert.ok(guests.length>0&&guests.every(w=>w.venue===venue&&Math.abs(w.sitting-y-(high?.767:.51))<.001))
   for(const g of guests)assert.ok(Math.abs(dist(g.p,q)-.747)<.001&&!solid(...g.p,.178))
 }
 for(const {kind,p,w,d} of bayer.props)check(kind,p,w,d)
 for(const {name,x,z} of bayer.shades)check('Sombrilla',offset(sites[name],x,z),.14,.14)
})

function follow(s,point){
 let i=0
 for(;i<512&&dist(s.foot,point)>.057;i++){
   s.angle=yaw(s.foot,point)
   s.tick(1/60,{up:true,pace:3})
 }
 assert.ok(i<512,'Bloqueo en '+s.foot+' hacia '+point)
}
test('El portal 9B colinda con el café y las dos puertas siguen accesibles desde la plaza',()=>{
 const shop=id=>catalog.find(t=>t.id===id)
 const studio=shop('dinamic'),cafe=shop('nou-cafe')
 assert.equal(studio.address,'Bad Salzdetfurth, 9B')
 assert.equal(cafe.address,'Bad Salzdetfurth, 11')
 assert.equal(catalog.filter(o=>o.id==='dinamic').length,1)
 const {buildings}=shopMap(map)
 const ends=({wall:[b,i]})=>buildings[b].p.slice(i,i+2)
 assert.deepEqual(ends(studio)[0],ends(cafe)[1])
 assert.equal(bayer.dining.filter(d=>d.venue==='nou-cafe').length,3)
 for(const s of [game,alternate]){
   jump(s,trips[tripIndex('?vista=local-dinamic')])
   follow(s,at('dinamic',.284,.88))
   follow(s,at('dinamic',1,2.13))
   follow(s,at('nou',-3.72,2.055))
   follow(s,at('nou',-3.72,.794))
 }
})
test('La fila interior de soportes conserva el paso bajo los toldos de Pérez Bayer',()=>{
 for(const s of [game,alternate])for(const [key,x,start,end] of bayerRoofs){
   const id=Object.keys(bayerDoors).find(id=>bayerDoors[id][0]===key)
   jump(s,trips.find(t=>t.id==='local-'+id))
   const centre=key==='rebost'?-1.053:key==='alameda'?.373:x
   s.foot=at(key,centre,end+.405)
   assert.ok(s.walkable(s.foot,.239),key)
   follow(s,at(key,centre,start-.511))
   follow(s,at(key,centre+1.153,start-.511))
   follow(s,at(key,centre,start-.511))
   follow(s,at(key,centre,end+.405))
 }
})
test('Los rótulos propios, los murales y el mobiliario caben en la escena',()=>{
 const labels=new Set(),paving=new Surface(),sheets=[]
 const local=(p,shape,c,x,z,y,w,h,d,...rot)=>{
   assert.ok(shape&&c&&[...p,x,z,y,w,h,d,...rot].every(Number.isFinite))
   assert.ok(Math.min(w,h,d)>0)
 }
 const paintedWall=(draw,p,y,w,h,pixels)=>{
   assert.ok([...p,y,w,h,pixels].every(Number.isFinite)&&pixels>=768&&h>2&&w>6)
   const methods=['fillRect','beginPath','stroke','fill','closePath','lineTo','moveTo','arc','ellipse','save','restore','translate','scale','bezierCurveTo']
   let strokes=0
   function path(...args){assert.ok(args.every(Number.isFinite));strokes++}
   draw({...Object.fromEntries(methods.map(name=>[name,path])),fillText(text,...args){labels.add(text);path(...args)}},pixels,Math.round(pixels*h/w))
   assert.ok(strokes>120)
   sheets.push(pixels)
 }
 const letter=(text,p,y,w,h)=>{assert.ok([...p,y,w,h].every(Number.isFinite));labels.add(text)}
 bayerView({plan:bayer,paving,asphalt:paving,paint:paving,lights:[],height,local,letter,paintedWall,plants:{Seto:box,Flor:box},glass:box,pine(){},palm(){}})
 assert.equal(bayerRoofs.length,6)
 assert.deepEqual(sheets,[2048,768])
 for(const name of ['EL PATIO','ALSO','El Mejillón','la pimienta','rosa','S O L E A','BENI SPORT','VELVET','MESÓN  ARROCERÍA  ESTAFETA'])assert.ok(labels.has(name),name)
})

test('El aparcamiento deja libres los dos viales, los pasos a pie y las plazas señalizadas',()=>{
 const {bays,filled,rows}=bayer.parking
 const lanes=map.roads.filter(r=>r.p.some(([x,z])=>z<0&&z> -585&&x> -936&&x< -750))
   .flatMap(r=>r.p.slice(1).map((b,i)=>[r,r.p[i],b]))
 const built=buildingIndex([...map.buildings,...stalls,...obstacles.filter(x=>x.bayer!=='parking')])
 const blocks=obstacles.filter(x=>x.bayer==='parking')
 assert.deepEqual([bays.length,filled.length,rows.length],[227,84,23])
 assert.equal(blocks.length,filled.length)
 assert.equal(bays.filter(q=>q.accessible).length,5)
 for(const {q,key,level,accessible} of bays){
   const car=filled.find(v=>dist(v.p,q)<.001)
   const a=q.slice()
   if(!car&&level===4)a[2]+=Math.PI*.5
   if(accessible)assert.ok(!car)
   for(const [x,z] of [q,...footprint(a,1.91,4.52)]){
     assert.ok(!built(x,z,.04),key)
     for(const [r,u,v] of lanes)assert.ok(segment(x,z,u,v).d>r.w*.5+.15,key+' / '+r.id)
   }
 }
 for(const v of filled){
   assert.ok(map.street.parked.includes(v)&&game.blocked(...v.p,.2))
   assert.ok(!buildingIndex(blocks.filter(o=>!buildingIndex([o])(...v.p,.01)))(...v.p,.978))
   assert.ok(map.crossings.every(c=>dist(c,v.p)>4.35))
 }
})
