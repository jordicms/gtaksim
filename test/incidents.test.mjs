import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {steer} from '../scripts/volante.mjs'
import {simulation,move} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {parking} from '../src/coastal.js'
import {dist,segment} from '../src/geo.js'
import {incidents,breakdown} from '../src/incidents.js'
import {bypass} from '../src/bypass.js'
import {exitLink,following} from '../src/traffic.js'
import {fleet} from '../src/vehicles.js'
import {overlap} from '../src/contact.js'

function lane(width=7.6){
 const road={w:width},offset=width*.235
 const nodes=Array.from({length:10},(_,i)=>({p:[0,6-i*13],links:[]}))
 for(let i=1;i<nodes.length;i++){
   const from=nodes[i-1],to=nodes[i],e={r:road,from,to,l:13}
   from.links.push({next:to,e})
   to.links.push({next:from,e})
 }
 const v={p:[offset,0],from:nodes[0],to:nodes[1],e:nodes[0].links[0].e,a:0,v:5,seed:.25,offset}
 const wreck={p:[offset,-17],seed:.6,a:0,v:0,damage:1}
 const s={car:[offset,26],angle:0,speed:0,vehicle:fleet[0],traffic:[v,wreck],safe:()=>true,t:0}
 return {nodes,v,wreck,s,offset}
}

test('El coche averiado conserva sitio, orientación y paneles al volver. No duplica ni acumula coches lejanos',()=>{
 const incidentsList=incidents(),{s,v,wreck}=lane()
 wreck.panels=[{depth:.82}];wreck.waiting=true;wreck.a=.22
 const at=wreck.p.slice()
 incidentsList.update(s,[228,0],false)
 assert.deepEqual(s.traffic,[])
 assert.equal(incidentsList.away.size,1)
 s.t=299
 incidentsList.update(s,[0,0],false);incidentsList.update(s,[0,0],false)
 assert.deepEqual(s.traffic,[wreck])
 assert.equal(incidentsList.away.size,0)
 assert.deepEqual(wreck.p,at)
 assert.equal(wreck.a,.22)
 assert.equal(wreck.panels[0].depth,.82)
 assert.ok(!s.traffic.includes(v))
 incidentsList.update(s,[500,0],false)
 s.t+=301
 incidentsList.update(s,[0,0],false)
 assert.equal(s.traffic.length,0)
 s.traffic=Array.from({length:30},(_,i)=>({...wreck,p:[0,-300-i*9]}))
 incidentsList.update(s,[0,0],false)
 assert.equal(incidentsList.away.size,24)
 incidentsList.reset()
 assert.equal(incidentsList.away.size,0)
})

test('Un corte dos tramos más allá desvía al conductor en la última salida útil',()=>{
 const {nodes,v,wreck,offset}=lane()
 const straight=nodes[1].links[1],turn={next:{p:[12,-7]}}
 wreck.p=[offset,-48]
 assert.equal(exitLink(v,[straight,turn],[v,wreck],()=>0),turn)
 wreck.p=[-offset,-48]
 assert.equal(exitLink(v,[straight,turn],[v,wreck],()=>0),straight)
 wreck.p=[offset,-48]
 nodes[2].junction=true
 assert.equal(exitLink(v,[straight,turn],[v,wreck],()=>0),straight)
})

test('El conductor espera si llega un coche, hay un peatón o falta espacio para volver',()=>{
 for(const why of ['frente','pie','curva','cruce','estrecha','estrechamiento','muro','otro','jugador']){
   const {s,v,wreck,nodes,offset}=lane(why==='estrecha'?4.4:7.6)
   const people=[]
   if(why==='frente')s.traffic.push({p:[-offset,-62],seed:.5,a:Math.PI,v:9})
   if(why==='pie')people.push([-1.3,-17])
   if(why==='curva')nodes[2].p[0]=1.2
   if(why==='cruce')nodes[2].junction=true
   if(why==='estrechamiento')nodes[1].links[1].e.r={w:4.7}
   if(why==='muro')s.safe=p=>p[0]>.4
   if(why==='otro')s.traffic.push({...wreck,p:[offset,-30]})
   if(why==='jugador')s.car=[-offset,-22]
   bypass(v,s,[wreck],people)
   assert.ok(!v.pass,why)
   if(why!=='estrecha')assert.ok(Number.isFinite(v.waitForGap),why)
 }
})

test('Un tramo ancho y libre permite rodear y recuperar el carril sin atravesar el obstáculo',()=>{
 const {s,v,wreck,offset}=lane()
 const steer=bypass(v,s,[wreck])
 assert.ok(steer&&v.pass&&v.blink<0)
 let min=Infinity,indicated=false
 for(let i=0;i<600;i++){
   s.t+=1/60
   const aim=bypass(v,s,[wreck])
   if(!aim)break
   const angle=Math.atan2(aim[0]-v.p[0],v.p[1]-aim[1])
   const speed=following(v,angle,s,5)
   v.p=[v.p[0]+Math.sin(angle)*speed/60,v.p[1]-Math.cos(angle)*speed/60]
   v.a=angle;v.v=speed
   if(v.blink>0)indicated=true
   min=Math.min(min,v.p[0])
   assert.ok(!overlap(v.p,v.a,wreck,fleet[1].size))
   assert.ok(Math.abs(v.p[0])<2.5)
 }
 assert.ok(min<-.5&&indicated)
 assert.ok(!v.pass&&v.blink===0)
 assert.ok(Math.abs(v.p[0]-offset)<.22)
})

test('En Ausiàs March el compacto espera al tráfico contrario, señaliza ambas maniobras y vuelve sin roces',()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 map.street=survey(map)
 parking(map.street)
 const s=simulation(map)
 const {passing,wreck,other}=breakdown(s)
 const start=s.car,angle=s.angle
 const distance=v=>(v.p[0]-start[0])*Math.sin(angle)-(v.p[1]-start[1])*Math.cos(angle)
 const shift=v=>(v.p[0]-start[0])*Math.cos(angle)+(v.p[1]-start[1])*Math.sin(angle)
 let waited=false,entered=false,returned=false
 for(let i=0;i<60*20&&distance(passing)<53;i++){
   s.tick(1/60)
   assert.ok(!overlap(passing.p,passing.a,other,fleet[1].size))
   assert.ok(!overlap(passing.p,passing.a,wreck,fleet[1].size))
   assert.ok(s.safe(passing.p,1))
   assert.ok(Math.abs(shift(passing)+passing.offset)<2.33)
   if(distance(other)>distance(passing)){
     assert.ok(!passing.pass)
     if(!passing.v)waited=true
   }
   if(passing.blink<0&&shift(passing)<-2)entered=true
   if(entered&&passing.blink>0)returned=true
 }
 assert.ok(waited&&entered&&returned)
 assert.ok(distance(passing)>=53&&Math.abs(shift(passing))<.1)
 assert.ok(!s.damage&&!passing.damage&&!other.damage)
 assert.ok(!s.incidents.call(s))
 for(let i=0;i<600&&!s.incidents.nearby(s);i++)s.tick(1/60,{up:dist(s.car,wreck.p)>16.95,brake:dist(s.car,wreck.p)<=16.95})
 assert.ok(!s.damage)
 assert.equal(s.incidents.nearby(s),wreck)
 assert.ok(s.incidents.call(s))
 assert.ok(!s.incidents.call(s))
 assert.equal(s.incidents.cleared,0)
 const road=(d,side)=>move(wreck.p,angle,d,side)
 const path=[s.car,road(-4.75,-2.8),road(5,-2.8),road(14,0),road(76,0)]
 for(let i=0,k=0;i<1200&&!s.incidents.cleared;i++){
   const where=j=>segment(...s.car,path[j],path[j+1])
   if(k<path.length-2&&where(k+1).d<where(k).d)k++
   s.tick(1/60,steer(s,path,k,where(k),k<2?5:10))
   assert.ok(!s.damage&&s.safe(s.car,1))
 }
 assert.equal(s.incidents.cleared,1)
 assert.ok(!s.traffic.includes(wreck))
 assert.equal(s.incidents.away.size,0)
 s.rescue()
 assert.equal(s.incidents.cleared,0)
})
