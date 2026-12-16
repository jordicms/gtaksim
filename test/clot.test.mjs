import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {Batch,Surface} from '../src/art.js'
import {survey} from '../src/survey.js'
import {clotPlan,gate,path,yard,stations} from '../src/clot.js'
import {clotView} from '../src/clotView.js'
import {offset,footprint} from '../src/ratlla.js'
import {seatedAt} from '../src/evening.js'
import {buildingIndex,collides,dist,segment,yaw} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {matchingTrips,tripGroups} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{clot}}=map.street
const solids=buildingIndex(map.buildings),fixtures=buildingIndex(map.street.obstacles)
const {buildings,fronts}=cityBlocks(map)
const of=type=>clot.items.filter(o=>o.type===type)
const at=(...args)=>offset(...args).slice(0,2)

test('El Clot conserva una entrada por el jardín y las tres tiendas tienen dirección y puerta propias',()=>{
 const rows=[['Santa Rita Ermita','santa-rita',772,2],['BP Montecasim I','montecasim-i',21994,0],
   ['BP Montecasim II','montecasim-ii',3605,1],['Repsol','repsol',13875,1]]
 for(const [name,id,bi,i] of rows){
   const rec=catalog.find(t=>t.id===id)
   assert.equal(matchingTrips(tripGroups.Todos,name)[0],'local-'+id)
   assert.deepEqual(rec.wall.slice(0,2),[bi,i])
   const [main]=fronts.get(buildings[bi])[i].stores.filter(f=>!f.corner)
   assert.equal(main.id,id)
   assert.ok(main.elevation>=0)
   assert.ok(clot.reserved(...rec.walk))
 }
 assert.ok(!fronts.get(buildings[22494])?.[1]?.stores)
 assert.equal(fronts.get(buildings[772])[2].way,689505088)
 for(const i of [771,772,773,865]){
   assert.equal(buildings[i].levels,2)
   assert.equal(buildings[i].p,map.buildings[i].p)
 }
})

test('Un único contorno corta la tienda de Montecasim y libera la vía de servicio en la física y en el dibujo',()=>{
 const kiosk=buildings[21994],roof=map.buildings[21994]
 const p=at(stations[0].p,0,-3.35)
 assert.ok(collides(roof.p,...p,.05))
 assert.ok(!collides(kiosk.p,...p,1.3)&&!solids(...p,1.3))
 const q=at(stations[0].p,0,-8)
 assert.ok(collides(kiosk.p,...q,.05)&&solids(...q,.05))
 assert.ok(dist(...kiosk.p.slice(0,2))<19&&dist(...roof.p.slice(0,2))>47)
 assert.equal(of('island').length,6)
 for(const st of stations){
   for(const x of st.bays){
     const u=at(st.p,x,0)
     assert.ok(of('island').some(q=>dist(q.p,u)<.001))
     assert.ok(fixtures(...u,.19))
     const h=height(...u),base=height(...st.p)
     assert.ok(base+5.06-h>4.4)
     assert.ok(Math.abs(height(...at(st.p,x,-3.35))-height(...at(st.p,x,2.77)))<.125)
   }
 }
})

test('Los muretes, surtidores, veladores y apoyos dejan libres las vías, los portales y los demás muebles',()=>{
 assert.equal(clotPlan({roads:[]},[]),undefined)
 const roads=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-780&&x>-1190&&(z<-420&&z>-614||z>840&&z<1000)))
 const previous=[]
 for(const {p,type,w,d} of clot.items){
   const poly=footprint(p,w,d)
   const sample=poly.flatMap((v,k)=>[v,v.map((x,j)=>.5*(x+poly[(k+1)%4][j]))]).concat([p.slice(0,2)])
   for(const a of sample){
     assert.ok(!solids(...a,.001),type+' y edificio')
     for(const q of previous)assert.ok(!collides(q,...a,.001),type+' y mobiliario')
   }
   for(const a of poly)for(const r of roads)for(let j=1;j<r.p.length;j++)
     assert.ok(segment(...a,r.p[j-1],r.p[j]).d>laneWidth(r)/2+.149,type+' y '+r.id)
   previous.push(poly)
 }
})

test('Se puede llegar desde la acera hasta Santa Rita con las mesas ocupadas',()=>{
 const s=simulation(map)
 s.free()
 const trail=[at(gate,0,3.54),...path.slice(0,-1).map(a=>at(yard,...a)),at(yard,0,.62)]
 s.foot=trail[0]
 for(const q of trail.slice(1)){
   s.angle=yaw(s.foot,q)
   for(let j=0;j<185&&dist(s.foot,q)>.09;j++)s.tick(1/60,{up:true,run:true})
   assert.ok(dist(s.foot,q)<.1,'paso hasta '+q+' desde '+s.foot)
 }
 assert.equal(of('well').length,1)
 assert.equal(of('table').length,16)
 assert.ok(!s.walkable(of('well')[0].p.slice(0,2)))
 for(const t of [14,21]){
   const guests=s.clotGuests.filter(q=>seatedAt(q,t))
   assert.ok(guests.length>10)
   for(const q of guests){
     assert.equal(q.venue,'santa-rita')
     assert.ok(of('table').some(t=>dist(t.p,q.table)<.001))
     assert.ok(Math.abs(dist(q.p,q.table)-.706)<.001)
   }
 }
 assert.equal(s.clotGuests.filter(q=>seatedAt(q,5)).length,0)
})

test('Ambos carriles admiten el coche en los dos sentidos bajo las tres marquesinas con física clásica y Rapier',async()=>{
 const api=await initialize()
 for(const useRapier of [false,true]){
   const s=simulation(map)
   if(useRapier)await s.physics.select(async()=>api)
   for(const k of [-1,1])for(const st of stations)for(const d of [-3.35,2.77]){
     const {p,id,apron}=st
     const x0=apron[k===1?0:1]+1.54*k,x1=apron[k===1?1:0]-1.54*k
     const at=x=>offset(p,x,d).slice(0,2)
     const start=at(x0),finish=at(x1),len=dist(start,finish)
     s.free()
     s.travel(s.net.snap(start,true,true))
     s.goldRun=true;s.car=start;s.speed=11;s.angle=yaw(start,finish)
     let previous=height(...start)
     for(let j=0;j<390&&dist(start,s.car)<len;j++){
       s.tick(1/60,{up:s.speed<11})
       const y=height(...s.car)
       assert.ok(Math.abs(y-previous)<.026,id+' desnivel '+(y-previous))
       previous=y
     }
     assert.equal(s.damage,0,id+' carril '+d+' sentido '+k)
     assert.ok(dist(s.car,finish)<.28,id+' destino '+d+' '+k+' '+dist(s.car,finish))
   }
   assert.equal(s.physics.selected,useRapier)
 }
})

test('Las seis isletas y el jardín comparten rótulos y la piedra conserva el relieve',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[]
 const stub=new BoxGeometry(),props={Banco:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={fillRect(){},beginPath(){},ellipse(){},fillText(){},fill(){},translate(){},rotate(){},save(){},restore(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 clotView({batch,scene,props,plants:{Seto:stub},outcrop:stub,height,stamp:stub,paving,paint,strip,lights},clot.items)
 assert.ok(paint.p.length&&paint.p.every(Number.isFinite))
 assert.ok(lights.length>=22)
 assert.equal(scene.children.length,2)
 const [signs,stone]=scene.children
 assert.equal(stone.material.map.image.width,stone.material.normalMap.image.width)
 assert.equal(stone.material.normalMap.colorSpace,'')
 for(const obj of [signs,stone]){
   const {position,uv}=obj.geometry.attributes
   assert.ok(position.array.every(Number.isFinite)&&uv.array.every(Number.isFinite))
 }
 assert.ok(signs.geometry.attributes.uv.array.every(x=>x>=0&&x<=1))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
   const [x,y,z]=m.elements.slice(12)
   assert.ok(x> -1150&&x< -786&&(z>867&&z<967||z> -576&&z< -452))
   assert.ok(Math.abs(height(x,z)-y)<13)
 }
})
