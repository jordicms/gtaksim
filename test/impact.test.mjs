import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {contacts,glide} from '../src/contact.js'
import {simulation,move} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {jump,trips} from '../src/trips.js'
import {dist} from '../src/geo.js'
import {react,furniture} from '../src/interaction.js'
import {levante} from '../src/levante.js'
import {Batch} from '../src/art.js'
import * as T from 'three'

const dt=1/60,clear=()=>true
const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)
const target=(x,z,a=0)=>({p:[x,z],a,seed:.3,v:0})
const fixture=(...traffic)=>({car:[0,0],angle:0,speed:30,crash:0,parked:[],traffic})
test('El lado del golpe determina el giro y el desplazamiento lateral',()=>{
 for(const side of [1,-1]){
   const v=target(.9*side,-4)
   const s=fixture(v)
   contacts(s,clear)
   for(let i=0;i<80;i++)glide(v,dt,clear)
   assert.ok(side*v.a>.8&&side*v.p[0]>2)
   assert.ok(v.dentZ>0&&s.dentZ<0)
   for(let i=0;i<180;i++)assert.ok(glide(v,dt,clear))
   assert.equal(v.slide,null)
   assert.equal(v.v,0)
 }
})
test('Un impacto de costado se propaga a un segundo vehículo',()=>{
 const first=target(.6,-3,Math.PI/2),second=target(.6,-7.2)
 const s=fixture(first,second)
 contacts(s,clear)
 assert.ok(first.slide[1]<-10)
 for(let i=0;i<12;i++){
   for(const v of s.traffic)glide(v,dt,clear)
   contacts(s,clear)
 }
 assert.ok(second.damage>0&&second.p[1]<-7.3)
})
test('Prueba de impactos en Mohino, reparación y reinicio sin restos',()=>{
 const s=simulation(map),trip=trips.find(t=>t.id==='impactos')
 jump(s,trip)
 const v=s.traffic[0],start=v.p,a=v.a
 for(let i=0;i<230;i++)s.tick(dt,{up:i<172})
 assert.equal(v.damage,1)
 assert.equal(s.damage,1)
 assert.ok(Math.abs(v.a-a)>.7&&dist(v.p,start)>5)
 assert.ok(s.speed>=0)
 s.rescue();assert.equal(s.damage,0)
 jump(s,trip)
 assert.deepEqual(s.traffic[0].p,start)
 assert.equal(s.traffic.length,1)
})
test('Se puede volcar una papelera y fragmentar un banco. El viaje restaura ambas instancias',()=>{
 const state=furniture(),scene=new T.Scene(),batch=new Batch(scene),s=fixture()
 for(const [kind,x] of [['Banco',-.5],['Papelera',.5]]){
   const g=new T.BoxGeometry();g.name=kind;g.userData.furniture=state
   batch.add(g,0xffffff,x,0,-2,1,1,1)
 }
 batch.flush()
 const poses=()=>scene.children.map(m=>Array.from(m.instanceMatrix.array))
 const before=poses()
 for(let i=0;i<36;i++)state.tick(s,dt,clear)
 assert.ok(poses()[0][13]<-100)
 assert.ok(Math.abs(poses()[1][5])<.001)
 assert.equal(state.pieces.length,7)
 assert.ok(state.pieces.some(b=>b.y>0))
 state.reset()
 assert.deepEqual(poses(),before);assert.equal(state.pieces.length,0)
})
test('Los peatones esquivan, se desequilibran al contacto y recuperan el paso',()=>{
 for(const f of [2,8]){
   const w={p:[.5,-f],v:1.3,a:0},s=fixture()
   s.t=1
   assert.equal(react(w,s,dt,clear),true)
   assert.equal(w.reaction.contact,f===2)
   for(let i=0;i<100&&w.reaction;i++){s.t+=dt;react(w,s,dt,clear)}
   assert.ok(w.p[0]>2)
   assert.equal(w.v,1.3);assert.equal(w.flinch,0);assert.equal(w.a,0)
 }
})
test('El modelo del GT recupera los vértices originales tras reparar',async()=>{
 const car=await levante(new Uint8Array(read('assets/Levante-GT.glb')).buffer)
 const points=()=>{const p=[];car.body.traverse(m=>{if(m.isMesh)p.push(...m.geometry.attributes.position.array)});return p}
 const before=points(),s={speed:0,steer:0,damage:1,dentX:0,dentZ:-1}
 car.update(dt,s,1,false)
 const after=points()
 assert.ok(after.some((v,i)=>Math.abs(v-before[i])>.15))
 s.damage=0;car.update(dt,s,1,false)
 assert.deepEqual(points(),before)
})
test('En terreno despejado conserva la inercia y supera 100 km/h',()=>{
 const s=simulation(map)
 s.free()
 s.angle=0;s.car=[-3800,2900];s.speed=36
 assert.ok(s.net.snap(s.car).d>15)
 s.tick(dt,{up:true})
 assert.ok(s.speed>35.9)
 s.speed=8
 for(let i=0;i<270;i++)s.tick(dt,{up:true})
 assert.ok(s.speed>28&&s.speed<=35)
})
test('En Ferrandis el obstáculo se desplaza con el coche aparcado y el hueco queda libre',()=>{
 const s=simulation(map)
 s.travel(9)
 const v=s.parked[3],origin=v.p.slice()
 s.car=move(v.p,v.a,-5);s.angle=v.a;s.speed=26
 assert.ok(s.blocked(...origin,.2))
 for(let i=0;i<90;i++)s.tick(dt,{brake:i>4})
 assert.ok(dist(v.p,origin)>4)
 assert.ok(s.blocked(...v.p,.2)&&!s.blocked(...origin,.2))
 s.travel(9)
 assert.deepEqual(s.parked[3].p,origin)
 assert.ok(s.blocked(...origin,.2))
})

test('Las cuatro caras del GT se deforman por separado y las cinco piezas recuperan sus triángulos',async()=>{
 const {dent}=await import('../src/contact.js')
 const car=await levante(Uint8Array.from(read('assets/Levante-GT.glb')).buffer)
 const s=simulation(map),scene=new T.Scene()
 const meshes=[]
 car.body.traverse(m=>{if(m.isMesh)meshes.push(m)})
 const snapshot=()=>meshes.map(m=>[m.geometry.index.array.slice(),m.geometry.attributes.position.array.slice()])
 const before=snapshot()
 const counts=()=>meshes.reduce((sum,m)=>sum+Math.min(m.geometry.index.count,m.geometry.drawRange.count),0)
 const original=counts()
 for(const [x,z] of [[0,-1],[0,1],[-1,0],[1,0]]){
   const prior=counts()
   dent(s,27,x,z)
   s.furniture.tick(s,dt,clear)
   car.update(dt,s,1,false);car.fragments(scene,s,()=>0)
   assert.ok(counts()<prior)
 }
 assert.equal(s.damage,1)
 assert.equal(scene.children.length,5)
 assert.ok(scene.children.every(part=>part.visible&&part.children.length))
 const lost=scene.children.flatMap(part=>part.children).reduce((sum,m)=>sum+m.geometry.attributes.position.count,0)
 assert.equal(original-counts(),lost)
 for(let i=0;i<1600;i++)s.furniture.tick(s,dt,clear)
 car.fragments(scene,s,()=>0)
 assert.ok(!scene.children.some(m=>m.visible))
 assert.equal(s.furniture.scraps.length,0)
 s.rescue();car.update(dt,s,1,false)
 assert.equal(counts(),original)
 assert.deepEqual(snapshot(),before)
})
test('El tráfico puede provocar una esquiva o tirar un bolardo y la reparación lo repone',()=>{
 const s=simulation(map),w={p:[.3,-4],a:0,v:1}
 s.car=[30,30];s.traffic=[{p:[0,0],a:0,v:11,seed:.3}]
 assert.ok(react(w,s,dt,clear))
 assert.ok(!w.reaction.contact)
 const start=s.furniture
 let tilted
 start.register('Bolardo',.3,-2,0,o=>tilted=o.tilt)
 start.tick(s,dt,clear)
 assert.ok(tilted>0)
 s.rescue()
 assert.equal(tilted,0)
 assert.ok(!s.traffic.length)
})
