import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {litoral,modules} from '../src/litoral.js'
import {paseo,footHeight,stateAt,stopDistance} from '../src/paseo.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,elevation,dist} from '../src/geo.js'

const map=JSON.parse(read('data/benicassim.json','utf8')),raw=read('assets/Paseo.glb')
const {lights,sites,obstacles}=paseo(map)
test('Las ocho mallas de Paseo están completas en el juego y el visor',async()=>{
 for(const file of ['Brisa-0.11.html','Paseo.html']){
   const payload=read(file,'utf8').match(/window\.paseo="([^"]+)"/)[1]
   assert.ok(gunzipSync(Buffer.from(payload,'base64')).equals(raw))
 }
 const models=await litoral(Uint8Array.from(read('assets/Litoral.glb')).buffer,Uint8Array.from(raw).buffer)
 assert.equal(modules.length,8)
 for(const name of modules){
   const g=models.props[name]
   g.computeBoundingBox()
   assert.ok(g.boundingBox.min.y>-.1 && g.boundingBox.max.y<7,name)
   for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),name)
   assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
 }
})

test('El paseo queda libre y las mesas y locales tienen colisiones',()=>{
 const hit=buildingIndex([...map.buildings,...obstacles])
 for(const {pos,side} of sites){
   for(let t=-7;t<=7;t+=.25)assert.ok(!hit(...pos(t,side*4.99),.35))
   for(const t of [-4,0,4]){
     assert.ok(hit(...pos(t,side*7.63),.3))
     assert.ok(hit(...pos(t,side*11),.3))
     assert.ok(!hit(...pos(t+1.79,side*7.63),.3))
     assert.ok(!hit(...pos(t,side*9.31),.3))
   }
 }
 for(const {pos} of lights)for(const k of [-1,1]){
    assert.ok(hit(...pos(-2.39*k,3.98*k),.1))
    assert.ok(!hit(...pos(-2.39*k,4.99*k),.3))
 }
})

test('Las tres parejas de semáforos regulan ambos sentidos y dejan salir del paso',()=>{
 assert.equal(lights.length,3)
 for(const {pos,a,i} of lights)for(const dir of [-1,1]){
    const car={p:pos(-dir*15,dir*1.52),a:a+(dir===1?0:Math.PI),v:4}
    const t=26-9*i
    assert.equal(stateAt(i,t),'green')
    assert.equal(stopDistance(lights,car,t),Infinity)
    assert.equal(stateAt(i,t+15),'amber')
    assert.ok(Math.abs(stopDistance(lights,car,t+15)-9.2)<.01)
    assert.equal(stateAt(i,t+19),'red')
    assert.ok(Math.abs(stopDistance(lights,car,t+19)-9.2)<.01)
    car.p=pos(0,dir*1.52)
    assert.equal(stopDistance(lights,car,t+19),Infinity)
 }
})

test('Un coche simulado se detiene antes del paso y reanuda la marcha en verde',()=>{
 const s=simulation(map),l=lights[0]
 const p=l.pos(-22,1.55)
 const node=s.net.snap(p)
 const e=node.e
 const from=e.from.p[1]>e.to.p[1]?e.from:e.to,to=from===e.from?e.to:e.from
 const car={p,a:l.a,v:10,seed:.3,from,to,e,offset:1.55,pace:10}
 s.t=17
 s.car=l.pos(-40,-1.55)
 s.traffic=[car]
 for(let j=0;j<390;j++){
   s.traffic=[car]
   s.tick(1/60)
 }
 assert.ok(car.v<.05)
 assert.ok(dist(car.p,l.pos(-5.8,1.55))<.08)
 for(let j=0;j<250;j++){
   s.traffic=[car]
   s.tick(1/60)
 }
 assert.ok(car.v>6 && car.p[1]<l.z)
})

test('Los pies pisan la terraza, la acera y la calzada a su cota',()=>{
 const ground=elevation(map),rise=footHeight(map,ground)
 for(const s of sites){
   assert.equal(rise(s.pos(0,0)),0)
   assert.equal(rise(s.pos(0,4.99*s.side)),.093)
   const top=ground(...s.pos(0,s.side*7.63))+.098
   for(const t of [-5,0,5]){
     const p=s.pos(t,s.side*9.3)
     assert.ok(Math.abs(ground(...p)+rise(p)-top)<.001)
   }
 }
})

test('Los vecinos respetan el horario y dejan libre la acera de los tres locales',()=>{
 const s=simulation(map)
 for(const site of sites){
   s.car=site.pos(0,0)
   s.rhythm.h=11;s.neighbours()
   const pair=s.extras.filter(w=>w.type==='local'&&dist(w.p,s.car)<12)
   assert.equal(pair.length,2)
   for(const w of pair){
     assert.ok(!s.blocked(...w.p,.23))
     assert.ok(dist(w.p,s.car)>6)
   }
   s.rhythm.h=0;s.neighbours()
   assert.ok(!s.extras.some(w=>w.type==='local'))
 }
})

test('Las ramas tienen geometría reproducible y un coste limitado por planta',async()=>{
 const {foliageGeometry}=await import('../src/botany.js')
 for(const key of ['Olivo','Cipres','Seto','Flor']){
    const g=foliageGeometry(key)
    assert.deepEqual(g.attributes.position.array,foliageGeometry(key).attributes.position.array)
    assert.ok(g.attributes.position.count<3000)
    for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
    g.computeBoundingSphere()
    assert.ok(g.boundingSphere.radius>0&&g.boundingSphere.radius<5)
 }
})
