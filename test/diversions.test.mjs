import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {detour} from '../src/incidents.js'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation,yaw,move} from '../src/sim.js'
import {dist} from '../src/geo.js'
import {distance} from '../src/coastRoute.js'
import {initialize} from '../src/rapier.js'
import {diversions} from '../src/diversions.js'

const data=JSON.parse(readFileSync('data/benicassim.json'))
data.street=survey(data)
const alt={...data,street:null,inland:inlandPlan(data)}
const close=(p,q,r=.1)=>dist(p,q)<r
const names=path=>path.map(p=>p.map(x=>+x.toFixed(1)).join('/'))

test('La furgoneta corta Santa Àgueda en un sentido. El GPS usa dos calles de sentido único y recupera el trazado tras la retirada',()=>{
 const s=simulation(data),{goal,van}=detour(s)
 const affected=s.route.slice(),open=s.net.gps(goal)(s.car)
 assert.ok(names(open).includes('-1040.2/-521.1'))
 assert.ok(!names(affected).includes('-1040.2/-521.1'))
 assert.ok(affected.some(p=>close(p,[-1019.7,-502.4])))
 assert.ok(affected.some(p=>close(p,[-1026.6,-542.4])))
 assert.equal(s.diversions.detour.wreck,van)
 assert.equal(s.diversions.detour.blocked,false)
 assert.equal(s.diversions.detour.street,'Carrer de Santa Rita')
 assert.equal(s.diversions.detour.extra,30)
 assert.ok(Math.abs(distance(affected)-183.37)<.02)
 const rev=s.diversions.revision
 s.diversions.refresh(true)
 assert.equal(s.diversions.revision,rev)
 s.traffic=[]
 s.diversions.refresh(true)
 assert.ok(s.diversions.revision>rev)
 assert.ok(Math.abs(distance(s.guide(s.car))-153.84)<.02)
 assert.equal(s.diversions.detour,null)
})

test('El aviso distingue un callejón sin salida de una continuación más allá del vehículo inmovilizado',()=>{
 const s=simulation(data),{van}=detour(s)
 const start=s.net.snap([-1036,-494],true).p
 s.car=start
 let path=s.guide(start)
 assert.equal(s.diversions.detour.blocked,true)
 assert.match(s.incidents.warning(s),/Sin alternativa/)
 assert.ok(path.every(p=>p[1]>van.p[1]))
 s.car=s.net.snap([-1038,-508],true).p
 s.guide(s.car)
 assert.equal(s.incidents.nearby(s),van)
 assert.ok(s.incidents.call(s))
 assert.match(s.incidents.warning(s),/Taller avisado/)
 s.car=s.net.snap([-1044,-545],true).p
 path=s.guide(s.car)
 assert.equal(s.diversions.detour,null)
 assert.ok(distance(path)<60)
 s.car=s.net.snap([-1051,-600],true).p
 s.incidents.update(s,s.car,false)
 s.diversions.refresh(true)
 assert.equal(s.diversions.active,false)
 assert.equal(s.incidents.cleared,1)
})

test('Sobre un mismo segmento se conserva el carril contrario y se permiten trayectos parciales',()=>{
 const p=[-10,30],q=[-2,18]
 const e={l:dist(p,q),from:{p},to:{p:q},r:{w:6.6,one:false}}
 const a=yaw(p,q)
 const wreck={p:move(p,a,e.l/2,1.55),a,v:0,seed:.3,damage:1}
 const s={t:0,net:{nearby:()=>[e]},traffic:[wreck],incidents:{away:new Map()},parked:[]}
 const city=diversions(s,()=>1.55)
 city.refresh()
 assert.equal(city.blocked(e,0,1),wreck)
 assert.equal(city.blocked(e,1,0),undefined)
 assert.equal(city.blocked(e,0,.24),undefined)
 assert.equal(city.blocked(e,.78,1),undefined)
 wreck.a+=Math.PI/2
 city.refresh(true)
 assert.equal(city.blocked(e,1,0),wreck)
 wreck.slide=[2,2]
 city.refresh(true)
 assert.equal(city.active,false)
 wreck.slide=null;wreck.trial=true
 city.refresh(true)
 assert.equal(city.active,false)
 wreck.trial=false;s.traffic=[]
 s.incidents.away.set(wreck,300)
 city.refresh(true)
 assert.equal(city.blocked(e,0,1),wreck)
 s.incidents.away.clear()
 s.parked=[wreck];wreck.damage=.15;wreck.p=move(p,a,e.l/2,6)
 city.refresh(true)
 assert.equal(city.active,false)
 wreck.p=move(p,a,e.l/2,1.2)
 city.refresh(true)
 assert.equal(city.active,true)
 city.clear()
 assert.equal(city.active,false)
})

test('El taller puede retirar un coche aparcado que ha salido de su plaza y corta el carril',()=>{
 const s=simulation(data),{goal,van}=detour(s)
 s.traffic=[]
 const count=s.parked.length,parked=s.parked[0]
 assert.ok(parked.parked)
 const original=parked.p.slice()
 parked.damage=.22
 parked.p=van.p.slice();parked.a=van.a
 s.diversions.refresh(true)
 assert.deepEqual([...s.incidents.hazards(s,true)],[parked])
 s.car=s.net.snap([-1038,-508],true).p
 s.guide(s.car)
 assert.ok(s.diversions.detour.blocked)
 assert.equal(s.incidents.nearby(s),parked)
 assert.ok(s.blocked(...parked.p,.1))
 assert.ok(s.incidents.call(s))
 assert.ok(!s.incidents.call(s))
 s.incidents.update(s,s.car,false)
 assert.ok(s.parked.includes(parked))
 assert.equal(s.incidents.cleared,0)
 s.car=goal.p
 s.incidents.update(s,s.car,false)
 s.diversions.refresh(true)
 assert.equal(s.incidents.cleared,1)
 assert.equal(s.parked.length,count-1)
 assert.ok(!s.blocked(...parked.p,.1))
 assert.deepEqual([...s.incidents.hazards(s)],[])
 assert.ok(!s.diversions.active)
 s.rescue()
 assert.equal(s.parked.length,count)
 assert.deepEqual(s.parked[0].p,original)
 assert.ok(!s.parked[0].assistance)
})

test('Avisar al taller con otro destino en el GPS mantiene el destino y respeta los límites de distancia',()=>{
 const s=simulation(data),{goal,van}=detour(s)
 s.car=move(van.p,van.a,10)
 s.guide(s.car)
 assert.equal(s.diversions.detour,null)
 assert.equal(s.incidents.nearby(s),van)
 s.foot=move(van.p,van.a,8)
 assert.equal(s.incidents.nearby(s),undefined)
 s.foot=move(van.p,van.a,6.99)
 s.speed=1
 assert.equal(s.incidents.nearby(s),undefined)
 s.speed=0
 assert.ok(s.incidents.call(s))
 assert.deepEqual(s.goal.p,goal.p)
 assert.match(s.incidents.warning(s),/Taller avisado/)
})

test('Los vehículos ordinarios conservan el cruce al que se dirigían después de rodear el corte',()=>{
 const s=simulation(data)
 detour(s)
 const node=s.net.main.find(n=>close(n.p,[-1034.4,-486.7]))
 const previous=node.incoming[0].next
 const v={from:previous,to:node}
 const options=node.links,original=options.findIndex(l=>l.e.r.id===46581987)
 const pick=()=>s.diversions.choice(v,v.to.links,()=>(original+.1)/options.length,()=>{throw Error('Ruta perdida')})
 const first=pick()
 assert.equal(first.e.r.name,'Carrer de Santa Rita')
 assert.equal(v.diversions,1)
 let link=first
 for(let i=0;i<20;i++){
   assert.ok(!s.diversions.blocked(link.e,0,1))
   assert.ok(v.to.links.includes(link))
   v.from=v.to;v.to=link.next
   if(!v.diversion)break
   link=pick()
 }
 assert.ok(close(v.to.p,[-1046,-555.6]))
})

test('El tráfico señaliza, atraviesa Santa Rita y la Vinya y vuelve a Santa Àgueda con y sin Rapier',async()=>{
 const api=await initialize()
 for(const map of [data,alt]){
   const s=simulation(map)
   if(map===alt)await s.physics.select(async()=>api)
   const {driver,goal,van}=detour(s)
   let gap=Infinity,closest=Infinity
   const turns=[],roads=[]
   // 25 s: desde el lote C3 el paso de cebra de la Vinya tiene peatones y
   // el conductor puede ceder 1,7 s antes de volver a Santa Àgueda.
   for(let i=0;i<60*25;i++){
     s.tick(1/60)
     const name=driver.e.r.name
     if(roads.at(-1)!==name)roads.push(name)
     if(driver.blink&&turns.at(-1)!==driver.blink)turns.push(driver.blink)
     gap=Math.min(gap,dist(driver.p,van.p))
     closest=Math.min(closest,dist(driver.p,goal.p))
   }
   assert.deepEqual(roads,['Carrer de Santa Àgueda','Carrer de Santa Rita','Carrer de la Vinya','Carrer de Santa Àgueda'])
   assert.deepEqual(turns,[1,-1,1])
   assert.ok(closest<.1&&gap>18)
   assert.ok(!driver.damage&&!s.damage)
   if(map===alt)assert.equal(s.physics.stats.hits,0)
   s.rescue()
   assert.ok(!s.diversions.active&&!s.diversions.detour)
   s.physics.clear()
 }
})
