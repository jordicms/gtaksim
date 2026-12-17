// Run from the repository root with node scripts/viario-a.mjs.
// Use --trafico for independent observations, or --guiado for the
// continuous guided walks and drives. No downloads or game build needed.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {linkAirport} from '../src/airfield.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {dist,move,yaw,segment} from '../src/geo.js'
import {jump} from '../src/trips.js'
import {steer} from '../src/pursuit.js'
import {farcha,bends} from '../src/guidance.js'
import {overlap} from '../src/contact.js'
import {inA,lotPoint} from '../src/viario/sections.js'
import {phase,runningLane} from '../src/viario/traffic.js'
import {startStreets} from '../src/coastTour.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario,parked}=map.street=survey(map)
const s=simulation(map)
const run=id=>viario.runs.get(id)
const at=(id,n,d=0)=>run(id).at(run(id).chain(n),d)
const f=n=>n.toFixed(2)
const fp=p=>p.map(f).join(',')
const {corte}=map.street

// For the out-and-back manoeuvre a shortest path would just take us
// straight to the pin. Use the actual loop and the game's bend solver.
const granS=at(467794281,-28),granN=at(467794289,-153),torre=at(224867485,-413),sube=at(297971729,-504)
const parkS=at(169409381,-111),parkN=at(169409381,-174),park=lotPoint(-17.48,-1)
const fork=[-75.3,161.5], circle=[
 corte.pos(177,1.51),fork,[-70.2,155.3],[-67.5,155.3],[-65.5,153.5],[-65.3,150.3],
 [-67.6,148],[-70.6,148.2],[-72.5,150.5],[-72.3,153.5],fork,corte.pos(169.35,-1.51),corte.pos(178,-1.51)]
const tests=[
 ['GranSurN',granS,granN],['GranNorteS',granN,granS],
 ['GranNTorre',granN,sube],['GranSTorre',granS,sube],
 ['TorreGranS',torre,granS],['TorreGranN',torre,granN],['TorreCruce',torre,sube],
 ['Oceania',at(24003243,-133),at(297971729,-605)],['Tramuntana',at(24003378,-16),at(297971729,-602)],
 ['Tirant',at(297971729,-640),at(24002847,-146)],['Elies',at(297971729,-703),at(23957917,-21)],
 ['EliesMoll',at(23957917,-20),at(69908686,-150)],
 ['MollGlorieta',at(69908686,-122),at(62295049,-159)],['PlazaGlorieta',at(105892228,-93),at(62295049,-160)],
 ['PerisEntrada',at(223025593,-22),at(105892228,-139)],['PerisSalida',at(105892228,-135),at(24806992,-18)],
 ['Leopoldo',at(23920891,-172),at(24011190,-23)],
 ['TomasNS',at(97410879,-337),at(23911143,-19)],['TomasSN',at(23911143,-20),at(97410879,-334)],
 ['Font',at(23911143,-211),at(23958106,-1051)],['Oliver',at(23977033,-1040),at(23911143,-163)],
 ['CorteRafael',at(24034632,-234),parkN],['CorteAcceso',parkS,park,3.8],['CorteSalida',park,parkN,3.8],
 ['CorteDirecto',at(169409381,-8),parkN],
 ['Farcha',circle[0],circle.at(-1),4.09],
 ['IbanezEntrada',at(24003243,-157),at(24003242,-625),4.2],
 ['IbanezSalida',at(24003242,-625),at(24003243,-116),4.2]
]

function drive([name,start,finish,target=6.9],id){
 const snap=s.net.snap(start,true),end=s.net.snap(finish,true)
 s.garage.id=id
 s.free()
 s.time=943
 s.travel(snap)
 if(name==='Farcha'){
   s.car=start.slice()
   s.angle=yaw(start,circle[1])
 }else{
   const raw=s.net.gps(end)(start)
   const towards=raw.find(p=>dist(p,start)>.25)
   assert.ok(towards&&raw.length<=85,name+' · desvío inesperado')
   const turn=name==='GranSTorre'||name==='GranNTorre'
   const along=Math.cos(yaw(start,towards)-snap.yaw)>0
   s.angle=snap.yaw+(along?0:Math.PI)
   const d=runningLane(snap.e,along?snap.e.from:snap.e.to,turn?.1:.77)??0
   s.car=move(snap.p,s.angle,0,d)
 }
 // From here on only steering and pedal inputs are used.
 s.near=s.net.snap(s.car)
 s.free(end)
 const path=name==='Farcha'?bends(farcha(circle),s.vehicle,s.safe):s.route
 const total=path.reduce((l,p,j)=>j?l+dist(p,path[j-1]):0,0)
 let i=0,steps=0,peak=0,metres=0
 const label=name+' '+id
 while(steps<60*(total/target*2+10)&&dist(s.car,path.at(-1))>.46){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(i<path.length-2&&gap(i).d>=gap(i+1).d)i++
   const q=gap(i)
   assert.ok(s.safe(s.car,.85),label+' · sin espacio en '+fp(s.car))
   peak=Math.max(peak,q.d)
   s.tick(1/60,steer(s,path,i,q,target))
   steps++
   metres+=Math.abs(s.speed)/60
   assert.ok(!s.crash&&!s.damage,label+' · contacto en '+fp(s.car))
 }
 assert.ok(dist(s.car,path.at(-1))<=.46,label+' · sin llegada en '+fp(s.car))
 console.log(label,f(metres),'m',f(peak),'m de desvío máximo')
}

function observe(){
 const visits=[
   at(97410879,-276,5.1),at(23976870,-106,-2.8),at(23911143,-54,-6.1),at(105892228,-127,-9.12),
   at(24806992,-47,7.29),at(297971729,-735,-5.7),at(297971729,-636,-5.26),at(24003378,-67,-3.22),
   at(467794281,-52,5.84),at(224867485,-337,-5.45),at(169409381,-43,4.76),at(169409381,-126,-3.08),
   [-40,-51],[-63.5,160.8],[7,62]
 ]
 const complete=new Set(),ids=new Set(),light=new Set(),again=new Set()
 for(const pos of visits){
   assert.ok(s.safe(pos,.34),'Observador sin espacio en '+fp(pos))
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk:pos,look:1,time:943})
   assert.ok(dist(pos,s.car)>240)
   const walkers=new Set(),cars=new Set()
   let wait=0
   for(let i=0;i<1900;i++){
     s.tick(.05,{})
     if(i%3===0)for(const w of s.crossers){
       if(!w.mark.viario||dist(w.p,pos)>144)continue
       if(w.dir!==w.initialDir)complete.add(w.mark)
     }
     for(const v of s.traffic){
       if(!v.e||!inA(...v.p))continue
       const {r,to}=v.e
       ids.add(r.id)
       assert.ok(!r.local&&(!r.one||v.to===to),'Tráfico no autorizado en '+r.id)
       if(v.lightStop<1&&v.v<.07)light.add(v)
       if(!Number.isFinite(v.lightStop)&&v.v>1&&light.has(v))again.add(v)
       if(i%10)continue
       if(v.v>.4)cars.add(v)
       wait=Math.max(wait,v.held||0)
       assert.ok(!parked.some(t=>t.viario&&dist(v.p,t.p)<5&&overlap(v.p,v.a,t)),
         'Solapamiento con un aparcado en '+fp(v.p))
     }
     if(i%9===0)for(const w of s.people)if(w.travelled>1.8)walkers.add(w)
   }
   console.log(fp(pos),cars.size,'coches',walkers.size,'peatones',f(wait),'s de espera máxima')
 }
 console.log(ids.size,'vías',complete.size,'pasos',light.size,'paradas',again.size,'reanudaciones observadas')
 assert.equal(complete.size,viario.marks.length)
 assert.ok(light.size&&again.size)
}

function guided(){
 for(const [walk,run,car,t] of [
   [false,false,'gt',0],[true,false,'gt',0],[true,true,'gt',13],
   [false,false,'pinar',19],[false,false,'serra',8],[false,false,'cala',2]
 ]){
   s.garage.id=car
   s.t=t
   let ok=false,wait=0,light
   s.onTourEnd=(tour,finished)=>{ok=finished}
   const tour=startStreets(s,map,walk)
   tour.running=run
   for(let j=0;j<60000&&s.tour;j++){
     const x=s.player()[0]
     s.tick(1/60,{})
     if(tour.waiting)wait+=1/60
     if(walk&&x< -460&&s.foot[0]>=-460||!walk&&x> -445.85&&s.car[0]<=-445.85)
       light=phase(walk?'avenue':'torre',s.t)
     if(walk)assert.ok(s.walkable(s.foot),'Sin paso en '+fp(s.foot))
   }
   console.log(tour.id,walk?run?'carrera':'a pie':car,f(tour.elapsed),'s',f(tour.metres),'m',
     f(tour.error),'m de desvío máximo',f(wait),'s de espera',light)
   assert.ok(ok&&!s.damage&&light===(walk?'red':'green'),tour.id)
 }
}

if(process.argv.includes('--trafico'))observe()
else{
 const api=await initialize()
 await s.physics.select(async()=>api)
 try{
   if(process.argv.includes('--guiado'))guided()
   else{
     // Isolate swept clearances from random arrivals at the junction.
     // Existing parked vehicles and fixed street furniture stay solid.
     s.net.nearby=()=>[]
     for(const test of tests)for(const car of ['gt','pinar','cala','serra'])drive(test,car)
   }
 }finally{await s.physics.select(null)}
}
