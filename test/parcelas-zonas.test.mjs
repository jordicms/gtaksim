import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {shopPin} from '../src/shopRoutes.js'
import {trips} from '../src/trips.js'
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

test('El Pouet · dos pórticos con paso corrido y cinco puertas hasta el paseo',()=>{
 const rows=edges(1075,1076,1077,1078,1081)
 forms(...range(17,27),58,59,60)
 checkWalls(rows)
 assert.equal(checkDoors(rows,{cars:true}),5)
 // Walk inside both arcades, along the garages *beneath* the jagged
 // terraces, and back past the gap leading to no. 1. No teleportation.
 around([[-42.376,30.36],[-80.74,32.226]])
 around([[-94.002,3.126],[-94.312,12.073]])
 around([[-38.312,-5.653],[-76.279,-4.686]])
 around([[-89.75,.478],[-89.625,4.52],[-91.293,15.281]])
 assert.ok(lineSafe(s,[-40,-10.133],[-84.244,-9.244],.352))
 assert.ok(lineSafe(s,[-84.244,-9.244],[-109.6,-10.033],.352))
 const garden=rows.find(t=>t.id==='pouet-terraza')
 assert.ok(!s.walkable(garden.point(13.073,.115)))
 const chain=rows.find(t=>t.id==='pouet-plazas')
 assert.equal(s.walkable(chain.point(4.036,.75)),false)
 assert.ok(s.walkable(chain.point(1.642,.75)))
 around([[-22.847,-9.556],[-26.48,18.028],[-27.512,25.389],[-29.043,31.888]])
})
test('El Tramontana · del coche al cristal de recepción pasando junto a las boutiques',()=>{
 const t=trips.find(v=>v.shop?.id==='hotel-tramontana')
 assert.deepEqual(t.shop.wall.slice(0,2),[14,9])
 const path=shopPin(s,t).trail
 assert.ok(path.some(([x,z])=>x< -84&&z>32&&z<36))
 assert.ok(around(path).metres>460)
 assert.ok(lineSafe(s,t.walk,[-147.846,28.647]))
})
