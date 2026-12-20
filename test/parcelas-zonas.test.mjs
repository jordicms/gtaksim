import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {lineSafe} from '../scripts/parcelas-a/pie.mjs'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {around,edges,checkDoors,checkWalls,forms}=inspection(s,map)
const range=(i,j)=>Array.from({length:j-i+1},(_,k)=>k+i)
test('La Corte · dos barreras en el 77 y tres hojas en Saratoga',()=>{
 const rows=edges(1073,1074)
 forms(...range(11,16))
 checkWalls(rows)
 assert.equal(checkDoors(rows,{cars:true}),5)
 const gate=rows.find(t=>t.id==='hotel-77')
 assert.deepEqual(gate.entries.map(t=>t.boom[1]),['HOTEL','TRAMONTANA'])
 const x=rows.find(t=>t.id==='saratoga-pouet')
 assert.ok(lineSafe(s,x.point(4,-.848),x.point(66.34,-.848),.341))
})
