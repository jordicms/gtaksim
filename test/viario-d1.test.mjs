import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,segment,buildingIndex} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {nacional,ferrocarril,cotaN,cotaCV} from '../src/viario/d1/rasante.js'
import {liberaCalzada} from '../src/viario/d1/bodega.js'
import {committedExit,runningLane} from '../src/viario/traffic.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:{d1},height}=map.street=survey(map)
const run=id=>d1.runs.get(id)
const ejes=[[170245644,nacional,cotaN],[23926801,ferrocarril,cotaCV]]
const game=simulation(map)
const cerca=(u,v,e=.001)=>assert.ok(Math.abs(u-v)<e,u+' y '+v+' difieren más de '+e)

test('D1 · rasantes independientes, apoyos enrasados y continuidad de las rampas',()=>{
 for(const [id,p,cota] of ejes){
   const o=run(id)
   assert.ok(o.deck)
   for(const k of [-1,1])for(const d of [-3,0,3]){
     const t=k*p.l/2
     cerca(dist(p.at(t,d),o.at(t+p.l/2,d)),0)
     cerca(cota(t),height(...p.at(t,d)),.025)
   }
   assert.ok(cota(0)-height(...p.at(0,0))>(p===nacional?5.4:7.3))
 }
 // Un talud de enlace no puede convertirse en una rampa transversal
 // bajo un carril. Se comprueba cada medio metro del eje ejecutado.
 for(const r of d1.runs.values())if(!r.deck){
   for(let i=0;i<r.length-.5;i+=.5){
     const u=r.at(i),v=r.at(i+.5)
     const g=2*Math.abs(height(...u)-height(...v))
     assert.ok(g<.105,r.id+' en '+u+' pendiente '+g)
   }
 }
})

test('D1 · los tres carriles inferiores mantienen gálibo, GPS y contacto de su nivel',()=>{
 const s=game
 const sup=s.net.edges.find(e=>e.r.id===170245644)
 for(const id of [373006095,373006099,373015195]){
   const r=run(id)
   for(let j=.1;j<r.length;j+=.3){
     const p=r.at(j)
     if(Math.abs(nacional.d(...p))>7.23)continue
     const e=s.net.edges.find(e=>e.r.id===id&&segment(...p,e.from.p,e.to.p).d<.01)
     assert.ok(e)
     const u={e:sup,p},v={e,p}
     assert.ok(s.bridge.different(u,v)&&s.bridge.different(v,u))
     assert.ok(s.bridge.allows(p,1.18,v))
     assert.ok(s.bridge.heightFor(u)(...p)-s.bridge.heightFor(v)(...p)>5.45)
     assert.ok(s.bridge.under(v)&&!s.bridge.under(u))
     assert.equal(s.bridge.passage(p),'Enlace de la N-340')
   }
   const q=r.at(r.project(...nacional.at(0,0)).s)
   s.car=q;s.foot=null;s.bridge.travel(s.net.edges.find(e=>e.r.id===id).r)
   assert.equal(s.net.snap(s.car).e.r.id,id)
   assert.ok(!s.bridge.high(s)&&s.bridge.under(s))
   s.bridge.travel(sup.r)
   assert.ok(s.bridge.high(s)&&!s.bridge.under(s))
   assert.equal(s.net.snap(s.car).e.r.id,170245644)
 }
})

test('D1 · sin cambio de piso al salir del vehículo ni paso lateral a través del pretil',()=>{
 const s=game
 for(const [id,p,cota] of ejes){
   const r=s.net.edges.find(e=>e.r.id===id).r
   s.free()
   s.travel(s.net.snap(p.at(-p.l/2+3,0),true,true))
   s.car=p.at(.3,1.45);s.angle=p.angle;s.bridge.travel(r)
   s.toggle()
   assert.ok(s.foot&&s.bridge.high(s.foot))
   cerca(s.bridge.heightFor(s.foot)(...s.foot),cota(p.s(...s.foot)))
   assert.ok(!s.walkable(p.at(0,p.semi-.17)))
   s.toggle()
   assert.ok(!s.foot&&s.bridge.high(s))
   const rampa=s.net.edges.find(e=>e.r.id===(p===nacional?170245647:24030353))
   const q=p.at(p.l/2-.23,1.69),v={e:rampa,p:q}
   assert.ok(s.bridge.high(v)&&s.bridge.allows(q,1.06,v))
   assert.ok(!s.bridge.allows(p.at(0,p.semi-.12),.34,v))
 }
})

test('D1 · el coche y el tráfico siguen colisionando en la misma rampa antes y después de cada tablero',()=>{
 const s=game
 for(const [,p] of ejes)for(const k of [-1,1]){
   const id=p===nacional?(k>0?170245647:214434078):(k>0?24030353:24277651)
   const e=s.net.edges.find(e=>e.r.id===id)
   for(const u of [2.67,3.04,5.51,8.6]){
     s.car=p.at(k*(p.l/2+u),1.35);s.foot=null;s.bridge.travel(e.r)
     const v={p:p.at(k*(p.l/2+u-.65),1.35),e}
     assert.ok(!s.bridge.different(s,v)&&!s.bridge.different(v,s),'rampa '+id+' a '+u+' m')
   }
 }
})

test('D1 · desde el Desert se llega al acceso del barranco sin efectuar el giro prohibido',()=>{
 const s=game
 const at=(id,n)=>run(id).at(run(id).chain(n))
 const node=[-1468.5,475],e=s.net.edges.find(e=>e.r.id===24030353&&dist(e.to.p,node)<.01)
 const on=committedExit({e,to:e.to},e.to.links)
 assert.deepEqual(on.map(l=>l.e.r.id),[23926802])
 for(const z of [501,484]){
   const p=s.net.gps(s.net.snap(at(133524490,487),true))(at(24030353,z))
   const j=p.findIndex(t=>dist(t,node)<.01)
   assert.ok(j>=0&&p[j+1][1]<475&&p.at(-1)[1]>483)
 }
 const otra=s.net.gps(s.net.snap(at(133524490,487),true))(at(23926802,449))
 const j=otra.findIndex(p=>dist(p,node)<.01)
 assert.ok(j>=0&&otra[j+1][1]>475)
 const sale=s.net.edges.find(e=>e.r.id===170245644&&e.to.p[1]===633.4)
 for(const [seed,id] of [[.12,170245651],[.8,170245647]]){
   const turn=committedExit({e:sale,to:sale.to,seed},sale.to.links)
   assert.equal(turn.length,1)
   assert.equal(turn[0].e.r.id,id)
   assert.equal(runningLane(sale,sale.from,seed)>3,seed<.31)
 }
})

test('D1 · los accesos industriales, la bodega y las dos filas del paseo siguen abiertos',()=>{
 const s=game,vol=liberaCalzada(map.buildings)
 const antiguo=map.buildings[16858]
 if(vol!==map.buildings){
   assert.ok(buildingIndex([antiguo])(-1108,452.48,.13))
   assert.equal(vol[16858].h,antiguo.h)
   const actualizado=map.buildings.slice()
   actualizado[16858]={...antiguo,levels:3}
   assert.equal(liberaCalzada(actualizado),actualizado)
   assert.equal(map.buildings.filter((b,i)=>vol[i]!==b).length,1)
 }
 for(const x of [-1103,-1107,-1110,-1114]){
   const p=run(24020090).at(run(24020090).chain(x))
   assert.ok(s.safe(p,1.34)&&!buildingIndex([vol[16858]])(...p,.77))
 }
 assert.ok(map.street.town.gual.items.filter(t=>t.type==='palm').length===22)
 assert.equal(d1.slots.filter(t=>[24020118,24020175].includes(t.id)).length,0)
 assert.ok(s.safe(run(24883036).p[0],1.33))
 for(const m of d1.marks){
   assert.ok(s.safe(move(m.p,m.a,0,-m.from),.29),m.id)
   assert.ok(s.safe(move(m.p,m.a,0,m.far),.29),m.id)
 }
})

test('D1 · el borde de actividad no congela a un peatón dentro del paso de Carles Salvador',()=>{
 const s=simulation(map)
 s.free();s.goldRun=true
 const w=s.crossers.find(t=>t.mark.id===24020090&&t.mark.p[0]<-1150)
 const m=w.mark
 s.car=[-272,938];s.foot=move(m.p,m.a,0,107)
 w.p=m.p.slice();w.dir=1;w.until=0
 s.tick(.05,{})
 assert.ok(w.v>0)
 s.foot=move(m.p,m.a,0,152)
 for(let i=0;i<60;i++)s.tick(.05,{})
 assert.ok(dist(w.p,m.p)>m.leave&&w.dir===-1)
 const p=w.p
 assert.ok(dist(p,s.foot)>145)
 w.until=0
 s.tick(.05,{})
 assert.equal(w.p,p)
})
