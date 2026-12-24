import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {collides,dist,move,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {jump} from '../src/trips.js'
import {overlap} from '../src/contact.js'
import {trafficModel} from '../src/vehicles.js'
import {inA,profileA} from '../src/viario/sections.js'
import {edge,outer,opening} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {lotsOf,lotAt,lotPath,lotRoad,lotRemainder,lotRepainted,lotMarks,lotPavement} from '../src/viario/lots.js'
import {enB1,perfiles as perfilesB1} from '../src/viario/b1/secciones.js'
import {enB2,perfiles,acceso,aparcamiento,pasos,limites,deA} from '../src/viario/b2/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {viario:a,parked,obstacles}=map.street
const b1=a.b1,b=a.b2
const game=simulation(map)
const run=id=>b.runs.get(id)
const way=id=>map.roads.find(t=>t.id===id)
const at=(id,n,d=0)=>run(id).at(run(id).chain(n),d)
const middle=(p,q)=>p.map((x,j)=>(x+q[j])/2)
const edges=game.net.edges.filter(e=>enB2(...middle(e.from.p,e.to.p)))
const route=(start,finish)=>game.net.gps(game.net.snap(finish,true))(start)
const lots=lotsOf(a)
// Vías de B2 con sección en más de un lote: los cuatro ejes de B1, la
// Granja y los cinco de A. Los lotes posteriores comparten otras.
const compartidas=map.roads.filter(r=>b.runs.has(r.id)&&lots.filter(l=>l.runs.has(r.id)).length>1)

test('B2 ocupa sus seis casillas y no pisa los lotes A ni B1',()=>{
 const keys=['-7,-2','-7,-1','-7,0','-7,1','-6,0','-6,1']
 for(let i=-11;i<-3;i++)for(let j=-4;j<4;j++)for(const d of [0,.001,179.999]){
   const x=i*180+d,z=j*180+d
   assert.equal(enB2(x,z),keys.includes(i+','+j))
   assert.ok([enB2(x,z),inA(x,z),enB1(x,z)].filter(Boolean).length<=1)
   assert.equal(enB2(x,z),limites.some(([x0,x1,z0,z1])=>x>=x0&&x<x1&&z>=z0&&z<z1))
 }
 assert.deepEqual(lots.slice(0,3),[a,b1,b])
 assert.equal(lotAt(a,-1200,-100),b)
 assert.equal(lotAt(a,-1300,-100),b1)
 assert.equal(lotAt(a,-1000,-100),a)
 // El punto exterior a B2 pertenece a la nueva casilla −8,2.
 assert.equal(lotAt({...a,lots:a.lots.filter(l=>l!==a.d1)},-1300,500),undefined)
 assert.ok(a.d1)
 assert.equal(lotAt(a,-1300,500),a.d1)
 assert.equal(lotAt(a,-1620,500),a.d1)
 // Al otro lado de la raya empieza Montemolino.
 assert.equal(lotAt(a,-1620.01,500),a.g1);assert.ok(a.g1)
})

test('Cada eje compartido conserva su perfil al cruzar un límite',()=>{
 assert.deepEqual(compartidas.map(r=>r.id).sort((x,y)=>x-y),[23970425,25924247,25924252,25924254,170245641,...deA].sort((x,y)=>x-y))
 for(const id of deA){
   const [w,left,right,kind]=profileA(id),r=run(id),o=a.runs.get(id)
   assert.deepEqual([r.w,r.left,r.right,r.kind],[w,left,right,kind])
   assert.deepEqual([o.w,o.left,o.right,o.kind],[w,left,right,kind])
 }
 for(const id of [25924247,25924252,25924254,170245641]){
   assert.deepEqual(perfiles.get(id),perfilesB1.get(id),id)
 }
 // La Comba conserva calzada y tipo. Cambian las aceras, que siguen la
 // fachada y la plaza. El trasdós norte no salta en el límite.
 assert.equal(perfiles.get(23970425)[0],perfilesB1.get(23970425)[0])
 assert.equal(outer(run(23970425),.2,-1),b1.runs.get(23970425).left)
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
     // La arista de tráfico es la del lote que contiene el punto.
     if(dueno)assert.notEqual(dueno.road(r,m,m),r)
   }
 }
 // Diez ejes cruzan un límite. La Granja y los de A, una vez cada uno.
 assert.ok(cruces>=10,cruces)
 // Ningún lote gana por orden: la Comba es de B1 al oeste y de B2 al este.
 const comba=way(23970425)
 assert.equal(lotAt(a,-1300,-241),b1)
 assert.equal(lotAt(a,-1200,-230),b)
 assert.notEqual(lotRoad(a,comba,[-1300,-241],[-1299,-241]),comba)
 assert.notEqual(lotRoad(a,comba,[-1200,-230],[-1199,-230]),comba)
})

test('Los nodos de navegación conservan todos los cortes, una vez y en orden',()=>{
 for(const r of compartidas){
   if(r.walk)continue
   const path=lotPath(a,r),partes=lots.map(o=>o.paths.get(r.id)).filter(Boolean)
   assert.ok(partes.length>=1,r.id)
   if(partes.length<2){assert.equal(path,partes[0]);continue}
   let j=-1
   for(const v of r.p){
     const k=path.indexOf(v)
     assert.ok(k>j,r.id)
     j=k
   }
   for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])>.049,r.id+' nodo doble en '+path[i])
   // Los cortes exactos de cada límite siguen en la línea.
   for(const parte of partes)for(const v of parte){
     const borde=Math.abs(v[0]+1260)<1e-6||Math.abs(v[0]+1080)<1e-6||Math.abs(v[1])<1e-6
     if(borde)assert.ok(path.some(q=>dist(q,v)<1e-6),r.id+' pierde el corte '+v)
   }
 }
 // El GPS cruza los tres lotes sin saltos.
 const muntaner=route(b1.runs.get(25924252).at(b1.runs.get(25924252).chain(-1300)),at(25924252,-1200))
 assert.ok(muntaner.length>2&&muntaner.some(p=>Math.abs(p[0]+1260)<1e-6))
 const centro=route(at(455253324,-150),a.runs.get(23911143).at(a.runs.get(23911143).chain(-100)))
 for(const path of [muntaner,centro])for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])<60)
 assert.ok(centro.length>3)
})

test('Cota y colisión coinciden a ambos lados de cada límite',()=>{
 const {northPavement}=map.street
 let pares=0
 for(const r of compartidas){
   const partes=lots.filter(o=>o.runs.has(r.id)).map(o=>[o,o.runs.get(r.id)])
   for(const [o,u] of partes)for(const [p,v] of partes){
     if(o===p)continue
     // Extremo de un tramo que coincide con el extremo del otro.
     for(const s of [0,u.length])for(const t of [0,v.length]){
       if(dist(u.at(s),v.at(t))>1e-6)continue
       pares++
       const dentro=(x,n)=>n?x.length-.1:.1
       const su=dentro(u,s),tv=dentro(v,t)
       // El bordillo no salta: misma distancia al eje en el punto común.
       for(const k of [-1,1])assert.ok(Math.abs(edge(u,s,k)-edge(v,t,k))<.01,r.id+' bordillo '+edge(u,s,k)+' y '+edge(v,t,k))
       // Calzada a cota de rodadura y libre a ambos lados.
       // Las calles de plataforma única van enlosadas a 1,8 cm.
       for(const [lot,x,n] of [[o,u,su],[p,v,tv]]){
         assert.ok(lot.pavement(...x.at(n))<=.022,r.id)
         assert.equal(northPavement(...x.at(n)),lot.pavement(...x.at(n)),r.id)
         assert.ok(game.walkable(x.at(n)),r.id)
       }
       assert.equal(o.pavement(...u.at(su)),p.pavement(...v.at(tv)),r.id)
       // Mismo sentido almacenado: izquierda y derecha coinciden.
       for(const k of [-1,1]){
         const du=edge(u,su,k),dv=edge(v,tv,k),bu=outer(u,su,k),bv=outer(v,tv,k)
         if(!bu||!bv||opening(u,su,k)||opening(v,tv,k))continue
         const d=Math.max(du,dv)+.4
         if(d>Math.min(bu,bv)-.1)continue
         const yu=o.pavement(...u.at(su,k*d)),yv=p.pavement(...v.at(tv,k*d))
         assert.ok(Math.abs(yu-yv)<.03,r.id+' acera a '+yu+' y '+yv)
         assert.equal(lotPavement(a,...u.at(su,k*d)),yu)
       }
     }
   }
 }
 // Cada empalme se ve desde sus dos tramos.
 assert.ok(pares>=20,pares)
})

test('No se duplican plazas, pasos ni mobiliario entre lotes',()=>{
 const plazas=lots.flatMap(o=>o.slots.map(s=>[o,s]))
 for(const [o,s] of plazas)for(const [p,t] of plazas){
   if(o===p)continue
   assert.ok(dist(s.p,t.p)>1.9,'plaza doble en '+s.p)
 }
 const marcas=lotMarks(a)
 assert.equal(marcas.length,lots.reduce((n,o)=>n+o.marks.length,0))
 for(const m of marcas)for(const n of marcas)if(m!==n)assert.ok(dist(m.p,n.p)>1,'paso doble en '+m.p)
 for(const c of map.crossings){
   const key=c[0]+','+c[1],n=lots.filter(o=>o.repainted.has(key)).length
   assert.ok(n<=1,key)
   assert.equal(lotRepainted(a,key),n===1)
 }
 for(const g of b.gates)assert.ok(!a.gates.some(h=>h.plot===g.plot)&&!b1.gates.some(h=>h.plot===g.plot))
 // Cada coche pertenece a un solo lote y no se solapa con ningún otro.
 const coches=parked.filter(t=>t.lote==='b2')
 for(const car of coches)assert.ok(!parked.some(other=>other!==car&&overlap(car.p,car.a,other,trafficModel(car.seed).size)),'coche sobre coche en '+car.p)
})

test('El recorte coincide con el borde real y el resto de cada vía sigue en el juego',()=>{
 for(const r of map.roads){
   const parts=b.overrides.get(r.id)
   if(!parts)continue
   assert.ok(perfiles.has(r.id))
   for(let i=1;i<r.p.length;i++){
     if(parts[i]===undefined)continue
     const p=r.p[i-1],q=r.p[i]
     if(parts[i]===null){assert.ok(enB2(...middle(p,q)),r.id);continue}
     const [u,v]=parts[i]
     assert.ok(!enB2(...middle(u,v)),r.id)
     assert.ok([u,v].some(c=>Math.abs(c[0]+1260)<1e-6||Math.abs(c[0]+1080)<1e-6||Math.abs(c[1])<1e-6),r.id)
   }
 }
 // Dolors pasa de la franja este a la oeste sin perder el tramo intermedio.
 const dolors=run(23976870)
 assert.ok(Math.abs(dolors.p[0][1])<1e-6&&dolors.length>215)
})

test('Cada sección deja la acera fuera de la calzada y de los edificios',()=>{
 const local=map.buildings.filter(o=>o.p.some(q=>enB2(...q)))
 for(const r of b.runs.values()){
   assert.ok(r.w>=2.9&&r.w<=8.4,r.id)
   for(let s=.5;s<r.length;s+=1.5)for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     assert.ok(d>=r.w/2-1e-9)
     if(!back)continue
     // Franja de bordillo junto al talud en la calzada este de Ausiàs March.
     const minimo=r.id===455253324&&k<0?.75:1.2
     if(!opening(r,s,k))assert.ok(back-d>=minimo,r.id+' acera de '+(back-d).toFixed(2)+' en '+s)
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
     assert.equal(e.r.via,undefined)
     assert.equal(e.r.w,way(e.r.id).w)
     assert.ok(profile.project(...middle(e.from.p,e.to.p)).d<.01,e.r.name)
     assert.equal(!!e.r.local,acceso.has(e.r.id),e.r.name)
   }
   assert.equal(!!e.r.one,unico.has(e.r.id),e.r.name)
   if(!profile)continue
   for(const from of e.r.one?[e.from]:[e.from,e.to]){
     const to=from===e.from?e.to:e.from,angle=yaw(from.p,to.p)
     assert.equal(runningLane(e,from,.75),undefined)
     const lane=e.r.one&&e.r.w<=4.6?0:Math.min(2.2,e.r.w*.235)
     // El carril del tráfico cabe en la calzada dibujada.
     if(!e.r.local)assert.ok(lane+.9<=profile.w/2+1e-9,e.r.name+' carril a '+lane+' en calzada de '+profile.w)
     for(let i=0;i<e.l;i+=.42){
       const p=move(from.p,angle,i,lane)
       assert.ok(game.safe(p,1.02),e.r.name+' en '+p)
     }
   }
 }
 // La Granja es solo destino en todo su eje, a ambos lados del límite.
 for(const id of acceso){
   const todas=game.net.edges.filter(e=>e.r.id===id)
   assert.ok(todas.length>3&&todas.every(e=>e.r.local),id)
 }
 assert.deepEqual([...acceso],[170245641])
})

test('Cada paso mapeado tiene cebra, rebaje y travesía de bordillo a bordillo',()=>{
 assert.equal(b.marks.length,pasos.length)
 const sobre=([x,z])=>[...b.runs.values()].some(r=>r.project(x,z).d<.3)
 let n=0
 for(const c of map.crossings){
   if(!enB2(c[0],c[1])||!sobre(c))continue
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
 const cars=parked.filter(t=>t.lote==='b2'),slots=b.slots.filter(q=>q.occupied)
 assert.equal(cars.length,slots.length)
 assert.ok(cars.length>=60)
 assert.ok(!cars.some(c=>c.viario)&&!obstacles.some(o=>o.lote==='b2'&&o.viario))
 let bateria=0
 for(const car of cars){
   assert.ok(enB2(...car.p))
   assert.ok(!game.safe(car.p,.3))
   const slot=slots.find(t=>dist(t.p,car.p)<.01&&t.a===car.a)
   assert.ok(slot)
   const r=run(slot.id),bay=r.bays.find(q=>q.k===slot.k&&q.lo<=slot.s&&q.hi>=slot.s)
   assert.ok(bay&&bay.type!=='existing')
   assert.ok(!opening(r,slot.s,slot.k))
   assert.ok(!r.cuts.some(c=>c.k===slot.k&&Math.abs(c.s-slot.s)<c.width/2+2.5))
   // El coche entero queda entre la línea de calzada y el fondo de la bahía.
   const [largo,ancho]=trafficModel(car.seed).size
   const medio=bay.type==='across'?largo:ancho,eje=Math.abs(r.project(...car.p).offset)
   assert.ok(eje-medio>=r.w/2-.02&&eje+medio<=r.w/2+bay.width+.02,slot.id+' coche fuera de su bahía en '+car.p)
   if(bay.type==='across'){
     bateria++
     assert.ok(Math.abs(Math.abs(Math.sin(car.a-slot.axis))-1)<1e-6)
   }
 }
 assert.ok(bateria>=30,bateria)
 for(const [id,k,,,width] of aparcamiento)assert.ok(run(id).bays.some(q=>q.k===k&&q.width===width),id)
})

test('Los vados solo rebajan el bordillo público y quedan registrados',()=>{
 for(const g of b.gates){
   const r=run(g.id)
   // La casa puede quedar al otro lado del límite. El bordillo, no.
   assert.ok(r&&enB2(...r.at(g.s)),g.plot)
   assert.ok(g.s>0&&g.s<r.length)
   assert.ok(Math.abs(dist(g.p,r.at(g.s))-edge(r,g.s,g.k))<.02)
   if(g.drop)assert.ok(g.width>=2.4&&r.cuts.some(c=>c.gate===g.plot))
 }
 assert.ok(b.gates.length>=3)
 for(const g of b1.gates)assert.ok(enB1(...b1.runs.get(g.id).at(g.s)))
})

test('La acera eleva al peatón y la calzada queda a cota de rodadura',()=>{
 const {northPavement}=map.street
 let cunas=0
 for(const r of b.runs.values())for(let s=4;s<r.length-4;s+=7){
   assert.ok(b.pavement(...r.at(s))<=.022,r.id)
   for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     if(!back||opening(r,s,k)||back-d<.6)continue
     const p=r.at(s,k*(d+back)/2),hit=r.project(...p),y=b.pavement(...p)
     if(hit.d>Math.abs(hit.offset)+.03){cunas++;continue}
     assert.ok(y>=.018&&y<=.112,r.id+' '+y)
     assert.equal(northPavement(...p),y)
   }
 }
 assert.ok(cunas<=6,cunas)
})

test('Las marcas de cada lote se pintan sin errores, con la batería y las cebras',()=>{
 for(const lot of [b1,b]){
   const lineas=[]
   const pieza=(...v)=>assert.ok(v.flat().every(x=>typeof x!=='number'||Number.isFinite(x)))
   const view={viario:lot,map,paint:'paint',height:()=>0,paving:{quad:pieza,tri:pieza},batch:{add:pieza},strip:(layer,p,q,w,o,y,c)=>{
     assert.ok([...p,...q,w,y].every(Number.isFinite))
     lineas.push([p,q,w,y])
   }}
   lot.draw(view)
   assert.ok(lineas.length>lot.marks.length*3)
   // El carril bici de Muntaner se repinta en cada lote solo dentro de su ámbito.
   const bici=lineas.filter(([,,w,y])=>w===2.2&&y===.128)
     .filter(([p,q])=>lot.runs.get(25924252).project((p[0]+q[0])/2,(p[1]+q[1])/2).d<9)
   assert.ok(bici.length>=(lot===b?18:25),bici.length)
   for(const [p,q] of bici)assert.ok(lot.inside((p[0]+q[0])/2,(p[1]+q[1])/2))
   if(lot!==b)continue
   // Una línea por plaza de batería, de 5 m menos el resguardo.
   const fondo=lineas.filter(([p,q,w])=>w===.1&&Math.abs(dist(p,q)-4.75)<.01)
   assert.ok(fondo.length>=80,fondo.length)
 }
})
// Con las semillas 8 y 10, dos coches quedaban de morro en la esquina de la
// Comba con Ausiàs March en el primer minuto y el cruce no volvía a moverse.
test('La Comba con Ausiàs March y Uruguay no se bloquea',()=>{
 const s=simulation(map)
 for(const semilla of [8,10]){
   s.traffic=[];s.resetTrafficClock(semilla)
   jump(s,{point:[-1000,300],walk:[-1158,-236],look:1,time:943})
   for(let i=0;i<1200;i++){
     s.tick(.05,{})
     for(const v of s.traffic)assert.ok(!(v.e&&v.held>18&&dist(v.p,[-1147,-224])<30),`Semilla ${semilla}: ${v.e?.r.id} parado en ${v.p}`)
   }
 }
})
