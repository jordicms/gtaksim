import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {collides,dist,move,yaw,segment} from '../src/geo.js'
import {inlandPlan,survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {startStreets} from '../src/coastTour.js'
import {trips} from '../src/trips.js'
import {venues} from '../src/venues.js'
import {overlap} from '../src/contact.js'
import {trafficModel} from '../src/vehicles.js'
import {centre} from '../src/corte.js'
import {inA,lotPoint} from '../src/viario/sections.js'
import {outer} from '../src/viario/curbs.js'
import {streetWalk} from '../src/viario/route.js'
import {runningLane,canCross,phase,signalDistance} from '../src/viario/traffic.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {viario:v,parked}=map.street
const game=simulation(map)
const run=id=>v.runs.get(id)
const at=(id,n)=>run(id).at(run(id).chain(n))
const middle=(p,q)=>p.map((x,j)=>(x+q[j])/2)
const edges=game.net.edges.filter(e=>inA(...middle(e.from.p,e.to.p)))
const route=(start,finish)=>game.net.gps(game.net.snap(finish,true))(start)
const through=(path,p)=>path.some(q=>dist(p,q)<.05)
const along=(line,step,visit)=>{
 for(let j=1;j<line.length;j++){
   const a=line[j-1],b=line[j],d=dist(a,b),n=Math.ceil(d/step)
   for(let i=0;i<=n;i++)visit(move(a,yaw(a,b),d*i/n))
 }
}

test('El lote A emplea suelo matemático, conserva los extremos y recorta en el borde real',()=>{
 const keys=['-6,-2','-6,-1','-5,-1','-4,-1','-3,-1','-2,-1','-1,-1','-1,0','0,0']
 for(let i=-7;i<2;i++)for(let j=-3;j<2;j++)for(const d of [0,.001,179.999]){
   assert.equal(inA(i*180+d,j*180+d),keys.includes(i+','+j))
 }
 assert.ok(!inA(-180.001,.001)&&inA(-180,.001))
 for(const r of map.roads){
   const parts=v.overrides.get(r.id)
   if(!parts)continue
   for(let i=1;i<r.p.length;i++){
     if(parts[i]===undefined)continue
     const a=r.p[i-1],b=r.p[i]
     if(parts[i]===null){
       assert.ok(inA(...middle(a,b)),r.id)
       continue
     }
     const [p,q]=parts[i]
     assert.ok(!inA(...middle(p,q)),r.id)
     assert.ok(segment(...p,a,b).d<1e-6&&segment(...q,a,b).d<1e-6)
     assert.ok(dist(p,a)<.01||dist(q,b)<.01)
   }
 }
 assert.deepEqual(v.sites.filter(o=>!inA(...o.p)).map(o=>o.p),[[-824.5,-180.2]])
})

test('Todos los arcos de A tienen retorno en la red y espacio para el tráfico autorizado',()=>{
 assert.ok(edges.length>=380)
 assert.equal(new Set(edges.map(e=>e.r.id)).size,66)
 for(const e of edges){
   assert.ok(e.from.main&&e.to.main,e.r.name)
   const profile=run(e.r.id)
   if(profile){
     assert.equal(e.r.via,profile)
     assert.equal(e.r.w,profile.w)
     assert.ok(profile.project(...middle(e.from.p,e.to.p)).d<.01,e.r.name)
   }
   assert.equal(e.to.links.some(l=>l.e===e),!e.r.one)
   for(const a of e.r.one?[e.from]:[e.from,e.to]){
     const b=a===e.from?e.to:e.from,angle=yaw(a.p,b.p)
     const lane=runningLane(e,a,.75)??(e.r.one&&e.r.w<4.6?0:Math.min(2.2,e.r.w*.235))
     for(let i=0;i<e.l;i+=.42){
       const p=move(a.p,angle,i,lane)
       assert.ok(game.safe(p,1.02),e.r.name+' en '+p)
     }
   }
 }
 for(const id of [24019596,23921073])assert.ok(!game.net.edges.some(e=>e.r.id===id))
 for(const id of [23976870,23957548,23970225,23957512,23995531,24034632,24002847,24003243,297971729,224867485]){
   const links=edges.filter(e=>e.r.id===id)
   assert.ok(links.length&&links.every(e=>e.r.one),id)
 }
 const gil=route(at(24034632,-237),at(169409381,-160))
 assert.ok(through(gil,[-172.5,-112.6]))
 const tirant=route(at(297971729,-635),at(24002847,-146))
 assert.ok(through(tirant,[-697.2,-88.1]))
 const tram=route(at(24003378,-42),at(297971729,-572))
 assert.ok(through(tram,[-545.7,-80.4]))
 assert.equal(through(route(at(297971729,-575),at(224867485,-355)),[-541.1,-80.1]),false)
})

test('Joaquín Ibáñez permite entrar y salir por Oceania con la zona de giro despejada',()=>{
 const r=run(24003242),p=at(r.id,-625)
 const links=edges.filter(e=>e.r.id===r.id)
 assert.ok(links.length&&links.every(e=>e.r.local&&!e.r.one))
 assert.ok(through(route(at(24003243,-157),p),r.p.at(-1)))
 assert.ok(through(route(p,at(24003243,-116)),r.p.at(-1)))
 const bays=v.slots.filter(q=>q.id===r.id)
 assert.ok(bays.length&&bays.every(o=>r.project(...o.p).offset< -r.w/2))
 const {centre,angle,inner,outer}=r.apron
 for(let i=0;i<48;i++){
   const a=angle+i*Math.PI/24
   assert.ok(game.safe(move(centre,a,inner-1.36),1.22))
   if(i>=3&&i<=43)assert.ok(v.pavement(...move(centre,a,(inner+outer)/2))>.1)
 }
})

test('La Corte permite llegar al aparcamiento por el sur y salir por el norte sin usarlo de atajo',()=>{
 const south=at(169409381,-118),north=at(169409381,-171),inside=lotPoint(-17.48,-1)
 const entry=run(1075174456).p,exit=run(1075174455).p
 assert.ok(entry[0][1]>exit.at(-1)[1])
 for(const id of [1075174454,1075174455,1075174456]){
   const links=edges.filter(e=>e.r.id===id)
   assert.ok(links.length&&links.every(e=>e.r.local&&e.r.one))
 }
 assert.ok(entry.every(p=>through(route(south,inside),p)))
 assert.ok(exit.every(p=>through(route(inside,north),p)))
 assert.ok(route(south,north).every(p=>p[0]>-173))
 assert.ok(!through(route(south,inside),exit[0]))
 assert.ok(!through(route(inside,north),entry[1]))
 const blue=v.slots.filter(q=>q.blue)
 assert.equal(blue.length,2)
 assert.ok(blue.every(q=>!q.occupied))
})

test('El paso, su rampa, la espera y la travesía completa coinciden',()=>{
 assert.equal(v.marks.length,29)
 for(const [x,z] of map.crossings)if(inA(x,z))assert.ok(v.repainted.has(x+','+z),[x,z])
 for(const m of v.marks){
   const r=run(m.id)
   assert.equal(game.crossers.filter(w=>w.mark===m).length,1)
   assert.ok(r.cuts.some(c=>Math.abs(c.s-m.s)<.01))
   for(let d=-m.from;d<=m.far;d+=.08){
     const p=move(m.p,m.a,0,d)
     assert.ok(game.safe(p,.38),'paso '+m.id+' en '+p)
     assert.ok(v.pavement(...p)<.04,'escalón en '+p)
   }
 }
 assert.equal(run(105892228).marks.length,1)
 assert.ok(run(105892228).marks[0].far>30)
 assert.ok(run(24806992).marks.every(m=>m.from+m.far>30))
 assert.ok(!v.marks.some(m=>dist(m.p,[-545.7,-77.6])<1))
 for(const g of v.gates){
   if(!g.drop)continue
   assert.ok(g.width>=2.4)
   assert.ok(v.pavement(...g.p)<.04&&game.safe(g.p,.45))
   assert.ok(!v.slots.some(t=>segment(...t.p,g.door,g.p).d<g.width/2+.92))
 }
 const arrivals=trips.filter(t=>t.walk&&inA(...t.walk))
 assert.ok(arrivals.length>=298)
 for(const t of arrivals)assert.ok(game.safe(t.walk,.32),t.id)
 for(const {door} of venues)if(inA(...door)){
   assert.ok(game.safe(door,.4))
   assert.ok(!v.slots.some(t=>dist(t.p,door)<3.15))
 }
})

test('La cara exterior de la acera queda antes del lindero en los portones compartidos',()=>{
 const parcels=JSON.parse(readFileSync('data/plots.json'))
 const gates=v.gates.filter(g=>g.plot!=null)
 // Los 14 primeros jardines siguen aportando sus 23 entradas, una de
 // ellas en B3. En el que faltaba, La Corte, el portón y el portillo
 // comparten parcela. Solo el primero lleva rebaje.
 // Los demás lotes suman ahora las suyas: aquí solo cuentan A y B3.
 const enB3=([x,z])=>x>-900&&x<-180&&z>-360&&z<-180
 const {plots,measured:todas}=map.street.setbacks
 const measured=todas.filter(t=>{const p=t.point(t.gate);return inA(...p)||enB3(p)})
 const corte=gates.filter(g=>g.plot===912)
 assert.equal(measured.filter(t=>t.index!==912).length,23)
 assert.equal(measured.filter(t=>t.index===912&&t.parcel===1276).length,2)
 assert.equal(measured.filter(t=>!inA(...t.point(t.gate))).length,1)
 assert.equal(gates.filter(g=>g.plot!==912).length,22)
 assert.deepEqual(corte.map(g=>[g.width,g.drop]),[[1.178,false],[3.397,true]])
 assert.equal(gates.filter(g=>measured.some(t=>t.index===g.plot)).length,24)
 assert.equal(gates.filter(g=>g.drop).length,12)
 assert.ok(gates.every(g=>g.drop===(g.width>=2.4)))
 for(const g of gates){
   const plot=[...plots,...measured].find(o=>o.index===g.plot),r=run(g.id)
   for(let j=0;j<=12;j++){
     const s=g.s+(j/12-.5)*g.width
     const p=r.at(s,g.k*outer(r,s,g.k))
     assert.ok(!collides(parcels[plot.parcel],...p,.001),g.plot+' en '+p)
   }
   assert.ok(game.safe(move(g.door,yaw(g.door,g.p),.57),.31),g.plot)
 }
})

test('Reservas, mobiliario y accesos al puente quedan fuera de los itinerarios',()=>{
 const cars=parked.filter(t=>t.viario)
 assert.equal(cars.length,v.slots.filter(q=>q.occupied).length)
 for(const car of cars){
   assert.ok(!game.safe(car.p,.3))
   assert.ok(v.slots.some(t=>t.occupied&&dist(t.p,car.p)<.01&&t.a===car.a))
   assert.ok(!parked.some(other=>other!==car&&overlap(car.p,car.a,other,trafficModel(car.seed).size)))
 }
 for(const item of v.sites)assert.ok(game.blocked(...item.p,.02),item.kind)
 assert.ok(game.blocked(...centre,.05))
 assert.ok(game.blocked(...v.island.centre,.05))
 for(const line of v.walks)along(line,.36,p=>{
   assert.ok(game.safe(p,.3),'peatón en '+p)
   assert.ok(dist(p,centre)>6.8,'peatón en la glorieta')
 })
 const {route,stops}=streetWalk(map.street)
 assert.ok(stops.length>=13)
 along(route,.16,p=>assert.ok(game.safe(p,.39),'recorrido a pie en '+p))
})

test('En Jaume I la luz, la cola y la autorización peatonal comparten ciclo y orientación',()=>{
 assert.equal(v.stops.length,3)
 for(let t=0;t<92;t+=.25){
   assert.ok(phase('avenue',t)==='red'||phase('torre',t)==='red')
   for(const {group,p,a} of v.stops){
     if(canCross(group,t))assert.equal(phase(group,t),'red')
     const car={p:move(p,a,-16),a,v:5}
     assert.equal(Number.isFinite(signalDistance(v.stops,car,t)),phase(group,t)!=='green')
     assert.equal(signalDistance(v.stops,{...car,p:move(p,a,3)},t),Infinity)
   }
 }
 const centre=[-455.3,-75.7],south=at(467794281,-27),north=at(467794289,-149)
 const torre=at(224867485,-416),west=at(297971729,-502)
 for(const [start,end] of [[south,north],[north,south],[south,west],[north,west],[torre,north],[torre,south],[torre,west]]){
   const path=route(start,end)
   assert.ok(through(path,centre))
   assert.ok(path.length<26)
 }
})

test('Las dos rutas guiadas llegan sin saltos ni daños con ambas presentaciones de Ferrandis',()=>{
 for(const data of [map,{...map,street:null,inland:inlandPlan(map)}]){
   const s=simulation(data)
   for(const walk of [false,true]){
     let done=false
     s.onTourEnd=(tour,finished)=>{done=finished}
     s.t=0
     const c=startStreets(s,data,walk)
     c.running=walk
     assert.equal(c.id,walk?'centro-mar':'corte-estacio')
     const start=s.player().slice()
     c.pause();s.tick(1/60);assert.ok(dist(start,s.player())<.01);c.pause()
     let green=false
     for(let i=0;s.tour&&i<32000;i++){
       const p=s.player().slice()
       s.tick(1/60)
       assert.ok(dist(s.player(),p)<.15)
       if(!walk&&p[0]>-445.85&&s.car[0]<=-445.85)green=phase('torre',s.t)==='green'
     }
     if(!walk)assert.ok(green)
     assert.ok(done&&c.error<1.1&&!s.damage,c.id)
     assert.ok(Math.abs(c.metres-(walk?1793:683))<2)
   }
 }
})
