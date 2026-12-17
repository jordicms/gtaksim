import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {Surface,Batch} from '../src/art.js'
import {survey,inlandPlan} from '../src/survey.js'
import {kartLocal,kartPoint,kartWidth,circuit,circuitAt,pitLinks} from '../src/kartTrack.js'
import {kartBays,deckHeight,steps,stepHeight} from '../src/kart.js'
import {kartView} from '../src/kartView.js'
import {footHeight} from '../src/paseo.js'
import {seatedAt} from '../src/evening.js'
import {streetColor,streetModel} from '../src/vehicles.js'
import {footprint} from '../src/ratlla.js'
import {buildingIndex,collides,dist,move,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{kart}}=map.street
const alternate={...map,street:null,inland:inlandPlan(map)}
const of=type=>kart.items.filter(o=>o.type===type)
const at=(x,z)=>kartPoint(x,z).slice(0,2)
const stop=id=>trips.find(t=>t.id===id)

test('El enlace de Benikarts llega entre las palmeras y la placa queda en la carrerassa',()=>{
 for(const term of ['GoKarts','Karting Benikarts','café bar boxes'])
   assert.equal(matchingTrips(tripGroups.Todos,term)[0],'local-benikarts',term)
 const row=catalog.find(t=>t.id==='benikarts')
 assert.deepEqual(row.wall.slice(0,3),[3695,5,-1])
 assert.ok(dist(row.walk,at(13.45,12.97))<.021)
 assert.equal(row.court,undefined)
 const {buildings,fronts}=cityBlocks(map)
 assert.equal(fronts.get(buildings[3695])[5].way,23972583)
 assert.equal(fronts.get(buildings[3694])[1].way,23972583)
 assert.equal(of('palm').length,2)
 assert.equal(of('pit').length,2)
 assert.equal(of('lights').length,7)
 assert.ok(kart.yard)
 assert.equal(of('seat').length,6)
 assert.equal(of('patio').length,4)
 assert.ok(kart.guests.some(t=>seatedAt(t,13)&&t.sitting>deckHeight))
 assert.ok(!kart.guests.some(t=>seatedAt(t,15.7)))
})

test('Las dos escaleras enlazan con el mirador y el jugador puede volver a la calle',()=>{
 const route=[[14.75,7.27],[14.75,1.21],[26.17,1.21],[26.17,-7.51],[34.25,-7.51],
   [26.17,-7.51],[26.17,-14.545],[1.353,-14.545]]
 for(const m of [map,alternate]){
   const floor=m.street?.pavement||footHeight(m,height)
   for(const [x,z,,,n] of steps){
     assert.ok(Math.abs(floor(at(x,z))-n*stepHeight)<.001)
     assert.equal(height(...at(x,z)),height(...at(25,1)))
   }
   for(const [x,z] of route.slice(2))assert.equal(floor(at(x,z)),deckHeight)
   const s=simulation(m)
   jump(s,stop('local-benikarts'))
   s.goldRun=true
   for(const [x,z] of [...route,...route.slice(0,-1).reverse(),[14.75,16]]){
     const q=at(x,z)
     s.angle=yaw(s.foot,q)
     for(let j=0;j<534&&dist(s.foot,q)>.089;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.12,[x,z]+' desde '+kartLocal(...s.foot))
   }
   assert.equal(floor(s.foot),0)
 }
})

test('El asfalto completa el lazo y deja libres ambos bordes incluso en las horquillas',()=>{
 assert.ok(circuit.length>790&&circuit.length<800)
 assert.equal(pitLinks.length,5)
 assert.ok(dist(circuitAt(0).p,circuitAt(circuit.length).p)<1e-5)
 assert.ok(dist(circuitAt(-.1).p,circuitAt(.1).p)<.21)
 const obstacles=buildingIndex([...map.buildings,...map.street.obstacles])
 for(const {d,x,z} of circuit.pts){
   const {p,a}=circuitAt(d)
   assert.ok(dist(at(x,z),p)<.001)
   for(const side of [-1,0,1]){
     const lateral=side*(kartWidth/2-.055)
     const edge=circuitAt(d,lateral).p
     assert.ok(dist(move(p,a,0,lateral),edge)<1e-5)
     assert.ok(!obstacles(...edge,.11),'obstáculo en '+d+' m, lado '+side)
     assert.ok(kart.reserved(...edge))
   }
 }
 const walls=kart.items.map(t=>footprint(t.p,t.w,t.d))
 for(const {pts} of kart.barriers)for(const p of pts){
   assert.ok(!walls.some(r=>collides(r,...p,.319)))
   assert.ok(circuit.pts.every(q=>dist(p,at(q.x,q.z))>kartWidth/2+.319))
 }
})

test('Los catorce coches en espiga salen a la carrerassa con las dos físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 assert.equal(kartBays.length,33)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const id of ['local-benikarts','calle-carrerassa-del-mas-dels-frares'])for(let i=0;i<14;i++){
     jump(s,stop(id))
     s.goldRun=true
     const cars=s.parked.filter(t=>t.kart)
     assert.equal(cars.length,14)
     assert.equal(new Set(cars.map(streetColor)).size,7)
     assert.equal(new Set(cars.map(v=>streetModel(v).id)).size,3)
     const v=cars[i],start=v.p
     s.foot=move(v.p,v.a,0,1.48)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42),'puerta '+i)
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.kart).length,13)
     for(let j=0;j<485&&dist(start,s.car)<6.81;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,id+' daños en plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,move(start,v.a,6.81))<.39,id+' plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('Los pisos de ladrillo comparten normales y todas las letras y banderas caben en un atlas',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Pino:stub,Olivo:stub,Cipres:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={strokeText(){},save(){},restore(){},translate(){},rotate(){},lineTo(){},closePath(){},fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const asphalt=new Surface(),view={asphalt,batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 kartView(view,kart)
 assert.equal(palms.length,2)
 assert.ok(palms.every(w=>w>0&&w<=1))
 assert.ok(asphalt.p.length>10000&&asphalt.p.every(Number.isFinite))
 assert.ok(paint.p.length>10000&&paint.p.every(Number.isFinite))
 assert.ok(lights.every(p=>p.slice(0,3).every(Number.isFinite)))
 assert.equal(scene.children.filter(o=>o.material.normalMap).length,1)
 const signs=scene.children.find(o=>o.material.alphaTest===.47)
 assert.equal(signs.material.map.image.width,1024)
 assert.equal(signs.material.map.image.height,1024)
 assert.ok(paving.p.every(Number.isFinite))
 for(const obj of scene.children){
   const {position,uv}=obj.geometry.attributes
   assert.ok(position.array.every(Number.isFinite)&&uv.array.every(Number.isFinite))
 }
 assert.ok(signs.geometry.attributes.uv.array.every(x=>x>=0&&x<=1))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
})
