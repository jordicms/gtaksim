import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {simulation} from '../src/sim.js'
import {startTour} from '../src/coastTour.js'
import {survey} from '../src/survey.js'
import {diff,buildingIndex,dist,move,yaw,random,segment} from '../src/geo.js'
import {atParking,canWalkBack,flightFloor,boarding} from '../src/flight.js'
import {trips,tripIndex,tripGroups,matchingTrips,jump,mapLink} from '../src/trips.js'
import {joinHeadings,backToStand,outbound,rollEnd,rollStart} from '../src/airPath.js'
import {airPin,airport,marjal,coastLength,gate,wing,linkAirport,planeStand,ratlla,gateWalk,standAngle,beachPoint,stripLength,stripEnd,stripStart,runwayPoint} from '../src/airfield.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const index=map.sites.length
const link=linkAirport(map)
map.street=survey(map)
const s=simulation(map)
test('Una única vía continua desde la costa, sin conexiones por el interior',()=>{
 assert.equal(linkAirport(map),link)
 assert.equal(map.sites.length,index+1)
 assert.equal(link.index,index)
 assert.deepEqual(link.road.p,[ratlla,gate])
 assert.ok(coastLength>1714&&coastLength<1715)
 const edges=s.net.edges.filter(e=>e.r.coastal)
 assert.equal(edges.length,96)
 assert.deepEqual(edges[0].from.p,ratlla)
 assert.ok(edges[0].from.links.some(l=>l.e.r.id===198731670))
 assert.equal(edges.at(-1).to.links.length,1)
 for(const [i,e] of edges.entries()){
   assert.ok(e.from.main&&e.to.main)
   assert.ok(segment(...e.to.p,ratlla,gate).d<1e-8)
   if(i)assert.ok(e.from.links.every(l=>l.e.r===link.road))
 }
 assert.ok(map.shore.every((p,i)=>!i||p[1]>map.shore[i-1][1]))
})
test('El mapa y los enlaces punto y destino llevan al inicio de la recta. El GPS atraviesa el tramo entero',()=>{
 const goal=airPin(s)
 assert.deepEqual(goal.p,gate)
 assert.deepEqual(goal.trail,gateWalk)
 const starts=[index,mapLink(new URLSearchParams('destino='+(index+1)),s),mapLink(new URLSearchParams('punto='+gate.join(',')),s),s.net.snap(beachPoint(470),true,true)]
 for(const start of starts){
   assert.ok(s.coastalStop(start))
   s.free();s.travel(start)
   assert.ok(dist(s.player(),ratlla)<3)
   s.free(index)
   assert.equal(s.goal.airfield,true)
   assert.ok(dist(s.route.at(-1),gate)<.1)
   assert.ok(dist(s.player(),gate)>1711)
 }
 s.free();s.travel(9);s.free(index)
 assert.ok(s.route.some(p=>dist(p,ratlla)<9))
 assert.ok(s.route.some(p=>dist(p,beachPoint(1000))<13))
 assert.ok(!s.pilot.board())
})
test('Los dos carriles, las dos aceras y el acceso al ala dejan sitio al jugador',()=>{
 s.free();s.travel(9)
 for(let t=0;t<coastLength;t+=.4){
   for(const r of [-1.65,0,1.65,-12.45,4.95]){
     const p=beachPoint(t,r)
     assert.ok(s.safe(p,Math.abs(r)<2?1.38:.35),t+' · '+r)
   }
   if(t>20&&t<1650)assert.ok(!s.safe(beachPoint(t,7.36),.24))
 }
 for(let i=1;i<gateWalk.length;i++){
   const a=gateWalk[i-1],b=gateWalk[i]
   for(let j=0;j<=dist(a,b);j+=.09)assert.ok(s.walkable(move(a,yaw(a,b),j),.38))
 }
 assert.ok(!s.safe(wing,1))
 assert.ok(!s.safe(planeStand,.3))
 assert.ok(!s.safe([1200,5520],.25))
})
test('La avioneta sigue la rodadura de la plataforma, con la pista y el helipuerto separados',()=>{
 assert.equal(airport.hangar.length,17)
 assert.equal(airport.taxiway.length,7)
 assert.equal(airport.apron.length,4)
 assert.ok(stripLength>884&&stripLength<887)
 for(const [,p] of airport.runway)for(const v of p)assert.ok(segment(...v,stripStart,stripEnd).d<.22)
 assert.deepEqual(outbound.at(0).p,planeStand)
 assert.ok(dist(outbound.at(outbound.length).p,runwayPoint(rollStart))<.01)
 assert.ok(dist(backToStand.at(0).p,runwayPoint(rollEnd))<.01)
 assert.ok(dist(backToStand.at(backToStand.length).p,planeStand)<.01)
 assert.ok(Math.abs(diff(backToStand.at(backToStand.length).a,standAngle))<.001)
})
test('Trayectorias de vuelta continuas desde cualquier rumbo, incluidas las tangentes cortas',()=>{
 const rand=random(991)
 for(let j=0;j<180;j++){
   const a=rand()*6.28,b=rand()*6.28,p=[230,117],q=move(p,rand()*6.28,j%2?rand()*230:rand()*6400)
   const f=joinHeadings(p,a,q,b)
   assert.ok(f.length>=dist(p,q)-1e-6&&f.length<dist(p,q)+2*Math.PI*241*2)
   let old=f.at(0)
   assert.ok(dist(p,old.p)<.001&&Math.abs(diff(a,old.a))<.001)
   for(let t=11;t<f.length+11;t+=11){
     const x=f.at(t)
     assert.ok(dist(old.p,x.p)<=11.00001)
     assert.ok(Math.abs(diff(old.a,x.a))<=11/241+.00001)
     old=x
   }
   assert.deepEqual(old.p,q)
   assert.ok(Math.abs(diff(b,old.a))<.001)
 }
})
test('Tomar los mandos cancela la guía y deja un GPS a la plataforma',()=>{
 let finished
 s.onTourEnd=(tour,done)=>finished=done
 startTour(s,map,false,false,true)
 s.tick(1/60,{up:true})
 assert.equal(finished,false)
 assert.ok(s.goal.airfield&&!s.tour&&!s.foot)
 assert.ok(dist(s.player(),ratlla)<3)
 s.rescue()
 assert.ok(dist(s.player(),ratlla)<3)
 assert.ok(!s.flight)
})

test('El nombre del aeródromo y sus sinónimos arrancan en la Ratlla con el GPS activo',()=>{
 const trip=trips[tripIndex('?vista=aeroclub')]
 for(const q of ['avión','aeropuerto','aeródromo','grao de castellón','avioneta','El Pinar','volar']){
   assert.ok(matchingTrips(tripGroups.Todos,q).includes(trip.id),q)
   assert.ok(matchingTrips(tripGroups.Costa,q).includes(trip.id),q)
 }
 jump(s,trip)
 assert.ok(!s.foot&&!s.tour&&s.goal?.airfield&&s.airIndex===index)
 assert.ok(dist(s.player(),ratlla)<3)
 assert.ok(s.route.length&&dist(s.route.at(-1),gate)<1)
 assert.equal(atParking(s),false)
 assert.equal(canWalkBack(s),false)
})
test('Las parcelas del Grau son decorado. No invaden la pista ni la vía de acceso',()=>{
 assert.ok(marjal.homes.length>5000&&marjal.plots.length>3800&&marjal.pools.length>1100)
 assert.equal(link.rural.length,marjal.homes.length+marjal.pools.length)
 const near=buildingIndex(link.rural)
 for(let t=0;t<stripLength;t+=1.17)assert.equal(near(...runwayPoint(t),14),false)
 for(let t=0;t<coastLength;t+=1.17)assert.equal(near(...beachPoint(t),22),false)
 assert.ok(link.parked.length>4)
 for(const v of link.parked)assert.ok(segment(...v.p,ratlla,gate).d>5)
 assert.equal(map.roads.filter(r=>r.coastal).length,1)
})
test('Pedir un rescate desde el otro lado de los muros no permite saltar una parte de la recta',()=>{
 const p=beachPoint(660,25)
 const sim=simulation(map)
 sim.free();sim.car=p
 assert.ok(sim.net.snap(p,true,true).e.r.coastal)
 sim.rescue()
 assert.ok(dist(sim.car,ratlla)<3)
})
test('El ascenso asistido se anticipa a las crestas y conserva margen sobre las azoteas',()=>{
 const height=map.street.height,minimum=flightFloor(height)
 const rand=random(7864)
 for(let j=0;j<3200;j++){
   const p=[-3600+randomCoordinate(4300),-3100+randomCoordinate(7900)]
   const q=move(p,rand()*6.28,5.8)
   assert.ok(minimum(p)>height(...p)+25)
   assert.ok(Math.abs(minimum(p)-minimum(q))<1.38)
 }
 for(const {p,h} of map.buildings)if(p[0][0]>-3650&&p[0][1]>-3120&&h>34){
   assert.ok(minimum(p[0])-height(...p[0])-h>10)
 }
 function randomCoordinate(length){return rand()*length}
})
test('El regreso desde distintas alturas, giros y bordes del mapa nunca corta una ladera',()=>{
 const height=map.street.height,minimum=flightFloor(height),rng=random(12900)
 const player={foot:wing,hasAirport:true,free(){},physics:{clear(){}}}
 const pilot=boarding(player,height,()=>{})
 assert.ok(pilot.board())
 const hz=20
 for(let trial=0;trial<100;trial++){
   const p=[-3600+rng()*3450,-2760+rng()*5080],a=rng()*Math.PI*2
   // Keep the empirical start cases in addition to the complete flights
   // started at the stand by scripts/aeroclub.mjs.
   const f={mode:'manual',completed:0,t:0,metres:0,pitch:0,bank:0,v:46,y:0,engine:1,
     progress:0,guided:false,p,a,h:minimum(p)+rng()*130}
   player.flight=f
   if(trial%2===0)pilot.back()
   let worst=0,clearance=Infinity
   for(let j=0;j<620*hz&&!f.completed;j++){
     const old=f.h
     if(j===hz*54&&f.mode==='manual')pilot.back()
     pilot.advance(1/hz,{run:true,down:true,left:trial%4===3&&(j/hz%30)<9})
     if(f.mode==='manual'||f.mode==='home')clearance=Math.min(clearance,f.h-height(...f.p))
     worst=Math.max(worst,Math.abs(old-f.h)*hz)
   }
   assert.equal(f.completed,1)
   assert.ok(clearance>=16&&worst<=14.1,trial+' · '+clearance+' m · '+worst+' m/s')
   assert.ok(dist(f.p,planeStand)<.01)
 }
})
test('Vuelta al aparcamiento incluso si se pide regresar antes del despegue',()=>{
 const pilotPlayer={hasAirport:true,foot:wing,car:gate,net:s.net,physics:{clear(){}},free(){},walkable(){return true}}
 const pilot=boarding(pilotPlayer,map.street.height,()=>{})
 assert.ok(pilot.board())
 pilot.depart()
 assert.equal(pilotPlayer.flight.mode,'taxi')
 pilot.back();assert.equal(pilotPlayer.flight.requested,true)
 for(let i=0;i<60*255&&!pilotPlayer.flight.completed;i++)pilot.advance(1/60,{})
 assert.equal(pilotPlayer.flight.completed,1)
 assert.equal(pilotPlayer.flight.mode,'stand')
 pilot.back();assert.ok(canWalkBack(pilotPlayer))
})
