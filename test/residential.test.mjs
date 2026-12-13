import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {survey,crossings,junctions,gaps,lo,hi} from '../src/survey.js'
import {buildingIndex,project,dist} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {relief} from '../src/pbr.js'

const map=JSON.parse(read('data/benicassim.json'))
const street=map.street=survey(map)
const hit=buildingIndex([...map.buildings,...street.obstacles])
test('Los seis pasos se anclan en el eje y en las vías peatonales del extracto OSM',()=>{
 const {city}=JSON.parse(read('data/atlas.json'))
 assert.equal(crossings.length,6)
 for(const {id,p,z} of street.marks){
   const way=city.elements.find(e=>e.type==='way'&&e.id===id)
   assert.equal(way.tags.footway,'crossing')
   assert.ok(way.geometry.some(pt=>dist(p,project(pt))<.08))
   assert.ok(street.road.p.some(pt=>dist(p,pt)<.01))
   for(let d=-6.38;d<6.4;d+=.12)assert.ok(!hit(...street.pos(z,d),.3),[z,d].join('/'))
   for(const k of [-1,1])assert.equal(street.pavement(street.pos(z,k*5.96)),.035)
 }
})
test('Las bocacalles, los caminos al mar y las aceras quedan libres',()=>{
 for(const z of junctions)for(let d=0;d<9;d+=.2)assert.ok(!hit(...street.pos(z,-d),1.2),String(z))
 for(const z of gaps)for(let d=5.5;d<9;d+=.2)assert.ok(!hit(...street.pos(z,d),.29),String(z))
 for(let z=lo;z<hi;z+=.2)for(const k of [-1,1]){
    const d=z>950&&z<970?6.65:6.31
    assert.ok(!hit(...street.pos(z,k*d),.28),[z,k].join('/'))
    assert.ok(!hit(...street.pos(z,k*1.55),1.21),[z,k].join('/'))
 }
})
test('Coches aparcados y peatones no cierran los dos sentidos',()=>{
 const s=simulation(map)
 assert.equal(s.parked.length,street.parked.length)
 for(const v of s.parked)assert.ok(hit(...v.p,.1))
 for(const mark of street.marks)for(const dir of [-1,1]){
   const v={p:street.pos(mark.z+dir*11,dir*1.55),a:mark.a+(dir<0?Math.PI:0)}
   assert.equal(street.yieldDistance(v,[mark.p]),6.45)
   assert.equal(street.yieldDistance(v,[street.pos(mark.z,6.2)]),Infinity)
 }
 const w=s.crossers[1]
 s.car=street.pos(w.mark.z+11,-1.55);s.traffic=[]
 for(let j=0;j<620;j++){s.traffic=[];s.tick(1/60)}
 assert.ok(w.travelled>1&&s.extras.includes(w))
})
test('La normal es plana en una textura constante y se inclina con el relieve',()=>{
 const bytes=new Uint8Array(4*4*4).fill(127)
 assert.deepEqual([...relief(bytes,4,4,.006).slice(0,4)],[128,128,255,255])
 bytes[5]=255
 const field=relief(bytes,4,4,.006)
 assert.ok(field[0]<128&&field[8]>128)
})

test('El tráfico frena ante una persona en la cebra y vuelve a arrancar',()=>{
 const s=simulation(map),mark=street.marks[2],p=street.pos(mark.z+19,1.55)
 const {e}=s.net.snap(p),from=e.from.p[1]>e.to.p[1]?e.from:e.to,to=from===e.from?e.to:e.from
 const car={p,a:mark.a,v:9,pace:9,seed:.3,from,to,e,offset:1.55}
 s.crossers=[];s.car=street.pos(mark.z+21,-1.55);s.foot=street.pos(mark.z,-1.55) // Other lane, outside the vehicle's normal proximity brake.
 for(let i=0;i<300;i++){s.traffic=[car];s.people=[];s.tick(1/60)}
 assert.ok(car.v<.05)
 assert.ok(car.p[1]>mark.z+4.4&&car.p[1]<mark.z+4.8)
 s.foot=street.pos(mark.z,6.1)
 for(let i=0;i<160;i++){s.traffic=[car];s.people=[];s.tick(1/60)}
 assert.ok(car.v>6&&car.p[1]<mark.z)
})
