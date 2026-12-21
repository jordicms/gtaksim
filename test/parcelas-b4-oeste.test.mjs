import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {matches} from '../src/parcelasA/alzados.js'
import {alzadosOeste} from '../src/parcelasB4/oeste/alzados.js'
import {limitesOeste,cortesOeste} from '../src/parcelasB4/oeste/cierres.js'
import {recipe} from '../src/blocks.js'
import {axes} from '../src/parcelasA/relieve.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,checkWalls,lots,height,forms,buildings,fronts}=inspection(s,map)
const ids=[...new Set(alzadosOeste.map(r=>r[0]))]
const blocks=new Map(ids.map(id=>[id,recipe([buildings[id]],0,0,height,()=>40,fronts).group[0]]))

test('Oeste · cada firma pertenece a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,k,source,spec] of alzadosOeste){
   const key=id+'/'+i
   assert.ok(!seen.has(key)&&source,key)
   seen.add(key)
   assert.ok(matches(buildings[id],i,k,spec),key)
 }
 forms(...ids)
})
test('Oeste · los cierres son firmes y sus puertas se alcanzan por fuera',()=>{
 const rows=limitesOeste.map(({id})=>lots.rows.find(r=>r.id===id))
 assert.ok(rows.every(Boolean))
 checkWalls(rows)
 assert.equal(checkDoors(rows),rows.reduce((n,r)=>n+(r.entries?.length??0),0))
 assert.equal(new Set(cortesOeste.map(c=>c.slice(0,3).join('/'))).size,cortesOeste.length)
})
test('Oeste · los comercios conservan número, orden y cara en el catálogo',()=>{
 for(const id of ids){
   const block=blocks.get(id),source=fronts.get(buildings[id])
   for(const [i,f] of Object.entries(source??{}))if(f.stores?.length)
     assert.deepEqual(block.fronts?.[i]?.stores.map(t=>t.id),f.stores.map(t=>t.id),id+'/'+i)
 }
})
test('Oeste · los huecos de calle siguen la acera y caben bajo el forjado',()=>{
 for(const [id,i,,,spec] of alzadosOeste){
   const block=blocks.get(id),face=block.elevations?.[i]
   if(!face?.ground?.length||block.overhang)continue
   const a=axes(block,i)
   for(const [j,[t,w,name,sill,head]] of face.ground.entries()){
     const step=(face.floors?.[j]??a.bottom)-a.bottom
     const room=a.level-.045-sill-step,want=head-sill
     assert.ok(room>Math.min(want,1.9)-.001||sill>.7&&room>.8,`${id}/${i} hueco ${j} (${name}): ${room.toFixed(2)} de ${want.toFixed(2)}`)
     assert.ok(t-w/a.length/2>=-.02&&t+w/a.length/2<=1.02,`${id}/${i} hueco ${j} sale de la cara`)
   }
 }
})
