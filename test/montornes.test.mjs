import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {BoxGeometry,Scene} from 'three'
import {Batch,Surface} from '../src/art.js'
import {seatedAt} from '../src/evening.js'
import {dist,move,yaw,nearRoad,buildingIndex} from '../src/geo.js'
import {footprint} from '../src/ratlla.js'
import {club,clubGround,poolGround,ebre} from '../src/bancales.js'
import {stair,ramp,landingHeight,veranda,twins} from '../src/montornes.js'
import {innPoint} from '../src/patioPlan.js'
import {montornesView} from '../src/montornesView.js'
import {patioMaterials} from '../src/patioFloors.js'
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
const {height,town:{montornes:plan}}=map.street
const alternate={...map,street:null,inland:inlandPlan(map)}
const ids=['club-montornes','masia-rodriguez']
const stop=id=>trips.find(t=>t.id===id)
const at=(x,z,origin=club)=>innPoint(origin,x,z).slice(0,2)
const close=(a,b)=>assert.ok(Math.abs(a-b)<.001,a+' / '+b)

test('Las vistas de las pistas y los chalés se alcanzan desde las dos calles de Montornés',()=>{
 for(const [i,id] of ids.entries()){
   const t=stop('local-'+id),group=i?tripGroups.Casas:tripGroups.Montaña
   assert.equal(nearRoad(map.roads,...t.point).r.id,[24271365,24270833][i])
   assert.ok(!t.shop.court&&!t.shop.tables)
   assert.ok(plan.reserved(...t.shop.p))
   const views=trips.filter(q=>q.walk&&q.point&&dist(q.point,t.point)<.1)
   assert.equal(views.length,i?8:19)
   for(const v of views)if(v!==t)assert.ok(group.includes(v.id))
   for(const m of [map,alternate]){
     const s=simulation(m)
     for(const v of views){
       jump(s,v)
       assert.ok(s.safe(s.car,1.35),v.id)
       assert.ok(s.walkable(s.foot,.46)&&s.walkable(move(s.foot,s.angle,.16),.32),v.id)
     }
   }
 }
})

test('La escalera del porche y la rampa de los buzones alcanzan la misma cota sobre la piscina',()=>{
 const top=clubGround+landingHeight
 close(height(...at(0,-2)),clubGround)
 close(height(...at(31.676,-22.16)),poolGround)
 for(const data of [map,alternate]){
   const floor=data.street?.pavement||footHeight(data,height)
   const level=p=>floor(p)+height(...p)
   for(let i=0;i<stair.n;i++)
     close(floor(at(stair.x,stair.front-(i+.5)*stair.run)),(i+1)*landingHeight/stair.n)
   for(let i=1;i<=16;i++)close(floor(at(ramp.x,ramp.start+(ramp.end-ramp.start)*i/16)),landingHeight*i/16)
   const s=simulation(data)
   jump(s,stop('local-club-montornes'))
   s.goldRun=true
   for(const [x,z,o,h=top] of [[ramp.x,-13.75],[ramp.x,-2.62,club,clubGround],[stair.x,-2.62,club,clubGround],
     [stair.x,-9.084],[7.56,-9.084],[2.671,-1.06,veranda],[2.671,-18.54,veranda]]){
     const q=at(x,z,o)
     s.angle=yaw(s.foot,q)
     for(let j=0;j<320&&dist(s.foot,q)>.089;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.12,[x,z]+' desde '+s.foot)
     close(level(s.foot),h)
   }
 }
 assert.equal(plan.items.filter(i=>i.type==='seat').length,6)
 assert.equal(plan.guests.length,8)
 for(const w of plan.guests){
   assert.ok(seatedAt(w,14)&&!seatedAt(w,2))
   close(w.sitting+height(...w.origin),top+.47)
   close(plan.pavement(...w.p)+height(...w.p),top)
 }
})

test('El vallado deja libres la calzada, las cinco pistas y las parcelas edificadas',()=>{
 const fields=map.street.sports
 assert.deepEqual(fields.courts.filter(c=>c.montornes).map(c=>c.sport).sort(),['basketball','padel','pelota','tennis','tennis'])
 const blocks=buildingIndex(map.buildings)
 for(const {p,type,w,d} of plan.items)for(const a of footprint(p,w,d)){
   assert.equal(!!blocks(...a,.001),false,type)
   assert.ok(!fields.reserved(...a,.16),type)
   const {r,d:gap}=nearRoad(map.roads,...a)
   if(!r.walk)assert.ok(gap>=r.w/2,type+' en '+r.id)
 }
})

test('El club tiene dos alturas hacia Ample y las dos casas gemelas conservan sus propios solares',()=>{
 const {buildings,fronts}=cityBlocks(map)
 const packet=i=>recipe([buildings[i]],0,0,height,()=>40,fronts)
 const body=i=>packet(i).group[0]
 close(body(4790).base,poolGround)
 close(body(4788).base,clubGround+landingHeight)
 assert.ok(Math.abs(body(4788).base+body(4788).h-body(4790).base-body(4790).h)<.06)
 for(const [i,[x,z,n]] of twins.entries()){
   const own=body([5364,5367][i])
   assert.ok(plan.items.some(t=>t.type==='gate'&&t.j===n))
   assert.ok(own.p.some(p=>dist(p,at(x,z,ebre))<.61))
   close(own.base,height(...ebre.slice(0,2)))
   assert.deepEqual(own.hotel,body(5364).hotel)
 }
 assert.notEqual(body(5364).p,body(5367).p)
 assert.notEqual(body(5313).hotel.body,body(5364).hotel.body)
 for(const i of [4512,4787,4790,5312,5313]){
   const payload=packet(i),block=payload.group[0]
   assert.ok(block.hotel.hip||block.hotel.ridges)
   for(const render of [skyline,shell]){
     const {position,uv}=render(payload).tops
     assert.ok(position.every(Number.isFinite)&&uv.every(Number.isFinite))
     assert.ok(position.some((v,k)=>k%3===1&&v>block.base+block.h+.59))
   }
 }
})

test('Se puede coger y mover cada coche del club y de Riu Ebre con ambos motores',async()=>{
 const api=await initialize()
 const s=simulation(map)
 assert.equal(plan.bays.length,11)
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(const [k,count] of [7,4].entries())for(let i=0;i<count;i++){
     const id='local-'+ids[k]
     jump(s,stop(id))
     s.goldRun=true
     const cars=s.parked.filter(t=>t.montornes===ids[k])
     assert.equal(cars.length,count)
     assert.ok(new Set(cars.map(streetColor)).size>=3)
     assert.ok(new Set(cars.map(v=>streetModel(v).id)).size>=2)
     const v=cars[i],start=v.p
     s.foot=move(v.p,v.a,0,1.48)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42),'puerta '+i)
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.montornes===ids[k]).length,count-1)
     for(let j=0;j<485&&dist(start,s.car)<5.14;j++)s.tick(1/60,{up:s.speed<3.51})
     assert.equal(s.damage,0,id+' daños en plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,move(start,v.a,5.14))<.39,id+' plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('El suelo, la teja y el ladrillo conservan el relieve y la malla se agrupa en un solo objeto',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Pino:stub,Olivo:stub,Cipres:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={getImageData:(x,z,w,h)=>({data:new Uint8Array(w*h*4)}),strokeText(){},save(){},restore(){},translate(){},rotate(){},lineTo(){},closePath(){},fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const asphalt=new Surface(),view={asphalt,batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 const material=patioMaterials()
 montornesView(view,plan,material)
 for(const regular of [true,false])assert.ok(scene.children.some(m=>m.material===material(regular)))
 assert.equal(scene.children.filter(m=>m.material.alphaTest===.315).length,1)
 assert.equal(palms.length,11)
 assert.ok(palms.every(w=>w>0&&w<=1.1))
 assert.ok(lights.every(p=>p.slice(0,3).every(Number.isFinite)))
 const maps=scene.children.map(m=>m.material.normalMap).filter(Boolean)
 assert.equal(maps.length,4)
 assert.equal(new Set(maps).size,4)
 assert.ok(paving.p.every(Number.isFinite))
 for(const item of scene.children)for(const a of Object.values(item.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
})
