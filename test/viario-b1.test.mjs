import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {collides,dist,move,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {overlap} from '../src/contact.js'
import {trafficModel} from '../src/vehicles.js'
import {inA} from '../src/viario/sections.js'
import {edge,outer,opening} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {enB1,perfiles,acceso,aparcamiento,pasos,limites} from '../src/viario/b1/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {viario:a,parked,obstacles}=map.street
const b=a.b1
const game=simulation(map)
const run=id=>b.runs.get(id)
const at=(id,n,d=0)=>run(id).at(run(id).chain(n),d)
const middle=(p,q)=>p.map((x,j)=>(x+q[j])/2)
const edges=game.net.edges.filter(e=>enB1(...middle(e.from.p,e.to.p)))
const route=(start,finish)=>game.net.gps(game.net.snap(finish,true))(start)
const through=(path,p,tol=.05)=>path.some(q=>dist(p,q)<tol)

test('B1 ocupa las ocho casillas con suelo matemático y no pisa el lote A',()=>{
 const keys=['-9,-2','-8,-2','-9,-1','-8,-1','-9,0','-8,0','-9,1','-8,1']
 for(let i=-11;i<-5;i++)for(let j=-4;j<4;j++)for(const d of [0,.001,179.999]){
   assert.equal(enB1(i*180+d,j*180+d),keys.includes(i+','+j))
   assert.ok(!(enB1(i*180+d,j*180+d)&&inA(i*180+d,j*180+d)))
 }
 assert.ok(!enB1(-1260,0)&&enB1(-1260.001,0)&&enB1(-1620,-360)&&!enB1(-1620.001,0))
 assert.deepEqual(limites,[[-1620,-1260,-360,360]])
 for(const id of perfiles.keys()){
   assert.ok(!a.runs.has(id)&&b.runs.has(id),id)
   const r=run(id)
   for(const p of r.p)assert.ok(p[0]>=-1620&&p[0]<=-1260&&p[1]>=-360&&p[1]<=360,id+' en '+p)
 }
 for(const id of a.runs.keys())assert.ok(!b.runs.has(id))
 assert.equal(b.runs.size,perfiles.size)
})

test('El recorte coincide con el borde real y el resto de cada vía sigue en el juego',()=>{
 for(const r of map.roads){
   const parts=b.overrides.get(r.id)
   if(!parts)continue
   assert.ok(perfiles.has(r.id))
   for(let i=1;i<r.p.length;i++){
     if(parts[i]===undefined)continue
     const p=r.p[i-1],q=r.p[i]
     if(parts[i]===null){assert.ok(enB1(...middle(p,q)),r.id);continue}
     const [u,v]=parts[i]
     assert.ok(!enB1(...middle(u,v)),r.id)
     assert.ok([u,v].some(c=>Math.abs(c[0]+1260)<1e-6||Math.abs(c[0]+1620)<1e-6||Math.abs(Math.abs(c[1])-360)<1e-6),r.id)
   }
 }
 // Empalmes que salen del perímetro, documentados en la entrega.
 const salen=[...b.overrides].filter(([,parts])=>parts.some(Boolean)).map(([id])=>id).sort((x,y)=>x-y)
 assert.deepEqual(salen,[23970425,25924247,25924252,25924254,170245641,1553629398].sort((x,y)=>x-y))
})

test('Cada sección deja la acera fuera de la calzada y de los edificios',()=>{
 const local=map.buildings.filter(o=>o.p.some(q=>enB1(...q)))
 for(const r of b.runs.values()){
   // La Granja de Marinus Rich es un camino de grava de 2,9 m.
   assert.ok(r.w>=2.9&&r.w<=7.6,r.id)
   for(let s=.5;s<r.length;s+=1.5)for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     assert.ok(d>=r.w/2-1e-9)
     if(!back)continue
     if(!opening(r,s,k))assert.ok(back-d>=1.2,r.id+' acera de '+(back-d).toFixed(2)+' en '+s)
     const p=r.at(s,k*(back-.05))
     assert.ok(!local.some(o=>collides(o.p,...p,0)),r.id+' pisa un edificio en '+p)
   }
 }
})

test('Sentidos, accesos y carriles de la red coinciden con los perfiles',()=>{
 assert.ok(edges.length>=150)
 const unico=new Set(map.roads.filter(r=>r.one).map(r=>r.id))
 for(const e of edges){
   const profile=run(e.r.id)
   if(profile){
     // El tráfico de B1 sigue las reglas generales, sin perfil en la red.
     assert.equal(e.r.via,undefined)
     assert.equal(e.r.w,map.roads.find(t=>t.id===e.r.id).w)
     assert.ok(profile.project(...middle(e.from.p,e.to.p)).d<.01,e.r.name)
   }
   assert.equal(!!e.r.one,unico.has(e.r.id),e.r.name)
   assert.equal(e.to.links.some(l=>l.e===e),!e.r.one)
   assert.equal(!!e.r.local,acceso.has(e.r.id))
   if(!profile)continue
   for(const from of e.r.one?[e.from]:[e.from,e.to]){
     const to=from===e.from?e.to:e.from,angle=yaw(from.p,to.p)
     assert.equal(runningLane(e,from,.75),undefined)
     const lane=e.r.one&&e.r.w<=4.6?0:Math.min(2.2,e.r.w*.235)
     for(let i=0;i<e.l;i+=.42){
       const p=move(from.p,angle,i,lane)
       assert.ok(game.safe(p,1.02),e.r.name+' en '+p)
     }
   }
 }
 // Sentido único hacia el oeste en Teresa Tárrega y hacia el este en la Comba.
 for(const [id,sign] of [[25924247,-1],[23970425,1],[215621391,1]]){
   for(const e of edges.filter(e=>e.r.id===id))assert.ok((e.to.p[0]-e.from.p[0])*sign>-.01||Math.abs(e.to.p[1]-e.from.p[1])>1,id)
 }
})

test('El GPS respeta los sentidos y no ataja por la calle de solo destino',()=>{
 const estacio=at(24883037,-50),comba=at(23970425,-1300),tarrega=at(25924247,-1300),muntaner=at(25924252,-1300)
 // De la estación a la Comba se entra por la boca oeste.
 assert.ok(through(route(estacio,comba),[-1500.8,-261.2]))
 // Teresa Tárrega solo se recorre hacia la Mediterrània.
 const vuelta=route(tarrega,estacio)
 assert.ok(through(vuelta,[-1543,-99.8]))
 const ida=route(estacio,tarrega)
 assert.ok(!through(ida,[-1414.4,-69]))
 // Cuarter entre la Comba y Muntaner no sirve de atajo, pero admite destino.
 const paso=route(comba,muntaner)
 assert.ok(!paso.some(p=>run(75746296).project(...p).d<.05&&p[1]>-240&&p[1]<-145))
 const destino=at(75746296,-200)
 assert.ok(route(comba,destino).length>1)
 for(const path of [vuelta,ida,paso])for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])<60)
})

test('Cada paso mapeado tiene cebra, rebaje y travesía de bordillo a bordillo',()=>{
 assert.equal(b.marks.length,pasos.length)
 const sobre=([x,z])=>[...b.runs.values()].some(r=>{const h=r.project(x,z);return h.d<.3&&enB1(x,z)})
 for(const c of map.crossings){
   if(!enB1(c[0],c[1])||!sobre(c))continue
   assert.ok(b.repainted.has(c[0]+','+c[1]),c)
   assert.ok(!a.repainted.has(c[0]+','+c[1]))
 }
 assert.ok(b.repainted.size>=pasos.length)
 for(const m of b.marks){
   const r=run(m.id)
   assert.ok(Math.abs(m.enter+edge(r,m.s,-1))<1e-9&&Math.abs(m.leave-edge(r,m.s,1))<1e-9)
   assert.ok(r.cuts.some(c=>c.s===m.s&&c.width>=3.2))
   for(const car of parked)assert.ok(dist(car.p,m.p)>4.4,'coche sobre el paso de '+m.p)
 }
})

test('Las plazas quedan dentro de su bahía, lejos de bocas, vados y pasos',()=>{
 const cars=parked.filter(t=>t.lote==='b1'),slots=b.slots.filter(q=>q.occupied)
 assert.equal(cars.length,slots.length)
 assert.ok(cars.length>=40)
 assert.ok(!cars.some(c=>c.viario)&&!obstacles.some(o=>o.lote==='b1'&&o.viario))
 for(const car of cars){
   assert.ok(enB1(...car.p))
   assert.ok(!game.safe(car.p,.3))
   const slot=slots.find(t=>dist(t.p,car.p)<.01&&t.a===car.a)
   assert.ok(slot)
   const r=run(slot.id),bay=r.bays.find(q=>q.k===slot.k&&q.lo<=slot.s&&q.hi>=slot.s)
   assert.ok(bay&&bay.type!=='existing')
   assert.ok(!opening(r,slot.s,slot.k))
   assert.ok(!r.cuts.some(c=>c.k===slot.k&&Math.abs(c.s-slot.s)<c.width/2+2.5))
   assert.ok(!parked.some(other=>other!==car&&overlap(car.p,car.a,other,trafficModel(car.seed).size)))
 }
 for(const [id,k,,,width] of aparcamiento)assert.ok(run(id).bays.some(q=>q.k===k&&q.width===width),id)
})

test('Los vados solo rebajan el bordillo público y quedan registrados',()=>{
 for(const g of b.gates){
   const r=run(g.id)
   assert.ok(r&&enB1(...g.door))
   assert.ok(Math.abs(dist(g.p,r.at(g.s))-edge(r,g.s,g.k))<.02)
   if(g.drop)assert.ok(g.width>=2.4&&r.cuts.some(c=>c.gate===g.plot))
 }
 assert.ok(!a.gates.some(g=>enB1(...g.door)))
})

test('La acera eleva al peatón y la calzada queda a cota de rodadura',()=>{
 const {northPavement}=map.street
 let cunas=0
 for(const r of b.runs.values())for(let s=4;s<r.length-4;s+=7){
   assert.equal(b.pavement(...r.at(s)),0,r.id)
   for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     if(!back||opening(r,s,k)||back-d<.6)continue
     const p=r.at(s,k*(d+back)/2),hit=r.project(...p),y=b.pavement(...p)
     // En el exterior de un quiebro el punto ya no cae sobre su tramo.
     if(hit.d>Math.abs(hit.offset)+.03){cunas++;continue}
     assert.ok(y>=.022&&y<=.112,r.id+' '+y)
     assert.equal(northPavement(...p),y)
   }
 }
 assert.ok(cunas<=4)
})
