// Closed road run. After placing each car once at the starting line, drive it
// entirely with the usual accelerator and steering keys. Keep the barriers,
// buildings and parked vehicles, but omit random traffic and pedestrians.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {centreLane} from '../src/streets.js'
import {dist,segment} from '../src/geo.js'
import {simulation,yaw,diff} from '../src/sim.js'
import {parking} from '../src/coastal.js'
import {survey} from '../src/survey.js'
import {levante,tyreContact} from '../src/levante.js'
import {fleet,steeringGain} from '../src/vehicles.js'
import {litoral} from '../src/litoral.js'
import {roadCar} from '../src/roadCars.js'

const map=JSON.parse(await readFile('data/benicassim.json','utf8'))
map.street=survey(map)
parking(map.street)
const {height}=map.street
const bytes=async name=>new Uint8Array(await readFile('assets/'+name+'.glb')).buffer
const gt=await levante(await bytes('Levante-GT'))
const models=await litoral(await bytes('Litoral'))
const summary=[]
for(const car of fleet)summary.push(verify(car))
console.table(summary)
function verify(car){
 const {root}=car.id==='gt'?gt:roadCar(models,car)
 const place=tyreContact(root)
 const wheels=['FL','FR','RL','RR'].map(k=>root.getObjectByName('Suspension_'+k))
 const radius=wheels[0].position.y,patch=new Vector3()
 const s=simulation(map,()=>{},{},{id:car.id})
 s.net.nearby=()=>[]
 const lookAhead=3.6

 function steer(path,i,q,speed){
  // Pure pursuit with a fixed look-ahead in metres along the polyline.
  let left=lookAhead,aim=[q.x,q.z]
  for(let j=i+1;j<path.length;j++){
    const d=dist(aim,path[j])
    if(d>left){
      aim=aim.map((v,k)=>v+(path[j][k]-v)*left/d)
      break
    }
    left-=d;aim=path[j]
  }
  const angle=diff(yaw(s.car,aim),s.angle)
  const curvature=2*Math.sin(angle)/Math.max(.7,dist(s.car,aim))
  const error=curvature*Math.max(1/steeringGain(car,s.speed),s.speed/car.yaw)-s.steer
  // Read the next bends before turning. Aim for 4 m/s² lateral load
  // and leave 5 m/s² of braking distance on the approach.
  let target=speed,along=dist([q.x,q.z],path[i+1])
  for(let j=i+1;j<path.length-1&&along<12;j++){
    const [u,v,w]=[path[j-1],path[j],path[j+1]]
    const k=2*Math.abs(Math.sin(yaw(v,w)-yaw(u,v)))/Math.max(.2,dist(u,w))
    if(k>.075)target=Math.min(target,Math.sqrt(Math.max(12,4/k)+10*Math.max(0,along-3.5)))
    along+=dist(v,w)
  }
  return {up:s.speed<target,brake:s.speed>target+.5,right:error>.075,left:error<-.075}
 }
 function drive(profile,reverse,speed=8){
  const path=profile.points.map(p=>[p.x,p.z])
  if(reverse)path.reverse()
  s.free();s.time=605;s.travel(20)
  s.car=path[0].slice();s.angle=yaw(path[0],path[1]);s.near=s.net.snap(s.car)
  const limit=60*(profile.points.at(-1).s/speed*1.35+6)
  let i=0,steps=0,off=0,meters=0,contact=0,margin=Infinity,checked=0
  const name=profile.kind+(reverse?' vuelta':' ida')
  while(steps<limit&&dist(s.car,path.at(-1))>.32){
    while(i<path.length-2&&segment(...s.car,path[i],path[i+1]).d>=segment(...s.car,path[i+1],path[i+2]).d)i++
    const q=segment(...s.car,path[i],path[i+1])
    off=Math.max(off,q.d)
    s.tick(1/60,steer(path,i,q,speed))
    steps++;meters+=Math.abs(s.speed)/60
    assert.ok(!s.crash&&!s.damage&&!s.traffic.length,name+' · contacto en '+i)
    if(steps%6)continue
    place(s.car,s.angle,height)
    root.updateMatrixWorld()
    for(const wheel of wheels){
      patch.set(0,-radius,0).applyMatrix4(wheel.matrixWorld)
      contact=Math.max(contact,Math.abs(patch.y-height(patch.x,patch.z)))
      const side=profile.margin?profile.margin(patch.x,patch.z):profile.half-profile.distance(patch.x,patch.z)
      margin=Math.min(margin,side)
      checked++
    }
  }
  assert.ok(steps<limit&&i>=path.length-3,name+' · llegada')
  return {eje:name,metros:+meters.toFixed(2),pasos:steps,apoyos:checked,desvioM:+off.toFixed(3),
    margenM:+margin.toFixed(3),errorMm:+(contact*1000).toFixed(3)}
 }
 console.log(car.name)
 const runs=height.corridor.profiles.flatMap(p=>[drive(p,false),drive(p,true)])
 console.table(runs)
 assert.equal(runs.length,16)

 // The six narrow one-way streets are tested only in the permitted direction.
 const city=map.roads.filter(r=>centreLane(r)&&r.w<4).map(r=>{
  let length=0
  const points=r.p.map(([x,z],i)=>{
    if(i)length+=dist(r.p[i-1],r.p[i])
    return {x,z,s:length}
  })
  // With the GT centred on the start or finish node one axle is still
  // on the cross street. Measure the paved width of both roads there.
  const ends=[r.p[0],r.p.at(-1)]
  const pavement=[]
  for(const way of map.roads)if(!way.walk)for(let i=1;i<way.p.length;i++){
    const a=way.p[i-1],b=way.p[i]
    if(way===r||ends.some(p=>dist(p,a)<.01||dist(p,b)<.01))pavement.push([a,b,way.w/2])
  }
  const margin=(x,z)=>Math.max(...pavement.map(([a,b,w])=>w-segment(x,z,a,b).d))
  return drive({points,margin,kind:r.name},false,5.5)
 })
 console.table(city)
 assert.equal(city.length,6)
 for(const row of [...runs,...city]){
  assert.ok(row.margenM>0,row.eje+' · rueda fuera de la vía')
  assert.ok(row.errorMm<5,row.eje+' · rueda sin apoyo')
 }
 const all=runs.concat(city)
 return {coche:car.name,recorridos:all.length,metros:+all.reduce((total,row)=>total+row.metros,0).toFixed(2),
  apoyos:all.reduce((total,row)=>total+row.apoyos,0),margenM:Math.min(...all.map(row=>row.margenM)),errorMm:Math.max(...all.map(row=>row.errorMm))}
}
