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
import {enB3,perfiles as perfilesB3} from '../src/viario/b3/secciones.js'
import {enB5,perfiles,acceso,aparcamiento,pasos,limites,deA,deB3} from '../src/viario/b5/secciones.js'
import {onCorte,inCorte} from '../src/corte.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {viario:a,parked,obstacles}=map.street
const b=a.b5
const game=simulation(map)
const run=id=>b.runs.get(id)
const way=id=>map.roads.find(t=>t.id===id)
const middle=(p,q)=>p.map((x,j)=>(x+q[j])/2)
const edges=game.net.edges.filter(e=>enB5(...middle(e.from.p,e.to.p)))
const route=(start,finish)=>game.net.gps(game.net.snap(finish,true))(start)
const lots=lotsOf(a)
// La Corte llega de A. Europa y Las Vegas, de B3.
const compartidas=map.roads.filter(r=>b.runs.has(r.id)&&lots.filter(l=>l.runs.has(r.id)).length>1)

test('B5 ocupa sus cinco casillas y no pisa los lotes anteriores',()=>{
 const keys=['-1,-2','0,-2','0,-1','-1,1','0,1']
 for(let i=-11;i<3;i++)for(let j=-4;j<4;j++)for(const d of [0,.001,179.999]){
   const x=i*180+d,z=j*180+d
   assert.equal(enB5(x,z),keys.includes(i+','+j))
   assert.ok([enB5(x,z),inA(x,z),enB1(x,z),enB2(x,z),enB3(x,z)].filter(Boolean).length<=1)
 }
 assert.equal(limites.length,3)
 assert.ok(lots.includes(b))
 assert.equal(lotAt(a,-150,-270),b)
 assert.equal(lotAt(a,-150,-100),a)
 assert.equal(lotAt(a,-200,-270),a.b3)
 // Al norte sigue el lote C1.
 assert.equal(lotAt(a,-150,-400),a.c1)
 assert.equal(lotAt(a,-150,-600),undefined)
})

test('La Corte, Europa y Las Vegas conservan su sección al cruzar cada límite',()=>{
 assert.deepEqual(compartidas.map(r=>r.id).sort((x,y)=>x-y),[...deA,...deB3].sort((x,y)=>x-y))
 for(const id of deA){
   const [w,left,right]=profileA(id),u=run(id),o=a.runs.get(id)
   assert.deepEqual([u.w,u.left,u.right],[w,left,right],id)
   assert.deepEqual([o.w,o.left,o.right],[w,left,right],id)
   assert.equal(u.kind,'b1')
 }
 for(const id of deB3){
   assert.equal(perfiles.get(id),perfilesB3.get(id))
   const u=run(id),o=a.b3.runs.get(id)
   assert.deepEqual([u.w,u.left,u.right,u.kind],[o.w,o.left,o.right,o.kind],id)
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
 assert.ok(cruces>=3,cruces)
})

test('Los nodos de navegación conservan los cortes y el GPS los cruza',()=>{
 for(const r of compartidas){
   const path=lotPath(a,r),partes=lots.map(o=>o.paths.get(r.id)).filter(Boolean)
   assert.ok(partes.length>=1,r.id)
   // La Corte tiene el eje rectificado junto a su parada, en A: dos de
   // sus vértices almacenados no son nodos. El resto conserva el orden y
   // los de B5 están todos.
   let j=-1
   for(const v of r.p){
     const k=path.indexOf(v)
     if(k<0){assert.ok(r.id===169409381&&!enB5(...v),r.id+' pierde '+v);continue}
     assert.ok(k>j,r.id)
     j=k
   }
   for(let i=1;i<path.length;i++)assert.ok(dist(path[i-1],path[i])>.049,r.id+' nodo doble en '+path[i])
   for(const parte of partes)for(const v of parte){
     if(Math.abs(v[1]+180)<1e-6||Math.abs(v[0]+180)<1e-6||Math.abs(v[1]+360)<1e-6)assert.ok(path.some(q=>dist(q,v)<1e-6),r.id+' pierde el corte '+v)
   }
 }
 // De la Corte en A a Europa en B3, por la Corte de B5.
 const ca=a.runs.get(169409381),eu=a.b3.runs.get(23995891)
 const ruta=route(ca.at(ca.chain(-120)),eu.at(eu.chain(-300)))
 assert.ok(ruta.some(p=>enB5(...p)))
 assert.ok(ruta.length>3)
 for(let i=1;i<ruta.length;i++)assert.ok(dist(ruta[i-1],ruta[i])<60)
})

test('Cota y colisión coinciden a ambos lados de cada límite',()=>{
 const {northPavement}=map.street
 let pares=0
 for(const r of compartidas){
   const otro=a.runs.has(r.id)?a:a.b3
   const u=otro.runs.get(r.id),v=run(r.id)
   for(const s of [0,u.length])for(const t of [0,v.length]){
     if(dist(u.at(s),v.at(t))>1e-6)continue
     pares++
     const su=s?u.length-.1:.1,tv=t?v.length-.1:.1
     for(const k of [-1,1])assert.ok(Math.abs(edge(u,s,k)-edge(v,t,k))<.01,r.id+' bordillo '+edge(u,s,k)+' y '+edge(v,t,k))
     for(const [lot,x,n] of [[otro,u,su],[b,v,tv]]){
       assert.ok(lot.pavement(...x.at(n))<=.022,r.id)
       assert.equal(northPavement(...x.at(n)),lot.pavement(...x.at(n)),r.id)
       assert.ok(game.walkable(x.at(n)),r.id)
     }
     for(const k of [-1,1]){
       const du=edge(u,su,k),dv=edge(v,tv,k),bu=outer(u,su,k),bv=outer(v,tv,k)
       if(!bu||!bv||opening(u,su,k)||opening(v,tv,k))continue
       const d=Math.max(du,dv)+.4
       if(d>Math.min(bu,bv)-.1)continue
       const yu=otro.pavement(...u.at(su,k*d)),yv=b.pavement(...v.at(tv,k*d))
       assert.ok(Math.abs(yu-yv)<.03,r.id+' acera a '+yu+' y '+yv)
       assert.equal(lotPavement(a,...u.at(su,k*d)),yu)
     }
   }
 }
 assert.equal(pares,compartidas.length)
})

test('No se duplican plazas, pasos, vados ni coches con otros lotes',()=>{
 for(const o of lots)if(o!==b)for(const s of o.slots)for(const t of b.slots)assert.ok(dist(s.p,t.p)>1.9,'plaza doble en '+s.p)
 const marcas=lotMarks(a)
 for(const m of b.marks)for(const n of marcas)if(m!==n)assert.ok(dist(m.p,n.p)>1,'paso doble en '+m.p)
 // Una parcela a caballo del límite puede tener una entrada en cada lote.
 for(const g of b.gates)for(const o of lots)if(o!==b)assert.ok(!o.gates.some(h=>h.plot===g.plot&&dist(h.door,g.door)<.5),g.plot)
 const coches=parked.filter(t=>t.lote==='b5')
 for(const car of coches)assert.ok(!parked.some(other=>other!==car&&overlap(car.p,car.a,other,trafficModel(car.seed).size)),'coche sobre coche en '+car.p)
})

test('Cada sección deja la acera fuera de la calzada y de los edificios',()=>{
 const local=map.buildings.filter(o=>o.p.some(q=>enB5(...q)))
 for(const r of b.runs.values()){
   assert.ok(r.w>=3&&r.w<=5.4,r.id)
   for(let s=.5;s<r.length;s+=1.5)for(const k of [-1,1]){
     const d=edge(r,s,k),back=outer(r,s,k)
     assert.ok(d>=r.w/2-1e-9)
     if(!back)continue
     // Europa y Las Vegas: aceras de un metro escaso, como en B3.
     if(!opening(r,s,k))assert.ok(back-d>=.59,r.id+' acera de '+(back-d).toFixed(2)+' en '+s)
     const p=r.at(s,k*(back-.05))
     assert.ok(!local.some(o=>collides(o.p,...p,0)),r.id+' pisa un edificio en '+p)
   }
 }
})

test('Sentidos y carriles de la red coinciden con los perfiles',()=>{
 const unico=new Set(map.roads.filter(r=>r.one).map(r=>r.id))
 let con=0
 for(const e of edges){
   const profile=run(e.r.id)
   assert.equal(!!e.r.one,unico.has(e.r.id),e.r.name)
   if(!profile)continue
   con++
   assert.equal(e.r.via,undefined)
   assert.equal(e.r.w,way(e.r.id).w)
   assert.ok(profile.project(...middle(e.from.p,e.to.p)).d<.01,e.r.name)
   assert.equal(!!e.r.local,false,e.r.name)
   // Las tres son de sentido único y el tráfico va por el eje.
   assert.ok(e.r.one&&e.r.w<=4.6)
   const angle=yaw(e.from.p,e.to.p)
   assert.equal(runningLane(e,e.from,.75),undefined)
   assert.ok(.9<=profile.w/2)
   for(let i=0;i<e.l;i+=.42)assert.ok(game.safe(move(e.from.p,angle,i,0),1.02),e.r.name+' en '+move(e.from.p,angle,i,0))
 }
 assert.ok(con>=12,con)
 assert.equal(acceso.size,0)
})

test('Cada paso mapeado sobre un tramo tiene cebra, rebaje y travesía de bordillo a bordillo',()=>{
 assert.equal(b.marks.length,pasos.length)
 const sobre=([x,z])=>[...b.runs.values()].some(r=>{const h=r.project(x,z);return h.d<.3&&h.s>.5&&h.s<r.length-.5})
 let n=0
 for(const c of map.crossings){
   if(!enB5(c[0],c[1])||!sobre(c))continue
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
 const cars=parked.filter(t=>t.lote==='b5'),slots=b.slots.filter(q=>q.occupied)
 assert.equal(cars.length,slots.length)
 assert.ok(cars.length>=8,cars.length)
 assert.ok(!cars.some(c=>c.viario)&&!obstacles.some(o=>o.lote==='b5'&&o.viario))
 for(const car of cars){
   assert.ok(enB5(...car.p))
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
   assert.ok(r&&enB5(...r.at(g.s)),g.plot)
   assert.ok(g.s>0&&g.s<r.length)
   // Distancia al eje, también junto a un quiebro del trazado.
   assert.ok(Math.abs(r.project(...g.p).d-edge(r,g.s,g.k))<.02,g.plot)
   if(g.drop)assert.ok(g.width>=2.4&&r.cuts.some(c=>c.gate===g.plot))
 }
 assert.ok(b.gates.length>=2)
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
 assert.ok(aceras>=40,aceras)
})

test('Las marcas del lote se pintan sin errores, con cordón y cebras',()=>{
 const lineas=[]
 b.draw({viario:b,map,paint:'paint',strip:(layer,p,q,w,o,y,c)=>{
   assert.ok([...p,...q,w,y].every(Number.isFinite))
   lineas.push([p,q,w,y])
 }})
 assert.ok(lineas.length>b.marks.length*3)
 // La línea del cordón empalma con la de A: puede asomar medio metro.
 for(const [p,q] of lineas){
   const m=middle(p,q)
   assert.ok(enB5(...m)||enB5(m[0],m[1]-.6),m)
 }
})

test('Ferrandis Salvador sigue a cargo de su módulo y no se repite en el lote',()=>{
 // La avenida de la casilla −1,1 ya tiene bordillos, carril bici, cebra y
 // tarima propios (src/corte.js). B5 no le añade tramo, plazas ni pasos.
 const ferrandis=way(24842276)
 assert.ok(!perfiles.has(24842276)&&!run(24842276))
 let dentro=0
 for(let i=1;i<ferrandis.p.length;i++){
   const p=ferrandis.p[i-1],q=ferrandis.p[i],m=middle(p,q)
   if(!enB5(...m))continue
   dentro++
   assert.ok(onCorte(24842276,p,q)&&inCorte(...m))
   assert.equal(lotRemainder(a,ferrandis,i),undefined)
 }
 assert.ok(dentro>=2)
 assert.ok(!b.repainted.has('-147.4,279.8'))
 assert.ok(!b.slots.some(t=>t.p[1]>0))
})

test('Las casillas sin eje rodado no reciben vías, plazas ni pasos',()=>{
 // 0,−2 y 0,1 no tienen ningún eje. 0,−1 solo tiene paseo peatonal.
 const sinRodadura=(x,z)=>x>=0&&x<180&&(z>=-360&&z<0||z>=180&&z<360)
 for(const r of map.roads){
   if(r.walk)continue
   assert.ok(!r.p.some(q=>sinRodadura(...q)),r.id+' '+r.name)
 }
 for(const r of b.runs.values())for(let s=0;s<=r.length;s+=2)assert.ok(!sinRodadura(...r.at(s)))
 assert.ok(!b.slots.some(t=>sinRodadura(...t.p))&&!b.marks.some(m=>sinRodadura(...m.p))&&!b.gates.some(g=>sinRodadura(...g.p)))
 assert.ok(!game.net.edges.some(e=>!e.r.walk&&sinRodadura(...middle(e.from.p,e.to.p))))
})

test('El paseo, la tarima y las bajadas a la playa siguen siendo transitables',()=>{
 // Continuidad peatonal de punta a punta dentro del lote. El mobiliario
 // puede ocupar un punto; se busca paso a menos de 1,5 m del eje.
 let metros=0,vias=0
 for(const r of map.roads){
   if(!r.walk)continue
   let propio=0
   for(let i=1;i<r.p.length;i++){
     const p=r.p[i-1],q=r.p[i],l=dist(p,q),g=yaw(p,q)
     for(let t=.5;t<l;t+=1){
       const m=move(p,g,t)
       if(!enB5(...m))continue
       let libre=false
       for(const d of [0,.5,-.5,1,-1,1.5,-1.5])libre=libre||game.walkable(move(m,g,0,d))
       assert.ok(libre,r.id+' '+r.name+' cortado en '+m)
       propio++
     }
   }
   if(propio){vias++;metros+=propio}
 }
 assert.ok(vias>=10&&metros>=900,vias+' vías, '+metros+' m')
})
