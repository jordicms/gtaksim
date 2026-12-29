import test from 'node:test'
import {paseoMedido} from '../src/parcelasB5/norte/tapiasPaseo.js'
import {paseoCasco} from '../src/parcelasC/casco/paseo.js'
import {paseoVillas} from '../src/parcelasC/villas/tapiasFrente.js'
import {paseoVoramar} from '../src/parcelasC/voramar/tramo.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw,segment} from '../src/geo.js'
import {fleet} from '../src/vehicles.js'
import {bends} from '../src/guidance.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {villasPlan} from '../src/villas.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {edge,rise,outer} from '../src/viario/curbs.js'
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
 const b=v.c7,r=b.runs.get(24031178),centro=[-506.6,-1352.6]
 // Verificación independiente de los dos extremos del paño sesgado.
 // El corte de la red sigue referido al mismo nodo de Estellés.
 const pared=[-506.48,-1353.01],a=yaw([-510.52,-1353.6],[-502,-1352.36])-Math.PI/2
 for(let d=-4.09;d<=4.54;d+=.052)assert.ok(!game.walkable(move(pared,a,0,d)))
 for(const k of [-1,1])for(const d of [-2.37,0,2.1])assert.ok(game.walkable(move(pared,a,k*.74,d)))
 // El cierre medido de la CP 1567 sustituye al jardín deducido de la BU 2875.
 assert.ok(!map.street.setbacks.plots.some(t=>t.index===2875))
 const frente=lotPlan(map).rows.find(t=>t.id==='vo-1567-0-1'),ancho=dist(frente.a,frente.b)
 assert.ok(ancho>18)
 for(let u=.1;u<ancho;u+=.12)assert.ok(game.walkable(frente.point(u,-.914),.428))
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
 // Tres junto a Baladres y el de Conde Bau 10 (vista pública de noviembre de 2024).
 assert.deepEqual(b.sites.filter(t=>t.kind==='planter').map(t=>t.p[1]< -1300).sort(),[false,true,true,true])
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

test('C8 · la tapia de Vistabella separa los dos fondos de saco también en el GPS',()=>{
 const r=v.c8.runs.get(586081310),c=[-317.5,-1471.3],a=yaw(c,[-327.2,-1453])
 assert.equal(r.w,3.95)
 for(let d=-3.51;d<2.77;d+=.12)assert.ok(!game.walkable(move(c,a,0,d)))
 for(const k of [-1,1])assert.ok(game.walkable(move(c,a,.86*k),.44))
 const accesos=net.edges.filter(e=>e.r.via===r)
 assert.ok(accesos.length>=3&&accesos.every(e=>e.r.local&&segment(...c,e.from.p,e.to.p).d>3))
 const izquierda=at(r,-1465),derecha=at(r,-1477)
 for(const [p,q] of [[izquierda,derecha],[derecha,izquierda]]){
   const camino=destino(q)(p)
   assert.ok(dist(camino.at(-1),q)<.08)
   assert.ok(camino.reduce((m,x,j)=>m+(j?dist(x,camino[j-1]):0),0)>400)
   for(let j=1;j<camino.length;j++)assert.ok(segment(...c,camino[j-1],camino[j]).d>3)
 }
})

test('C8 · el giro de Guarner conserva radio, doble sentido, pista segregada y cuneta exterior',()=>{
 const b=v.c8,j=b.runs.get(24031304),g=b.runs.get(71810113)
 const centro=[-459.18,-1529.75]
 assert.deepEqual(j.p.at(-1),g.p[0])
 for(const q of [...j.p.slice(-7),...g.p.slice(0,9)])assert.ok(Math.abs(dist(q,centro)-10.34)<.01)
 const arcos=net.edges.filter(e=>e.r.via===j||e.r.via===g)
 assert.ok(arcos.length>24)
 for(const e of arcos){
   assert.ok(!e.r.one)
   assert.ok(segment(-389.9,-1589,e.from.p,e.to.p).d>3.32)
 }
 const bici=b.links.find(t=>t.id===390463584),tierra=b.links.find(t=>t.id===1217387222)
 assert.equal(bici.w,2.55)
 aPie(bici.p,.74)
 aPie(tierra.p,.59)
 for(const id of [bici.id,tierra.id])assert.ok(!net.edges.some(e=>e.r.id===id))
 for(let i=12;i<82;i+=1.3){
   const p=j.at(i,4.87),h=map.street.height
   assert.equal(b.pavement(...p),.02)
   assert.ok(b.pavement(...j.at(i,6.23))>.11)
   assert.ok(h(...j.at(i,16))-h(...j.at(i))>2)
   assert.ok(Math.abs(h(...p)-h(...j.at(i)))<.17)
 }
 assert.ok(!game.walkable([-484.17,-1533.26],.15))
 assert.ok(!game.walkable(j.p[0]))
})

test('C8 · se cede detrás de la línea solo al salir a Barcelona y se cruzan los cuatro pasos a cota rebajada',()=>{
 const b=v.c8,r=b.runs.get(71810113)
 const e=net.edges.find(t=>t.r.via===r&&segment(...r.stop,t.from.p,t.to.p).d<.01)
 assert.ok(e&&r.hold>8.6)
 for(const [from,to] of [[e.from,e.to],[e.to,e.from]]){
   const v={from,to,e,v:0,p:move(r.stop,yaw(from.p,to.p),-2.95)}
   assert.equal(signalDistance([],v,2)<.01,from===e.from)
   assert.equal(signalDistance([],v,2.8),Infinity)
 }
 const avenida=b.runs.get(866472330)
 for(let s=112;s<=117;s+=.2)assert.ok(outer(avenida,s,-1)<5.9)
 assert.equal(b.marks.length,4)
 for(const m of b.marks){
   const via=b.runs.get(m.id)
   for(const k of [-1,1])assert.ok(rise(via,m.s,k)<.025)
   aPie([move(m.p,m.a,0,-m.from),move(m.p,m.a,0,m.far)])
 }
 const curva=b.marks.find(m=>m.p[0]===-456.6)
 assert.ok(curva.far>4.8&&curva.from>4.2)
})

test('C8 · el chaflán de Holanda enlaza con l’Alger sin barrer el cordón de la primera plaza',()=>{
 const ruta=destino(at(v.c8.runs.get(24031275),-417))(at(v.c7.runs.get(71810130),-557))
 const guia=laneGuide(v.runs,ruta,v.channels)
 assert.ok(guia.some(p=>dist(p,[-483.48,-1490.67])<.04))
 for(const coche of fleet){
   const curva=bends(guia,coche,game.safe)
   for(let i=1;i<curva.length;i++){
     const a=curva[i-1],q=curva[i]
     for(let l=0;l<dist(a,q);l+=.18){
       const p=move(a,yaw(a,q),l)
       assert.ok(game.safe(p,coche.size[1]),'Obstáculo en '+p)
       assert.ok(v.c8.pavement(...p)<.034,'Bordillo en '+p)
     }
   }
 }
})

test('C8 · el pasaje entre jardines y las dos pasarelas quedan separados de la escalera de Villa Elisa',()=>{
 const pasaje=v.c8.runs.get(525637952),l=map.street.villas
 const tramos=net.edges.filter(e=>e.r.via===pasaje)
 assert.ok(tramos.length&&tramos.every(t=>t.r.local&&!t.gpsTo&&!t.gpsFrom))
 aPie([...pasaje.p,l.at(-1495.5)])
 for(const z of [-1488.67,-1578.16]){
   const salida=l.paths.find(t=>t.id==='arena'+z)
   assert.ok(salida?.wood)
   aPie(salida.p,.65)
   assert.equal(l.pavement(...l.at(z,12)),.018)
 }
 for(const z of [-1566.8,-1495.5])assert.ok(!l.paths.some(t=>t.id==='arena'+z))
 const z=-1601.3
 const d=[7.52,8.1,8.56,9.24].map(x=>l.pavement(...l.at(z,x)))
 assert.deepEqual(d,[.326,.225,.124,.024])
 aPie([l.at(z),l.at(z,11)],1.08)
 assert.ok(l.pavement(...l.at(-1451,12.87))>.03)
 assert.ok(game.walkable(l.at(-1451,12.87),.39))
 assert.equal(l.pavement(...l.at(-1451,14.54)),0)
 // Sólo C8, con la partición de jardín anterior a la rectificación del lado de mar.
 const base=villasPlan({...map,buildings:[]}).walls,privado=t=>t.kind!=='sea'&&v.c8.inside(t.p[0],t.p[1])
 assert.deepEqual(extremos(base.filter(privado)),tramosJardin([[-1620.3,1],[-1585.8,4],[-1561.65,18],[-1489.2,14]]))
 // Las fincas llevan ahora su cierre medido: ni un paño deducido, y todos sólidos.
 assert.ok(!l.walls.some(privado))
 const cierres=lotPlan(map).rows.filter(t=>t.id.startsWith('vo-')&&[t.a,t.b].every(([x,z])=>x>-62&&v.c8.inside(x,z)))
 assert.ok(cierres.length>9)
 for(const t of cierres){
   const w=dist(t.a,t.b)
   for(let u=.3;u<w-.2;u+=.25)if(!(t.entries||[]).some(e=>Math.abs(e.u-u)<e.w/2+.3))
     assert.ok(game.blocked(...t.point(u,t.wall[1]/2),.012),t.id+' abierto en '+u)
 }
})

function extremos(walls){
 return walls.map(({p,l})=>{
   const dz=l*Math.cos(p[2])/2
   return [p[1]-dz,p[1]+dz].map(z=>+z.toFixed(5))
 })
}
function tramosJardin(series){
 return series.flatMap(([z,n])=>Array.from({length:n},(_,i)=>
   [z+3.45*i,z+3.45*(i+1)].map(t=>+t.toFixed(5))))
}

test('Artola · las cinco tapias sustituyen exactamente los dos grupos de jardín sin alterar el pretil',()=>{
 // Misma costa y viario sin el catastro que habilita las tapias medidas.
 const base=villasPlan({...map,buildings:[]}).walls
 const villas=map.street.villas.walls
 const garden=base.filter(t=>t.kind!=='sea')
 assert.equal(garden.length,355)
 const replaced=t=>t.kind!=='sea'&&t.p[1]>=-195.9&&t.p[1]<=-100.1
 assert.deepEqual(extremos(garden.filter(replaced)),tramosJardin([[-195.45,16],[-129.9,6]]))
 // B5 mide el tramo contiguo de Bernat Artola, de La Corte 23 a Ordesa, y
 // el casco, las villas de Artola 3 a 22 que cierran hacia el mar.
 // C mide además el paseo de les Vil·les, de Pilar Coloma a las torres, y el
 // de Voramar, hasta el hotel.
 const b5=paseoMedido(map),casco=paseoCasco(map),villasC=paseoVillas(map),voramar=paseoVoramar(map)
 const retained=base.filter(t=>!replaced(t)&&!(t.kind!=='sea'&&(b5(t.p[1])||casco(t.p[1])||villasC(t.p[1])||voramar(t.p[1]))))
 // Se conserva cada muro restante, incluido el pretil.
 assert.deepEqual(villas,retained)
 // La tapia de Ordesa arranca en la esquina de Tamarindos, sin hueco.
 const ordesa=lotPlan(map).rows.find(t=>t.id==='artola-ordesa')
 assert.deepEqual(ordesa.a,[-37,-195.9])
 for(let u=.05;u<2.4;u+=.05){
   const [x,z]=ordesa.point(u,ordesa.wall[1]/2)
   assert.ok(game.blocked(x,z,.01),'Hueco en la unión con Tamarindos')
 }

 const ids=['artola-tamarindos','artola-celosia','artola-arcos','artola-rosa','artola-madera']
 const rows=lotPlan(map).rows.filter(t=>ids.includes(t.id))
 assert.deepEqual(rows.map(t=>t.id),ids)
 const corners=[[-37,-195.9],[-32.4,-164.2],[-29.7,-147.3],[-27.4,-129.5],[-25,-111.5],[-24.4,-100.1]]
 for(const [i,row] of rows.entries()){
   assert.deepEqual([row.b,row.a],corners.slice(i,i+2))
   // La unión de paños y cancelas cubre cada frente una sola vez.
   const doors=(row.entries||[]).map(({u,w,leaf,recess=0})=>{
     assert.ok(leaf&&game.blocked(...row.point(u,recess+.04),.01),row.id+' cancela')
     return [u-w/2,u+w/2]
   })
   let last=0
   for(const [a,b] of [...row.spans,...doors].sort(([a],[b])=>a-b)){
     assert.ok(b>a&&Math.abs(last-a)<1e-6,row.id+' discontinuidad en '+a)
     last=b
   }
   assert.ok(Math.abs(last-row.length)<1e-6,row.id)
   for(const [a,b] of row.spans){
     for(let u=a+.03;u<b;u+=.1)assert.ok(game.blocked(...row.point(u,row.wall[1]/2),.01),row.id+' muro '+u)
   }
 }
})

test('C9 · la Vía Verde conserva sus dos bandas hasta C8 y cruza a nivel tras el estribo',()=>{
 const b=v.c9
 for(const id of [390463584,1217387222]){
   const senda=b.links.find(o=>o.id===id),otra=v.c8.links.find(o=>o.id===id)
   assert.ok(senda&&otra)
   assert.ok([senda.p[0],senda.p.at(-1)].some(p=>[otra.p[0],otra.p.at(-1)].some(q=>dist(p,q)<.001)))
   aPie(senda.p)
   assert.ok(!net.edges.some(e=>e.r.id===id))
 }
 const bici=b.links.find(o=>o.id===390463584),pasos=b.marks.filter(m=>m.bici)
 assert.equal(pasos.length,2)
 assert.equal(b.marks.length-pasos.length,5)
 for(const m of pasos){
   assert.ok(bici.p.some(p=>dist(p,m.p)<.02))
   assert.ok(b.repainted.has(m.p.map(x=>+x.toFixed(1)).join(',')))
   for(const lado of [-1,1])assert.ok(rise(b.runs.get(m.id),m.s,lado)<.024)
 }
 const m=pasos.find(m=>m.id===71810132),espera=move(m.p,m.a,0,-m.from)
 // Línea recorrida por el coche al salir del paso inferior.
 assert.ok(segment(...espera,[14.75,-1797.05],[10.16,-1800.28]).d>2.21)
 aPie([espera,m.p],.52)
 aPie([[.41,-1778.57],[5.54,-1785.33],[12.21,-1795.79],[16.9,-1802.9]])
})

test('C9 · parada y semáforos en el acceso al hotel, batería hacia la playa y acceso peatonal entre pretiles',()=>{
 const b=v.c9,p=b.runs.get(45561371),u=b.runs.get(24030998)
 assert.deepEqual(p.bays.map(o=>[o.k,o.type]),[[-1,'across'],[1,'parallel']])
 assert.ok(b.slots.some(o=>o.id===p.id&&o.k===-1&&o.occupied))
 assert.equal(b.sites.filter(o=>o.kind==='signal').length,6)
 assert.equal(b.marks.filter(o=>o.signal==='avenue').length,4)
 const e=net.edges.find(t=>t.r.via===u&&segment(...u.stop,t.from.p,t.to.p).d<.01)
 assert.ok(e.r.one&&e.r.local)
 const {from,to}=e,actor={e,from,to,v:0,p:move(u.stop,yaw(from.p,to.p),-2.95)}
 assert.ok(signalDistance([],actor,3)<.03)
 assert.equal(signalDistance([],actor,3.8),Infinity)
 assert.ok(!game.walkable([-13.03,-1682.2]))
 // Los dos pasos permanecen abiertos al ocupar las plazas contiguas.
 aPie([[-21.74,-1671.8],[-13,-1671]],.84)
 aPie([[-21.08,-1689.2],[1.09,-1686.16]],.4)
 aPie([[138.3,-1869.11],[160.4,-1878.46]],.341)
 aPie([p.p.at(-1),[-19.69,-1667.81],[-14.28,-1667.44],[-5.48,-1666.78]],.51)
})

test('C9 · la salida alta de la bolsa no da acceso en sentido contrario',()=>{
 const b=v.c9,p=b.runs.get(562037969),t=b.runs.get(24883771)
 const arcos=net.edges.filter(e=>e.r.via===p)
 assert.ok(arcos.length>=12&&arcos.every(e=>e.r.one&&e.r.local))
 assert.ok(arcos.every(e=>!e.to.links.some(q=>q.e===e)))
 assert.equal(p.bays.length,4)
 assert.ok(b.slots.filter(q=>q.id===p.id).length>=30)
 const ida=destino(p.at(23))(at(t,67))
 const vuelta=destino(at(t,67))(p.at(23))
 assert.ok(ida.some(q=>dist(q,p.p[0])<.001))
 assert.ok(vuelta.some(q=>dist(q,p.p.at(-1))<.001))
 assert.ok(!vuelta.some(q=>dist(q,p.p[0])<.001))
})

test('C9 · la puerta de Gurugú limita la red pública y se mantiene el acceso de la Pedrera',()=>{
 const b=v.c9,calle=b.runs.get(24033835),p=b.runs.get(586081336)
 const privados=net.edges.filter(e=>[24033475,24883717,24883718].includes(e.r.id))
 assert.ok(privados.length>9&&privados.every(e=>!e.from.main&&!e.to.main))
 const entrada=p.p.at(-1)
 assert.ok(net.snap(entrada,true).d<.01)
 const final=net.edges.filter(e=>e.r.via===calle&&e.from.p[0]<=-124.2)
 assert.ok(final.length>=3&&final.every(e=>e.turnout&&e.from.main&&e.to.main))
 const ruta=destino(at(calle,-151))(at(calle,-12))
 assert.ok(ruta.some(q=>dist(q,[-91.2,-1848.2])<.01))
 assert.ok(dist(ruta.at(-1),at(calle,-151))<.01)
})

test('C9 · el pretil retiene la carretera, la acera y sus peatones van solo por la ladera',()=>{
 const b=v.c9,r=b.runs.get(1499723753),h=map.street.height,s=r.chain(93.7)
 assert.ok(h(...r.at(s))-h(...r.at(s,-13))>1.3)
 assert.ok(!game.walkable(r.at(s,-3.89)))
 assert.ok(!game.walkable(r.at(s,4.98)))
 assert.equal(r.walkSide,1)
 assert.equal(outer(r,s,-1),0)
 aPie([[24.04,-1771.24],[155.53,-1824.78],[175.4,-1834.5]])
 for(const l of b.walks)for(const p of l){
   const q=r.project(...p)
   if(q.s>4&&q.s<r.length-4&&q.d<4.64)assert.ok(q.offset>r.w/2)
 }
})

test('C9 · las curvas del GPS respetan los bordillos y las isletas del puente y de Gurugú',()=>{
 const b=v.c9
 const guion=JSON.parse(readFileSync('scripts/viario-c9/recorridos.json'))
 const lugar=([nombre,id,n])=>at(v[nombre].runs.get(id),n)
 for(const [name,desde,hasta] of guion.rutas){
   const path=destino(lugar(hasta))(lugar(desde))
   const guia=laneGuide(v.runs,path,v.channels)
   for(const car of fleet){
     const curva=bends(guia,car,game.safe)
     for(let i=1;i<curva.length;i++){
       const p=curva[i-1],q=curva[i]
       for(let s=0;s<dist(p,q);s+=.36){
         const u=move(p,yaw(p,q),s)
         if(!b.inside(...u))continue
         assert.ok(game.safe(u,.98)&&b.pavement(...u)<.047,name+' giro sobre obstáculo en '+u)
       }
     }
   }
 }
})
