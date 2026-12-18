import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {simulation} from '../src/sim.js'
import {jump,trips} from '../src/trips.js'
import {survey} from '../src/survey.js'
import {move,dist} from '../src/geo.js'
import {body,dent} from '../src/contact.js'
import {byId,streetColor,paints} from '../src/vehicles.js'
import {stick,pedals,fromSticks,sprintSpeed} from '../src/motion.js'
import {rides} from '../src/rides.js'
import {tapSequence,pickAction} from '../src/touch.js'
import {playerCars} from '../src/roadCars.js'
import {levante} from '../src/levante.js'
import {litoral} from '../src/litoral.js'
import map from '../data/benicassim.json' with {type:'json'}

map.street=survey(map)
const visit=(s,id)=>jump(s,trips.find(t=>t.id===id))
function inTown(){
 const s=simulation(map)
 visit(s,'desde-la-alameda')
 return s
}

test('Palancas con zona central, marcha de precisión y carrera sin ventaja en diagonal',()=>{
 assert.deepEqual(stick(.09,.08),{x:0,y:0,value:0})
 assert.equal(stick(.06,1).x,0)
 assert.equal(stick(-1,0).y,0)
 assert.equal(stick(0,20).y,1)
 assert.equal(stick(0,-1).y,-1)
 const d=stick(3,3)
 assert.ok(Math.abs(Math.hypot(d.x,d.y)-1)<1e-10)
 const s=inTown()
 const a=s.angle
 s.tick(1/60,fromSticks({},stick(.72,0),null,true))
 assert.ok(Math.abs(s.speed-4)<.001)
 assert.equal(s.facing,a+Math.PI/2)
 const moving=s.foot
 s.tick(1/60,fromSticks({},d,null,true))
 assert.ok(Math.abs(s.speed-sprintSpeed)<.001)
 assert.ok(dist(moving,s.foot)<=sprintSpeed/60+.0001)
 assert.equal(s.angle,a)
 s.tick(1/60,fromSticks({},null,stick(-1,0),true))
 assert.ok(s.angle<a)
 assert.equal(s.speed,0)
 s.tick(1/60,{up:true,run:true})
 assert.equal(s.speed,10.5)
 s.tick(1/60,{up:true,pace:3})
 assert.equal(s.speed,3)
})

test('Al volante el giro no resta acelerador y un toque lateral no hace avanzar',()=>{
 assert.deepEqual(pedals(.1,.2),{x:0,y:0,value:0})
 assert.equal(pedals(1,.2).y,0)
 assert.equal(pedals(1,.2).x,1)
 const corner=pedals(.9,.85)
 assert.equal(corner.y,1)
 assert.ok(corner.x>.8&&corner.x<1)
 assert.equal(pedals(0,-3).y,-1)
 assert.ok(pedals(.4,0).x<.4)
 const diagonal=stick(.9,.85)
 const driving=fromSticks({},diagonal,null,false,corner)
 assert.equal(driving.up,1)
 assert.equal(driving.right,corner.x)
 assert.equal(driving.stick,undefined)
 const onFoot=fromSticks({},diagonal,null,true,corner)
 assert.equal(onFoot.stick,diagonal)
 assert.ok(onFoot.up<1)
})

test('Un coche aparcado conserva su color y sus daños y el deportivo queda donde lo dejaste',()=>{
 const s=inTown(),car=s.car.slice(),garage=structuredClone(s.garage),number=s.parked.length
 const {target,model}=s.rides()[0],before=target.p.slice(),angle=target.a,color=streetColor(target)
 assert.equal(model.id,'cala')
 dent(s,9,-1,0);dent(target,7,0,-1)
 const {damage,panels}=s
 s.toggle()
 assert.ok(!s.foot)
 assert.equal(s.parked.length,number)
 assert.ok(!s.parked.includes(target))
 assert.deepEqual(s.car,before)
 assert.equal(s.angle,angle)
 assert.equal(s.damage,target.damage)
 assert.equal(s.borrowed.paint,color)
 assert.deepEqual(s.personal.p,car)
 assert.equal(s.personal.damage,damage)
 assert.equal(s.personal.panels,panels)
 assert.equal(body(s.personal),byId('gt').size)
 assert.ok(!s.safe(car))
 assert.ok(s.equip('cala',4))
 assert.deepEqual(s.garage,garage)
 for(let i=0;i<20;i++)s.tick(1/60,{up:true})
 assert.ok(dist(before,s.car)>.2)
 assert.equal(s.recoverCar(),false)
 for(let i=0;i<30;i++)s.tick(1/60,{brake:true})
 const left=s.car.slice()
 assert.ok(s.recoverCar())
 assert.equal(s.personal,null)
 assert.equal(s.borrowed,null)
 assert.deepEqual(s.car,car)
 assert.equal(s.damage,damage)
 assert.equal(s.panels,panels)
 const parked=s.parked.find(v=>v.left)
 assert.equal(parked.paint,color)
 assert.deepEqual(parked.p,left)
 assert.deepEqual(s.garage,garage)
})

test('Se puede dejar un coche de tráfico y volver caminando al propio sin duplicar coches',()=>{
 const s=inTown(),old=s.car.slice()
 const first=s.rides()[0]
 s.toggle()
 s.toggle()
 assert.ok(s.foot)
 const q=move(s.foot,s.angle,0,-1.89)
 const other={p:q,a:s.angle,seed:.92,v:.46,waiting:true}
 s.traffic.push(other)
 const color=streetColor(other)
 assert.ok(s.rides().some(t=>t.target===other))
 s.toggle(other)
 assert.equal(s.vehicle.id,'pinar')
 assert.equal(s.borrowed.paint,color)
 assert.equal(s.traffic.includes(other),false)
 assert.ok(s.parked.some(v=>v.model===first.model&&v.left))
 s.rescue()
 assert.equal(s.parked.filter(v=>v.own).length,1)
 assert.equal(s.borrowed.paint,color)
 s.foot=move(old,s.personal.a,0,1.58)
 s.toggle(s.personal)
 assert.equal(s.vehicle.id,'gt')
 assert.deepEqual(s.car,old)
 assert.equal(s.borrowed,null)
 assert.equal(s.parked.filter(v=>v.own).length,0)
 assert.equal(s.parked.filter(v=>v.paint===color).length,1)
 visit(s,'desde-la-alameda')
 assert.equal(s.parked.length,map.street.parked.length)
 assert.ok(!s.parked.some(v=>v.left))
})

test('La selección ignora muros, coches en marcha, coches asistidos y blancos de ensayo',()=>{
 const s=inTown()
 assert.deepEqual(rides(s,()=>false).choices(),[])
 const v=s.rides()[0].target
 for(const field of [{v:2},{slide:[0,1]},{assistance:true},{damage:1},{trial:true}]){
   const u={...v,...field}
   s.parked.splice(s.parked.indexOf(v),1,u)
   assert.ok(!s.rides().some(t=>t.target===u))
   s.toggle(u)
   assert.ok(s.foot)
   s.parked.splice(s.parked.indexOf(u),1,v)
 }
 const other=s.parked.filter(q=>q!==v)[0]
 s.toggle(other)
 assert.ok(s.foot)
 assert.equal(s.vehicle.id,'gt')
 s.toggle(v)
 assert.equal(s.borrowed.model.id,'cala')
})

test('Las ruedas, la pintura y la carrocería del GT quedan visibles al cambiar de coche',async()=>{
 const bytes=name=>new Uint8Array(read('assets/'+name+'.glb')).buffer
 const fleet=playerCars(await levante(bytes('Levante-GT')),await litoral(bytes('Litoral')))
 const s=inTown(),gt=fleet.select(s,map.street.height)
 const {target}=s.rides()[0]
 s.toggle()
 const street=fleet.select(s,map.street.height)
 assert.equal(street.paint.color.getHexString(),streetColor(target).slice(1))
 assert.ok(gt.space.visible&&gt.root.visible&&gt.root.parent===gt.space)
 assert.equal(gt.space.position.x,s.personal.p[0])
 assert.equal(gt.space.position.z,s.personal.p[1])
 assert.equal(gt.paint.color.getHexString(),paints[0][1].slice(1))
 s.recoverCar()
 assert.equal(fleet.select(s,map.street.height),gt)
 assert.ok(!gt.space.visible&&gt.root.visible&&gt.root.parent===fleet.root)
})

test('El toque acierta en el coche o la persona. Un doble toque efectúa una sola acción',()=>{
 const s=inTown(),v=s.rides()[0].target
 const projection=(p,h)=>[320+10*(p[0]-v.p[0]),280-10*h]
 assert.equal(pickAction(s,320,273,projection).target,v)
 assert.equal(pickAction(s,4,50,projection),undefined)
 const person={p:s.foot.slice(),seed:.5}
 s.people=[person]
 const hit=pickAction(s,82,273,(p,h)=>p===person.p?[82,280-10*h]:projection(p,h))
 assert.equal(hit.person,person)
 const taps=tapSequence(),enter=()=>({key:'KeyE'}),near=()=>({key:'KeyQ'}),miss=()=>{}
 assert.deepEqual(taps.tap(3,10,5,enter,near),enter())
 assert.equal(taps.tap(4,11,245,enter,near),undefined)
 assert.equal(taps.tap(22,25,900,miss,near),undefined)
 assert.deepEqual(taps.tap(20,29,1160,miss,near),near())
 assert.equal(taps.tap(20,29,1600,miss,near),undefined)
 taps.clear()
 assert.equal(taps.tap(20,29,1700,miss,near),undefined)
 assert.equal(taps.tap(95,29,1800,miss,near),undefined)
})
