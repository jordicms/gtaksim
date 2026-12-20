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
const {around,edges,checkDoors,checkWalls,forms,buildings,fronts}=inspection(s,map)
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

test('La Corte 79 · dos portillos de bola, tres hojas entre la cancha y el paseo',()=>{
 const rows=edges(1079)
 forms(...range(28,57))
 checkWalls(rows)
 assert.equal(checkDoors(rows,{cars:true}),5)
 assert.equal(rows.reduce((n,r)=>n+(r.piers?.filter(t=>t[5]==='bola').length??0),0),4)
 // Under each projection the columns must leave an aisle long enough
 // for the pedestrian to return to the same corner.
 around([[-89.5,61.585],[-53.27,54.832]])
 around([[-149.51,73.023],[-112.021,66.014]])
 around([[-183.464,129.244],[-148.255,112.594]])
 around([[-185.928,35.807],[-188.291,52.434],[-194.165,96.562],[-195.361,102.858],[-203.103,144.733]])
})

test('Farcha · por el paseo a la terraza y las tiendas sin atravesar el 79',()=>{
 for(const id of ['saona','secretos-de-india']){
   const t=trips.find(v=>v.shop?.id===id)
   assert.ok(around(shopPin(s,t).trail).metres>205)
 }
 around([[-45.039,90.481],[-42.55,79.918],[-38.085,65.632],[-36.754,60.227]])
})

test('Ferrandis Salvador 14 y 16 · portón de villa, portillo en La Corte y dos entradas abiertas al mar',()=>{
 const rows=edges(6009,6010)
 forms(...range(21518,21527))
 checkWalls(rows)
 assert.equal(checkDoors(rows,{cars:true}),4)
 const [garden]=edges('jardin-16')
 const path=[garden.point(37.516,-2.131),garden.point(37.516,2.638),
  [-102.494,173.253],[-143.421,172.584],[-186.814,174.621]]
 assert.ok(Math.abs(around(path).metres-195.749)<.02)
 // Allow for a driver's radius for the whole turn between both rows
 // of parking, not only at the two points either side of the threshold.
 for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i]
   const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.25)
   for(let j=0;j<=n;j++)assert.ok(s.safe(a.map((x,k)=>x+(b[k]-x)*j/n),1.126))
 }
 const t=trips.find(x=>x.shop?.id==='cosa-mia')
 const q=shopPin(s,t).trail
 assert.equal(t.shop.wall[0],21525)
 assert.ok(around(q).metres>56)
 assert.ok(lineSafe(s,t.walk,[-117.246,183.202]))
 // The previous run of improvised fencing lay just behind the garden
 // wall. Both the unsurfaced inner walk and the pavement must be clear.
 for(const d of [-.61,.723])assert.ok(lineSafe(s,garden.point(8,d),garden.point(29.72,d),.336))
 for(const {side,p} of map.street.corte.fences)if(side<0)assert.ok(p[1]>206.6||p[1]<164)
})

test('Ferrandis 17 y Habanero · dos portones bajo un alero y paso a ambos comedores',()=>{
 const rows=edges(6178,6179)
 forms(...range(22054,22062))
 // The short sixth edge closes the glazed return behind the entrance.
 const corner=fronts.elevations.get(buildings[22060])
 assert.equal(Object.keys(corner).length,6)
 assert.equal(corner[0].source,'8cj')
 checkWalls(rows)
 assert.equal(checkDoors(rows,{cars:true}),3)
 const {point:p}=edges('habanero-15')[0]
 const surface=(d)=>{
   const q=p(9.633,d)
   return map.street.height(...q)+map.street.pavement(q)
 }
 assert.ok(Math.abs(surface(10.49)-surface(3.12)-.457)<.002)
 assert.ok(surface(13.45)<surface(13.04)&&surface(13.85)<surface(13.45))
 assert.equal(s.walkable(p(8.516,7.53)),false)
 const check=course=>{
   const points=course.map(t=>p(...t))
   for(let j=1;j<points.length;j++)assert.ok(lineSafe(s,points[j-1],points[j],.35),String(course[j]))
   around(points)
 }
 check([[9.633,1.36],[9.633,15.979],[9.633,19.442],[5.828,21.384],[5.071,26.345],[4.43,43.06]])
 check([[4.076,2.437],[4.177,15.189],[4.328,35.65],[4.881,44.639]])
 check([[16.32,32.167],[16.32,43.781]])
 check([[21.84,28.334],[21.84,44.021]])
 check([[11.711,32.4],[11.711,44.59]])
 const t=trips.find(x=>x.shop?.id==='habanero')
 assert.ok(around(shopPin(s,t).trail).metres>16)
})
