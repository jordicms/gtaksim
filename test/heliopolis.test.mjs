import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {box,Surface} from '../src/art.js'
import {crossSection,isCoastCrossing,isPromenade,heliopolis} from '../src/heliopolis.js'
import {model} from '../src/landmarks.js'
import {visits} from '../src/visits.js'
import {simulation} from '../src/sim.js'
const map=JSON.parse(readFileSync('data/benicassim.json'))
test('La escena de Heliòpolis monta los accesos, rótulos y mobiliario con coordenadas finitas',t=>{
 const scene=new Scene(),signs=[],road=new Surface(),lights=[],trees=[]
 const plant=(...args)=>trees.push(args)
 const ctx={fillRect(){},fillText(value){signs.push(value)}}
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 heliopolis({scene,map,height:()=>0,lights,palm:plant,pine:plant,plants:{Seto:box},
   props:{Banco:box,Papelera:box,Bolardo:box},asphalt:road,paint:road,elevated:road,paving:road,strip(){}})
 for(const name of ['El Bassot','Pintor Tasio','BUS','Heliòpolis'])assert.ok(signs.includes(name))
 for(const points of [trees,lights]){
   assert.ok(points.length&&points.flat().every(Number.isFinite))
   assert.ok(points.some(([x])=>x>550))
 }
 assert.ok(road.p.length&&road.p.every(Number.isFinite))
 assert.ok(scene.children.some(m=>m.isInstancedMesh))
 assert.ok(!box.userData.finishMaterial,'El cristal no debe cambiar la opacidad del mobiliario')
 for(const mesh of scene.children)if(mesh.isInstancedMesh)assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
})
test('Heliòpolis · eje del carril y recorrido continuo',()=>{
 const at=crossSection(map)
 let len=0
 for(const road of map.roads)for(let i=1;i<road.p.length;i++){
  const a=road.p[i-1],b=road.p[i]
  if(isPromenade(road.id,a,b))len+=Math.hypot(a[0]-b[0],a[1]-b[1])
 }
 assert.ok(Math.abs(len-1724.236)<.01)
 const points=map.crossings.filter(p=>isCoastCrossing(...p))
 assert.equal(points.length,27)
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

test('Bassot y Pintor Tasio. Las calles laterales siguen abiertas y los cerramientos coinciden con la geometría',async()=>{
 const {survey}=await import('../src/survey.js')
 const {buildingIndex}=await import('../src/geo.js')
 const {fences}=await import('../src/bassot.js')
 const street=survey(map),blocked=buildingIndex(street.obstacles),at=crossSection(map)
 for(const {z} of fences())assert.ok(blocked(...at(z,-6.08).slice(0,2),.08))
 for(const id of [24038002,24038020]){
   const [a,b]=map.roads.find(r=>r.id===id).p
   for(let j=0;j<=32;j++){
     const [x,z]=a.map((v,i)=>v+(b[i]-v)*j/32)
     assert.ok(!blocked(x,z,1.3),'Bocacalle '+id)
   }
 }
 for(const z of [3427.5,3478.4,3504.1,3621.4,3677.1]){
   for(let d=0;d<14;d+=.3)assert.ok(!blocked(...at(z,d).slice(0,2),.33),'Paso '+z)
 }
 for(let z=3392;z<3677;z+=.25)assert.ok(!blocked(...at(z).slice(0,2),1.38))
})
test('La parada de la cartografía queda al lado de la dársena y el carril bici pasa por detrás',async()=>{
 const {survey}=await import('../src/survey.js')
 const {buildingIndex,dist}=await import('../src/geo.js')
 const {stopZ}=await import('../src/bassot.js')
 const street=survey(map),at=crossSection(map),blocked=buildingIndex(street.obstacles)
 const stop=map.features.find(([k,p])=>k==='bus_stop'&&dist(p,at(stopZ,5.67))<.5)
 assert.ok(stop)
 assert.equal(street.pavement(at(stopZ,3.55)),0)
 assert.equal(street.pavement(at(stopZ,7.53)),.105)
 assert.equal(street.pavement(at(stopZ,10.2)),.125)
 assert.ok(blocked(...at(stopZ,6.1).slice(0,2),.1))
 assert.ok(!blocked(...at(stopZ,7.53).slice(0,2),.85))
})

test('Quince pasos desde el Bassot hasta la Ratlla admiten peatones, con prioridad solo al cruzar la vía',async()=>{
 const {survey}=await import('../src/survey.js')
 const {move}=await import('../src/sim.js')
 const street=survey(map),s=simulation({...map,street})
 assert.equal(street.coastMarks.length,15)
 for(const mark of street.coastMarks){
   const {p,a}=mark
   const car={p:move(p,a,-16),a}
   const behind={p:move(p,a,8),a}
   for(let d=-4.95;d<mark.far+.25;d+=.25)assert.ok(s.safe(move(p,a,0,d),.3))
   for(const d of [-3.6,0,2.4]){
     const walker=move(p,a,0,d)
     assert.ok(Math.abs(street.yieldDistance(car,[walker])-11.45)<1e-6)
     assert.equal(street.yieldDistance(behind,[walker]),Infinity)
   }
   for(const d of [-4.95,6.65])assert.equal(street.yieldDistance(car,[move(p,a,0,d)]),Infinity)
   const w=s.crossers.find(w=>w.mark===mark)
   assert.ok(w)
   s.car=move(p,a,-15);s.people=[];s.traffic=[]
   w.until=0
   const dir=w.dir
   for(let i=0;i<640&&w.dir===dir;i++){
     s.people=[];s.traffic=[];s.tick(1/60)
     const [x,z]=w.p
     assert.ok(Math.abs((x-p[0])*Math.sin(a)-(z-p[1])*Math.cos(a))<.05)
   }
   assert.equal(w.dir,-dir)
   assert.ok(w.travelled>11)
 }
})
