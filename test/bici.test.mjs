import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {jump,trips} from '../src/trips.js'
import {bike,curvature,cycling,cycleways,firmes,leanFor,mostLean,roadSurface} from '../src/bici.js'
import {bicycle} from '../src/bikeView.js'
import {thumbInput,tiltTurn,padInput,blend} from '../src/bikeControls.js'
import {fleet,preferences,byId} from '../src/vehicles.js'
import {react} from '../src/interaction.js'
import {dist,move} from '../src/geo.js'
import {PerspectiveCamera,Group} from 'three'

// Una sola ciudad para todo el archivo: cada viaje la deja como nueva.
let s
const visit=id=>jump(s,trips.find(t=>t.id===id))
function rider(){
 if(!s){
   const map=JSON.parse(read('data/benicassim.json'))
   map.street=survey(map)
   s=simulation(map)
 }
 s.free();s.own(true);visit('centro')
 return s
}
function flat({height=()=>()=>0,open=()=>true,kerb=()=>0,sand=()=>false,street}={}){
 const s={car:[0,0],angle:0,speed:0,steer:0,skid:0,yawKick:0,crash:0,t:0,vehicle:bike}
 const bici=cycling(s,{open,height,kerb,sand,street})
 const run=(seconds,keys={},road=true)=>{
   for(let i=0;i<Math.round(seconds*60);i++){bici.step(1/60,keys,road);s.t+=1/60;s.crash=Math.max(0,s.crash-.05)}
   return s.speed*3.6
 }
 return {s,bici,run}
}

test('Acelera como la referencia y ponerse de pie da más velocidad',()=>{
 const {run}=flat()
 const times=[run(2,{up:true}),run(2,{up:true}),run(2,{up:true}),run(1,{up:true})]
 for(const [i,goal] of [16,29,37,38].entries())assert.ok(Math.abs(times[i]-goal)<1.2,times[i]+' / '+goal)
 assert.ok(run(20,{up:true})<39.6)
 const stand=run(9,{up:true,run:true})
 assert.ok(stand>44&&stand<49,String(stand))
 // Al sentarse vuelve poco a poco a su ritmo.
 assert.ok(run(.5,{up:true})>43)
 assert.ok(run(9,{up:true})<40)
})
test('Rueda al soltar, frena de 16 km/h en cerca de un segundo y luego empuja hacia atrás',()=>{
 const {s,run}=flat()
 run(7,{up:true})
 const top=s.speed
 run(3)
 assert.ok(s.speed>top*.72&&s.speed<top*.93)
 run(60);assert.equal(s.speed,0)
 run(2.05,{up:true})
 let t=0
 while(s.speed>0){run(1/60,{down:true});t+=1/60}
 assert.ok(t>.75&&t<1.15,String(t))
 run(.15,{down:true});assert.equal(s.speed,0,'Parar no la hace retroceder de golpe')
 run(1.5,{down:true});assert.ok(s.speed<-1&&s.speed>-1.2)
 run(.5);assert.equal(s.speed,0)
})
test('Gira cerrado al arrancar, abierto al correr y siempre se inclina hacia dentro',()=>{
 const radius=(warm)=>{
   const {s,run}=flat()
   run(warm,{up:true});run(1.2,{up:true,right:true})
   const a=s.angle,p=s.car
   run(.1,{up:true,right:true})
   assert.ok(s.ride.lean>0)
   assert.ok(s.ride.lean<.62)
   return dist(p,s.car)/(s.angle-a)
 }
 const slow=radius(.05),fast=radius(7)
 assert.ok(slow<4.3,String(slow));assert.ok(fast>16&&fast<27,String(fast))
 assert.ok(curvature(0)>curvature(4)&&curvature(4)>curvature(10))
 assert.ok(leanFor(10,curvature(10))<Math.PI/6)
 const {s,run}=flat()
 run(5,{up:true,left:true});assert.ok(s.ride.lean<0&&s.angle<0)
 // Un toque corto a toda velocidad no la tira al otro carril.
 const b=flat();b.run(7,{up:true});b.run(.12,{up:true,right:true});b.run(1,{up:true})
 assert.ok(b.s.car[0]>.02&&b.s.car[0]<1.9,String(b.s.car[0]))
 assert.ok(Math.abs(b.s.ride.lean)<.02)
})
test('Se nota la cuesta al subir, al bajar y al parar',()=>{
 const hill=k=>()=>(x,z)=>-z*k
 const {run:up}=flat({height:hill(.1)}),{run:level}=flat(),{run:down}=flat({height:hill(-.1)})
 const go={up:true}
 const [a,b,c]=[up(5,go),level(5,go),down(5,go)]
 assert.ok(a<b*.75&&c>b*1.1,[a,b,c].join())
 const steep=flat({height:hill(.22)})
 steep.run(12,go);assert.ok(steep.s.speed>.3,'Nunca se queda clavada pedaleando')
 steep.run(4);assert.equal(steep.s.speed,0,'El pie sujeta la bici')
 const free=flat({height:hill(-.1)});free.run(1,go);const v=free.s.speed;free.run(4)
 assert.ok(free.s.speed>v,'Cuesta abajo gana velocidad sin pedalear')
 free.run(60);assert.ok(free.s.speed<=17)
})
test('Los bordillos y la arena restan impulso sin parar la bici',()=>{
 const step=flat({kerb:([,z])=>z<-12?.128:0}),same=flat()
 for(const b of [step,same])b.run(2,{up:true})
 let jolt=0
 while(step.s.car[1]>-13){step.run(1/60,{up:true});jolt=Math.max(jolt,step.s.ride.jolt)}
 while(same.s.car[1]>-13)same.run(1/60,{up:true})
 assert.ok(jolt>.2)
 assert.ok(step.s.speed<same.s.speed&&step.s.speed>same.s.speed*.7)
 const sand=flat({sand:()=>true}),grass=flat()
 assert.ok(sand.run(8,{up:true},false)<19)
 const v=grass.run(8,{up:true},false);assert.ok(v>24&&v<32)
})
test('Roza una pared sin clavarse y se para de frente sin atravesarla',()=>{
 const wall=flat({open:([x],r)=>x+r<2})
 wall.s.angle=.35
 wall.run(4,{up:true})
 assert.ok(wall.s.speed>5,'Sigue rodando junto a la pared')
 assert.ok(wall.s.car[0]<1.75&&wall.s.car[1]<-10)
 const front=flat({open:([,z],r)=>z-r>-15})
 let crash=0
 for(let i=0;i<300;i++){front.run(1/60,{up:true});crash=Math.max(crash,front.s.crash)}
 assert.ok(front.s.car[1]>-14.4&&crash>.3)
 front.run(2,{down:true});assert.ok(front.s.car[1]>-14,'Sale empujando hacia atrás')
})
test('El derrape cierra la curva y frena menos que en recto',()=>{
 const turn=keys=>{
   const b=flat();b.run(4,{up:true});b.run(.8,keys)
   return b.s
 }
 const drift=turn({brake:true,right:true}),normal=turn({right:true}),straight=turn({brake:true})
 assert.ok(drift.angle>normal.angle*1.15)
 assert.ok(drift.ride.slip>.1&&normal.ride.slip===0)
 assert.ok(drift.speed>straight.speed)
})

test('Va igual a 30, 60 y 120 fotogramas por segundo',()=>{
 // Los mismos trozos que hace el bucle del juego: 1/60 como mucho.
 const lap=fps=>{
   const {s,bici}=flat({kerb:([,z])=>z<-12&&z>-40?.111:0,street:()=>'adoquin'}),peak={lean:0,arms:0,nod:0}
   for(const [seconds,keys] of [[4,{up:true}],[1.5,{up:true,right:true}],[1,{up:true,left:true}],[1,{down:true}]])
     for(let i=0;i<Math.round(seconds*fps);i++){
       for(let left=1/fps;left>1e-9;left-=1/60)bici.step(Math.min(left,1/60),keys,true)
       for(const k in peak)peak[k]=Math.max(peak[k],Math.abs(s.ride[k]))
     }
   return {s,peak}
 }
 const [a,b,c]=[30,60,120].map(lap)
 for(const o of [a,c]){
   assert.ok(dist(o.s.car,b.s.car)<.12,'Acaba en el mismo sitio')
   assert.ok(Math.abs(o.s.speed-b.s.speed)<.05&&Math.abs(o.s.angle-b.s.angle)<.005)
   assert.equal(o.s.ride.hits,b.s.ride.hits)
   for(const k in b.peak)assert.ok(Math.abs(o.peak[k]-b.peak[k])<.004,k)
 }
})
test('Un bordillo da dos golpes cortos y no atasca ni al paso',()=>{
 for(const start of [.5,1.2,4,10]){
   const b=flat({kerb:([,z])=>z<-1.5?.115:0}),same=flat()
   for(const o of [b,same])o.s.speed=start
   let slowest=9,arms=0
   for(let i=0;i<150;i++){
     b.run(1/60,{up:true});slowest=Math.min(slowest,b.s.speed);arms=Math.max(arms,b.s.ride.arms)
   }
   same.run(2.5,{up:true})
   assert.equal(b.s.ride.hits,2,'Una rueda y luego la otra')
   assert.ok(slowest>Math.min(start,3)*.68&&b.s.speed>same.s.speed*.75,start+': '+slowest)
   assert.ok(b.s.car[1]<-3&&arms>.005&&arms<.05,'Los brazos ceden unos centímetros')
   assert.ok(Math.abs(b.s.ride.arms)<.002,'Y vuelven a su sitio')
 }
 // Una rampa de vado se nota en la cuesta, no como un golpe.
 const ramp=flat({kerb:([,z])=>Math.max(0,Math.min(.115,(-z-12)*.16))});ramp.run(6,{up:true})
 assert.equal(ramp.s.ride.hits,0)
})
test('Pegada a una pared sale girando también a 120 fotogramas',()=>{
 for(const fps of [30,120]){
   const {s,bici}=flat({open:([,z],r)=>z-r>-3})
   s.car=[0,-2.2]
   for(let i=0;i<3*fps;i++)for(let left=1/fps;left>1e-9;left-=1/60)bici.step(Math.min(left,1/60),{up:true,right:true},true)
   assert.ok(s.car[0]>1.5,fps+': '+s.car)
 }
})
test('Se inclina poco a poco, con un tope, y se endereza sin pasarse',()=>{
 const {s,run}=flat({});run(7,{up:true,run:true})
 let before=0,fastest=0,most=0
 for(let i=0;i<150;i++){
   run(1/60,{up:true,run:true,right:true,brake:i>100})
   fastest=Math.max(fastest,Math.abs(s.ride.lean-before));before=s.ride.lean;most=Math.max(most,before)
   if(i===2)assert.ok(before<.03,'No salta al pulsar')
 }
 assert.ok(most>.4&&most<=mostLean&&fastest<.045,[most,fastest].join())
 let least=1
 for(let i=0;i<150;i++){run(1/60,{up:true});least=Math.min(least,s.ride.lean)}
 assert.ok(least>-.01&&s.ride.lean<.01)
})
test('Las piernas siguen a la velocidad y paran al soltar',()=>{
 const {s,run}=flat(),rpm=()=>s.ride.cadence*30/Math.PI
 run(.5,{up:true});const start=rpm();run(8,{up:true})
 assert.ok(start<45&&rpm()>70&&rpm()<95,[start,rpm()].join())
 run(.5);assert.ok(rpm()<1&&s.speed>9)
})
test('Cada suelo se nota distinto y con movimiento reducido la cámara no tiembla',()=>{
 assert.deepEqual([{surface:'asphalt'},{surface:'sett'},{via:{kind:'b1-adoquin'}},{surface:'dirt'},{surface:'dirt',via:{kind:'b1'}}].map(roadSurface),['asfalto','adoquin','adoquin','tierra','asfalto'])
 const rough=street=>{const b=flat({street:()=>street});b.run(4,{up:true});return b.s.ride.rough}
 assert.ok(rough('asfalto')<rough('baldosa')&&rough('baldosa')<rough('tierra')&&rough('tierra')<rough('adoquin'))
 const shake=quiet=>{
   globalThis.matchMedia=()=>({matches:quiet})
   const b=flat({street:()=>'adoquin'}),view=bicycle(),space=new Group(),camera=new PerspectiveCamera()
   space.add(view.root);const place=view.placeIn(space);b.run(4,{up:true})
   let low=9,high=-9,fov=0
   for(let i=0;i<60;i++){
     b.run(1/60,{up:true});view.update(1/60,b.s,1,true);place(b.s.car,b.s.angle,()=>0);view.cockpit(camera,0,0,b.s,1/60)
     fov=view.widen(b.s,1/60)
     // Los ojos van sobre la bici de este fotograma, no sobre la del anterior.
     assert.ok(Math.abs(b.s.car[1]+.33-camera.position.z)<.06,String(camera.position.z-b.s.car[1]))
     if(i>5){low=Math.min(low,camera.quaternion.x);high=Math.max(high,camera.quaternion.x)}
   }
   delete globalThis.matchMedia
   return [high-low,fov]
 }
 const [moving,wide]=shake(false),[still,narrow]=shake(true)
 assert.ok(moving>.0003&&moving<.004,String(moving));assert.ok(wide>1&&wide<6)
 assert.ok(still<1e-9&&narrow===0,String(still))
 assert.equal(Object.keys(firmes).length,7)
})

test('La bici es propia y no altera el garaje, sus modelos ni la partida guardada',()=>{
 assert.ok(!fleet.includes(bike)&&!byId('bici'))
 assert.equal(preferences({id:'bici'}).id,'gt')
 rider();const before=structuredClone(s.garage)
 assert.equal(s.vehicle,bike);assert.equal(s.borrowed,null)
 assert.equal(s.garage.id,before.id)
 // Sacar el coche del garaje y volver a la bici, sin perder ninguno.
 s.car=[...s.car];assert.equal(s.equip('gt'),'')
 assert.equal(s.vehicle.id,'gt')
 assert.equal(s.equip('bici'),'');assert.equal(s.vehicle,bike)
 assert.deepEqual(s.garage,before)
})
test('Se baja, camina, coge un coche de la calle y vuelve a su bici',()=>{
 rider()
 visit('desde-la-alameda')
 assert.equal(s.vehicle,bike,'El viaje libre conserva la bici')
 const own=s.car.slice(),ride=s.rides().find(r=>r.target!==s)
 assert.ok(ride)
 s.toggle(ride.target)
 assert.equal(s.vehicle.id,'cala');assert.equal(s.personal.model,bike)
 assert.deepEqual(s.personal.p,own)
 assert.equal(s.recoverReason(),'');assert.ok(s.recoverCar())
 assert.equal(s.vehicle,bike);assert.equal(s.personal,null);assert.equal(s.borrowed,null)
 s.toggle()
 assert.ok(s.foot&&dist(s.foot,s.car)<1.4,'Baja al lado')
 assert.ok(s.rides().some(r=>r.target===s))
 s.toggle(s);assert.equal(s.foot,null)
})
test('Las misiones y el ensayo de impactos siguen usando el coche del garaje',()=>{
 rider()
 s.start(1);assert.equal(s.vehicle.id,'gt')
 s.free();s.own(true)
 visit('impactos');assert.equal(s.vehicle.id,'gt')
 s.free();s.own(false);visit('centro');assert.equal(s.vehicle.id,'gt','Sin elegir la bici, todo sigue como antes')
})
test('Un choque con un coche aparcado para la bici, no la abolla ni mueve el coche',()=>{
 rider()
 const {nearby}=s.net;s.net.nearby=()=>[];s.people=[];s.traffic=[]
 const v={p:move(s.car,s.angle,9),a:s.angle+Math.PI/2,seed:.2,parked:true,v:0}
 s.parked.push(v);s.speed=8
 const p=v.p.slice()
 let crash=0
 for(let i=0;i<120;i++){s.tick(1/60,{up:true});crash=Math.max(crash,s.crash)}
 assert.ok(crash>.2);assert.equal(s.damage,0);assert.equal(s.panels,null)
 assert.ok(dist(p,v.p)<.05)
 assert.ok(dist(s.car,v.p)>1.2)
 s.net.nearby=nearby
})
test('El timbre abre paso antes de llegar',()=>{
 const seen=[false,true].map(rung=>{
   rider();s.traffic=[];s.speed=5;s.t=20
   const w={p:move(s.car,s.angle,8.5),a:s.angle,v:0,seed:.3}
   if(rung)s.ring()
   return react(w,s,1/60,()=>true)
 })
 assert.deepEqual(seen,[false,true])
})

test('Un solo pulgar pedalea, gira, frena y se pone de pie',()=>{
 const quiet=thumbInput(0,0)
 assert.deepEqual([quiet.up,quiet.down,quiet.left,quiet.right,quiet.run,quiet.brake],[1,0,0,0,false,false])
 assert.equal(thumbInput(6,0).right,0,'Un temblor no gira')
 assert.ok(thumbInput(40,0).right>.2&&thumbInput(40,0).right<.6)
 assert.equal(thumbInput(-90,0).left,1)
 assert.equal(thumbInput(0,80).down,1);assert.equal(thumbInput(0,80).up,0)
 assert.ok(thumbInput(70,80).brake,'Abajo del todo y a un lado derrapa')
 assert.ok(thumbInput(0,-60).run)
})
test('Inclinar el teléfono tiene un punto muerto y llega al tope',()=>{
 assert.equal(tiltTurn(2),0)
 assert.ok(tiltTurn(10)>.2&&tiltTurn(10)<.45)
 assert.equal(tiltTurn(-40),-1)
})
test('El mando usa los gatillos y no borra lo que se pulsa en el teclado',()=>{
 const buttons=Array.from({length:17},()=>({value:0,pressed:false}))
 buttons[7]={value:.6,pressed:true}
 const pad={axes:[-.57,0,.1,0],buttons}
 const input=padInput(pad,true)
 assert.equal(input.up,.6);assert.ok(input.left>.45&&input.left<.55);assert.equal(input.lookX,0)
 const both=blend({up:false,right:true,brake:true},input)
 assert.deepEqual([both.up,both.right,both.brake],[.6,1,true]);assert.ok(both.left>.45)
 assert.ok(padInput({axes:[0,-1,0,0],buttons},false).stick.y>.9,'A pie, la palanca camina')
 const keys={up:true};assert.equal(blend(keys,null),keys)
})
test('Carriles bici y paseos son firme; el campo y las escaleras frenan',()=>{
 const road=(kind,p,name='')=>({kind,p,name,walk:true,w:2.4})
 const way=cycleways([road('cycleway',[[0,0],[40,0]]),road('path',[[0,10],[40,10]]),road('path',[[0,20],[40,20]],'Via Verda Benicàssim - Orpesa'),road('steps',[[0,30],[40,30]])])
 assert.deepEqual([0,10,20,30,50].map(z=>way([20,z])??null),['firme',null,'firme','escalera',null])
})
