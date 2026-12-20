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
