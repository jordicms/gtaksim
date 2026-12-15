import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {Matrix4,PerspectiveCamera,Scene,Vector3} from 'three'
import {railBlock,railGarage,openCourt} from '../src/civic.js'
import {pairs,northPair,villas,entrance,doorSpace,fromDoor,threshold,bayAngle,inBay,parkedWhite} from '../src/ferrocarril.js'
import {shutters,track} from '../src/ferrocarrilView.js'
import {fleet,streetColor,polestar} from '../src/vehicles.js'
import {levante} from '../src/levante.js'
import {litoral} from '../src/litoral.js'
import {playerCars} from '../src/roadCars.js'
import {dist,lineX,segment} from '../src/geo.js'
import {offset} from '../src/ratlla.js'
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

test('Dos hileras comparten el proyecto y solo la entrada del 61 tiene una plaza abierta',()=>{
 const s=simulation(map),blocks=map.buildings.filter(railBlock)
 assert.equal(blocks.filter(b=>b.p[0][1]<1288).length,4)
 assert.equal(blocks.filter(b=>b.p[0][1]>=1290&&b.p[0][1]<1322).length,12)
 assert.equal(blocks.filter(b=>b.p[0][1]>1322).length,11)
 assert.equal(villas.length,2)
 assert.equal(map.street.rail.sections.filter(([,w,k])=>w>0&&k==='fence').length,2)
 for(const p of pairs){
   const q=(x,z)=>offset(p,x,z).slice(0,2)
   for(const x of [0,3.68]){
     const active=p===entrance&&x===0
     assert.equal(inBay(q(x,-1)),active)
     // Sample the driver's side. The centre of the open bay is occupied.
     assert.equal(s.walkable(q(x+1.285,-2.36),.221),active)
     assert.ok(s.walkable(q(x,.757),.29))
   }
 }
 visit(s,'los-pareados')
 s.foot=offset(northPair,0,.776).slice(0,2)
 step(s,92)
 assert.equal(s.bayDoor.open,0)
 assert.equal(s.rides().length,0)
 assert.equal(s.parked.filter(c=>c.model===polestar).length,1)
})

test('Ambas aceras, los carriles y el giro de Matilde Salvador quedan libres entre las tapias',()=>{
 const s=simulation(map),road=id=>map.roads.find(r=>r.id===id)
 const axis=road(145411797).p.slice().reverse()
 for(let z=1249.5;z<=1384;z+=.17){
   const x=lineX(axis,z)
   assert.ok(s.safe([x,z],2.586),z)
   for(const k of [-1,1])assert.ok(s.walkable([x+2.849*k,z],.361),z)
 }
 const cross=road(24035710)
 for(const {p} of map.street.rail.walls)for(const v of p){
   assert.ok(segment(...v,cross.p[0],cross.p[1]).d>cross.w*.5+.71,v.join(','))
 }
 const footpath=road(827671953).p.filter(v=>v[1]>=1228)
 for(const [x,z] of map.street.rail.lamps)assert.ok(x<lineX(footpath,z)-1.344)
 for(const id of ["tejas-de-ferrocarril","la-chumbera","esquina-de-matilde","los-pareados","bajo-los-voladizos","jardines-gemelos","desde-el-solar"]){
   visit(s,id)
   assert.ok(s.safe(s.car)&&s.walkable(s.foot,.46),id)
   for(const lamp of map.street.rail.lamps)assert.ok(dist(lamp,s.foot)>1.24,id)
 }
})

test('La vista de la avenida y la del garaje conducen a la misma plaza en ambas ciudades',()=>{
 assert.deepEqual(matchingTrips(tripGroups.Todos,'Polestar 2 blanco'),[garage])
 assert.deepEqual(matchingTrips(tripGroups.Centro,'Avenida Ferrocarril 61'),[avenue,garage])
 assert.equal(map.buildings.filter(railBlock).length,27)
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
