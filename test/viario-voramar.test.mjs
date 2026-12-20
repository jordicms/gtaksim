import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw,segment} from '../src/geo.js'
import {fleet} from '../src/vehicles.js'
import {bends} from '../src/guidance.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {edge,rise} from '../src/viario/curbs.js'
import {signalDistance,committedExit,laneAvailable,runningLane,phase,canCross,laneGuide} from '../src/viario/traffic.js'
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

test('C6–C7 · el paseo longitudinal de Vila-roig queda fuera de las tres calzadas',()=>{
 const trinchera=[-658.9,-1246.2],eje=yaw(trinchera,[-716.2,-1283.5])
 const aceras=new Set()
 for(const b of [v.c6,v.c7]){
   for(const p of b.walks.flat()){
     const q=segment(...p,trinchera,[-716.2,-1283.5])
     if(q.d>8||dist(p,trinchera)<9||dist(p,[-716.2,-1283.5])<15)continue
     const d=(p[0]-trinchera[0])*Math.cos(eje)+(p[1]-trinchera[1])*Math.sin(eje)
     assert.ok(Math.abs(d)>4.65,'Peatón sobre calzada en '+p)
     aceras.add(Math.sign(d))
   }
 }
 assert.equal(aceras.size,2)
})

test('C7 · Estellés está cortada a pie y en coche, también en la rejilla y en los extremos del muro',()=>{
 const b=v.c7,r=b.runs.get(24031178),centro=[-506.6,-1352.6],a=yaw(centro,[-498.4,-1380.9])
 for(let d=-3.96;d<4.42;d+=.13)assert.ok(!game.walkable(move(centro,a,0,d)))
 for(const k of [-1,1])for(const d of [-2.37,0,2.1])assert.ok(game.walkable(move(centro,a,k*.74,d)))
 const tramos=net.edges.filter(e=>e.r.via===r)
 assert.ok(tramos.length>=4)
 for(const e of tramos){
   assert.ok(e.r.local)
   assert.ok(segment(...centro,e.from.p,e.to.p).d>3.03)
 }
 const sur=at(r,-1344),norte=at(r,-1362)
 for(const [p,q] of [[norte,sur],[sur,norte]]){
   const camino=destino(q)(p)
   assert.ok(dist(camino.at(-1),q)<.08)
   assert.ok(camino.reduce((m,x,j)=>m+(j?dist(x,camino[j-1]):0),0)>300)
   for(let j=1;j<camino.length;j++)assert.ok(segment(...centro,camino[j-1],camino[j]).d>3)
 }
})

test('C7 · salidas de Baladres a Barcelona, semáforos y STOP de Ràdio Castelló en un solo sentido',()=>{
 const b=v.c7
 const guia=destino(at(b.runs.get(866472330),-1435))(at(b.runs.get(24030904),-145))
 for(const coche of fleet){
   const curva=bends(laneGuide(v.runs,guia,v.channels),coche,game.safe)
   assert.ok(curva.every(p=>game.safe(p,coche.size[1])))
   for(const p of curva)assert.ok(b.pavement(...p)<.035,'Bordillo de Baladres en '+p)
   assert.ok(curva.filter(([x,z])=>x<-232&&z<-1406&&z>-1418).length>6)
 }
 const e=net.edges.find(t=>t.r.id===498387451&&dist(t.to.p,[-246.4,-1407.1])<.01)
 assert.ok(e?.r.one)
 for(const seed of [.16,.75]){
   const carril=runningLane(e,e.from,seed)
   assert.equal(carril,seed<.5?-1.48:1.48)
   const op=committedExit({e,to:e.to,seed},e.to.links)
   assert.equal(op.length,1)
   assert.equal(op[0].e.r.id,866472330)
   assert.equal(op[0].next.p[1]>e.to.p[1],seed<.5)
 }
 const m=b.marks.find(t=>t.signal==='baladres')
 assert.ok(Math.abs(m.a-m.bars)>.4&&m.leave-m.enter>8.5)
 aPie([move(m.p,m.a,0,-m.from),move(m.p,m.a,0,m.far)])
 assert.equal(b.stops.length,3)
 assert.equal(b.sites.filter(q=>q.kind==='signal').length,3)
 for(const luz of b.stops){
   const {p,a,group}=luz
   assert.ok(b.marks.some(m=>m.signal===group))
   const coche={p:move(p,a,-8),a,v:2}
   for(const t of [5,28]){
     const verde=phase(group,t)==='green'
     assert.equal(canCross(group,t),!verde)
     const d=signalDistance(b.stops,coche,t)
     if(verde)assert.equal(d,Infinity)
     else assert.ok(Math.abs(d-5.05)<.01)
   }
 }
 const r=b.runs.get(519116965),tramo=net.edges.find(t=>t.r.via===r&&segment(...r.stop,t.from.p,t.to.p).d<.01)
 for(const [from,to] of [[tramo.to,tramo.from],[tramo.from,tramo.to]]){
   const coche={from,to,e:tramo,v:0,p:move(r.stop,yaw(from.p,to.p),-2.95)}
   assert.equal(signalDistance([],coche,3)<.01,from===tramo.to)
   assert.equal(signalDistance([],coche,3.8),Infinity)
 }
})

test('C7 · Baladres conserva cinco plazas de transferencia libres y un acceso continuo hasta la playa',()=>{
 const b=v.c7,plazas=b.slots.filter(q=>q.blue)
 assert.equal(plazas.length,5)
 for(const q of plazas){
   assert.equal(q.id,24030906)
   assert.ok(!q.occupied&&game.walkable(q.p,.6))
   const r=b.runs.get(q.id)
   aPie([q.p,r.at(q.s,-4.87)])
 }
 assert.ok(b.sites.some(t=>t.kind==='bench'&&t.detail==='azul'))
 assert.equal(b.sites.filter(t=>t.kind==='planter').length,3)
 aPie(map.street.villas.paths.find(t=>t.id==='arena-1392.7').p)
})

test('C7 · las vías peatonales y ciclistas enlazan con C6, sin invadir el cordón de las urbanizaciones',()=>{
 const b=v.c7
 for(const id of [390463584,878923041,24883678,71810110,71810137]){
   const l=b.links.find(q=>q.id===id)
   assert.ok(!net.edges.some(e=>e.r.id===id))
   aPie(l.p)
 }
 for(const p of siguientes.c7.islands)assert.ok(!game.walkable(p[0].map((x,i)=>(x+p[2][i])/2)))
 const r=b.runs.get(24031273),p=at(r,-522),original=map.roads.find(u=>u.id===r.id).p
 assert.ok(Math.abs(segment(...p,...original).d-.84)<.02)
 assert.ok(game.safe(p,1.02))
 assert.ok(net.edges.some(e=>e.r.via===r&&segment(...p,e.from.p,e.to.p).d<.01))
})

test('C7 · los cuatro giros desde Ràdio usan el asfalto del chaflán y dejan libres las aceras',()=>{
 const b=v.c7
 assert.equal(b.corners.length,4)
 for(const {curb,back} of b.corners){
   assert.ok(curb.length>=10)
   for(let j=0;j<curb.length;j++)assert.ok(dist(curb[j],back[j])>.54)
 }
 const punto=(id,n)=>at(b.runs.get(id),n)
 for(const [a,x,c,z] of [[24031212,-388,24031178,-1360.14],[519116966,-542,71810130,-541],
   [519116966,-512,24031273,-486],[24031212,-424,24031274,-434]]){
   const path=destino(punto(c,z))(punto(a,x))
   const guia=laneGuide(v.runs,path,v.channels)
   assert.ok(guia.some((p,i)=>dist(p,path[i])>1))
   for(const coche of fleet){
     const curva=bends(guia,coche,game.safe)
     for(let j=1;j<curva.length;j++){
       const p=curva[j-1],q=curva[j]
       for(let d=0;d<dist(p,q);d+=.22){
         const u=move(p,yaw(p,q),d)
         assert.ok(game.safe(u,coche.size[1]),'Obstáculo en giro a '+c+' en '+u)
         assert.ok(b.pavement(...u)<.034,'Bordillo en giro a '+c+' en '+u)
       }
     }
   }
 }
})
