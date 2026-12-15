import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {Matrix4,PerspectiveCamera,Scene,Vector3} from 'three'
import {railBlock,railGarage,openCourt} from '../src/civic.js'
import {entrance,doorSpace,fromDoor,threshold,bayAngle,inBay,parkedWhite} from '../src/ferrocarril.js'
import {shutters,track} from '../src/ferrocarrilView.js'
import {fleet,streetColor,polestar} from '../src/vehicles.js'
import {levante} from '../src/levante.js'
import {litoral} from '../src/litoral.js'
import {playerCars} from '../src/roadCars.js'
import {dist} from '../src/geo.js'
import {body,dent} from '../src/contact.js'
import {initialize} from '../src/rapier.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {trips,tripGroups,matchingTrips,jump} from '../src/trips.js'
import map from '../data/benicassim.json' with {type:'json'}

map.street=survey(map)
const garage='garaje-del-ferrocarril',avenue='ferrocarril'
const visit=(s,id)=>jump(s,trips.find(t=>t.id===id))
function step(s,count,keys={}){
 for(let i=0;i<count;i++)s.tick(1/60,keys)
}
function arrive(s){
 visit(s,garage)
 assert.equal(s.bayDoor.open,0)
 assert.equal(s.rides().length,0)
 step(s,26)
 assert.ok(s.bayDoor.open>0&&s.bayDoor.open<.85)
 assert.equal(s.rides().length,0)
 step(s,45)
 assert.equal(s.rides()[0].model,polestar)
 s.toggle()
 assert.equal(s.vehicle,polestar)
 assert.equal(s.borrowed.paint,polestar.paint)
 assert.ok(inBay(s.car))
}

test('Dos vistas de Ferrocarril, una sola plaza practicable en ambas ciudades',()=>{
 assert.deepEqual(matchingTrips(tripGroups.Todos,'Polestar 2 blanco'),[garage])
 assert.deepEqual(matchingTrips(tripGroups.Centro,'Avenida Ferrocarril 61'),[avenue,garage])
 assert.equal(map.buildings.filter(railBlock).length,11)
 const bays=map.buildings.filter(railGarage)
 assert.equal(bays.length,1);assert.ok(openCourt(bays[0]))
 for(const data of [map,{...map,street:null,inland:inlandPlan(map)}]){
   const s=simulation(data)
   visit(s,avenue)
   assert.ok(s.walkable(s.foot))
   step(s,126)
   assert.equal(s.bayDoor.open,0)
   assert.equal(s.safe(threshold,.27),false)
   assert.equal(s.safe(fromDoor(3.68,-2),.27),false)
   assert.equal(s.parked.filter(c=>c.model===polestar).length,1)
   assert.ok(s.walkable(fromDoor(1.283,-3)))
   assert.ok(!s.safe(fromDoor(1.612,-3),.24))
   step(s,131,{up:true,run:true})
   assert.equal(s.bayDoor.open,1)
   assert.equal(s.rides()[0].model,polestar)
   s.toggle()
   assert.ok(dist(s.car,parkedWhite().p)<.001)
   assert.equal(s.angle,bayAngle)
   visit(s,avenue)
   assert.equal(s.bayDoor.open,0)
   assert.equal(s.vehicle,fleet[0]);assert.equal(s.personal,null)
 }
})

test('Un coche a medias impide que la puerta baje incluso al recuperar el propio',()=>{
 const s=simulation(map)
 arrive(s)
 s.car=fromDoor(0,-1.23)
 const crossing=s.car.slice()
 assert.ok(s.recoverCar())
 step(s,302)
 assert.equal(s.bayDoor.open,1)
 const left=s.parked.find(c=>c.model===polestar)
 assert.ok(dist(left.p,crossing)<.01)
 assert.equal(streetColor(left),polestar.paint)
 left.p=parkedWhite().p
 step(s,202)
 assert.equal(s.bayDoor.open,0)
 assert.equal(s.bayDoor.clear(...threshold,.22),false)
})

test('Salir, aparcar marcha atrás y bajar sin atravesar los muros con física clásica y Rapier',async()=>{
 const api=await initialize()
 for(const solver of [false,true]){
   const s=simulation(map)
   if(solver)await s.physics.select(async()=>api)
   const garageState=structuredClone(s.garage)
   arrive(s)
   const original=s.personal.p.slice()
   step(s,58,{up:true});step(s,65,{brake:true})
   assert.ok(doorSpace(s.car)[1]>3.5)
   assert.equal(s.speed,0)
   assert.equal(s.damage,0)
   for(let i=0;i<122&&doorSpace(s.car)[1]>-3.18+s.speed**2/39.6;i++)step(s,1,{down:true})
   step(s,60,{brake:true})
   assert.ok(dist(s.car,parkedWhite().p)<.23)
   assert.equal(s.damage,0)
   assert.equal(s.physics.selected,solver)
   s.toggle()
   assert.ok(inBay(s.foot)&&s.walkable(s.foot))
   assert.equal(s.rides()[0].target,s)
   assert.ok(s.recoverCar())
   assert.ok(dist(s.car,original)<.01)
   assert.deepEqual(s.garage,garageState)
   assert.equal(s.parked.filter(v=>v.model===polestar).length,1)
   step(s,210)
   assert.equal(s.bayDoor.open,0)
   s.physics.clear()
 }
})

test('Las seis secciones giran bajo el techo y la puerta vecina permanece cerrada',()=>{
 const scene=new Scene(),draw=shutters(scene,()=>0),mesh=scene.children[0]
 assert.ok(mesh.count<=mesh.instanceMatrix.count)
 assert.ok(dist([mesh.position.x,mesh.position.z],entrance)<.0001)
 const at=i=>{const m=new Matrix4();mesh.getMatrixAt(i,m);return m}
 const next=at(0),start=mesh.count/2
 const hinge=(i,h)=>new Vector3(0,h,0).applyMatrix4(at(i))
 assert.ok(hinge(start,-.5).y<.03)
 assert.ok(Math.abs(hinge(start,-.5).z-track(0)[1])<.001)
 for(const progress of [.12,.4,.61,.92,1]){
   draw(progress)
   assert.deepEqual(at(0),next)
   assert.ok(hinge(start,-.5).distanceTo(new Vector3(0,...track(progress*2.855)))<.001)
   assert.ok(hinge(start,.5).distanceTo(hinge(start+13,-.5))<.001)
 }
 assert.ok(hinge(start,-.5).y>2.65)
 assert.ok(hinge(start,.5).z<-.72)
})

test('Polestar blanco a escala, luces, suspensión, cabina, piezas de impacto y aparcamiento',async()=>{
 const bytes=name=>new Uint8Array(read('assets/'+name+'.glb')).buffer
 const cars=playerCars(await levante(bytes('Levante-GT')),await litoral(bytes('Litoral')))
 const s=simulation(map),scene=new Scene(),camera=new PerspectiveCamera()
 scene.add(cars.root,cars.parked)
 visit(s,garage)
 cars.select(s,map.street.height)
 const car=cars.cars.find(c=>c.spec===polestar)
 assert.ok(car.space.visible)
 assert.deepEqual(body(parkedWhite()),polestar.size)
 assert.equal(car.paint.color.getHexString(),polestar.paint.slice(1))
 assert.ok(!fleet.includes(polestar))
 arrive(s)
 assert.equal(cars.select(s,map.street.height),car)
 assert.equal(car.space.visible,false)
 const hubs=['FL','FR','RL','RR'].map(id=>car.root.getObjectByName('Suspension_'+id).position)
 assert.ok(Math.abs(hubs[0].z-hubs[2].z+2.735)<.0001)
 assert.equal(hubs[1].x-hubs[0].x,1.602)
 assert.equal(hubs[3].x-hubs[2].x,1.601)
 car.place(s.car,s.angle,map.street.height)
 car.update(.016,s,1,true)
 car.cockpit(camera,0,0)
 assert.ok(car.body.getObjectByName('Cabina').visible)
 for(const [x,z] of [[0,1],[0,-1],[-1,0],[1,0]])dent(s,32,x,z)
 s.tick(1/60);car.update(.016,s,0,false);car.fragments(scene,s,map.street.height)
 for(const f of polestar.fittings)assert.ok(scene.children.find(e=>e.visible&&e.name===f.name)?.children.length,f.name)
 assert.equal(s.detached,31)
 s.rescue();car.update(.016,s,1,false);car.fragments(scene,s,map.street.height)
 assert.equal(s.detached,0)
})
