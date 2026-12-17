import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parqueView} from '../src/parqueView.js'
import {Scene,BoxGeometry} from 'three'
import {Surface,Batch} from '../src/art.js'
import {survey,inlandPlan} from '../src/survey.js'
import {parkPoint,parkBays} from '../src/parque.js'

import {streetColor,streetModel} from '../src/vehicles.js'
import {buildingIndex,dist,move,yaw,collides,nearRoad} from '../src/geo.js'
import {jobs,simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {poolGeometry,waveLift,waveBank} from '../src/pools.js'
import {pickAction} from '../src/touch.js'
import {seatedAt} from '../src/evening.js'
import {recipe,skyline,shell} from '../src/blocks.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{parque}}=map.street
const alternate={...map,street:null,inland:inlandPlan(map)}
const of=type=>parque.items.filter(o=>o.type===type)
const at=(x,z)=>parkPoint(x,z).slice(0,2)
const stop=id=>trips.find(t=>t.id===id)


test('Aquarama tiene un paso de seis carriles a pie y el GPS llega por el vial del aparcamiento',()=>{
 const id='aquarama'
 for(const term of ['Aquarama','parque acuático'])
   assert.equal(matchingTrips(tripGroups.Todos,term)[0],'local-'+id,term)
 const row=catalog.find(t=>t.id===id)
 assert.deepEqual(row.wall.slice(0,3),[15241,1,-1])
 assert.equal(nearRoad(map.roads,...row.point).r.id,26209638)
 assert.ok(dist(row.walk,at(4.59,14.32))<.021)
 assert.equal(row.court,undefined)
 const {buildings,fronts}=cityBlocks(map)
 assert.equal(buildings[15241].levels,1)
 assert.equal(fronts.get(buildings[15241])[1].curb,0)
 assert.equal(of('reader').length,7)
 for(const m of [map,alternate]){
   const s=simulation(m)
   assert.ok(dist(s.stops[7].p,row.point)<.015)
   s.travel(7)
   assert.ok(dist(s.car,row.point)<1.17&&s.safe(s.car,1.35))
   s.start(jobs.findIndex(t=>t.id==='ultimo-pase'))
   const ahead=s.route.find(p=>dist(p,s.car)>6)
   assert.ok(ahead&&dist(ahead,move(s.car,s.angle,dist(ahead,s.car)))<1.38)
   assert.ok(s.safe(move(s.car,s.angle,5),1.31))
   const solid=buildingIndex([...m.buildings,...(m.street||m.inland).obstacles])
   for(const [x,z] of [[0,-3.996],[-8,-2],[8,-2]])assert.ok(solid(...at(x,z),.08),[x,z])
   for(let j=0;j<6;j++){
     const x=(j-2.5)*1.697
     for(let z=9;z>=-15;z-=.13)assert.ok(!solid(...at(x,z),.43),[x,z])
     assert.ok(solid(...at(x,-4),.813))
   }
 }
})

test('El agua queda nivelada y las bajadas terminan dentro de las piscinas',()=>{
 const {slides,basins,lanes}=parque
 assert.equal(basins.length,9)
 assert.equal(lanes,map.pools[1809])
 for(const ring of basins)for(const p of ring)
   assert.ok(Math.abs(height(...p)-height(...ring[0]))<.01)
 assert.equal(slides.length,27)
 assert.equal(slides.filter(s=>s.id.startsWith('dunas')).length,6)
 const base=height(-988,1205)
 for(const {track,id,r} of slides){
   let length=0
   for(const [j,[x,z,y]] of track.entries()){
     assert.ok(base+y-r>height(x,z)+.13,id+' suelo '+j)
     if(!j)continue
     const prev=track[j-1]
     assert.ok(y<=prev[2]+.0001,id+' pendiente '+j)
     length+=Math.hypot(x-prev[0],z-prev[1],y-prev[2])
   }
   if(id==='wow')assert.ok(Math.abs(length-210)<1)
   if(['wow','salto'].includes(id))assert.ok(Math.abs(track[0][2]-r-30)<.09)
   if(id==='remolino'||id==='salida')continue
   const [x,z]=track.at(-1)
   assert.ok(basins.some(p=>collides(p,x,z,0)),id)
 }
})

test('Los bucles se cruzan a diferente altura y las patas no atraviesan otros tubos',()=>{
 const {slides,posts}=parque
 for(const [i,{id,r,track}] of slides.entries()){
   for(const [x,z,y] of track){
     for(const other of slides.slice(0,i)){
       const limit=r+other.r-.015
       for(const [u,v,h] of other.track)if(Math.abs(u-x)<limit)
         assert.ok((u-x)**2+(v-z)**2+(h-y)**2>=limit*limit,id+' / '+other.id)
     }
     for(const {p,end} of posts)if(y<end-.3)assert.ok(dist([x,z],p)>r+.12,id+' soporte '+p)
   }
 }
})

test('Los pinos y las palmeras dejan libres el agua y los toboganes',()=>{
 const solid=buildingIndex(map.buildings),base=height(-988,1205)
 assert.ok(of('pine').length>50)
 for(const {p,type,j} of [...of('pine'),...of('palm')]){
   const pine=type==='pine',r=pine?j*.43:1.8
   const top=height(p[0],p[1])+(pine?j*1.15:11)
   assert.ok(!solid(p[0],p[1],.32))
   for(const ring of parque.basins)assert.ok(!collides(ring,p[0],p[1],.32))
   for(const s of parque.slides)for(const point of s.track)
     if(base+point[2]-s.r<top)assert.ok(dist(point,p)>s.r+r,s.id+' / '+p)
 }
})

test('Las olas se atenúan en la orilla y solo levantan a los bañistas del vaso grande',()=>{
 const {wavePool,guests,basins}=parque
 assert.ok(basins.includes(wavePool))
 const swimmers=guests.filter(w=>w.type==='swimmer')
 assert.equal(swimmers.length,19)
 assert.equal(swimmers.filter(w=>w.bank>0).length,7)
 for(const w of swimmers){
   assert.ok(basins.some(r=>collides(r,...w.p,0)))
   const here=collides(wavePool,...w.p,0)
   assert.equal(w.bank,here?waveBank(w.p,wavePool):0)
   const lifts=[0,1,2,3].map(t=>waveLift(w.p,t,w.bank))
   if(here)assert.ok(Math.max(...lifts)-Math.min(...lifts)>.014)
   else assert.ok(lifts.every(y=>y===0))
 }
 const mesh=poolGeometry(basins,height,r=>parque.poolFloor(r,height),wavePool)
 let animated=0,flat=0
 for(let i=0;i<mesh.uv.length;i+=2){
   if(mesh.uv[i]===-1)flat++
   if(mesh.uv[i]!==-2)continue
   animated++
   const x=mesh.p[i*1.5],z=mesh.p[i*1.5+2],k=mesh.uv[i+1]
   assert.ok(k>=0&&k<=1)
   assert.equal(waveBank([x,z],wavePool),k)
 }
 assert.ok(animated>2200&&animated<9000&&flat>0)
 for(const p of wavePool)assert.equal(waveBank(p,wavePool),0)
})

test('Se puede hablar con un visitante en cada zona abierta del parque con un toque',()=>{
 const s=simulation(map)
 jump(s,stop('local-aquarama'))
 s.rhythm.h=13.25
 const guests=()=>s.extras.filter(w=>w.venue==='aquarama')
 const lines=new Set()
 for(const v of parque.visitors){
   assert.ok(s.walkable(v.p,.31),v.p.join())
   s.foot=v.p.slice()
   for(const a of [v.a,v.a+.78,v.a-.78,v.a+Math.PI]){
     const p=move(v.p,a,1.27)
     if(s.walkable(p,.37)){s.foot=p;break}
   }
   assert.ok(dist(v.p,s.foot)>1)
   s.neighbours()
   const w=guests().find(t=>t.p===v.p)
   assert.ok(w&&s.canHear(w))
   const hit=pickAction(s,128,240,p=>p===v.p?[128,240]:null)
   assert.equal(hit?.person,w)
   s.speaker=hit.person
   const line=s.talk()
   assert.match(line,/sol de la entrada|torre|Los Lagos|carril|sombrilla/)
   lines.add(line)
 }
 assert.equal(lines.size,5)
 for(const h of [6,22]){
   s.rhythm.h=h;s.neighbours()
   assert.equal(guests().length,0)
   assert.ok(parque.guests.every(w=>!seatedAt(w,h)))
 }
})

test('Los tejados mantienen la cumbrera en primer plano y en el horizonte',()=>{
 const {buildings,fronts}=cityBlocks(map)
 for(const i of [15237,15238,15239,15240,15242,15243,15244,15246,15247,15248,15249]){
   const payload=recipe([buildings[i]],0,0,height,()=>40,fronts)
   const {base,h,hotel}=payload.group[0]
   const ridges=hotel.ridges||[hotel.gable]
   for(const render of [skyline,shell]){
     const {position,uv}=render(payload).tops
     assert.ok(position.every(Number.isFinite)&&uv.every(Number.isFinite))
     for(const ridge of ridges){
       const y=base+h+ridge[4]
       assert.ok(position.some((v,k)=>k%3===1&&Math.abs(v-y)<.001),i+' / '+y)
     }
   }
 }
})

test('Los coches de Aquarama salen de ambos aparcamientos con las dos físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 assert.equal(parkBays.length,44)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const id of ['local-aquarama'])for(let i=0;i<17;i++){
     jump(s,stop(id))
     s.goldRun=true
     const cars=s.parked.filter(t=>t.parque)
     assert.equal(cars.length,17)
     assert.ok(new Set(cars.map(streetColor)).size>=3)
     assert.ok(new Set(cars.map(v=>streetModel(v).id)).size>=2)
     const v=cars[i],start=v.p
     s.foot=move(v.p,v.a,0,1.48)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42),'puerta '+i)
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.parque).length,16)
     for(let j=0;j<485&&dist(start,s.car)<6.81;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,id+' daños en plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,move(start,v.a,6.81))<.39,id+' plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('Las fachadas comparten normales y todos los toboganes se dibujan en una llamada',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Pino:stub,Olivo:stub,Cipres:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={strokeText(){},save(){},restore(){},translate(){},rotate(){},lineTo(){},closePath(){},fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const asphalt=new Surface(),view={asphalt,batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 parqueView(view,parque)
 assert.equal(palms.length,36)
 assert.ok(palms.every(w=>w>0&&w<=1))
 assert.ok(lights.every(p=>p.slice(0,3).every(Number.isFinite)))
 assert.equal(scene.children.filter(o=>o.material.normalMap).length,1)
 assert.ok(paving.p.every(Number.isFinite))
 const mesh=scene.children.find(o=>o.name==='Aquarama · toboganes')
 assert.ok(mesh&&mesh.geometry.index.count<220000)
 for(const item of scene.children)for(const a of Object.values(item.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 assert.ok(mesh.geometry.index.array.every(v=>v<mesh.geometry.attributes.position.count))
 mesh.geometry.computeBoundingBox()
 const {min,max}=mesh.geometry.boundingBox
 assert.ok(max.y-min.y>35&&max.y<32&&max.x-min.x>108)
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
})
