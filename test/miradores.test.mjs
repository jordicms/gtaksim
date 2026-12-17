import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BoxGeometry,Scene} from 'three'
import {Batch,Surface} from '../src/art.js'
import {seatedAt} from '../src/evening.js'
import {dist,move,yaw,nearRoad,buildingIndex} from '../src/geo.js'
import {footprint} from '../src/ratlla.js'
import {inns,bruno,refugi} from '../src/bancales.js'
import {steps,patio,innPoint} from '../src/miradores.js'
import {miradorView} from '../src/miradoresView.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe,skyline,shell} from '../src/blocks.js'
import {jump,trips,tripGroups} from '../src/trips.js'
import {footHeight} from '../src/paseo.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {streetColor,streetModel} from '../src/vehicles.js'
import {initialize} from '../src/rapier.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{miradores:plan}}=map.street
const alternate={...map,street:null,inland:inlandPlan(map)}
const ids=['desierto-de-las-palmas','bruno','el-refugio']
const stop=id=>trips.find(t=>t.id===id)
const at=(x,z)=>innPoint(refugi,x,z).slice(0,2)

test('El GPS aparca en el vial de cada restaurante y las vistas de montaña quedan libres',()=>{
 const views=tripGroups.Montaña.slice(tripGroups.Montaña.indexOf('la-cancela-del-desert'),
   tripGroups.Montaña.indexOf('el-refugio-desde-el-aparcamiento')+1)
 assert.equal(views.length,23)
 for(const [j,id] of ids.entries()){
   const t=stop('local-'+id)
   assert.ok(dist(t.shop.p,inns[j])<.01)
   assert.equal(nearRoad(map.roads,...t.point).r.id,[318128063,443045712,23997153][j])
   assert.ok(!t.shop.court&&!t.shop.tables)
 }
 for(const m of [map,alternate]){
   const s=simulation(m)
   for(const id of [...views,...ids.map(id=>'local-'+id)]){
     jump(s,stop(id))
     assert.ok(s.safe(s.car,1.35),id)
     assert.ok(s.walkable(s.foot,.46)&&s.walkable(move(s.foot,s.angle,.16),.32),id)
   }
 }
})

test('El patio de Bruno queda por debajo de la carretera y las sillas se apoyan a la misma cota que cada mesa',()=>{
 const h=(x,z)=>height(...innPoint(bruno,x,z))
 assert.ok(h(6.7,27.28)-h(0,3.54)>2.47)
 assert.equal(h(7,7),h(-9,6.51))
 assert.equal(h(9,-27.5),h(-6,-18.11))
 assert.equal(plan.items.filter(i=>i.type==='seat').length,29)
 for(const id of ids)assert.ok(plan.guests.some(w=>w.venue===id&&seatedAt(w,14)))
 for(const w of plan.guests){
   assert.equal(seatedAt(w,2),false)
   assert.ok(Math.abs(height(...w.origin)-height(...w.p))<.01)
   assert.ok(Math.abs(w.sitting-plan.pavement(...w.p)-.47)<.001)
 }
 const blocks=buildingIndex(map.buildings)
 for(const {p,type,w,d} of plan.items)for(const a of footprint(p,w,d)){
   assert.equal(!!blocks(...a,.001),false,type)
   const {r,d:gap}=nearRoad(map.roads,...a)
   if(!r.walk)assert.ok(gap>=r.w/2,type+' en '+r.id)
 }
})

test('Desde el paso de peatones se puede subir a las mesas, llegar al frontón y volver por la cancela',()=>{
 for(const data of [map,alternate]){
   const floor=data.street?.pavement||footHeight(data,height)
   for(let i=0;i<steps.n;i++){
     const p=at(steps.x,patio.front-(i+.5)*steps.run)
     assert.ok(Math.abs(floor(p)-(i+1)*patio.top/steps.n)<.001)
     assert.ok(Math.abs(height(...p)-height(...at(0,2)))<.009)
   }
   const s=simulation(data)
   jump(s,stop('local-el-refugio'))
   s.goldRun=true
   for(const [x,z,h] of [[steps.x,7.64,0],[steps.x,3.66,patio.top],[.13,3.66,patio.top],
      [.13,1.27,patio.top],[.13,3.66,patio.top],[steps.x,3.66,patio.top],[steps.x,8.35,0],[2.12,16.49,0]]){
     const q=at(x,z)
     s.angle=yaw(s.foot,q)
     for(let j=0;j<320&&dist(s.foot,q)>.089;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.12,[x,z]+' desde '+s.foot)
     assert.equal(floor(s.foot),h)
   }
 }
})

test('Los tejados y las placas solares se conservan también a distancia',()=>{
 const {buildings,fronts}=cityBlocks(map)
 for(const i of [3477,3478,3485,3449,3452,3455,3376,3375]){
   const payload=recipe([buildings[i]],0,0,height,()=>40,fronts)
   const {base,h,hotel}=payload.group[0]
   const ridges=hotel.ridges||[hotel.gable]
   for(const render of [skyline,shell]){
     const data=render(payload),{position,uv}=data.tops
     assert.ok(position.every(Number.isFinite)&&uv.every(Number.isFinite))
     for(const ridge of ridges){
       const y=base+h+ridge[4]
       assert.ok(position.some((v,k)=>k%3===1&&Math.abs(v-y)<.001),i+' / '+y)
     }
   }
 }
})

test('Los coches de los tres aparcamientos salen hasta el carril con ambos motores',async()=>{
 const api=await initialize()
 const s=simulation(map)
 assert.equal(plan.bays.length,17)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const [k,count] of [6,5,6].entries())for(let i=0;i<count;i++){
     const id='local-'+ids[k]
     jump(s,stop(id))
     s.goldRun=true
     const cars=s.parked.filter(t=>t.mirador===ids[k])
     assert.equal(cars.length,count)
     assert.ok(new Set(cars.map(streetColor)).size>=3)
     assert.ok(new Set(cars.map(v=>streetModel(v).id)).size>=2)
     const v=cars[i],start=v.p
     s.foot=move(v.p,v.a,0,1.48)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42),'puerta '+i)
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.mirador===ids[k]).length,count-1)
     for(let j=0;j<485&&dist(start,s.car)<5.14;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,id+' daños en plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,move(start,v.a,5.14))<.39,id+' plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('Las terrazas comparten el relieve de piedra y los pilares de ladrillo se dibujan juntos',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Pino:stub,Olivo:stub,Cipres:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={getImageData:(x,z,w,h)=>({data:new Uint8Array(w*h*4)}),strokeText(){},save(){},restore(){},translate(){},rotate(){},lineTo(){},closePath(){},fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const asphalt=new Surface(),view={asphalt,batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 miradorView(view,plan)
 assert.equal(palms.length,2)
 assert.ok(palms.every(w=>w>0&&w<=1.1))
 assert.ok(lights.every(p=>p.slice(0,3).every(Number.isFinite)))
 const maps=scene.children.map(m=>m.material.normalMap).filter(Boolean)
 assert.equal(maps.length,4)
 assert.equal(new Set(maps).size,3)
 assert.ok(paving.p.every(Number.isFinite))
 for(const item of scene.children)for(const a of Object.values(item.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
})
