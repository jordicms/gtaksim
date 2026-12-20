import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {edge,rise} from '../src/viario/curbs.js'
import {signalDistance,committedExit,laneAvailable} from '../src/viario/traffic.js'
import {siguientes} from '../src/viario/continuacion.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:v,parked,obstacles}=map.street=survey(map)
const game=simulation(map),net=game.net
const at=(r,n,d=0)=>r.at(r.chain(n),d)
function aPie(p,radio=.32){
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],n=Math.ceil(dist(a,b)/.19)
   for(let j=0;j<=n;j++){
     const q=move(a,yaw(a,b),dist(a,b)*j/n)
     assert.ok(game.walkable(q,radio),'Obstáculo a pie en '+q)
   }
 }
}
const destino=p=>net.gps(net.snap(p,true))

test('C6 · las seis cebras de Joan Fuster enlazan por tres refugios, con el seto sólido solo entre pasos',()=>{
 const b=v.c6
 const ids=[772875472,839714412,891004494]
 for(const id of ids){
   const {p}=map.roads.find(r=>r.id===id)
   assert.ok(b.links.some(t=>t.id===id))
   assert.ok(!net.edges.some(e=>e.r.id===id))
   for(const q of p){
     const marks=b.marks.filter(m=>dist(m.p,q)<.05)
     assert.equal(marks.length,1)
     const m=marks[0],r=b.runs.get(m.id)
     assert.ok(rise(r,m.s,-1)<.025)
     assert.equal(edge(r,m.s,1),1.755)
   }
   aPie([move(p[0],yaw(...p),-2.53),move(p[1],yaw(...p),2.53)])
 }
 for(const p of [[-690,-1150.89],[-583.6,-1126.86]])assert.ok(!game.walkable(p))
 const azules=b.slots.filter(q=>q.blue)
 assert.equal(azules.length,1)
 assert.equal(azules[0].id,866472331)
 assert.ok(!azules[0].occupied)
 assert.ok(b.sites.some(t=>t.detail==='straight'))
})

test('C6 · la bajada de Fuster no gira hacia Tirado y el STOP de València comparte línea con la simulación',()=>{
 const b=v.c6,bajada=b.runs.get(751103977),subida=b.runs.get(839714414)
 const e=net.edges.find(e=>e.r.via===bajada&&e.gpsTo)
 assert.ok(e)
 assert.ok(e.to.links.some(q=>q.e.r.id===839714413))
 const giro=committedExit({e,to:e.to},e.to.links)
 assert.deepEqual(giro.map(t=>t.e.r.id),[751103977])
 const hasta=at(subida,-694)
 for(const x of [-694,-646]){
   const ruta=destino(hasta)(at(bajada,x))
   assert.ok(dist(ruta.at(-1),hasta)<.1,'Sin ruta por la otra calzada')
   assert.ok(ruta.some(([x])=>x> -500),'El GPS debe salir por la glorieta')
 }
 const r=b.runs.get(329262088)
 const fin=net.edges.find(o=>o.r.id===r.id&&dist(o.to.p,r.at(r.length))<.03)
 const coche={e:fin,from:fin.from,to:fin.to,v:0,p:move(r.stop,r.angle(r.length),-2.95)}
 assert.ok(signalDistance([],coche,1)<.01)
 assert.ok(signalDistance([],coche,1.66)<.01)
 assert.equal(signalDistance([],coche,1.71),Infinity)
})

test('C6 · no hay atajo rodado por València. El eje peatonal continúa de Conde Bau al paseo y a la playa',()=>{
 const b=v.c6
 for(const id of [24030819,1122043821,24883581,24883584]){
   const tramos=net.edges.filter(e=>e.r.id===id&&e.r.via===b.runs.get(id))
   assert.ok(tramos.length&&tramos.every(e=>e.r.local))
 }
 for(const id of [1122043819,24034434]){
   assert.ok(!net.edges.some(e=>e.r.id===id))
   const t=b.links.find(o=>o.id===id)
   assert.ok(t)
   aPie(t.p)
 }
 const paso=map.roads.find(o=>o.id===24034434).p
 aPie(paso)
 const playa=map.street.villas.paths.find(q=>q.id==='arena-1173.3')
 assert.ok(playa?.wood)
 aPie(playa.p)
 const bierzo=parked.filter(t=>t.avenida&&dist(t.p,[-294,-1088])<15)
 assert.equal(bierzo.length,3)
 const bisbe=b.runs.get(24030673)
 for(const t of bierzo){
   const {s,d}=bisbe.project(...t.p)
   assert.ok(d<edge(bisbe,s,1)&&d>bisbe.w/2)
 }
 assert.ok(game.walkable([-289.2,-1087.37],.6))
})

test('C6 · la Vía Verde pasa al exterior de la glorieta. La rotonda, mesas y pretiles tienen contacto físico',()=>{
 const b=v.c6
 for(const link of b.links.filter(o=>o.via)){
   aPie(link.p)
   assert.ok(!net.edges.some(e=>e.r.id===link.id))
   assert.ok(v.c5.links.some(o=>o.id===link.id&&o.p.some(q=>link.p.some(p=>dist(p,q)<.01))))
 }
 assert.ok(!game.walkable([-742.03,-1162.84]))
 const anillo=b.runs.get(1017019714)
 for(let s=0;s<anillo.length;s+=.2)assert.ok(game.safe(anillo.at(s),1.08))
 for(const p of siguientes.c6.islands)assert.ok(obstacles.some(o=>o.p===p&&o.lote==='c6'))
 for(const p of [[-742.26,-1221.31],[-739.07,-1226.69]])assert.ok(!game.walkable(p))
})


test('C6 · paso alternativo por Juan Carlos I y Vila-roig sin anular el doble sentido',()=>{
 const b=v.c6
 const primero=net.edges.find(e=>e.r.id===71810126)
 const ultimo=net.edges.filter(e=>e.r.id===1231576550).at(-1)
 for(const e of [primero,ultimo]){
   assert.ok(e.narrow)
   assert.ok(!e.r.one&&!e.r.local)
   assert.ok(e.from.links.some(l=>l.e===e)&&e.to.links.some(l=>l.e===e))
 }
 for(const [a,b] of [[primero,ultimo],[ultimo,primero]]){
   const traffic=[{e:a,from:a.from}]
   assert.ok(laneAvailable(b,b.from,traffic))
   assert.ok(!laneAvailable(b,b.to,traffic))
   assert.ok(laneAvailable(b,b.to,[]))
 }
 const fila=b.slots.filter(q=>q.id===71810126)
 assert.ok(fila.length)
 for(const q of fila){
   const r=b.runs.get(q.id)
   assert.ok(r.project(...q.p).offset>=4.1)
   assert.ok(edge(r,q.s,1)>5.11)
 }
 assert.ok(b.sites.some(t=>t.detail==='priority'))
 for(const id of [1017019713,24031178,329262090]){
   const r=b.runs.get(id),e=net.edges.find(e=>e.r.via===r)
   assert.ok(e.r.local&&!e.r.one)
   const p=r.at(4),q=r.at(r.length-4)
   for(const [from,to] of [[p,q],[q,p]])assert.ok(dist(destino(to)(from).at(-1),to)<.08)
 }
})
