import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url),'utf8'))
map.street=survey(map)
const marcha=(circula,time)=>{
 const s=simulation(map);s.free();s.circula=circula;s.time=time
 let coches=0,gente=0
 for(let i=0;i<600;i++){s.tick(1/60,{});coches=Math.max(coches,s.traffic.length);gente=Math.max(gente,s.people.length)}
 return {s,coches,gente}
}
test('sin tráfico no circula nadie, y siguen la gente y los coches aparcados',()=>{
 for(const hora of [708,8*60+20]){
   const {s,coches,gente}=marcha(false,hora)
   assert.equal(coches,0);assert.ok(gente>0);assert.ok(s.parked.length>1000);assert.doesNotMatch(s.event,/Doble fila/)
 }
 assert.ok(marcha(true,708).coches>0,'con tráfico sí circulan')
})
