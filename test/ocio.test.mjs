import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {Surface,Batch} from '../src/art.js'
import {survey} from '../src/survey.js'
import {bolera,fraresBays} from '../src/ocio.js'
import {chalets} from '../src/fraresHomes.js'
import {ocioView} from '../src/ocioView.js'
import {poolGeometry} from '../src/pools.js'
import {seatedAt} from '../src/evening.js'
import {streetColor,streetModel} from '../src/vehicles.js'
import {recipe,details,shell,skyline,STRIDE} from '../src/blocks.js'
import {offset,footprint} from '../src/ratlla.js'
import {buildingIndex,collides,dist,move,segment,yaw} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{ocio}}=map.street
const {buildings,fronts}=cityBlocks(map)
const solids=buildingIndex(buildings)
const of=type=>ocio.items.filter(o=>o.type===type)
const at=(x,z)=>offset(bolera,x,z).slice(0,2)

const stop=id=>trips.find(t=>t.id==='local-'+id)
const venues=['kristal-bolera','el-barko']

test('Frares conserva dos destinos distintos y las casas se encuentran por el número catastral',()=>{
 for(const [name,id] of [
   ['Bolera Kristal','local-kristal-bolera'],['El Barko','local-el-barko'],
   ['chalés Frares','los-cuatro-chales'],['Frares 9','las-casas-del-nueve'],
   ['Forn Garcia','local-forn-garcia'],['Gorilla Box','local-gorilla-box-benicassim'],
   ['Mas dels Frares','local-mas-dels-frares']
 ])assert.equal(matchingTrips(tripGroups.Todos,name)[0],id,name)
 for(const [j,id] of venues.entries()){
   const shop=catalog.find(t=>t.id===id)
   const [bi,i]=shop.wall
   assert.deepEqual([bi,i],j?[22800,0]:[16851,4])
   const f=fronts.get(buildings[bi])[i]
   assert.equal(f.way,224867479)
   assert.equal(f.curb,0)
   assert.equal(f.stores.filter(t=>!t.corner&&t.id===id).length,1)
   assert.deepEqual(stop(id).walk,shop.walk)
 }
 assert.ok(dist(...venues.map(id=>stop(id).walk))>14)
})

test('Cuatro chalés comparten aleros y librillos sencillos o dobles sin abrir huecos sobre el seto',()=>{
 const layouts=[[2,2],[2,1],[1,2],[0,0,1,2]]
 const homes=chalets.map(([bi])=>buildings[bi])
 const spec=recipe(homes,0,0,height,()=>0,fronts)
 for(const [j,[bi,i]] of chalets.entries()){
   const block=spec.group[j],front=block.fronts[i],{module}=front
   assert.equal(module.type,'frares')
   assert.equal(block.levels,2)
   assert.equal(block.home.tint,front.tint)
   assert.deepEqual(module.leaves,layouts[j])
   const wall=buildings[bi].p,span=dist(wall[i],wall[(i+1)%wall.length])/module.bays
   assert.ok(span>=2.59&&span<2.69)
   const base=block.base,near=shell({...spec,group:[block]}).town
   assert.ok(near.uv.every(u=>u>=0&&u<=1))
   // Inspect the street side of the skyline. The unpainted half
   // of the long wall only has plaster and eaves, never extra glazing.
   const far=skyline({...spec,group:[block]}).tops
   assert.ok(far.position.every(Number.isFinite))
   const panes=[]
   for(let k=0;k<far.position.length;k+=18){
     const u=far.position[k],y=far.position[k+1],v=far.position[k+2]
     if(segment(u,v,wall[i],wall[i+1]).d<.2&&y>base+3.68&&y<base+5.25&&far.uv[k/3*2+2]===0)panes.push(u)
   }
   assert.equal(panes.length,4)
   if(bi===17019)assert.ok(panes.every(x=>x< -317.95))
 }
 const strips=details(spec)
 assert.ok(strips.length>300*STRIDE&&strips.every(Number.isFinite))
 for(let i=0;i<strips.length;i+=STRIDE)assert.ok(strips[i+5]>0&&strips[i+6]>0&&strips[i+7]>0)
})

test('El agua queda horizontal entre la baldosa y el borde y no se puede cruzar a pie',()=>{
 const s=simulation(map)
 s.free()
 const pool=ocio.pool
 assert.equal(pool.length,26)
 const y=height(...pool[0])
 assert.ok(pool.every(p=>Math.abs(height(...p)-y)<1e-6))
 assert.equal(ocio.poolFloor(map.pools[0],height),undefined)
 const geometry=poolGeometry([pool],(x,z)=>height(x,z)-.23,p=>ocio.poolFloor(p,height))
 const water=geometry.p.filter((v,i)=>i%3===1&&geometry.uv[(i-1)/3*2]===-1)
 assert.ok(water.length&&water.every(v=>Math.abs(v-y-.074)<1e-6))
 assert.ok(Math.max(...geometry.p.filter((v,i)=>i%3===1))>water[0]+.08)
 assert.equal(s.walkable(at(29,-12),.42),false)
 assert.ok(s.walkable(at(24.1,-13),.42))
 assert.equal(of('canopy').length,3)
 assert.equal(of('lounger').length,8)
})

test('Las mesas y tumbonas dejan paso y los comensales se sientan solo al abrir la terraza',()=>{
 const s=simulation(map)
 s.free()
 assert.equal(of('table').length,24)
 assert.equal(of('parasol').length,5)
 assert.equal(s.ocioGuests.filter(q=>seatedAt(q,20.5)).length,42)
 assert.equal(s.ocioGuests.filter(q=>seatedAt(q,16)).length,0)
 assert.equal(s.ocioGuests.filter(q=>seatedAt(q,0)).length,0)
 for(const q of s.ocioGuests){
   assert.equal(q.venue,'el-barko')
   assert.ok(of('table').some(t=>dist(q.table,t.p)<.001))
   assert.ok(Math.abs(dist(q.table,q.p)-.595)<1e-6)
   assert.ok(!solids(...q.p,.18))
 }
 const roads=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-724&&x>-896&&z<956&&z>721))
 const previous=[],joint=new Set(['service','slide','rail','sign','reeds','gate'])
 for(const {p,type,w,d} of ocio.items){
   const poly=footprint(p,w,d)
   const samples=[p.slice(0,2)]
   for(const [j,a] of poly.entries()){
     const b=poly[(j+1)%poly.length],n=Math.max(2,Math.ceil(dist(a,b)/.45))
     for(let k=0;k<n;k++)samples.push(a.map((x,i)=>x+(b[i]-x)*k/n))
   }
   for(const a of samples){
     assert.ok(!solids(...a,.001),type+' y edificio')
     for(const q of previous){
       if(joint.has(type)&&joint.has(q.type))continue
       assert.ok(!collides(q.poly,...a,.001),type+' y '+q.type)
     }
     for(const r of roads)for(let j=1;j<r.p.length;j++)
       assert.ok(segment(...a,r.p[j-1],r.p[j]).d>laneWidth(r)/2+.149,type+' y '+r.id)
   }
   previous.push({poly,type})
 }
})

test('El pasillo de setos lleva al vestíbulo, la carta y el borde de la piscina',()=>{
 const s=simulation(map)
 s.free()
 s.time=805;s.goldRun=true
 const trails=[
   [at(0,32),at(0,.775)],
   [at(0,31),at(0,8),at(2.78,8),at(2.78,3.88),at(3.47,3.88),at(3.47,1.71),at(15.15,1.71),at(15.15,-2.05)],
   // Round the shallow end instead of cutting through the water.
   [at(15.15,-2.05),at(19.91,-2.05),at(19.91,-13),at(24.23,-13),at(24.23,-21)],
   [[-352,1035],[-311,1035]]
 ]
 for(const trail of trails){
   s.foot=trail[0]
   for(const q of trail.slice(1)){
     s.angle=yaw(s.foot,q)
     for(let j=0;j<1015&&dist(s.foot,q)>.09;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.1,'paso hasta '+q+' desde '+s.foot)
   }
 }
})

test('Siete coches de tres modelos salen del aparcamiento desde ambos viajes con las dos físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 assert.equal(fraresBays.length,15)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const id of venues)for(let i=0;i<7;i++){
     jump(s,stop(id))
     s.goldRun=true
     const cars=s.parked.filter(t=>t.ocio)
     assert.equal(cars.length,7)
     assert.equal(new Set(cars.map(streetColor)).size,7)
     assert.equal(new Set(cars.map(v=>streetModel(v).id)).size,3)
     const v=cars[i],start=v.p
     s.foot=move(v.p,v.a,0,1.48)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42),'puerta '+i)
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.ocio).length,6)
     for(let j=0;j<485&&dist(start,s.car)<7.96;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,id+' daños en plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,move(start,v.a,7.96))<.39,id+' plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('Los chalés y la bolera comparten teja con normales y un atlas para cuatro rótulos',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Banco:stub,Papelera:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={save(){},restore(){},translate(){},rotate(){},lineTo(){},closePath(){},fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const view={batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 ocioView(view,ocio.items)
 assert.equal(palms.length,7)
 assert.ok(palms.every(w=>w>0&&w<=1))
 assert.equal(lights.filter(p=>p[4]==='globe').length,21)
 assert.ok(lights.every(p=>p.slice(0,3).every(Number.isFinite)))
 assert.equal(scene.children.filter(o=>o.material.normalMap).length,2)
 const signs=scene.children.find(o=>o.material.alphaTest===.48)
 assert.equal(signs.material.map.image.width,1024)
 assert.equal(signs.material.map.image.height,512)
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
