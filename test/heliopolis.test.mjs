import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {crossSection,inPromenade,isPromenade} from '../src/heliopolis.js'
import {model} from '../src/landmarks.js'
import {visits} from '../src/visits.js'
import {simulation} from '../src/sim.js'
const map=JSON.parse(readFileSync('data/benicassim.json'))
test('Heliòpolis · eje del carril y recorrido continuo',()=>{
 const at=crossSection(map),road=map.roads.find(r=>r.id===55378185)
 let len=0
 for(let i=1;i<road.p.length;i++){
  const a=road.p[i-1],b=road.p[i]
  if(isPromenade(road.id,a,b))len+=Math.hypot(a[0]-b[0],a[1]-b[1])
 }
 assert.ok(len>691&&len<693)
 const points=map.crossings.filter(([x,z,a])=>inPromenade(x,z)&&Math.abs(a+.56)<.2)
 assert.equal(points.length,12)
 for(const [x,z] of points){
  assert.ok(Math.abs(at(z)[0]-x)<.05)
  const [u,v]=at(z,3.55)
  assert.ok(Math.abs(Math.hypot(u-x,v-z)-3.55)<.001)
 }
 const s=simulation(map)
 s.travel(10)
 assert.ok(Math.abs(s.car[0]-at(s.car[1])[0])<.1)
})
test('Sant Tomàs · fachada opuesta a Bayer, campanario y cúpula',()=>{
 const [, [x,z],yaw,[u,v]]=visits[5]
 assert.ok((u-x)*Math.sin(yaw)+(v-z)*Math.cos(yaw)<0)
 const g=model(5).geometry
 g.computeBoundingBox()
 assert.ok(g.boundingBox.max.y>29)
 assert.ok(g.attributes.finishId.count===g.attributes.position.count)
 assert.ok(g.attributes.finishId.array.includes(4))
 assert.ok(g.attributes.position.array.every(Number.isFinite))
})

test('Mohino · cruces, altura del paseo y acceso lateral libre de cerramientos',async()=>{
 const {survey}=await import('../src/survey.js')
 const {buildingIndex}=await import('../src/geo.js')
 const street=survey(map),blocked=buildingIndex(street.obstacles),at=crossSection(map)
 for(const z of [3150.1,3192,3212.7,3283.8,3356.4]){
   assert.ok(map.crossings.some(([x,v])=>v===z&&Math.abs(x-at(z)[0])<.1))
   assert.equal(street.pavement(at(z,8)),.125)
   assert.equal(street.pavement(at(z,3.55)),.105)
   assert.equal(street.pavement(at(z,0)),0)
 }
 for(let z=3199.9;z<3203;z+=.25)assert.ok(!blocked(...at(z,-6.08).slice(0,2),1.05))
 for(const z of [3180,3220,3282])assert.ok(blocked(...at(z,-6.08).slice(0,2),.12))
})
