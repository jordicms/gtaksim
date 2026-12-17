import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {Surface,Batch} from '../src/art.js'
import {survey,inlandPlan} from '../src/survey.js'
import {salaPoint,flight,foot,terrace,salaBays} from '../src/sala.js'
import {salaView} from '../src/salaView.js'
import {pickAction} from '../src/touch.js'
import {footHeight} from '../src/paseo.js'
import {seatedAt} from '../src/evening.js'
import {streetColor,streetModel} from '../src/vehicles.js'
import {buildingIndex,dist,move,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{sala}}=map.street
const alternate={...map,street:null,inland:inlandPlan(map)}
const of=type=>sala.items.filter(o=>o.type===type)
const at=(x,z)=>salaPoint(x,z).slice(0,2)
const stop=id=>trips.find(t=>t.id===id)


test('Buddha y La Santa abren el mismo patio, con el mural sobre la barra y un acceso por cada lado',()=>{
 const id='buddha-benicassim'
 for(const term of ['La Santa','Buddha','Buddha Benicasim'])
   assert.equal(matchingTrips(tripGroups.Todos,term)[0],'local-'+id,term)
 const row=catalog.find(t=>t.id===id)
 assert.deepEqual(row.wall.slice(0,3),[15222,3,-1])
 assert.ok(dist(row.walk,at(-.22,12.41))<.021)
 assert.equal(row.court,undefined)
 const {buildings,fronts}=cityBlocks(map)
 assert.equal(fronts.get(buildings[15222])[3].gallery.length,1)
 assert.equal(fronts.get(buildings[15222])[3].curb,0)
 assert.equal(of('figure').length,1)
 const solid=buildingIndex([...map.buildings,...map.street.obstacles])
 for(const [x,z] of [[0,1.95],[5,24.51],[-17.85,19.77]])assert.ok(solid(...at(x,z),.08),[x,z])
 for(const [x,z] of [[0,24.51],[-17.85,16.79],[-19.48,16.79]])assert.ok(!solid(...at(x,z),.42),[x,z])
 assert.ok(solid(...of('figure')[0].p.slice(0,2),.2))
 for(const w of sala.dancers)assert.ok(!solid(...w.p,.33),w.p)
})

test('La escalera roja se sube y se baja desde los dos lados de la sala',()=>{
 const route=[[-1.72,14.24],[-9.01,14.24],[flight.x,14.24],[flight.x,10],[flight.x,2.911],[-5.48,2.911]]
 for(const m of [map,alternate]){
   const floor=m.street?.pavement||footHeight(m,height)
   for(let j=0;j<flight.n;j++){
     const p=at(flight.x,foot-(j+.5)*flight.run)
     assert.ok(Math.abs(floor(p)-(j+1)*terrace.top/flight.n)<.001)
     assert.ok(Math.abs(height(...p)-height(...at(-6,2)))<.009)
   }
   for(const [x,z] of route.slice(-2))assert.equal(floor(at(x,z)),terrace.top)
   const s=simulation(m)
   jump(s,stop('local-buddha-benicassim'))
   s.goldRun=true
   for(const [x,z] of [...route,...route.slice(0,-1).reverse(),[-.2,16.77],[0,26.21],[0,17.12],[-20.37,17.12]]){
     const q=at(x,z)
     s.angle=yaw(s.foot,q)
     for(let j=0;j<460&&dist(s.foot,q)>.089;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.12,[x,z]+' desde '+s.foot)
   }
   assert.equal(floor(s.foot),0)
 }
})

test('Los bailarines aparecen por la noche, hablan al tocar y dejan el patio al amanecer',()=>{
 const s=simulation(map)
 jump(s,stop('local-buddha-benicassim'))
 const guests=()=>s.extras.filter(w=>w.venue==='buddha-benicassim')
 for(const h of [22.5,.62]){
   s.rhythm.h=h;s.neighbours()
   assert.equal(guests().length,sala.dancers.length)
   assert.ok(sala.guests.some(w=>seatedAt(w,h)&&w.sitting>terrace.top))
   const person=guests().find(w=>dist(s.foot,w.p)<3.3)
   assert.ok(person)
   const hit=pickAction(s,128,240,p=>p===person.p?[128,240]:null)
   assert.equal(hit?.person,person)
   s.speaker=hit.person
   assert.match(s.talk(),/escalera roja|la plaza|palmera|karts/)
   s.foot=at(-6.34,2.78)
   assert.ok(!s.canHear(person))
   s.foot=stop('local-buddha-benicassim').walk.slice()
 }
 s.rhythm.h=11;s.neighbours()
 assert.equal(guests().length,0)
 assert.ok(sala.guests.every(w=>!seatedAt(w,11)))
 assert.ok(sala.dancers.every(w=>!w.home))
})

test('Los coches de las dos filas salen del aparcamiento de la sala con las dos físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 assert.equal(salaBays.length,12)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const id of ['local-buddha-benicassim','la-taquilla-del-patio'])for(let i=0;i<6;i++){
     jump(s,stop(id))
     s.goldRun=true
     const cars=s.parked.filter(t=>t.sala)
     assert.equal(cars.length,6)
     assert.ok(new Set(cars.map(streetColor)).size>=3)
     assert.ok(new Set(cars.map(v=>streetModel(v).id)).size>=2)
     const v=cars[i],start=v.p
     s.foot=move(v.p,v.a,0,1.48)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42),'puerta '+i)
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.sala).length,5)
     for(let j=0;j<485&&dist(start,s.car)<6.81;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,id+' daños en plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,move(start,v.a,6.81))<.39,id+' plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('La piedra comparte normales y la escultura tiene un solo cuerpo de malla',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Pino:stub,Olivo:stub,Cipres:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={strokeText(){},save(){},restore(){},translate(){},rotate(){},lineTo(){},closePath(){},fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const asphalt=new Surface(),view={asphalt,batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 salaView(view,sala)
 assert.equal(palms.length,7)
 assert.ok(palms.every(w=>w>0&&w<=1))
 assert.ok(lights.every(p=>p.slice(0,3).every(Number.isFinite)))
 assert.equal(scene.children.filter(o=>o.material.normalMap).length,1)
 assert.ok(paving.p.every(Number.isFinite))
 const mesh=scene.children.find(o=>o.material.metalness===.26)
 assert.ok(mesh&&mesh.geometry.index.count<50000)
 for(const a of Object.values(mesh.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 mesh.geometry.computeBoundingBox()
 const {min,max}=mesh.geometry.boundingBox
 assert.ok(max.y-min.y>6&&max.y<7&&max.x-min.x>5)
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
})
