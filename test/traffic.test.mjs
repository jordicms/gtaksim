import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {following,priorities,exitLink} from '../src/traffic.js'
import {fleet} from '../src/vehicles.js'
import {jump,trips} from '../src/trips.js'

const data=JSON.parse(read('data/benicassim.json'))
data.street=survey(data)
const link=(v,p,a,w=4.4)=>({seed:.1,p,v:6,a,e:{r:{w}},from:{p},to:v})

test('El segundo coche no se salta la cola en un cruce por llegar más rápido ni tras agotar el primer turno',()=>{
 const node={p:[0,0],junction:true},from={p:[0,15]}
 const lead={...link(node,[0,6.6],0),v:0,from}
 const next={...link(node,[0,12.4],0),v:12,from}
 const queue=[next,lead]
 priorities(queue,0)
 assert.ok(lead.claim.granted&&!next.claim.granted)
 priorities(queue,8)
 assert.ok(!lead.claim.granted&&!next.claim.granted)
 priorities(queue,10)
 assert.ok(lead.claim.granted&&!next.claim.granted)
})
test('Dos nodos de la Comba comparten el turno hasta que sale la trasera',()=>{
 const s=simulation(data)
 const find=(x,z)=>s.net.main.find(n=>n.p[0]===x&&n.p[1]===z)
 const a=find(-1147.9,-224.3),b=find(-1144.6,-224.1)
 assert.ok(a.junction&&b.junction)
 assert.equal(a.conflict,b.conflict)
 const side=link(a,[-1145.6,-233.5],3.39),avenue=link(b,[-1135.2,-224],-1.6,6.6)
 const group=[side,avenue]
 priorities(group,0)
 assert.ok(avenue.claim.granted&&!side.claim.granted)
 assert.ok(side.stopAt>1&&side.stopAt<4)
 avenue.p=a.p.slice();avenue.claim.passed=true
 priorities(group,2)
 assert.ok(!side.claim.granted)
 avenue.p=[-1154,-224.5]
 priorities(group,3)
 assert.ok(side.claim.granted)
})
test('Quien entra a la glorieta de Gimeno Tomás cede al que ya viene por el anillo, aunque aún rebase la salida anterior',()=>{
 const s=simulation(data),find=(x,z)=>s.net.main.find(n=>n.p[0]===x&&n.p[1]===z)
 const salida=find(-453.4,1705.4),medio=find(-452,1701.6),entrada=find(-452.2,1697.6)
 const coche=(from,to,p)=>({seed:.1,v:5,a:0,p,from,to,e:from.links.find(l=>l.next===to).e})
 const anillo={...coche(salida,medio,[-452.6,1703.2]),claim:{node:salida,granted:true,passed:true,grantedAt:0}}
 const entra=coche(find(-443.4,1700.9),entrada,[-444.5,1700.5])
 priorities([entra,anillo],1)
 assert.ok(!entra.claim.granted&&entra.stopAt<.3)
 // Rebasada la entrada, ya no estorba.
 Object.assign(anillo,coche(entrada,find(-454.1,1694),[-455,1692]),{claim:null})
 priorities([entra,anillo],2)
 assert.ok(entra.claim.granted)
})
test('El cruce espera al jugador en circulación y se libera cuando se detiene o ya ha pasado',()=>{
 const node={p:[0,0],junction:true},car=link(node,[8,0],-Math.PI/2)
 const s={car:[0,11],angle:0,speed:9}
 priorities([car],1,s)
 assert.ok(!car.claim.granted&&car.stopAt===1.5)
 s.speed=0;priorities([car],3,s)
 assert.ok(car.claim.granted)
 s.car=[0,-14];s.speed=9;priorities([car],4,s)
 assert.ok(car.claim.granted)
})
test('El conductor frena en su carril y deja pasar el contrario. Evita la salida bloqueada',()=>{
 const v={p:[0,0],v:9,a:0,seed:.3}
 const u={p:[-3.1,-6],v:6,a:Math.PI,seed:.6}
 const state={car:[50,0],vehicle:fleet[3],angle:0,speed:0,traffic:[v,u]}
 assert.equal(following(v,0,state,9),9)
 u.a=0;u.p=[0,-7];u.v=2
 assert.ok(following(v,0,state,9)<3)
 const forward={next:{p:[0,-10]}},right={next:{p:[10,0]}}
 v.to={p:[0,0]}
 const options=[forward,right]
 assert.equal(exitLink(v,options,state.traffic,()=>0),forward)
 u.damage=1
 assert.equal(exitLink(v,options,state.traffic,()=>0),right)
})
test('La circulación mantiene posiciones finitas al girar y deja despejadas las llegadas',()=>{
 const s=simulation(data)
 for(const id of ['centro','estacion','colegio','mohino']){
   jump(s,trips.find(t=>t.id===id))
   s.tick(1/60)
   assert.ok(s.traffic.every(v=>v.waiting||Math.hypot(v.p[0]-s.player()[0],v.p[1]-s.player()[1])>33))
   for(let i=0;i<660;i++){
     s.tick(1/60)
     const seen=new Set()
     for(const v of s.traffic){
       assert.ok([...v.p,v.a,v.v].every(Number.isFinite))
       if(!v.claim?.granted)continue
       const area=v.claim.node.conflict
       assert.ok(!seen.has(area),id+' con dos permisos de paso')
       seen.add(area)
     }
   }
 }
})
