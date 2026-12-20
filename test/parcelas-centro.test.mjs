import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {shopPin} from '../src/shopRoutes.js'
import {trips} from '../src/trips.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {placeta} from '../src/parcelasA/placeta.js'
import {bocacalle} from '../src/parcelasA/bocacalle.js'
import {escalones} from '../src/parcelasA/escalones.js'

const map={...data,street:survey(data)},s=simulation(map)
const {around,forms,buildings,fronts}=inspection(s,map)
const edge=(b,i)=>fronts.elevations.get(buildings[b])?.[i]
function check(...streets){
 const ids=new Set(),seen=new Set()
 for(const [b,i,,source] of streets.flat()){
   const key=b+'/'+i
   assert.equal(edge(b,i)?.source,source,key)
   assert.ok(!seen.has(key),key)
   ids.add(b)
   seen.add(key)
 }
 forms(...ids)
}
test('Els Dolors, la Baronia y Bayer · se mantienen las juntas y las traseras ciegas',()=>{
 check(placeta,bocacalle,escalones)
 assert.equal(edge(21488,1).ground.length,0)
 assert.equal(edge(21488,2).ground.length,0)
 assert.ok(edge(20772,1).ground[1][3]>1)
 assert.equal(edge(21811,1).ground.filter(x=>x[2]==='nogal').length,1)
 assert.equal(edge(21236,0).source,'1cl')
 assert.equal(edge(20870,4).storeys[0],3)
 assert.equal(edge(20870,4).rails[0][7].length,9)
 assert.equal(edge(20868,15).rails[0][7].length,4)
})
test('Les Creus · las dos tiendas comparten edificio y cada ruta vuelve al coche',()=>{
 const shop=id=>trips.find(v=>v.shop?.id===id)
 const a=shop('sapa-nails'),b=shop('azahar-1991')
 for(const t of [a,b])assert.deepEqual(t.shop.wall.slice(0,2),[21321,3])
 assert.equal(a.shop.wall[3],b.shop.wall[4])
 assert.notDeepEqual(a.walk,b.walk)
 for(const t of [a,b,shop('nou-casino')])assert.ok(around(shopPin(s,t).trail).metres>10)
})

import {surveyedFaces} from '../src/parcelasA/alzados.js'
test('Cada alzado documentado conserva la firma de su paño y un único autor',()=>{
 const seen=new Set()
 for(const [b,i,,source] of surveyedFaces){
   const key=b+'/'+i
   assert.equal(edge(b,i)?.source,source,key+' geometría desplazada o reemplazada')
   assert.ok(!seen.has(key),key+' duplicado')
   seen.add(key)
 }
 assert.equal(edge(19902,7).ground[0][2],'cortina')
 assert.equal(edge(19902,6).source,'2aw')
 assert.equal(Object.keys(fronts.elevations.get(buildings[22060])).length,6)
})

import {pechos} from '../src/parcelasA/pechos.js'
import {alcobas} from '../src/parcelasA/alcobas.js'
test('La plaza, Barberà y el cambio de plano hasta los patios del hotel',()=>{
 check(pechos,alcobas)
 assert.equal(edge(19145,15).ground.length,1)
 assert.ok(edge(19145,15).ground[0][3]>1)
 assert.equal(edge(19878,1).displays.length,3)
 for(const i of [1,5,9])assert.equal(edge(19145,i).loggias.length,1)
 for(const b of [19149,19147,19142])assert.ok(edge(b,b===19142?2:3).loggias[0].incline)
})

import {tascas} from '../src/parcelasA/tascas.js'
test('La Pau · acceso del 1, huecos abiertos y edificios salientes',()=>{
 check(tascas)
 const hotel=trips.find(t=>t.shop?.id==='hotel-canada')
 assert.deepEqual(hotel.shop.wall.slice(0,2),[21259,3])
 const z=edge(21259,3).loggias[0]
 assert.equal(z.shop,hotel.shop.id)
 assert.equal(edge(21261,0).crosses.length,3)
 assert.equal(edge(20619,3).skyTerrace.open.length,2)
 const p=buildings[21259].p,[x,y]=p[0],dx=p[3][0]-x,dz=p[3][1]-y
 const point=d=>[x+dx*z.t-d*dz/Math.hypot(dx,dz),y+dz*z.t+d*dx/Math.hypot(dx,dz)]
 const path=shopPin(s,hotel).trail
 // The GPS ends on La Pau. Continue from the parked car past the
 // street viewpoint to the inside of the measured recess, and back.
 assert.ok(around([hotel.point,...path,point(1.33),point(.62-z.d)]).metres>44)
 assert.equal(s.safe(point(-z.d),.32),false)
})

import {caminos} from '../src/parcelasA/caminos.js'
import {aldabas} from '../src/parcelasA/aldabas.js'
test('Quatre Camins, La Pau y Mossén Elíes · portales y medianeras',()=>{
 check(caminos,aldabas)
 assert.equal(edge(20077,1).loggias[0].walkIn,true)
 for(const [b,i] of [[19955,10],[19957,1],[19958,1]])assert.deepEqual(edge(b,i).storeys,[4,12.76])
 assert.equal(edge(20540,1).ground[2][2],'cuatro')
 assert.equal(edge(20537,1).rails.length,3)
 assert.equal(edge(20459,8).ground.length,2)
 assert.ok(around([[-999.535,-3.343],[-1001.595,-3.47]]).metres>3.9)
 for(const id of ['lavamac-benicassim','la-favorita']){
   const shop=trips.find(t=>t.shop?.id===id)
   assert.notEqual(shop.shop.wall[0],20459)
   assert.ok(around(shopPin(s,shop).trail).metres>2)
 }
})
