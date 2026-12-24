import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {edge,outer} from '../src/viario/curbs.js'
import * as v from '../src/viario/h2/secciones.js'

const c=comun.ciudad('h2',v.enH2),{run,height}=c

test('H2 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('H2 · las casillas de Montornés',()=>comun.casillas(v.enH2,[-20,-19,-18,-17].flatMap(x=>[16,17,18,19].map(z=>x+','+z)),[-3600,-2880,2880,3600]))
test('H2 · rasantes',()=>comun.rasantes(c,.36))
test('H2 · un coche cabe por cada calle, junto a los aparcados',()=>comun.carriles(c,6000))
test('H2 · la loseta no invade la calzada',()=>comun.losetas(c))
test('H2 · las aceras dejan pasar a pie',()=>comun.aceras(c,1000))
test('H2 · la calzada va llana de lado a lado',()=>{
 const mal=[]
 for(const r of c.lote.runs.values())for(let s=2;s<r.length-2;s+=2){
   const [a,b]=[-1,1].map(k=>height(...r.at(s,k*edge(r,s,k))))
   if(Math.abs(a-b)>.2*(edge(r,s,-1)+edge(r,s,1)))mal.push(r.id+' en '+s)
 }
 assert.deepEqual(mal,[])
})
test('H2 · Mimosas y la Melodia acaban en el límite con la sección del mapa',()=>{
 for(const id of [v.mimosas,v.melodia]){
   const r=run(id)
   for(const k of [-1,1]){
     assert.ok(Math.abs(edge(r,r.length-.1,k)-2.2)<.2,id+' '+edge(r,r.length-.1,k))
     assert.ok(Math.abs(outer(r,r.length-.1,k)-3.75)<.25,id+' '+outer(r,r.length-.1,k))
   }
 }
})
