// Desde la raíz. Verificar los dos lados de cada sección y las
// coordenadas que el juego utiliza al viajar a un comercio.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {buildingIndex,dist,move,yaw} from '../../src/geo.js'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {shopPin,walkToShop} from '../../src/shopRoutes.js'
import {jump} from '../../src/trips.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario:{d1}}=map.street=survey(map)
const s=simulation(map),bruto=buildingIndex(map.buildings)
const efectivo=buildingIndex(d1.volumes(map.buildings))
let muestras=0,proyecciones=0,aceras=0,estrechas=0
const remates=new Map()
for(const r of d1.runs.values())for(const k of [-1,1]){
 const n=Math.ceil(r.length/.1)
 for(let j=0;j<=n;j++){
   const t=r.length*(j/n),d=edge(r,t,k),b=outer(r,t,k),boca=opening(r,t,k)
   const p=r.at(t,k*(boca?r.w/2:Math.max(d,b)))
   muestras++
   if(bruto(...p,.005))proyecciones++
   assert.ok(!efectivo(...p,.005),'Huella construida en '+r.id+' '+p)
   if(boca||!b)continue
   assert.ok(b>d,'El fondo invade el bordillo en '+r.id+' '+p)
   if(b-d<.65){
     // No confundir un remate con un recorrido. Si surge otro, hay
     // que contrastarlo y comprobar a pie la alternativa real.
     assert.equal(r.walkSide,-k,'Lado sin anchura útil en '+r.id+' '+p)
     remates.set(r.id,(remates.get(r.id)??0)+1)
     estrechas++
     continue
   }
   // Un banco puede interrumpir la línea fija de --pie. Buscar
   // espacio real entre el canto de la acera y la parcela.
   const pasos=Math.ceil((b-d-.64)/.08)
   let libre=false
   for(let i=0;i<=pasos&&!libre;i++)
     libre=s.walkable(r.at(t,k*(d+.32+i*(b-d-.64)/pasos)),.32)
   assert.ok(libre,'Acera sin paso en '+r.id+' '+p)
   aceras++
 }
}
console.log(muestras,'bordes, contactos con huella original',proyecciones,'y efectiva 0')
console.log(aceras,'secciones con paso para 64 cm, por debajo de 65 cm',estrechas)
assert.deepEqual([...remates.keys()].sort(),[23972494,24883036,40850411])
for(const [id,n] of remates)console.log(id,'remate sin paso',n,'muestras')
const laterales=[
 // V100–103, V16–17/62–63, V104–108. Evitar la baranda, el muro y
 // el tope de hormigón. En Querol seguir el cambio de fondo del BUS.
 [23972494,1,100.96,157.70,()=>7.54],
 [24883036,-1,0,76.78,()=>2.16],
 [40850411,1,24.9,116.99,t=>4.89-.77*Math.min(1,Math.max(0,(t-65.4)/.86))],
 // V94–99. El margen enrasado se estrecha en la curva del recinto.
 [586083763,1,.1,67,t=>6.88-.43*Math.min(1,Math.max(0,(t-52)/6))]
]
for(const [id,k,a,b,lateral] of laterales){
 const r=d1.runs.get(id),p=t=>r.at(t,k*lateral(t))
 assert.equal(r.walkSide,k)
 s.resetTrafficClock()
 jump(s,{point:[-272,938],walk:p(a),look:r.angle(a),time:943})
 assert.ok(s.foot&&dist(s.foot,p(a))<.01)
 let metros=0
 const n=Math.ceil((b-a)/.1)
 for(let i=1;i<=n;i++){
   const t=a+(b-a)*i/n,d=lateral(t),q=p(t)
   assert.ok(d>=edge(r,t,k)+.32&&d<=outer(r,t,k)-.32,'Fuera del margen en '+id+' '+t)
   for(let j=0;dist(s.foot,q)>.005;j++){
     assert.ok(j<4,'Paso interrumpido en '+id+' '+t)
     const prev=s.foot.slice()
     s.angle=yaw(s.foot,q)
     s.tick(.05,{up:true,pace:Math.min(2,dist(s.foot,q)/.05)})
     assert.ok(s.foot&&s.walkable(s.foot,.32)&&dist(prev,s.foot)<.101,'Paso bloqueado en '+id+' '+t)
     metros+=dist(prev,s.foot)
   }
 }
 console.log(id,'lado',k,'paso continuo',metros.toFixed(2),'m')
}
// Seguir la línea del navegador desde el final de la red rodada.
// El coche propio se aparta de la línea para ensayar el itinerario
// peatonal completo. La plaza de llegada se prueba aparte.
function aproxima(l){
 const pin=shopPin(s,{walk:l.walk,shop:l})
 const ruta=walkToShop(s,pin,s.net.gps(pin))
 s.resetTrafficClock()
 jump(s,{point:[-272,938],walk:pin.p,look:pin.yaw,time:943})
 assert.ok(s.foot&&dist(s.foot,pin.p)<.01)
 const camino=ruta(s.foot)
 assert.ok(camino.length>=2&&dist(camino.at(-1),l.walk)<.01,l.id+' sin continuación')
 let total=0
 for(const meta of camino.slice(1)){
   const max=Math.ceil(dist(s.foot,meta)/.1)+3
   for(let j=0;dist(s.foot,meta)>.005;j++){
     assert.ok(j<max,l.id+' atascado en '+s.foot+' hacia '+meta)
     const prev=s.foot.slice()
     s.angle=yaw(s.foot,meta)
     s.tick(.05,{up:true,pace:Math.min(2,dist(s.foot,meta)/.05)})
     assert.ok(s.foot&&s.walkable(s.foot,.32)&&dist(prev,s.foot)<.101,l.id+' en '+prev)
     total+=dist(prev,s.foot)
   }
 }
 assert.ok(Math.abs(total-pin.metres)<.03,l.id+' salida del trazado')
 return total
}
const locales=JSON.parse(readFileSync('data/locales.json')).filter(t=>d1.inside(...t.p))
const guion=JSON.parse(readFileSync('scripts/viario-d1/recorridos.json'))
assert.equal(locales.length,guion.locales)
let recorrido=0
for(const l of locales){
 const camino=aproxima(l)
 recorrido+=camino
 s.resetTrafficClock()
 jump(s,{...l,time:943})
 assert.ok(s.foot&&dist(s.foot,l.walk)<1e-6&&s.walkable(s.foot,.32),l.id+' a pie')
 assert.ok(dist(s.car,l.point)<1e-6&&s.safe(s.car,1.35),l.id+' en coche')
 const angulo=[0,.5,-.5,1,-1,1.39,-1.39,1.57,-1.57].find(a=>{
   for(let i=1;i<=50;i++){
     const q=move(l.walk,l.look+a,-i*.04)
     if(!s.walkable(q,.32)||dist(q,s.car)<1.17)return false
   }
   return true
 })
 assert.notEqual(angulo,undefined,l.id+' sin acceso desde el exterior')
 for(const meta of [move(l.walk,l.look+angulo,-2),l.walk]){
   for(let i=0;dist(s.foot,meta)>.005;i++){
     assert.ok(i<26,l.id+' sin llegar a '+meta)
     s.angle=yaw(s.foot,meta)
     s.tick(.05,{up:true,pace:Math.min(2,dist(s.foot,meta)/.05)})
     assert.ok(s.foot&&s.walkable(s.foot,.32),l.id+' bloqueado')
   }
 }
 console.log(l.id,'· coche',l.point.join(','),'· a pie',l.walk.join(','),'· GPS',camino.toFixed(2),'m · 2 + 2 m')
}
console.log(locales.length,'viajes rápidos, salidas y regresos a pie ·',recorrido.toFixed(2),'m de navegación peatonal')
