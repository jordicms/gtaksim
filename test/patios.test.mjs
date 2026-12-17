import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Scene} from 'three'
import {Batch} from '../src/art.js'
import {buildingIndex,dist,move,yaw,nearRoad} from '../src/geo.js'
import {poolIndex} from '../src/pools.js'
import {patioRows,terracedPlots} from '../src/patioRows.js'
import {gardenScreen,patioView} from '../src/patioView.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe,details,STRIDE,shell,skyline} from '../src/blocks.js'
import {survey,inlandPlan} from '../src/survey.js'
import {jump,trips,tripGroups} from '../src/trips.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {streetColor,streetModel} from '../src/vehicles.js'
import data from '../data/benicassim.json' with {type:'json'}

const map={...data,street:survey(data)},alt={...data,inland:inlandPlan(data)}
const {height,patios,obstacles}=map.street
const {buildings,fronts,surveyed}=cityBlocks(map)
const waters=poolIndex(map),walls=buildingIndex(buildings)
const measure=b=>recipe([b],0,0,height,()=>0,fronts)
const stop=id=>trips.find(t=>t.id===id)

test('Las tres hileras conservan cada huella y también el tejado al pasar a la malla de vuelo',()=>{
 assert.deepEqual(patioRows.map(row=>row.homes.length),[14,16,12])
 assert.equal(patios.plots.length,42)
 assert.equal(alt.inland.patios.plots.length,42)
 const owners=new Set(patios.plots.map(t=>t.index))
 let pitched=0,balconies=0,panels=0
 for(const [b,cover] of fronts.covers){
   const spec=measure(b),block=spec.group[0],near=shell(spec),far=skyline(spec).tops
   assert.equal(block.p,b.p)
   assert.equal(block.h,b.h)
   assert.equal(block.cover,cover)
   assert.ok(!surveyed.has(b))
   assert.equal(block.home.tint,cover.body)
   const top=block.base+b.h
   for(const [a,d,c,e,rise,solar] of cover.ridges||[]){
     assert.equal(new Set([a,d,c,e]).size,4)
     assert.ok(owners.has(buildings.indexOf(b)))
     const x=(b.p[a][0]+b.p[d][0])*.5,z=(b.p[a][1]+b.p[d][1])*.5
     const ridge=({position:p})=>p.some((u,j)=>j%3===0&&Math.hypot(u-x,p[j+1]-top-rise,p[j+2]-z)<.001)
     assert.ok(ridge(near.tops)&&ridge(far))
     pitched++
     if(solar)panels++
   }
   for(const [j,f] of Object.entries(block.fronts)){
     assert.ok(!f.stores&&f.plate==null)
     if(f.module.loggia==null)continue
     assert.ok(f.module.blocked&&f.module.patio==='delibes')
     const a=b.p[j],end=b.p[(+j+1)%b.p.length],len=dist(a,end)
     const dx=f.side*(end[0]-a[0])/len,dz=f.side*(end[1]-a[1])/len
     const x=(f.module.loggia+.041)*len/f.bays-len*.5
     const u=(a[0]+end[0])/2+x*dx-dz*1.04,v=(a[1]+end[1])/2+x*dz+dx*1.04
     const returnWall=({position:p})=>p.some((q,i)=>i%3===0&&Math.hypot(u-q,v-p[i+2])<.001)
     assert.ok(returnWall(near.tops)&&returnWall(far))
     balconies++
   }
   for(const packet of [near.tops,near.town,far])assert.ok(packet.position.every(Number.isFinite))
   const parts=details(spec)
   assert.ok(parts.every(Number.isFinite))
   for(let j=0;j<parts.length;j+=STRIDE)assert.ok(parts[j+5]>0&&parts[j+6]>0&&parts[j+7]>0)
 }
 assert.deepEqual([pitched,balconies,panels],[42,12,6])
})

test('Un cambio del Catastro solo retira los patios cuya dirección ya no coincide',()=>{
 const buildings=map.buildings.slice(),i=patioRows[0].homes[3][0]
 buildings[i]={...buildings[i],levels:1}
 const plan=terracedPlots({...map,buildings})
 assert.equal(plan.plots.length,28)
 assert.ok(plan.plots.every(t=>t.site!=='cremaller'))
 assert.equal(terracedPlots({...map,roads:[]}).plots.length,0)
})

test('Hay acera continua delante de las cancelas y las tapias no atraviesan vasos ni porches',()=>{
 const hit=buildingIndex(obstacles),other=buildingIndex(obstacles.filter(q=>!q.patio))
 for(const t of patios.plots){
   const {w,gate,width,point,index,dividers,drive}=t
   assert.ok(Math.abs(gate)+width*.5+.17<w*.5,index)
   assert.ok(hit(...point(gate,0),.02),index)
   const {d,r}=nearRoad(map.roads,t.x,t.z,q=>!q.walk)
   assert.equal(r.id,patioRows.find(row=>row.site===t.site).road)
   assert.ok(d-r.w*.5>1.41,index)
   const clear=(u,v,r)=>{
     const p=point(u,v)
     assert.ok(!waters(...p,r)&&!walls(...p,r)&&!other(...p,r),[index,u,v].join('/'))
   }
   for(let u=-w*.5;u<=w*.5;u+=.18){
     clear(u,0,.203)
     assert.ok(!hit(...point(u,.986),.473))
   }
   for(const {u,d} of dividers)for(let v=0;v<=d;v+=.092)clear(u,-v,.147)
   for(let v=-.521;v>=-drive;v-=.123)for(const x of [-.405,-.202,0,.202,.405])clear(gate+x*width,v,.082)
 }
})

test('Las celosías se perforan una sola vez y cada sector comparte el relieve del ladrillo',t=>{
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){}})})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const scene=new Scene(),normal=new Set(),tiles=new Set()
 const props={Seto:new BoxGeometry()}
 const forest={add:(x,y,z,h)=>{assert.ok(h>0&&Number.isFinite(y));assert.ok(!waters(x,z,.58)&&!walls(x,z,.58))}}
 for(const {site} of patioRows){
   const root=new Scene(),b=new Batch(root,1e8),detail=new Batch(root,90)
   const plots=patios.plots.filter(t=>t.site===site)
   patioView(plots,root,scene,b,detail,props,height,waters,walls,forest)
   const screen=gardenScreen(site)
   assert.equal(gardenScreen(site),screen)
   tiles.add(screen)
   assert.ok(screen.attributes.position.count>36)
   assert.ok(root.children.some(m=>m.name==='Patios · cierres'))
   for(const m of root.children){
     if(m.material.normalMap)normal.add(m.material.normalMap)
     for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
   }
   for(const batch of [b,detail])for(const {items} of batch.list.values())for(const [m] of items){
     assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
   }
 }
 assert.equal(tiles.size,3)
 assert.equal(normal.size,1)
})

test('Los nuevos puntos de llegada dejan espacio para aparcar, caminar y elegir un coche',()=>{
 const views=tripGroups.Casas.slice(tripGroups.Casas.indexOf('las-casas-de-cremaller'),tripGroups.Casas.indexOf('frente-a-los-balcones')+1)
 assert.equal(views.length,21)
 for(const data of [map,alt]){
   const s=simulation(data)
   for(const id of views){
     const t=stop(id)
     jump(s,t)
     assert.ok(s.safe(t.point,1.35)&&dist(s.car,t.point)<.015,id)
     assert.ok(s.walkable(s.foot,.46)&&s.walkable(move(s.foot,s.angle,.16),.32),id)
     if(id==='un-coche-en-sarasate'||id==='frente-a-los-balcones'){
       const ride=s.rides()[0]
       assert.equal(ride.target.patio,id==='un-coche-en-sarasate'?'sarasate':'delibes')
       assert.ok(Math.abs(yaw(s.foot,ride.p)-s.angle)<.001)
     }
   }
 }
})

test('Los diez coches junto a los descampados salen sin daños con los dos motores de físicas',async()=>{
 const api=await initialize(),s=simulation(map)
 const cars=s.parked.filter(t=>t.patio)
 assert.equal(cars.length,10)
 assert.equal(new Set(cars.map(t=>streetModel(t).id)).size,3)
 assert.ok(new Set(cars.map(streetColor)).size>=4)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const [i,car] of cars.entries()){
     jump(s,stop(car.patio==='sarasate'?'los-toldos-de-sarasate':'las-parejas-de-delibes'))
     s.goldRun=true
     const v=s.parked.filter(t=>t.patio)[i],start=v.p
     s.foot=move(v.p,v.a,0,1.56)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42)&&s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.vehicle,streetModel(v))
     assert.ok(!s.parked.includes(v))
     for(let j=0;j<485&&dist(start,s.car)<5.14;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,'Daños en '+car.patio+' '+i)
     assert.ok(dist(s.car,move(start,v.a,5.14))<.39)
   }
   assert.equal(s.physics.selected,rapier)
 }
})
