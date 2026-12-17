import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {dist,move} from '../src/geo.js'
import {body,overlap} from '../src/contact.js'
import {giveWay} from '../src/giveWay.js'
import {schoolLine} from '../src/guidance.js'
import {onCircle,exitLink} from '../src/traffic.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const dt=1/60
function game(){
 const s=simulation(map)
 s.net.nearby=()=>[]
 return s
}
function line(s,id){
 s.start(id?1:0)
 const stop=id?s.stops[id]:s.stops[13]
 const center=stop.p,a=id?stop.yaw:.548
 s.free()
 // Keep the entire queue in school hours, including the last car.
 if(id)s.time=7*60+50
 s.car=move(center,a,-5,-25);s.angle=s.parkAngle=a
 for(let k=0;k<8;k++)s.tick(dt)
 const cars=[]
 for(const n of [0,1,2]){
   const at=id?move(center,a,-36-n*8):move([-75.3,161.5],a,-13-n*10)
   const {p,e}=s.net.snap(at,true)
   const offset=id?0:1.55,seed=[.91,.56,.14][n]
   const v={p:id?schoolLine(p,[stop],e.r):move(p,a,0,offset),a,e,from:e.from,to:e.to,
     v:id?2.35:6,offset,pace:id?8.1:8.55,seed}
   cars.push(v);s.traffic.push(v)
 }
 return {cars,stop}
}
function separate(cars){
 for(const [i,v] of cars.entries()){
   assert.ok(!v.damage&&!v.slide)
   for(const u of cars.slice(i+1))assert.ok(!overlap(v.p,v.a,u,body(v)),'Contacto en '+v.p+' y '+u.p)
 }
}
test('Tres coches pasan por las dos entradas de colegio sin quedarse atrapados tras la doble fila',()=>{
 for(const id of [4,5]){
   const s=game(),{cars,stop}=line(s,id)
   const blocks=s.traffic.filter(v=>v.waiting)
   assert.equal(blocks.length,4)
   const along=v=>Math.sin(stop.yaw)*(v.p[0]-stop.p[0])-Math.cos(stop.yaw)*(v.p[1]-stop.p[1])
   let closest=Infinity
   for(let i=0;i<60*56&&cars.some(v=>along(v)<23);i++){
     s.tick(dt)
     assert.ok(blocks.every(v=>s.traffic.includes(v)))
     separate([...cars,...blocks])
     for(const a of cars)for(const b of blocks)closest=Math.min(closest,dist(a.p,b.p))
   }
   assert.ok(cars.every(v=>along(v)>=23&&v.travelled<160))
   assert.ok(closest>2.48&&closest<2.66)
 }
})
test('Farcha deja entrar un coche por turno y los tres salen hacia el sur a la primera sin solaparse',()=>{
 const s=game(),{cars}=line(s,0)
 const passed=new Set(),done=new Set()
 for(let i=0;i<60*40&&done.size<cars.length;i++){
   s.tick(dt)
   separate(cars)
   const inner=cars.filter(v=>onCircle(v.e.r.id))
   assert.ok(inner.length<=1)
   for(const v of cars){
     if(v.e.r.id===169409378)passed.add(v)
     if(v.p[1]>205&&v.travelled>64&&!done.has(v)){
       assert.ok(v.travelled<126)
       done.add(v)
     }
   }
 }
 assert.equal(passed.size,3)
 assert.equal(done.size,3)
})
test('Borriana deja terminar el giro del jugador sin entrar marcha atrás en el cruce',()=>{
 const s=game()
 s.free()
 s.car=[-648.75,-296.23];s.angle=-1.15556
 const e=s.net.snap([-652.56,-294.99]).e
 assert.equal(e.r.id,317109207)
 const from=e.from.p[0]<e.to.p[0]?e.from:e.to,to=from===e.from?e.to:e.from
 const v={p:[-652.56,-294.99],a:-4.662,e,from,to,v:0,held:1,offset:1.034,pace:7.2,seed:.3}
 s.traffic.push(v)
 const initial=v.p
 const behind=move(initial,v.a,-3.94)
 const attempt=walkers=>{
   s.t+=1
   return giveWay(v,s,dt,walkers)
 }
 assert.equal(attempt([behind]),false)
 s.traffic.push({p:behind,a:v.a,v:0,waiting:true,seed:.7})
 assert.equal(attempt([]),false)
 s.traffic.pop()
 s.speed=1
 assert.equal(attempt([]),false)
 s.speed=0;s.foot=move(s.car,s.angle,0,2)
 assert.equal(attempt([]),false)
 s.foot=null;s.angle+=Math.PI
 assert.equal(attempt([]),false)
 s.angle-=Math.PI
 assert.equal(v.p,initial)
 assert.equal(attempt([]),true)
 for(let j=0;j<320&&v.backing;j++){
   const prev=v.p
   s.t+=dt
   giveWay(v,s,dt,[])
   assert.ok(dist(prev,v.p)<.025)
   assert.ok(dist(from.p,v.p)>.6)
   assert.equal(overlap(s.car,s.angle,v,s.vehicle.size),undefined)
 }
 assert.ok(!v.backing&&dist(initial,v.p)>3.4&&v.braking)
 assert.equal(v.v,0)
})

function opposed(){
 const s=game()
 s.free();s.car=[-655,-275];s.angle=s.parkAngle=.3
 const e=s.net.snap([-655,-301.6]).e
 assert.equal(e.r.name,'Carrer de Borriana')
 const start=e.from.p[0]<e.to.p[0]?e.from:e.to,end=start===e.from?e.to:e.from
 for(const [p,a,from,to] of [[[-655.84,-301.78],1.753,start,end],[[-649.96,-301.96],-1.404,end,start]]){
   s.traffic.push({p,a,e,from,to,v:0,offset:1.034,pace:7.2,seed:.92})
 }
 return s
}
test('En Borriana dos furgonetas de frente retroceden dentro del tramo y se cruzan sin rozarse',()=>{
 const s=opposed(),[a,b]=s.traffic
 let reverse=new Set(),gap=20
 for(let i=0;i<60*9&&a.p[0]<b.p[0]+5;i++){
   const prev=[a.p,b.p]
   s.tick(dt)
   for(const [j,v] of [a,b].entries()){
     if(v.v<0){reverse.add(v);assert.ok(v.v>=-1.46&&v.braking)}
     assert.ok(dist(prev[j],v.p)<.15)
   }
   separate([a,b])
   gap=Math.min(gap,dist(a.p,b.p))
 }
 assert.ok(a.p[0]>b.p[0]+4.9&&gap>2.04&&gap<2.12)
 assert.equal(reverse.size,2)
})
test('Un coche o peatón detrás impide retroceder y entrar en el recorrido a media maniobra lo detiene',()=>{
 const s=opposed(),[a]=s.traffic
 a.held=1
 const walker=[-661,-300.9],pos=a.p
 assert.equal(giveWay(a,s,dt,[walker]),false)
 s.t+=1
 const old=s.car
 s.car=walker
 assert.equal(giveWay(a,s,dt,[]),false)
 assert.equal(a.p,pos)
 s.car=old;s.t+=1
 assert.equal(giveWay(a,s,dt,[]),true)
 for(let i=0;i<180;i++)giveWay(a,s,dt,[walker])
 assert.ok(a.backing)
 assert.equal(a.v,0)
 const p=a.p
 assert.ok(dist(p,walker)>3)
 for(let i=0;i<300&&a.backing;i++)giveWay(a,s,dt,[])
 assert.ok(!a.backing&&dist(p,a.p)>2)
})
test('En Bisbe Serra una furgoneta en su carril deja terminar el giro al otro vehículo sin agravar el roce inicial',()=>{
 const s=game()
 s.free();s.car=[-147,-1049];s.angle=s.parkAngle=.3
 const e=s.net.snap([-140,-1066]).e
 assert.equal(e.r.name,'Carrer del Bisbe Serra')
 const start=e.from.p[0]<e.to.p[0]?e.from:e.to,end=start===e.from?e.to:e.from
 for(const [p,a,from,to] of [[[-144,-1066.32],1.88,start,end],[[-139.1,-1067.09],-1.41,end,start]]){
   s.traffic.push({p,a,e,from,to,v:0,offset:1.034,pace:7.2,seed:.92})
 }
 const [a,b]=s.traffic
 const depth=()=>overlap(a.p,a.a,b,body(a))?.depth||0
 let before=depth(),yielded=false
 assert.ok(before>.08&&before<.09)
 for(let i=0;i<60*10&&a.p[0]<b.p[0]+5;i++){
   s.tick(dt)
   if(b.backing)yielded=true
   const gap=depth()
   if(yielded)assert.ok(before>0?gap<before:gap===0)
   before=gap
 }
 assert.ok(yielded&&a.p[0]>b.p[0]+4.9)
 separate([a,b])
})
test('Si la maniobra deja de ser segura, el conductor vuelve a evaluar el tráfico',()=>{
 const s=opposed(),[a]=s.traffic
 a.held=1
 assert.equal(giveWay(a,s,dt,[]),true)
 let stopped=0
 for(let i=0;i<60*8&&a.backing;i++){
   s.t+=dt
   giveWay(a,s,dt,[[-661,-300.9]])
   if(!a.v)stopped+=dt
 }
 assert.ok(stopped>=4-dt&&stopped<=4+2*dt)
 assert.equal(a.backing,null)
 assert.equal(a.v,0)
 assert.equal(a.blink,0)
 assert.ok(a.nextYield>s.t)
})
test('En L’Almadrava una furgoneta casi centrada deja que el compacto termine el giro',()=>{
 const s=game()
 s.free();s.car=[-76.95,-738.61];s.angle=s.parkAngle=5.48
 const e=s.net.snap([-86.95,-743.46]).e
 assert.equal(e.r.id,37853194)
 const start=e.from.p[0]<e.to.p[0]?e.from:e.to,end=start===e.from?e.to:e.from
 for(const [p,a,from,to,seed] of [
   [[-81.922,-743.032],-1.11,end,start,.429],[[-86.954,-743.462],2.004,start,end,.947]
 ])s.traffic.push({p,a,e,from,to,v:0,offset:1.034,pace:8,seed})
 const [a,b]=s.traffic
 let reverse=0
 for(let i=0;i<60*10&&a.p[0]>b.p[0]-4;i++){
   s.tick(dt)
   if(b.v<0)reverse-=dt*b.v
   separate([a,b])
 }
 assert.ok(reverse>2&&reverse<4)
 assert.ok(a.p[0]<b.p[0]-3.9)
})
test('Al llegar por Sant Tomàs no gira de vuelta contra la cola si puede seguir recto',()=>{
 const s=game()
 const node=s.net.main.find(n=>n.p[0]===-971.4&&n.p[1]===-389.3)
 const {next:from}=node.links.find(l=>l.next.p[0]===-969.7)
 const options=node.links.filter(l=>l.next!==from)
 assert.equal(options.length,2)
 const fork=options.find(l=>l.e.r.name==='Carrer de Santa Àgueda')
 const straight=options.find(l=>l!==fork)
 for(const rand of [0,.99]){
   const v={from,to:node}
   assert.equal(exitLink(v,options,[],()=>rand),straight)
   assert.equal(exitLink(v,[fork],[],()=>rand),fork)
 }
})
test('Dos coches salen de Lleida y dos se cruzan en Borriana sin que el giro invada el carril contrario',()=>{
 const s=game()
 s.free();s.time=500;s.car=[-644.8,-279.12];s.angle=s.parkAngle=-.06
 const e=s.net.snap([-655,-296.2]).e
 const end=e.from.p[0]<e.to.p[0]?e.to:e.from,start=end===e.from?e.to:e.from
 const approach=end.incoming.find(l=>l.e.r.name==='Carrer de Lleida'&&l.e.l>10)
 const queue=[]
 for(const [p,a,from,to,seed] of [
   [[-648.02,-296.32],-1.3735,end,start,.31],[[-652.56,-294.95],1.6215,start,end,.85],
   [[-645.76,-291.36],-.078,approach.next,end,.91],[[-645.32,-285.75],-.078,approach.next,end,.88]
 ]){
   const joining=from===approach.next
   const v={p,a,e:joining?approach.e:e,from,to,v:0,offset:joining?0:1.034,pace:7.7,seed}
   s.traffic.push(v);queue.push(v)
 }
 const [a,b,c,d]=queue
 let straight=false
 for(let i=0;i<60*15;i++){
   s.tick(dt)
   separate(queue)
   if(a.backing?.lead>1)straight=true
   if(a.p[0]<b.p[0]-5&&dist(c.p,end.p)>8&&d.travelled>18)break
 }
 assert.ok(straight)
 assert.ok(a.p[0]<b.p[0]-5&&dist(c.p,end.p)>8&&d.travelled>18)
})
test('El coche que sale de la Comba se aparta en el tramo corto del Cuarter sin atravesar el cruce',()=>{
 const s=game()
 s.free();s.time=500;s.car=[-1393.68,-252.14];s.angle=s.parkAngle=1.75
 const e=s.net.snap([-1361.4,-244]).e
 const end=e.from.p[1]<e.to.p[1]?e.from:e.to,start=end===e.from?e.to:e.from
 const approach=start.links.find(l=>l.next!==end)
 for(const [p,a,from,to,seed,link] of [
   [[-1361.26,-241.48],.28,start,end,.36,e],
   [[-1361.81,-246.2],3.24,end,start,.55,e],
   [[-1362.67,-236.71],.29,approach.next,start,.30,approach.e]
 ])s.traffic.push({p,a,e:link,from,to,v:0,offset:1.034,pace:9,seed})
 const queue=s.traffic.slice(),[a,b]=queue
 let reverse=0
 for(let i=0;i<60*9&&a.p[1]>b.p[1]-5;i++){
   s.tick(dt)
   separate(queue)
   if(b.v<0){
     reverse-=dt*b.v
     assert.ok(b.p[1]>end.p[1])
   }
 }
 assert.ok(reverse>1&&reverse<1.6)
 assert.ok(a.p[1]<b.p[1]-4.9)
})
test('El acceso de servicio junto a Jaume I queda fuera del tráfico hasta su boca aunque se divida en dos enlaces',()=>{
 const s=game(),spur=s.net.edges.filter(e=>e.r.id===1201700783)
 assert.equal(spur.length,2)
 assert.ok(spur.every(e=>e.turnout))
 assert.ok(!s.safe(spur[0].from.p,.9))
 assert.ok(s.safe(spur[1].to.p,.9))
 const [avenue]=spur[1].to.links.filter(l=>l.e.r.name==='Gran Avinguda Jaume I')
 assert.ok(!avenue.e.turnout)
})
