import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {linkAirport} from '../src/airfield.js'
import {simulation} from '../src/sim.js'
import {edge,outer,opening} from '../src/viario/curbs.js'
import {casasB} from '../src/acabado/zonaB.js'
import {juegosPlaza} from '../src/viario/b4/plaza.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario}=map.street=survey(map),s=simulation(map)
const centro=p=>[0,1].map(k=>p.reduce((n,q)=>n+q[k],0)/p.length)

test('Las cinco aceras de B4 dejan pasar a una persona',()=>{
 for(const [id,k] of [[24019529,-1],[586081294,1],[24018422,-1],[24035207,1],[223025597,1]]){
   const r=viario.b4.runs.get(id)
   for(let t=1;t<r.length-1;t+=1){
     const lo=edge(r,t,k),hi=outer(r,t,k)
     if(opening(r,t,k)||hi-lo<.7)continue
     let libre=false
     for(let d=lo+.33;d<=hi-.32&&!libre;d+=.1)libre=s.safe(r.at(t,k*d),.32)
     assert.ok(libre,id+' en '+r.at(t))
   }
 }
})

test('La plaza se pasea y sus juegos ocupan sitio',()=>{
 for(let z=108;z<150;z+=2)assert.ok(s.safe([-224.4-(z-106)*.19,z],.32),'paseo '+z)
 for(const p of juegosPlaza)assert.ok(!s.safe(centro(p),.32))
})

test('Las casas añadidas ocupan su sitio',()=>{
 assert.equal(casasB.length,12)
 for(const b of casasB)assert.ok(!s.safe(centro(b.p),.3),b.p[0].join())
})

test('La pasarela se cruza sobre el agua y no se sale por los lados',()=>{
 const en=(t,d=0)=>[-580.5-2.7*t+d,129+20.6*t]
 for(let t=0;t<=1;t+=.05)assert.ok(s.safe(en(t),.32),'pasarela '+t)
 for(const d of [-1.15,1.15])assert.ok(!s.safe(en(.5,d),.1))
 assert.ok(viario.b4.pavement(...en(.5))>.25)
})

test('El 25 d’Abril solo rebaja el bordillo ante su entrada de coches',()=>{
 const cortes=[...viario.b1.runs.values(),...viario.b2.runs.values()].flatMap(r=>(r.cuts||[]).filter(c=>c.gate!==undefined).map(c=>r.at(c.s,c.k*4)))
   .filter(([x,z])=>x>-1300&&x<-1250&&z>-236&&z<-125)
 assert.equal(cortes.length,1)
 assert.ok(Math.abs(cortes[0][0]+1277.4)<1.5)
})
