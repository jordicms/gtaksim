import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {walkingRoute} from '../src/guidance.js'
import {visits} from '../src/visits.js'
import {model} from '../src/landmarks.js'
import {cierres,enPlaza,medio} from '../src/torre.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const game=simulation(map),lugar=p=>enPlaza(p,visits[0][1],visits[0][2])

test('La torre ensancha hacia el pie y no pesa más que la anterior',()=>{
 for(let y=0;y<12;y+=.5)assert.ok(medio(y)>medio(y+.5))
 const g=model(0).geometry
 assert.ok(g.index.count/3<21500)
 for(const n of ['position','normal','color'])assert.ok(g.attributes[n].array.every(Number.isFinite),n)
})

test('Las letras, la valla y la pasarela cierran el paso',()=>{
 for(const p of cierres){
   const c=[0,1].map(i=>p.reduce((t,q)=>t+q[i],0)/p.length)
   assert.ok(game.blocked(...lugar(c),.2))
 }
})

test('Se llega andando a los dos encuadres de las postales de la torre',()=>{
 const libre=p=>game.safe(p,.48)
 for(const [a,b] of [[[-15.5,35],[-9,18]],[[-9,18],[12,19]]]){
   assert.ok(libre(b),b.join())
   const r=walkingRoute(a,b,libre)
   assert.ok(r?.length>1&&dist(r.at(-1),b)<1,b.join())
   for(let i=1;i<r.length;i++)for(let t=0;t<=1;t+=.1)assert.ok(libre(r[i-1].map((v,j)=>v+(r[i][j]-v)*t)))
 }
})
