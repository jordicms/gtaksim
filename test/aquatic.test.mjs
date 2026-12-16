import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {Batch,Surface} from '../src/art.js'
import {survey} from '../src/survey.js'
import {aquaticPlan,poolDoor,cafeDoor,sportsDoor,playArea} from '../src/aquatic.js'
import {aquaticView} from '../src/aquaticView.js'
import {brickwork} from '../src/brickwork.js'
import {offset,footprint} from '../src/ratlla.js'
import {seatedAt} from '../src/evening.js'
import {buildingIndex,collides,dist,move,segment,yaw} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {tripIndex,matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{aquatic},sports}=map.street
const solids=buildingIndex(map.buildings),fixtures=buildingIndex(map.street.obstacles)
const {buildings,fronts}=cityBlocks(map)
const of=type=>aquatic.items.filter(o=>o.type===type)
const at=(...args)=>offset(...args).slice(0,2)

test('El café y la piscina comparten el 41 y tienen dos puertas perpendiculares, sin duplicar la cafetería',()=>{
 const rows=[['Piscina Municipal','piscina-municipal',21068,7],['El bar de la Piscina','cafeteria-piscina',21068,12],
   ['Polideportivo Municipal','pabellon-municipal',21066,3],['Lavamac','lavamac-benicassim',20456,10]]
 for(const [name,id,bi,i] of rows){
   const rec=catalog.find(t=>t.id===id)
   assert.equal(matchingTrips(tripGroups.Todos,name)[0],'local-'+id)
   assert.deepEqual(rec.wall.slice(0,2),[bi,i])
   const [main]=fronts.get(buildings[bi])[i].stores.filter(f=>!f.corner)
   assert.equal(main.id,id)
   assert.ok(main.elevation>=0)
   assert.ok(aquatic.reserved(...rec.walk))
 }
 assert.ok(Math.abs(Math.cos(cafeDoor[2]-poolDoor[2]))<.02)
 assert.equal(matchingTrips(tripGroups.Todos,'Picadilly Coffee')[0],'local-cafeteria-piscina')
 assert.equal(trips[tripIndex('?vista=local-picadilly-coffee')].id,'local-cafeteria-piscina')
 assert.ok(!catalog.some(t=>t.id==='picadilly-coffee'))
})

test('Cuatro pilares sostienen el porche del 43, con paso por el centro y las dos alas',()=>{
 const roof=map.buildings[21067].p
 for(const x of [-6.4,0,6.4]){
   const p=at(sportsDoor,x,2.4)
   assert.ok(collides(roof,...p,.01))
   assert.ok(!solids(...p,.42)&&!fixtures(...p,.42))
 }
 assert.equal(of('column').length,4)
 for(const {p} of of('column'))assert.ok(fixtures(p[0],p[1],.05))
 assert.ok(solids(...at(sportsDoor,0,-1),.01))
})

test('Las cinco pistas de pádel conservan sus propios cristales, red, acceso y nivel junto a la de tenis',()=>{
 const courts=sports.courts.filter(c=>c.municipal)
 assert.equal(courts.length,5)
 assert.equal(courts.filter(c=>c.w<7).length,2)
 for(const {way,sport,p,w,l} of courts){
   const pieces=sports.fixtures.filter(f=>f.owner===way)
   assert.equal(sport,'padel')
   assert.equal(pieces.filter(f=>f.kind==='net').length,1)
   assert.equal(pieces.filter(f=>f.kind==='screen').length,6)
   const ys=footprint(p,w,l).map(q=>height(...q))
   assert.ok(Math.max(...ys)-Math.min(...ys)<.12)
   for(const k of [-1,1])assert.ok(!fixtures(...at(p,k*(w-.35)/2,0),.42),way)
   assert.ok(fixtures(p[0],p[1],.01))
 }
})

test('El arbolado, los bancos, las mesas y el parque dejan libres las calzadas y los edificios',()=>{
 assert.equal(aquaticPlan({roads:[]},[],[]),undefined)
 const roads=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-560&&x>-800&&z<-6&&z>-110))
 const previous=[]
 for(const {p,type,w,d} of aquatic.items){
   const poly=footprint(p,w,d)
   const samples=poly.flatMap((v,k)=>[v,v.map((x,j)=>.5*(x+poly[(k+1)%4][j]))]).concat([p.slice(0,2)])
   for(const a of samples){
     assert.ok(!solids(...a,.001),type+' y edificio')
     for(const q of previous){
       if(q.type===type&&(type==='hedge'||type==='picket'))continue
       assert.ok(!collides(q.poly,...a,.001),type+' y '+q.type)
     }
     for(const r of roads)for(let j=1;j<r.p.length;j++)
       assert.ok(segment(...a,r.p[j-1],r.p[j]).d>laneWidth(r)/2+.149,type+' y '+r.id)
   }
   previous.push({poly,type})
 }
})

test('Se puede llegar a pie al café, piscina, porche, parque y paso entre las naves con las mesas ocupadas',()=>{
 const s=simulation(map)
 s.free()
 s.time=805
 const trails=[
   [[-651.38,-83.12],[-651.15,-76.41],[-655.144,-74.98]],
   [[-651.38,-83.12],[-651.45,-77.233],[-648.31,-76.46],at(cafeDoor,0,.636)],
   [[-726.87,-85.91],at(sportsDoor,0,6.12),at(sportsDoor,0,.791)],
   [[-633.18,-82.74],[-633.13,-77.51],[-632.071,-71.05],[-628.21,-69.84],[-620.199,-69.811],at(playArea,-10.65,1.154),at(playArea,-8.56,1.154)],
   [[-681.36,-83],[-680.7,-74.5],[-678.3,-44.7]]]
 for(const trail of trails){
   s.foot=trail[0]
   for(const q of trail.slice(1)){
     s.angle=yaw(s.foot,q)
     for(let j=0;j<320&&dist(s.foot,q)>.09;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.1,'paso hasta '+q+' desde '+s.foot)
   }
 }
 assert.equal(of('table').length,8)
 assert.equal(of('swing').length,1)
 assert.equal(s.poolGuests.length,24)
 for(const t of [14,20]){
   const guests=s.poolGuests.filter(q=>seatedAt(q,t))
   assert.ok(guests.length>=10)
   for(const q of guests){
     assert.equal(q.venue,'cafeteria-piscina')
     assert.ok(of('table').some(t=>dist(t.p,q.table)<.001))
     assert.ok(Math.abs(dist(q.p,q.table)-.573)<.001)
   }
 }
 assert.equal(s.poolGuests.filter(q=>seatedAt(q,5)).length,0)
})

test('Los cinco coches de la lavandería pueden salir de su plaza sin chocar con el propio, también en Rapier',async()=>{
 const api=await initialize()
 const s=simulation(map)
 const stop=trips.find(t=>t.id==='local-lavamac-benicassim')
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(let i=0;i<5;i++){
     jump(s,stop)
     s.goldRun=true
     const cars=s.parked.filter(t=>t.elies)
     assert.equal(cars.length,5)
     const v=cars[i],u=v.a<0?-1:1,start=v.p
     s.foot=move(v.p,v.a,3.019*u)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42))
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.elies).length,4)
     const finish=move(start,v.a,6.34*u)
     for(let j=0;j<320&&dist(start,s.car)<6.31;j++)s.tick(1/60,u>0?{up:s.speed<4}:{down:s.speed>-4})
     assert.equal(s.damage,0)
     assert.ok(dist(s.car,finish)<.1,'plaza '+i)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('Rótulos en una hoja y revestimientos de dos edificios con un mismo par de texturas de ladrillo',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Banco:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const view={batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 aquaticView(view,aquatic.items)
 assert.equal(palms.length,2)
 assert.ok(palms.every(w=>w>0&&w<.6))
 assert.ok(lights.length>=14)
 assert.equal(scene.children.length,2)
 const [signs,brick]=scene.children
 assert.equal(signs.material.map.image.width,1024)
 assert.equal(signs.material.map.image.height,512)
 assert.equal(brick.material.normalMap.colorSpace,'')
 for(const obj of [signs,brick]){
   const {position,uv}=obj.geometry.attributes
   assert.ok(position.array.every(Number.isFinite)&&uv.array.every(Number.isFinite))
 }
 assert.ok(signs.geometry.attributes.uv.array.every(x=>x>=0&&x<=1))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
 const white=brickwork(view,poolDoor)
 white.at({p:poolDoor,y0:height(...poolDoor)})(0,0,1.4,6,2.8,.15)
 white.finish()
 const home=scene.children[2].material
 assert.equal(home.map,brick.material.map)
 assert.equal(home.normalMap,brick.material.normalMap)
 assert.notEqual(home.color.getHex(),brick.material.color.getHex())
})
