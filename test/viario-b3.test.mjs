import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {collides,dist,move,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {overlap} from '../src/contact.js'
import {trafficModel} from '../src/vehicles.js'
import {inA,profileA} from '../src/viario/sections.js'
import {edge,outer,opening} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {lotsOf,lotAt,lotPath,lotRemainder,lotMarks,lotPavement} from '../src/viario/lots.js'
import {enB1} from '../src/viario/b1/secciones.js'
import {enB2} from '../src/viario/b2/secciones.js'
import {enB3,perfiles,acceso,guiadas,aparcamiento,pasos,limites,deA} from '../src/viario/b3/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {viario:a,parked,obstacles}=map.street
const b=a.b3
const game=simulation(map)
const run=id=>b.runs.get(id)
const way=id=>map.roads.find(t=>t.id===id)
const middle=(p,q)=>p.map((x,j)=>(x+q[j])/2)
const edges=game.net.edges.filter(e=>enB3(...middle(e.from.p,e.to.p)))
const route=(start,finish)=>game.net.gps(game.net.snap(finish,true))(start)
const lots=lotsOf(a)
// Ejes de A que siguen en B3: los cinco de `deA` y la Gran Avinguda.
const compartidas=map.roads.filter(r=>b.runs.has(r.id)&&lots.filter(l=>l.runs.has(r.id)).length>1)

test('B3 ocupa sus cuatro casillas y no pisa los lotes anteriores',()=>{
 const keys=['-5,-2','-4,-2','-3,-2','-2,-2']
 for(let i=-11;i<2;i++)for(let j=-4;j<4;j++)for(const d of [0,.001,179.999]){
   const x=i*180+d,z=j*180+d
   assert.equal(enB3(x,z),keys.includes(i+','+j))
   assert.ok([enB3(x,z),inA(x,z),enB1(x,z),enB2(x,z)].filter(Boolean).length<=1)
   assert.equal(enB3(x,z),limites.some(([x0,x1,z0,z1])=>x>=x0&&x<x1&&z>=z0&&z<z1))
 }
 assert.ok(lots.includes(b))
 assert.equal(lotAt(a,-600,-270),b)
 assert.equal(lotAt(a,-600,-100),a)
 // Al norte sigue el lote C1.
 assert.equal(lotAt(a,-600,-400),a.c1)
 assert.equal(lotAt(a,-600,-600),a.c2)
})

test('Cada eje de A conserva sus medidas al cruzar Z = −180',()=>{
 // Con A. Europa y Las Vegas siguen además en B5, y Àfrica, Clot y
 // Pérez Bayer en C1: ver sus pruebas.
 assert.deepEqual(compartidas.filter(r=>a.runs.has(r.id)).map(r=>r.id).sort((x,y)=>x-y),[...deA,467794289].sort((x,y)=>x-y))
 assert.deepEqual(compartidas.filter(r=>!a.runs.has(r.id)).map(r=>r.id).sort((x,y)=>x-y),[23995891,24034795,24034798,71810138,316359130])
 for(const r of compartidas.filter(r=>a.runs.has(r.id))){
   const [w,left,right]=profileA(r.id),u=run(r.id),o=a.runs.get(r.id)
   assert.deepEqual([u.w,u.left,u.right],[w,left,right],r.id)
   assert.deepEqual([o.w,o.left,o.right],[w,left,right],r.id)
   // Los tipos de A llevan reglas de su propio tramo y no pasan a B3.
   assert.ok(['b1','b1-eje'].includes(u.kind),r.id)
 }
})

test('El tramo se elige por posición: cada lado se dibuja una sola vez',()=>{
 let cruces=0
 for(const r of compartidas)for(let i=1;i<r.p.length;i++){
   const p=r.p[i-1],q=r.p[i],l=dist(p,q),resto=lotRemainder(a,r,i)
   const en=resto&&[dist(p,resto[0])/l,dist(p,resto[1])/l]
   let previo
   for(let t=.01;t<1;t+=Math.min(.02,.5/l)){
     const m=p.map((x,j)=>x+(q[j]-x)*t)
     const duenos=lots.filter(o=>o.inside(...m)&&o.runs.get(r.id)?.project(...m).d<.01)
     const generico=resto===undefined||!!en&&t>en[0]+1e-9&&t<en[1]-1e-9
     assert.equal(duenos.length+(generico?1:0),1,r.id+' en '+m)
     const dueno=duenos[0]??null
     if(previo!==undefined&&previo!==dueno)cruces++
     previo=dueno
     if(dueno)assert.notEqual(dueno.road(r,m,m),r)
   }
 }
 assert.ok(cruces>=6,cruces)
})

test('Los nodos de navegación conservan el corte de Z = −180 y el GPS lo cruza',()=>{
 for(const r of compartidas){
   const path=lotPath(a,r),partes=lots.map(o=>o.paths.get(r.id)).filter(Boolean)
   assert.ok(partes.length>=1,r.id)
   let j=-1
   for(const v of r.p){
     const k=path.indexOf(v)
     assert.ok(k>j,r.id)
     j=k
   }
   for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])>.049,r.id+' nodo doble en '+path[i])
   for(const parte of partes)for(const v of parte){
     if(Math.abs(v[1]+180)<1e-6)assert.ok(path.some(q=>dist(q,v)<1e-6),r.id+' pierde el corte '+v)
   }
 }
 const jaume=run(467794289),ja=a.runs.get(467794289)
 const ruta=route(ja.at(ja.chain(-120)),jaume.at(jaume.chain(-300)))
 assert.ok(ruta.length>3)
 for(let i=1;i<ruta.length;i++)assert.ok(dist(ruta[i-1],ruta[i])<60)
})

test('Cota y colisión coinciden a ambos lados de Z = −180',()=>{
 const {northPavement}=map.street
 let pares=0
 const conA=compartidas.filter(r=>a.runs.has(r.id))
 for(const r of conA){
   const u=a.runs.get(r.id),v=run(r.id)
   for(const s of [0,u.length])for(const t of [0,v.length]){
     if(dist(u.at(s),v.at(t))>1e-6)continue
     pares++
     const su=s?u.length-.1:.1,tv=t?v.length-.1:.1
     for(const k of [-1,1])assert.ok(Math.abs(edge(u,s,k)-edge(v,t,k))<.01,r.id+' bordillo '+edge(u,s,k)+' y '+edge(v,t,k))
     for(const [lot,x,n] of [[a,u,su],[b,v,tv]]){
       assert.ok(lot.pavement(...x.at(n))<=.022,r.id)
       assert.equal(northPavement(...x.at(n)),lot.pavement(...x.at(n)),r.id)
       assert.ok(game.walkable(x.at(n)),r.id)
     }
     for(const k of [-1,1]){
       const du=edge(u,su,k),dv=edge(v,tv,k),bu=outer(u,su,k),bv=outer(v,tv,k)
       if(!bu||!bv||opening(u,su,k)||opening(v,tv,k))continue
       const d=Math.max(du,dv)+.4
       if(d>Math.min(bu,bv)-.1)continue
       const yu=a.pavement(...u.at(su,k*d)),yv=b.pavement(...v.at(tv,k*d))
       assert.ok(Math.abs(yu-yv)<.03,r.id+' acera a '+yu+' y '+yv)
       assert.equal(lotPavement(a,...u.at(su,k*d)),yu)
     }
   }
 }
 assert.equal(pares,conA.length)
})

test('No se duplican plazas, pasos, vados ni coches con otros lotes',()=>{
 for(const o of lots)if(o!==b)for(const s of o.slots)for(const t of b.slots)assert.ok(dist(s.p,t.p)>1.9,'plaza doble en '+s.p)
 const marcas=lotMarks(a)
 for(const m of b.marks)for(const n of marcas)if(m!==n)assert.ok(dist(m.p,n.p)>1,'paso doble en '+m.p)
 // Una parcela a caballo del límite puede tener una entrada en cada lote.
 for(const g of b.gates)for(const o of lots)if(o!==b)assert.ok(!o.gates.some(h=>h.plot===g.plot&&dist(h.door,g.door)<.5),g.plot)
 const coches=parked.filter(t=>t.lote==='b3')
 for(const car of coches)assert.ok(!parked.some(other=>other!==car&&overlap(car.p,car.a,other,trafficModel(car.seed).size)),'coche sobre coche en '+car.p)
})

test('Cada sección deja la acera fuera de la calzada y de los edificios',()=>{
 const local=map.buildings.filter(o=>o.p.some(q=>enB3(...q)))
 for(const r of b.runs.values()){
   assert.ok(r.w>=3&&r.w<=6.6,r.id)
   for(let s=.5;s<r.length;s+=1.5)for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     assert.ok(d>=r.w/2-1e-9)
     if(!back)continue
     // Pérez Bayer: franja de bordillo junto al seto. Ensanche: aceras de
     // un metro escaso, como se ven en la ortofoto.
     if(!opening(r,s,k))assert.ok(back-d>=.59,r.id+' acera de '+(back-d).toFixed(2)+' en '+s)
     const p=r.at(s,k*(back-.05))
     assert.ok(!local.some(o=>collides(o.p,...p,0)),r.id+' pisa un edificio en '+p)
   }
 }
})

test('Sentidos y carriles de la red coinciden con los perfiles',()=>{
 assert.ok(edges.length>=150,edges.length)
 const unico=new Set(map.roads.filter(r=>r.one).map(r=>r.id))
 let con=0
 for(const e of edges){
   const profile=run(e.r.id)
   assert.equal(!!e.r.one,unico.has(e.r.id),e.r.name)
   if(!profile)continue
   con++
   // Escoin circula por su sección, como en A. El resto, por la del mapa.
   const guiada=guiadas.has(e.r.id)
   assert.equal(e.r.via,guiada?profile:undefined)
   assert.equal(e.r.w,guiada?profile.w:way(e.r.id).w)
   assert.ok(profile.project(...middle(e.from.p,e.to.p)).d<.01,e.r.name)
   assert.equal(!!e.r.local,acceso.has(e.r.id),e.r.name)
   for(const from of e.r.one?[e.from]:[e.from,e.to]){
     const to=from===e.from?e.to:e.from,angle=yaw(from.p,to.p)
     assert.equal(runningLane(e,from,.75)===undefined,!guiada)
     const lane=guiada?runningLane(e,from,.75):e.r.one&&e.r.w<=4.6?0:Math.min(2.2,e.r.w*.235)
     if(!e.r.local)assert.ok(lane+.9<=profile.w/2+1e-9,e.r.name+' carril a '+lane+' en calzada de '+profile.w)
     for(let i=0;i<e.l;i+=.42){
       const p=move(from.p,angle,i,lane)
       assert.ok(game.safe(p,1.02),e.r.name+' en '+p)
     }
   }
 }
 assert.ok(con>=90,con)
 assert.deepEqual([...acceso],[24034631])
 assert.deepEqual([...guiadas],[24034631])
})

test('Cada paso mapeado sobre un tramo tiene cebra, rebaje y travesía de bordillo a bordillo',()=>{
 assert.equal(b.marks.length,pasos.length)
 const sobre=([x,z])=>[...b.runs.values()].some(r=>{const h=r.project(x,z);return h.d<.3&&h.s>.5&&h.s<r.length-.5})
 let n=0
 for(const c of map.crossings){
   if(!enB3(c[0],c[1])||!sobre(c))continue
   n++
   assert.ok(b.repainted.has(c[0]+','+c[1]),c)
 }
 assert.equal(n,pasos.length)
 for(const m of b.marks){
   const r=run(m.id)
   assert.ok(Math.abs(m.enter+edge(r,m.s,-1))<1e-9&&Math.abs(m.leave-edge(r,m.s,1))<1e-9)
   assert.ok(r.cuts.some(c=>c.s===m.s&&c.width>=3.2))
   for(const car of parked)assert.ok(dist(car.p,m.p)>4.4,'coche sobre el paso de '+m.p)
 }
})

test('Las plazas quedan dentro de su bahía, lejos de bocas, vados y pasos',()=>{
 const cars=parked.filter(t=>t.lote==='b3'),slots=b.slots.filter(q=>q.occupied)
 assert.equal(cars.length,slots.length)
 assert.ok(cars.length>=12,cars.length)
 assert.ok(!cars.some(c=>c.viario)&&!obstacles.some(o=>o.lote==='b3'&&o.viario))
 for(const car of cars){
   assert.ok(enB3(...car.p))
   assert.ok(!game.safe(car.p,.3))
   const slot=slots.find(t=>dist(t.p,car.p)<.01&&t.a===car.a)
   assert.ok(slot)
   const r=run(slot.id),bay=r.bays.find(q=>q.k===slot.k&&q.lo<=slot.s&&q.hi>=slot.s)
   assert.ok(bay)
   assert.ok(!opening(r,slot.s,slot.k))
   assert.ok(!r.cuts.some(c=>c.k===slot.k&&Math.abs(c.s-slot.s)<c.width/2+2.5))
   const [,ancho]=trafficModel(car.seed).size,eje=Math.abs(r.project(...car.p).offset)
   assert.ok(eje-ancho>=r.w/2-.02&&eje+ancho<=r.w/2+bay.width+.02,slot.id+' coche fuera de su bahía en '+car.p)
 }
 for(const [id,k,,,width] of aparcamiento)assert.ok(run(id).bays.some(q=>q.k===k&&q.width===width),id)
})

test('Los vados solo rebajan el bordillo público y quedan registrados',()=>{
 for(const g of b.gates){
   const r=run(g.id)
   assert.ok(r&&enB3(...r.at(g.s)),g.plot)
   assert.ok(g.s>0&&g.s<r.length)
   // Distancia al eje, también junto a un quiebro del trazado.
   assert.ok(Math.abs(r.project(...g.p).d-edge(r,g.s,g.k))<.02,g.plot)
   if(g.drop)assert.ok(g.width>=2.4&&r.cuts.some(c=>c.gate===g.plot))
 }
 assert.ok(b.gates.length>=20)
})

test('La acera eleva al peatón y la calzada queda a cota de rodadura',()=>{
 const {northPavement}=map.street
 let cunas=0,aceras=0
 for(const r of b.runs.values())for(let s=4;s<r.length-4;s+=7){
   assert.ok(b.pavement(...r.at(s))<=.022,r.id)
   for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     if(!back||opening(r,s,k)||back-d<.6)continue
     const p=r.at(s,k*(d+back)/2),hit=r.project(...p),y=b.pavement(...p)
     if(hit.d>Math.abs(hit.offset)+.03){cunas++;continue}
     if(opening(r,hit.s,k))continue
     assert.ok(y>=.018&&y<=.112,r.id+' '+y)
     assert.equal(northPavement(...p),y)
     aceras++
   }
 }
 assert.ok(cunas<=6,cunas)
 assert.ok(aceras>=200,aceras)
})

test('Las marcas del lote se pintan sin errores, con cordón y cebras',()=>{
 const lineas=[]
 b.draw({viario:b,map,paint:'paint',strip:(layer,p,q,w,o,y,c)=>{
   assert.ok([...p,...q,w,y].every(Number.isFinite))
   lineas.push([p,q,w,y])
 }})
 assert.ok(lineas.length>b.marks.length*3)
 // El eje de la Gran Avinguda es una doble línea continua, como en la calle real;
 // no queda ninguna discontinua en el lote.
 const jaume=run(467794289),eje=lineas.filter(([p,q,w])=>w===.1&&jaume.project(...p).d<.5)
 assert.ok(!lineas.some(([p,q,w])=>w===.112))
 assert.ok(eje.length>=30&&eje.every(([p,q])=>[p,q].every(v=>Math.abs(jaume.project(...v).d-.13)<.01)))
 const lados=eje.map(([p])=>Math.sign(jaume.project(...p).offset))
 assert.equal(lados.filter(k=>k>0).length,lados.filter(k=>k<0).length)
})
