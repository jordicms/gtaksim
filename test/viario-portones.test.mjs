import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist} from '../src/geo.js'
import {portones,despejadas,corridas} from '../src/viario/portones.js'

const map=JSON.parse(readFileSync('data/benicassim.json','utf8'));map.street=survey(map)
const {parked}=map.street,game=simulation(map)

test('Ningún coche aparca ante los portones liberados de B y C',()=>{
 const todos=Object.values(portones).flat()
 assert.ok(todos.length>25)
 for(const {p:[a,b,c,d]} of todos){
   // La franja y un palmo más a cada lado, como la maneja el conductor.
   for(let i=0;i<=1;i+=.25)for(let j=0;j<=1;j+=.1){
     const q=[0,1].map(k=>(a[k]*(1-i)+d[k]*i)*(1-j)+(b[k]*(1-i)+c[k]*i)*j)
     assert.ok(!parked.some(v=>dist(v.p,q)<.94),a+' '+q)
   }
 }
})
test('Los coches que tapaban una cochera del casco se quitan o se corren sin tocar a otro',()=>{
 for(const p of despejadas)assert.ok(!parked.some(v=>dist(v.p,p)<1),p+'')
 for(const [de,a] of corridas){
   assert.ok(!parked.some(v=>dist(v.p,de)<.03),de+'')
   const v=parked.find(v=>dist(v.p,a)<.03)
   assert.ok(v&&dist(de,a)<5.4)
   assert.ok(parked.every(o=>o===v||dist(o.p,v.p)>4.9),a+'')
 }
 // El arco de Mestre Cubells es la única entrada de su casa: se pasa a pie.
 for(let z=146.75;z<150;z+=.1)assert.ok(game.walkable([-1042.75,z]),z+'')
})
