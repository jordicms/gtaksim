import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {Scene,PerspectiveCamera,Vector3} from 'three'
import {simulation,move} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {byId,fleet,preferences,paints,faults} from '../src/vehicles.js'
import {contacts,dent,overlap} from '../src/contact.js'
import {jump,trips} from '../src/trips.js'
import {levante} from '../src/levante.js'
import {litoral} from '../src/litoral.js'
import {playerCars} from '../src/roadCars.js'
const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map);parking(map.street)
const trip=(s,id)=>jump(s,trips.find(t=>t.id===id))
const advance=(s,t,k)=>{for(let i=0;i<t;i++)s.tick(1/60,k)}
test('El garaje recuerda una pintura por modelo y no altera los récords ni la misión',()=>{
 const pref=preferences({id:'cala',colors:{cala:5,gt:-1,pinar:'6'}})
 assert.deepEqual(pref,{id:'cala',colors:{cala:5,gt:0,serra:2,pinar:3}})
 assert.equal(preferences({id:'constructor',colors:null}).id,'gt')
 const s=simulation(map,()=>{},{0:62},pref)
 const {goal,car}=s
 assert.equal(s.vehicle.name,'Cala')
 for(const v of fleet){
   assert.equal(s.equip(v.id,6),'')
   assert.equal(s.goal,goal);assert.equal(s.car,car)
   assert.equal(s.vehicle,v);assert.equal(s.garage.colors[v.id],6)
 }
 assert.deepEqual(s.records,{0:62})
 assert.ok(s.equip('falso'));assert.ok(s.equip('gt',8))
 assert.equal(s.vehicle,byId('pinar'))
 trip(s,'impactos')
 assert.equal(s.vehicle.name,'Levante GT');assert.ok(s.equip('cala'))
 trip(s,'horquilla')
 assert.equal(s.vehicle.name,'Pinar')
 assert.equal(s.garage.colors.pinar,6)
})
test('No se cambia a distancia, con el coche en marcha o sin espacio',()=>{
 const s=simulation(map)
 s.speed=8;assert.ok(s.equip('cala'));s.speed=0
 s.toggle();assert.ok(s.foot);assert.equal(s.equip('cala'),'')
 s.foot=move(s.car,s.parkAngle,7);assert.ok(s.equip('gt'))
 s.rescue()
 s.traffic=[{p:move(s.car,s.angle,4.4),seed:.3,a:s.angle,v:0}]
 assert.ok(s.equip('pinar'));assert.equal(s.vehicle.id,'cala')
})
test('Se aplican las masas y dimensiones del modelo activo a la colisión',()=>{
 for(const vehicle of fleet){
   const [length,,mass]=vehicle.size
   const other={p:[0,-length-2.05],seed:.3,a:0,v:5}
   const s={vehicle,car:[0,0],angle:0,speed:14,crash:0,traffic:[other],parked:[]}
   contacts(s,()=>true)
   assert.ok(s.speed<14&&Math.abs(s.speed-other.v)<1e-8)
   assert.ok(Math.abs((s.speed-14)*mass+(other.v-5)*1.14)<1e-8)
   assert.ok(!overlap(s.car,0,other,vehicle.size))
 }
})
test('Potencia, giro, frenada y marcha atrás varían según el modelo',()=>{
 const s=simulation(map)
 s.net.nearby=()=>[]
 for(const v of fleet){
   trip(s,'mohino')
   assert.equal(s.equip(v.id),'')
   advance(s,60,{up:true})
   assert.ok(Math.abs(s.speed-v.power)<.001)
   const a=s.angle
   advance(s,6,{up:true,right:true})
   assert.ok(s.angle>a)
   advance(s,42,{brake:true});assert.equal(s.speed,0)
   advance(s,8,{down:true});assert.ok(s.speed<0)
   s.rescue();assert.equal(s.vehicle,v)
   s.toggle();assert.ok(s.foot);s.toggle();assert.ok(!s.foot)
 }
})
test('Avería de motor y dirección, con reparación sin cambiar el modelo',()=>{
 const s=simulation(map)
 s.net.nearby=()=>[]
 trip(s,'mohino');s.equip('serra')
 dent(s,30,0,1);assert.deepEqual(faults(s),{loss:0,pull:0})
 dent(s,30,0,-1);dent(s,30,-1,0)
 const a=s.angle
 advance(s,60,{up:true})
 assert.ok(s.speed>0&&s.speed<5&&s.angle<a)
 assert.equal(s.detached,23)
 assert.ok(s.furniture.scraps.every(o=>o.model==='serra'))
 s.rescue();assert.deepEqual(faults(s),{loss:0,pull:0})
 assert.equal(s.vehicle.id,'serra');assert.equal(s.detached,0)
 advance(s,60,{up:true});assert.ok(s.speed>8)
})
test('Las cuatro carrocerías apoyan las ruedas y admiten cabina, luces, daños y reparación',async()=>{
 const bytes=name=>new Uint8Array(read('assets/'+name+'.glb')).buffer
 const models=await litoral(bytes('Litoral'))
 const garage=playerCars(await levante(bytes('Levante-GT')),models)
 const s=simulation(map),camera=new PerspectiveCamera(),scene=new Scene()
 scene.add(garage.root);s.net.nearby=()=>[]
 for(const v of fleet){
   trip(s,'mohino')
   assert.equal(s.equip(v.id,3),'')
   const c=garage.select(s)
   assert.equal(garage.cars.filter(c=>c.root.visible).length,1)
   assert.equal(c.paint.color.getHexString(),paints[3][1].slice(1))
   c.place([3,5],.17,(x,z)=>3+.04*x-.13*z)
   garage.root.updateMatrixWorld(true)
   for(const id of ['FL','FR','RL','RR']){
     const hub=c.root.getObjectByName('Suspension_'+id)
     const radius=v.id==='gt'?.351:models.part(v.name+'IF').offset.y
     const p=new Vector3(0,-radius,0).applyMatrix4(hub.matrixWorld)
     assert.ok(Math.abs(p.y-(3+.04*p.x-.13*p.z))<.005)
   }
   c.update(.016,{...s,speed:6,steer:.6},1,true)
   c.cockpit(camera,0,0)
   assert.ok(camera.getWorldDirection(new Vector3()).z<-.91)
   assert.ok(c.root.getObjectByName('Wheel_FL').rotation.x<0)
   assert.ok(c.root.getObjectByName('Steer_FL').rotation.y<0)
   const rear=c.body.getObjectByProperty('isMesh',true)
   assert.ok(rear)
   for(const [x,z] of [[0,1],[0,-1],[1,0],[-1,0]])dent(s,32,x,z)
   s.tick(1/60);c.update(.016,s,0,false);c.fragments(scene,s,map.street.height)
   assert.equal(s.detached,31)
   for(const part of v.fittings){
     const piece=scene.children.find(o=>o.visible&&o.name===part.name)
     assert.ok(piece?.children.length,v.name+' '+part.name)
   }
   s.rescue();c.update(.016,s,1,false);c.fragments(scene,s,map.street.height)
   assert.equal(scene.children.filter(o=>o.visible).length,1)
 }
})
