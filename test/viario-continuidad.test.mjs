import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw} from '../src/geo.js'
import {pinarDoors,approachPinar} from '../src/pinarlandia.js'
import {nordDoors,approachNord} from '../src/nord.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {overlap} from '../src/contact.js'
import {trafficModel} from '../src/vehicles.js'
import {lotAt,lotPath,lotRemainder,lotsOf} from '../src/viario/lots.js'
import {edge,outer,opening,rise} from '../src/viario/curbs.js'
import {runningLane,signalDistance,committedExit} from '../src/viario/traffic.js'
import {siguientes} from '../src/viario/continuacion.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:v,parked,obstacles}=map.street=survey(map)
const game=simulation(map),lots=lotsOf(v)
const way=id=>map.roads.find(r=>r.id===id)
const midpoint=(a,b)=>a.map((x,j)=>(x+b[j])/2)
const at=(x,z)=>Math.floor(x/180)+','+Math.floor(z/180)

for(const [id,data] of Object.entries(siguientes)){
 const b=v[id],lot=id.toUpperCase()
 test(lot+' · selección, geometría completa y un único dibujo por segmento',()=>{
   assert.ok(b)
   assert.deepEqual([...b.runs.keys()].sort(),[...data.profiles.keys()].sort())
   for(const [x0,x1,z0,z1] of data.bounds)for(let x=x0;x<x1;x+=180)for(let z=z0;z<z1;z+=180){
     for(const d of [0,.001,179.999]){
       // Una franja más estrecha que una casilla se prueba dentro de ella.
       const [u,w]=[Math.min(x+d,x1-.001),Math.min(z+d,z1-.001)]
       assert.deepEqual(lots.filter(l=>l.inside(u,w)).map(l=>l===b),[true],at(x,z))
       assert.equal(lotAt(v,u,w),b)
     }
   }
   for(const r of b.runs.values()){
     const road=way(r.id),node=lotPath(v,road)??road.p
     for(let j=1;j<node.length;j++)assert.ok(dist(node[j-1],node[j])>.049,'Nodo doble '+r.id)
     for(let j=1;j<road.p.length;j++){
       const p=road.p[j-1],q=road.p[j],l=dist(p,q)
       if(l<.05)continue
       const free=lotRemainder(v,road,j)
       for(let s=.075;s<l;s+=.47){
         const m=p.map((x,i)=>x+(q[i]-x)*s/l)
         if(!b.inside(...m)&&!data.whole?.has(r.id))continue
         const generic=free===undefined||!!free&&dist(p,free[0])<s-1e-6&&dist(p,free[1])>s+1e-6
         const owners=lots.filter(o=>o.overrides.get(r.id)?.[j]!==undefined&&
           (o.inside(...m)||o===b&&data.whole?.has(r.id)))
         assert.equal(owners.length+Number(generic),1,r.id+' duplicado en '+m)
       }
     }
   }
 })
 test(lot+' · los carriles del tráfico siguen la calzada y sus sentidos',()=>{
   const ids=new Set()
   for(const e of game.net.edges){
     const u=b.runs.get(e.r.id)
     if(!u||!b.inside(...midpoint(e.from.p,e.to.p))&&!data.whole?.has(u.id))continue
     ids.add(u.id)
     // Las lleva otra pieza del juego. La Comba se conduce en test/comba.test.mjs.
     if(data.propias?.has(u.id)){assert.equal(e.r,way(u.id),u.id);continue}
     assert.equal(e.r.one,way(u.id).one,u.id)
     assert.equal(e.r.local,data.access.has(u.id),u.id)
     if(!data.guided?.has(u.id))continue
     assert.equal(e.r.via,u,'Perfil de '+u.id)
     assert.equal(e.r.w,u.w)
     for(const from of e.r.one?[e.from]:[e.from,e.to]){
       const a=yaw(from.p,(from===e.from?e.to:e.from).p)
       const lane=runningLane(e,from,.75)
       const cabe=Math.abs(lane)+.88<=u.w/2+.011
       for(let i=0;i<e.l;i+=.42){
         const p=move(from.p,a,i,lane)
         // Un carril más abierto solo vale dentro del ensanche de su bordillo.
         if(!cabe){
           const {s,offset}=u.project(...p),k=Math.sign(offset)
           assert.ok(opening(u,s,k)||Math.abs(offset)+.88<=edge(u,s,k)+.011,u.id+' ancho de carril en '+p)
         }
         assert.ok(game.safe(p,1.02),u.id+' obstáculo en '+p)
         assert.ok(b.pavement(...p)<.031,u.id+' bordillo en '+p)
       }
     }
   }
   assert.deepEqual([...ids].sort(),[...b.runs.keys()].filter(i=>!way(i).walk).sort())
 })
 test(lot+' · pasos, vados, aceras y mobiliario dejan espacio de paso',()=>{
   assert.equal(b.marks.length,data.crossings.length)
   for(const m of b.marks){
     const r=b.runs.get(m.id),fila=data.crossings.find(c=>c[0]===m.id&&c[4]&&Math.abs(r.chain(c[1])-m.s)<.01)
     if(fila){
       // Una cebra para dos vías gemelas: va del bordillo de una al de la otra.
       const otra=b.runs.get(fila[4])
       for(const [d,k] of [[m.enter,-1],[m.leave,1]]){
         const p=move(m.p,m.a,0,d)
         const margen=[r,otra].map(q=>{const {s,offset}=q.project(...p);return Math.abs(Math.abs(offset)-edge(q,s,Math.sign(offset)))})
         assert.ok(Math.min(...margen)<.06,m.id+' cebra sin llegar al bordillo, lado '+k+': '+margen)
       }
     }else{
       assert.equal(m.enter,-edge(r,m.s,-1))
       assert.equal(m.leave,edge(r,m.s,1))
     }
     assert.ok(r.cuts.some(c=>Math.abs(c.s-m.s)<.01&&c.width>=3.2))
     assert.equal(lots.flatMap(l=>l.marks).filter(u=>dist(u.p,m.p)<.7).length,1)
     for(const k of [-1,1])assert.ok(rise(r,m.s,k)<.03,'Rebaje '+m.id)
     for(let d=m.enter-.6;d<=m.leave+.6;d+=.14)assert.ok(game.walkable(move(m.p,m.a,0,d)),m.id+' paso en '+m.p+' a '+d)
     assert.ok(parked.every(c=>dist(c.p,m.p)>4.4),m.id)
   }
   for(const g of b.gates){
     const r=b.runs.get(g.id)
     assert.ok(Math.abs(r.project(...g.p).d-edge(r,g.s,g.k))<.055,'Vado '+g.id+' de '+g.plot)
     if(g.drop)assert.ok(g.width>=2.4&&r.cuts.some(c=>c.gate===g.plot))
   }
   for(const {kind,p} of b.sites)assert.ok(!game.walkable(p),kind+' sin colisión en '+p)
   for(const r of b.runs.values())for(const k of [-1,1])for(let s=1;s<r.length-.2;s+=.25){
     const d=edge(r,s,k),w=outer(r,s,k)-d
     if(opening(r,s,k)||w<.65)continue
     let free=false
     const n=Math.ceil((w-.64)/.08)
     // En un viaducto se pregunta por quien va por arriba, no por la senda.
     const cabe=p=>r.viaducto?game.safe(p,.32)&&game.bridge.allows(p,.32,{p,onBridge:true}):game.walkable(p)
     for(let i=0;i<=n&&!free;i++)free=cabe(r.at(s,k*(d+.32+i*(w-.64)/n)))
     assert.ok(free,r.id+' lado '+k+' sin paso en '+r.at(s)+' ancho '+w)
   }
 })
 test(lot+' · los puntos de llegada fijos del paseo y la avenida admiten el margen de viaje rápido',()=>{
   for(const [puertas,aproxima] of [[pinarDoors,approachPinar],[nordDoors,approachNord]]){
     for(const id of Object.keys(puertas)){
       const p=aproxima(id)
       if(b.inside(...p))assert.ok(game.walkable(p,.6),id+' junto a '+p)
     }
   }
 })
 test(lot+' · plazas dentro de la reserva sin colisión con otros vehículos',()=>{
   const cars=parked.filter(t=>t.lote===id),slots=b.slots.filter(q=>q.occupied)
   assert.equal(cars.length,slots.length)
   for(const car of cars){
     const slot=slots.find(t=>dist(t.p,car.p)<.01&&t.a===car.a)
     assert.ok(slot)
     const r=b.runs.get(slot.id),bay=r.bays.find(q=>q.k===slot.k&&q.lo<=slot.s&&q.hi>=slot.s)
     assert.ok(bay&&!opening(r,slot.s,slot.k))
     assert.ok(!r.cuts.some(c=>c.k===slot.k&&Math.abs(c.s-slot.s)<c.width/2+2.5))
     const size=trafficModel(car.seed).size
     const width=Math.abs(size[0]*Math.sin(slot.angle))+Math.abs(size[1]*Math.cos(slot.angle))
     assert.ok(width<=bay.width/2+.02,r.id+' coche fuera de la banda en '+car.p)
     assert.ok(!parked.some(q=>q!==car&&dist(q.p,car.p)<6&&overlap(car.p,car.a,q,size)),'Intersección en '+car.p)
   }
 })
 test(lot+' · al cruzar el límite no cambia la sección compartida',()=>{
   for(const r of b.runs.values())for(const other of lots){
     const u=other.runs.get(r.id)
     if(!u||other===b)continue
     for(const s of [0,r.length])for(const t of [0,u.length]){
       if(dist(r.at(s),u.at(t))>.001)continue
       assert.equal(r.w,u.w)
       for(const k of [-1,1]){
         assert.ok(Math.abs(edge(r,s,k)-edge(u,t,k))<.011,r.id+' borde '+k)
         assert.ok(Math.abs(outer(r,s,k)-outer(u,t,k))<.011,r.id+' acera '+k)
         assert.ok(Math.abs(rise(r,s,k)-rise(u,t,k))<.011,r.id+' cota '+k)
       }
     }
   }
 })
}

test('C5 · la isleta arbolada de Barcelona respeta los dos ramales y su trapecio de paso',()=>{
 const b=v.c5,{islands}=siguientes.c5
 assert.equal(islands.length,3)
 for(const p of islands)assert.ok(obstacles.some(o=>o.lote==='c5'&&o.p===p))
 assert.ok(!game.safe([-483,-1058],.36))
 assert.ok(b.sites.filter(q=>q.kind==='pine').length>=10)
 for(const id of [751103980,751103981,751103985,751103986,751103987,751103988,751103989,751103990,751103991]){
   const r=b.runs.get(id)
   assert.ok(way(id).one)
   for(let j=.1;j<r.length;j+=.25)for(const d of [-.4,0,.4])assert.ok(game.safe(r.at(j,d),.96),id+' en '+r.at(j,d))
 }
 assert.ok(b.runs.get(866472329).bays.some(q=>q.type==='bus'))
 assert.ok(b.slots.some(q=>q.id===24030683&&q.angle!==0))
 assert.ok(b.slots.some(q=>q.id===24030683&&q.angle===0))
 for(const m of map.crossings){
   if(b.inside(...m)&&[...b.runs.values()].some(r=>r.project(...m).d<.26))assert.ok(b.repainted.has(m.slice(0,2).join(',')),m)
 }
})

test('C5 · la senda a Conde Bau no prolonga la calzada y las dos bajadas siguen transitables',()=>{
 const b=v.c5
 assert.equal(b.links.length,5)
 assert.equal(b.links.filter(u=>u.via).length,2)
 assert.ok(!game.net.edges.some(e=>b.links.some(u=>u.id===e.r.id)))
 for(const {p} of b.links)for(let i=1;i<p.length;i++){
   for(let t=0;t<dist(p[i],p[i-1]);t+=.2){
     const q=move(p[i-1],yaw(p[i-1],p[i]),t)
     assert.ok(game.walkable(q),q.join(','))
     assert.ok(b.pavement(...q)>.01)
   }
 }
 assert.ok(b.runs.get(329262086).p.some(p=>p[1]>-900))
 const street=way(329262086)
 for(let i=1;i<street.p.length;i++)assert.equal(lotRemainder(v,street,i),null)
 for(const e of game.net.edges)if(e.r.id===329262086)assert.ok(e.r.local)
})

test('C5 · en Mas de Sirera, STOP y giro al norte para GPS y tráfico, con vuelta completa si el destino está al sur',()=>{
 const b=v.c5,r=b.runs.get(329262084),n=b.runs.get(866472329),sur=b.runs.get(343272066)
 const e=game.net.edges.find(e=>e.r.id===r.id&&e.gpsTo)
 const v1={e,from:e.from,to:e.to,v:0,p:move(r.stop,r.angle(r.length),-2.95)}
 assert.ok(dist(r.stop,[-473.7,-929.08])<.01)
 assert.ok(signalDistance([],v1,2)<.01)
 assert.ok(signalDistance([],v1,2.67)<.01)
 assert.equal(signalDistance([],v1,2.71),Infinity)
 assert.deepEqual(committedExit(v1,e.to.links).map(l=>l.e.r.id),[n.id])
 assert.ok(n.project(...r.turn.tangent).offset>1.3)
 assert.ok(b.sites.some(q=>q.detail==='stopNoLeft'))
 const ruta=(r,z)=>game.net.gps(game.net.snap(r.at(r.chain(z)),true))
 for(const x of [-452,-475]){
   const p=r.at(r.chain(x))
   for(const z of [-934,-966]){
     const directo=ruta(n,z)(p)
     assert.ok(directo.length>=4)
     assert.ok(directo.every(q=>q[1]>=z-.01))
     assert.ok(dist(directo.at(-1),n.at(n.chain(z)))<.02)
   }
   const vuelta=ruta(sur,-910)(p)
   assert.ok(vuelta.some(q=>q[1]< -1084))
   assert.ok(dist(vuelta.at(-1),sur.at(sur.chain(-910)))<.02)
   for(let i=2;i<vuelta.length-2;i++)assert.ok(dist(vuelta[i-1],vuelta[i+1])>1)
 }
})
