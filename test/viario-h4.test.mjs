import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import * as v from '../src/viario/h4/secciones.js'

const c=comun.ciudad('h4',v.enH4),{run,height}=c

test('H4 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
// La bajada al restaurante y las bocas sobre la carretera son lo más empinado.
test('H4 · rasantes',()=>comun.rasantes(c,.36))
test('H4 · la calzada va llana de lado a lado en la ladera',()=>{
 const mal=[]
 for(const r of c.lote.runs.values())for(let s=6;s<r.length-6;s+=1.5){
   const p=r.at(s)
   // En las bocas el camino toma la pendiente del que cruza.
   if(height.corridor.profiles.some(q=>q.distance(...p)<9)||[...c.lote.runs.values()].some(q=>q!==r&&q.project(...p).d<8))continue
   const caida=Math.abs(height(...r.at(s,r.w/2))-height(...r.at(s,-r.w/2)))/r.w
   if(caida>.13)mal.push(r.id+' en '+s+': '+caida.toFixed(2))
 }
 assert.deepEqual(mal,[])
})
test('H4 · un coche cabe por cada camino',()=>comun.carriles(c,2500))
