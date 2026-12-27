import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {corridos} from '../src/calleviva/portones.js'
import {urbanizacion,SETO} from '../src/calleviva/tipos.js'
const filas=lotPlan(JSON.parse(readFileSync('data/benicassim.json'))).rows
test('la piedra clara y el seto apagado van solo en las urbanizaciones',()=>{
 let piedra=0,setos=0
 for(const r of filas)if(r.b4){
   const alli=urbanizacion(...r.a)
   if(alli){assert.notEqual(r.wall?.[3],'mamposteria',r.id);piedra+=r.wall?.[3]==='tosca'}
   for(const c of r.clipped??[]){assert.equal(c[6]===SETO,alli,r.id);setos+=alli}
 }
 assert.ok(piedra>200&&setos>1000)
})
test('los portones corridos caben en su línea y no se montan unos en otros',()=>{
 for(const id of corridos.keys()){
   const r=filas.find(r=>r.id===id);assert.ok(r,id)
   const e=[...r.entries].sort((a,b)=>a.u-b.u)
   e.forEach((q,i)=>{
     assert.ok(q.u-q.w/2>0&&q.u+q.w/2<r.length,id+' '+q.u)
     if(i)assert.ok(q.u-q.w/2>e[i-1].u+e[i-1].w/2,id+' '+q.u)
   })
 }
})
