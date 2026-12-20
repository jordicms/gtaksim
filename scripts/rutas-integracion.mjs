import {itinerary} from '../src/coastRoute.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {dist,segment,yaw,move} from '../src/geo.js'
import {runningLane} from '../src/viario/traffic.js'
import {steer} from '../src/pursuit.js'
import {jump,trips} from '../src/trips.js'
import {startStreets,startTour} from '../src/coastTour.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map)
// El mismo destino a pie y en coche puede tener accesos distintos.
// Se conduce hasta la aproximación de Ferrandis y el acceso local de C9.
// El paseo peatonal se prueba por separado con los dos recorridos guiados.
const pos=[]
for(const id of ['centro','torreon','voramar']){
 jump(s,trips.find(t=>t.id===id))
 const v=map.street.viario.c9.runs.get(45561371)
 const point=id==='torreon'?itinerary(map).car.at(-1):id==='voramar'?v.at(v.chain(-1671.5)):s.car
 const a=s.net.snap(point,true)
 console.log(id,a.p,a.e.r.name,a.e.r.id,a.e.r.local)
 pos.push(a.p)
}
function testDrive(start,end){
 const from=s.net.snap(start,true),to=s.net.snap(end,true)
 s.free();s.time=943;s.travel(from)
 const raw=s.net.gps(to)(start)
 assert.ok(raw.length>2&&dist(raw.at(-1),to.p)<.1)
 const along=Math.cos(yaw(start,raw.find(p=>dist(p,start)>.25))-from.yaw)>0
 s.angle=from.yaw+(along?0:Math.PI)
 s.car=move(from.p,s.angle,0,runningLane(from.e,along?from.e.from:from.e.to,.77)??0)
 s.near=s.net.snap(s.car)
 s.free(to)
 const path=s.route
 s.free() // Mantener la polilínea del GPS calculada en la salida.
 const total=path.reduce((l,p,j)=>j?l+dist(p,path[j-1]):0,0)
 console.log('GPS',total,raw.length,path.at(-1))
 let i=0,steps=0,peak=0,metres=0
 while(steps<30*(total/2+10)&&dist(s.car,path.at(-1))>.46){
   const gap=j=>segment(...s.car,path[j],path[j+1])
   while(i<path.length-2&&gap(i).d>=gap(i+1).d)i++
   const q=gap(i)
   peak=Math.max(peak,q.d)
   s.tick(1/30,steer(s,path,i,q,dist(s.car,path.at(-1))<22?3.5:5.2))
   steps++
   metres+=Math.abs(s.speed)/30
   if(s.crash||s.damage||q.d>2)break
 }
 console.log('Coche',metres,peak,steps,s.car,s.damage,dist(s.car,path.at(-1)))
 assert.ok(!s.damage&&!s.crash&&peak<=2&&dist(s.car,path.at(-1))<=.46,'Desvío, contacto o llegada incompleta')
}
if(process.argv.includes('--pie')){
 for(const town of [true,false]){
   let ok=false
   s.onTourEnd=(tour,finished)=>{ok=finished}
   const tour=(town?startStreets:startTour)(s,map,true)
   tour.running=true
   for(let j=0;j<60000&&s.tour;j++)s.tick(1/60,{run:true})
   console.log('Pie',town?'Sant Tomàs – torre':'Farcha – Voramar',tour.metres,tour.error,ok,s.damage)
   assert.ok(ok&&!s.damage&&tour.error<1.1)
 }
}else{
 // Igual que en viario-a.mjs, aislar obstáculos fijos y vehículos aparcados.
 s.net.nearby=()=>[]
 for(let i=1;i<pos.length;i++)testDrive(pos[i-1],pos[i])
}
