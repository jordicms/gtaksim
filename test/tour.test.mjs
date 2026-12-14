import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {distance} from '../src/coastRoute.js'
import {dist} from '../src/geo.js'
import {trips,jump} from '../src/trips.js'
import {visits} from '../src/visits.js'
import {itinerary,startTour,scenicAngle} from '../src/coastTour.js'
import {timings,tourMeter} from '../src/tourMeter.js'

const data=JSON.parse(readFileSync('data/benicassim.json'))
data.street=survey(data)
parking(data.street)
const alt={...data,street:null,inland:inlandPlan(data)}
const advance=(s,n,keys)=>{for(let i=0;i<n;i++)s.tick(1/60,keys)}

test('La ruta guiada enlaza la última plaza con el paseo de las villas sin atravesar edificios',()=>{
 const {car,foot}=itinerary(data)
 assert.ok(Math.abs(distance(car)-4455.572)<.01)
 assert.ok(Math.abs(distance(foot)-1868.995)<.01)
 assert.ok(dist(car.at(-1),foot[0])<2.5)
 for(const map of [data,alt]){
   const s=simulation(map)
   for(const path of [car.slice(-9),foot]){
     for(let i=1;i<path.length;i++){
       const a=path[i-1],b=path[i],n=Math.ceil(dist(a,b)/.32)
       for(let j=0;j<=n;j++){
         const q=a.map((v,k)=>v+(b[k]-v)*j/n)
         assert.ok(s.safe(q,path===foot?.47:1.26),q.toString())
       }
     }
   }
 }
})

test('Parar conserva el punto y la hora. Al retomar el control vuelve la circulación libre',()=>{
 const s=simulation(data),events=[]
 s.onTourEnd=(t,done)=>events.push([t.id,done])
 for(const walk of [false,true]){
   const tour=startTour(s,data,walk)
   assert.equal(s.job,-1)
   assert.equal(!!s.foot,walk)
   advance(s,180)
   assert.ok(tour.metres>8&&s.speed>0&&!s.traffic.length)
   tour.pause()
   advance(s,80)
   const position=s.player().slice(),time=s.time
   assert.equal(s.speed,0)
   advance(s,50)
   assert.deepEqual(s.player(),position)
   assert.equal(s.time,time)
   tour.pause()
   advance(s,120)
   assert.ok(dist(position,s.player())>4)
   advance(s,12,{up:true})
   assert.equal(s.tour,null)
   assert.ok(s.traffic.length)
 }
 assert.deepEqual(events,[['costa',false],['villas',false]])
})

test('El ritmo del paseo se conserva tras parar y se restablece en la siguiente visita',()=>{
 const s=simulation(data),walk=startTour(s,data,true)
 advance(s,30)
 assert.equal(s.speed,4)
 walk.running=true
 advance(s,90)
 assert.equal(s.speed,7)
 walk.pause();advance(s,40)
 assert.equal(s.speed,0)
 walk.pause();advance(s,5)
 assert.equal(s.speed,7)
 startTour(s,data,true)
 advance(s,8)
 assert.equal(s.speed,4)
 advance(s,30,{run:true})
 assert.equal(s.speed,7)
 assert.ok(s.tour)
})

test('Misiones, viajes, GPS, rescate y cambio de modo descartan la conducción guiada',()=>{
 const s=simulation(data)
 for(const leave of [()=>s.start(0),()=>jump(s,trips[9]),()=>s.free(7),()=>s.rescue(),()=>s.toggle()]){
   startTour(s,data)
   advance(s,15)
   leave()
   assert.equal(s.tour,null)
 }
 assert.deepEqual(s.records,{})
})

test('La cámara del paseo mira a la torre, las villas y el hotel y vuelve a la línea del paseo',()=>{
 for(const [i,[,[x,z]]] of visits.slice(0,5).entries()){
   const p=i===4?[-14,-1671.7]:[x+(i?32:-22),z+7]
   const heading=i===4?Math.PI/2:0
   const target=Math.atan2(x-p[0],p[1]-z)
   const angle=scenicAngle(p,heading)
   assert.ok(Math.abs(angle+heading-target)<.09)
   assert.ok(Math.abs(angle)<1.56)
 }
 for(const z of [128,-80,-447,-911,-1167,-1400])assert.equal(scenicAngle([-60,z],0),0)
})

test('La medición separa paradas y cambios de vista y no contabiliza la pestaña oculta',()=>{
 const t={id:'costa',index:0,label:'Inicio',metres:0,elapsed:0,error:.097}
 const m=tourMeter(t,'Cala'),sample=()=>({sectors:28})
 const draw=(time,running=true)=>m.frame(time,running,t.index?'Eco':'Alta',sample)
 draw(0);draw(10);draw(30);draw(35,false);draw(1000);draw(1020)
 t.paused=true;draw(1050);draw(3000);t.paused=false;draw(5000)
 t.index=1;t.label='Playa';t.metres=80;draw(5051);draw(5061)
 const result=m.finish(sample)
 assert.equal(result.frames,5)
 assert.equal(result.sections.length,2)
 assert.equal(result.sections[0].frames,3)
 assert.equal(result.sections[1].sectors,28)
 assert.deepEqual(result.quality,['Alta','Eco'])
 assert.equal(result.medianMs,20)
 assert.equal(result.p95Ms,51)
 assert.equal(result.over50Ms,1)
 assert.equal(result.worstMs,51)
 const idle=timings()
 for(const dt of [-1,0,Infinity,NaN])idle.add(dt)
 assert.equal(idle.report().fps,null)
})
