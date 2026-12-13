import test from 'node:test'
import assert from 'node:assert/strict'
import {contacts,overlap} from '../src/contact.js'
import {move,simulation} from '../src/sim.js'
import {readFileSync} from 'node:fs'

function hit({p=[0,-4.2],a=0,v=8,speed=20,parked=false,waiting=false}={}){
 const car={p,a,v,seed:.3,parked,waiting}
 const s={car:[0,0],angle:0,speed,crash:0,parked:parked?[car]:[],traffic:parked?[]:[car]}
 contacts(s,()=>true)
 return [s,car]
}
test('Alcance sin rebote, con transferencia de velocidad y separación',()=>{
 const [s,car]=hit()
 assert.ok(s.speed>8&&s.speed<20)
 assert.ok(Math.abs(s.speed-car.v)<1e-8)
 assert.ok(Math.abs(1.49*s.speed+1.14*car.v-(1.49*20+1.14*8))<1e-7)
 assert.ok(!overlap(s.car,s.angle,car))
 assert.ok(s.crash>.5)
})
test('El alcance suave no sacude la cámara ni invierte la marcha',()=>{
 const [s,car]=hit({speed:8.6})
 assert.ok(s.speed>=8&&s.speed<8.6)
 assert.equal(s.crash,0)
 assert.ok(car.v>8)
 assert.equal(hit({speed:4})[0].speed,4)
})
test('Contacto lateral, marcha atrás, frontal y vehículos inmóviles',()=>{
 assert.equal(hit({p:[1.78,-1.7]})[0].speed,20)
 assert.equal(hit({p:[2.15,-3]})[0].speed,20)
 for(const flag of ['parked','waiting']){
   const [s,v]=hit({[flag]:true,v:0})
   assert.equal(s.speed,0);assert.deepEqual(v.p,[0,-4.2])
   assert.ok(Math.abs(hit({[flag]:true,v:0,p:[0,4.2],speed:-5})[0].speed)<1e-8)
 }
 const [s,c]=hit({a:Math.PI,v:25})
 assert.ok(s.speed>=0&&c.v>=0)
})
test('A velocidad máxima ni atraviesa al coche delantero ni circula hacia atrás',()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 const s=simulation(map)
 s.free();s.travel(4);s.time=515;s.speed=42
 const car={p:move(s.car,s.angle,5),a:s.angle,seed:.2,v:0,waiting:true}
 // Place the same stopped car in a school queue to exercise the simulation loop.
 for(let i=0;i<80;i++){
   s.traffic=[car];s.tick(1/60,{up:true})
   assert.ok(s.speed>=0)
   assert.ok(!overlap(s.car,s.angle,car))
 }
 assert.ok(s.speed<.01)
})
