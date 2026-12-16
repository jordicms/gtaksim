import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist,move,yaw} from '../src/geo.js'
import {initialize} from '../src/rapier.js'
import {contacts} from '../src/contact.js'
import {following,sweptClear} from '../src/traffic.js'
import {react} from '../src/interaction.js'
import {pickAction} from '../src/touch.js'
import {combaBridge} from '../src/combaView.js'
import {Surface} from '../src/art.js'
import {jump,trips} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {pass,height}=map.street
const {road,station,comba:c}=pass
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)
const upper=(u,d)=>road(c.t+u,d)
const above={r:c.upper},below={r:c.lower}

test('Los dos tableros siguen los ejes cartográficos. Las aletas dejan libres la calzada y las dos aceras',()=>{
 near(dist(c.at(0),upper(0)),0)
 for(const r of map.roads)for(let i=1;i<r.p.length;i++){
   if(!pass.covers(r,i)||r===c.lower)continue
   for(const p of [r.p[i-1],r.p[i]])near(dist(p,road(station(...p))),0)
 }
 for(const d of [-6.12,0,6.12])for(const k of [-1,1]){
   const p=c.jamb(d,5.02*k)
   near(c.lateral(...p),5.02*k)
   near(c.offset(p),d)
   assert.ok(c.open(station(...p)))
 }
 const s=simulation(map)
 for(let u=-19;u<=19;u+=.25)for(const d of [-4.18,-1.55,0,1.55,4.18]){
   const p=c.at(u,d)
   assert.ok(s.safe(p,Math.abs(d)>3?.32:1.18))
   if(Math.abs(c.offset(p))<4.5)assert.ok(pass.roadHeight(...p)-height(...p)>4.78)
 }
 const surfaces=Array.from({length:4},()=>new Surface())
 const [asphalt,paint,rock,shell]=surfaces
 const batch={add(shape,color,...args){assert.ok(shape&&color&&args.every(Number.isFinite)&&args.slice(3,6).every(x=>x>0))}}
 combaBridge(pass,height,{asphalt,paint},batch,rock,shell)
 for(const surf of surfaces){
   assert.ok(surf.p.length&&surf.p.every(Number.isFinite)&&surf.uv.every(Number.isFinite))
   assert.equal(surf.p.length/3,surf.colors.length/3)
   assert.equal(surf.p.length/3,surf.uv.length/2)
 }
 for(let i=0;i<asphalt.p.length;i+=3){
   const [x,y,z]=asphalt.p.slice(i,i+3)
   near(y,height(x,z),.01)
 }
 for(let i=0;i<shell.p.length;i+=3){
   const [x,y,z]=shell.p.slice(i,i+3)
   if(Math.abs(c.lateral(x,z))<3.12)assert.ok(y-height(x,z)>3.6)
 }
})

test('Un coche recorre ambos sentidos de las dos carreteras sin saltar de nivel ni perder el GPS',()=>{
 const s=simulation(map)
 for(const k of [-1,1])for(const high of [false,true]){
   const at=high?upper:c.at
   const axis=p=>high?station(...p)-c.t:c.along(...p)
   s.free()
   s.travel(s.net.snap(at(-17*k),true,true))
   s.goldRun=true
   s.car=at(-17*k,1.42*k);s.speed=13
   s.free(s.net.snap(at(18*k),true,true));s.goldRun=true
   const level=high?pass.roadHeight:height
   for(let j=0;j<210&&k*axis(s.car)<16;j++){
     s.angle=yaw(s.car,at(axis(s.car)+5*k,1.42*k))
     s.tick(1/60,{up:s.speed<13})
     const u=axis(s.car)
     assert.equal(s.bridge.high(s),high)
     assert.equal(s.bridge.heightFor(s),level)
     assert.equal(s.damage,0)
     if(Math.abs(u)<4.4){
       assert.equal(s.near.e.r,high?c.upper:c.lower)
       assert.equal(s.bridge.under(s),!high)
       assert.ok(s.goal)
       assert.ok(s.route.length>=2)
       assert.ok(s.route.every(p=>dist(p,c.center)<40))
     }
   }
   assert.ok(k*axis(s.car)>=16)
 }
})

test('La Comba se cruza corriendo por ambas aceras. Las paredes y los pretiles impiden el cambio de altura',()=>{
 const s=simulation(map)
 s.free()
 for(const k of [-1,1])for(const d of [-4.13,4.13]){
   s.foot=c.at(-18*k,d);s.angle=c.h+(k<0?Math.PI:0)
   for(let i=0;i<204;i++){
     s.tick(1/60,{up:true,run:true})
     near(c.lateral(...s.foot),d)
     if(Math.abs(c.along(...s.foot))<5){
       assert.ok(s.bridge.under(s.foot))
       assert.equal(s.bridge.heightFor(s.foot),height)
       assert.ok(s.bridge.pavement(s.foot)>.1)
       assert.ok(!s.walkable(c.at(0,Math.sign(d)*4.84)))
     }
   }
   assert.ok(k*c.along(...s.foot)>17.6)
 }
 s.travel(s.net.snap(upper(-10),true,true))
 s.car=upper(0);s.angle=pass.angle;s.bridge.update()
 s.toggle()
 assert.ok(s.foot&&s.bridge.high(s.foot)&&!s.bridge.under(s.foot))
 assert.ok(!s.walkable(upper(0,4.25)))
 s.toggle()
 assert.equal(s.foot,null)
 assert.ok(s.bridge.high(s))
 s.rescue()
 assert.equal(s.near.e.r,c.upper)
 s.travel(s.net.snap(c.at(-10),true,true));s.car=c.at(0)
 s.rescue()
 assert.equal(s.near.e.r,c.lower)
})

test('Los coches superpuestos no se frenan ni chocan en ninguno de los dos motores. El mismo carril sí frena',async()=>{
 const factory=await initialize()
 const s=simulation(map)
 for(const high of [false,true]){
   s.free()
   s.travel(s.net.snap((high?upper:c.at)(-9),true,true))
   const a=high?pass.angle:c.h,b=high?c.h:pass.angle
   s.car=move(c.center,a,-.72);s.angle=a;s.speed=12
   const p=s.car,v={p:move(c.center,b,-.75),a:b,seed:.01,v:11,e:high?below:above}
   const peer={p:s.car,a,seed:.16,v:12,e:high?above:below}
   s.traffic=[v];s.parked=[];s.bridge.update()
   assert.ok(s.bridge.different(s,v))
   assert.equal(following(v,b,s,14),14)
   assert.ok(sweptClear(v,b,c.center,[v,peer],s.bridge))
   const walker={p:c.center,e:v.e,v:1}
   assert.ok(react(walker,s,1/60,()=>true),'Reacciona al coche de su propio nivel')
   s.traffic=[]
   assert.equal(react({...walker,reaction:null},s,1/60,()=>true),false)
   s.traffic=[v]
   contacts(s,()=>true)
   near(s.speed,12);near(dist(s.car,p),0)
   const engine=factory.street(s,pass.roadHeight)
   try{
     engine.begin()
     s.car=move(p,a,.2);v.p=move(v.p,b,11/60)
     engine.step(1/60,()=>true)
     contacts(s,()=>true,engine.handles)
     near(s.speed,12,.003)
     assert.equal(engine.stats.hits,0)
     assert.equal(s.damage,0)
   }finally{engine.dispose()}
   const tail={...peer,p:move(s.car,a,-4.58)}
   s.speed=0
   assert.equal(following(tail,a,s,14),0)
 }
})

test('Un peatón no selecciona el piso equivocado por toque, puerta, conversación, asistencia ni destino',()=>{
 const s=simulation(map)
 jump(s,trips.find(t=>t.id==='bajo-las-vigas'))
 s.foot=c.at(0);s.bridge.update()
 const v={p:upper(1),a:pass.angle,e:above,v:0,seed:.01}
 s.traffic=[v]
 s.people=[{p:v.p,e:above,v:0}]
 s.neighbours()
 assert.equal(s.speaker,null)
 assert.ok(!s.rides().length)
 assert.equal(pickAction(s,0,0,()=>[0,0]),undefined)
 v.damage=1
 assert.equal(s.incidents.nearby(s),undefined)
 s.diversions.refresh(true)
 assert.ok(s.net.nearby(c.center).filter(e=>e.r===c.upper).some(e=>s.diversions.blocked(e,0,1)))
 assert.ok(s.net.nearby(c.center).filter(e=>e.r===c.lower).every(e=>!s.diversions.blocked(e,0,1)))
 s.traffic=[];s.people=[]
 s.free(s.net.snap(upper(2),true,true))
 s.tick(1/60)
 assert.ok(s.goal)
 s.free(s.net.snap(c.at(2),true,true))
 s.tick(1/60)
 assert.equal(s.goal,null)
})
