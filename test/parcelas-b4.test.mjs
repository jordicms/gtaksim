import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {Surface} from '../src/art.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {keepLine} from '../src/parcelasA/parcelas.js'
import {limitesB4,cortesB4} from '../src/parcelasB4/cierres.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,checkWalls,lots,around,height}=inspection(s,map)
const rows=lots.rows.filter(r=>r.b4),row=id=>lots.rows.find(r=>r.id===id)

test('B4 · dibujos válidos y cierres físicos entre jambas',()=>{
 assert.equal(rows.length,limitesB4.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 checkWalls(rows)
 for(const r of rows){
   assert.ok(r.plot&&r.source&&r.length>.1,r.id)
   let last=0
   for(const e of r.entries||[]){
     assert.ok(e.u-e.w/2>=last-.001&&e.u+e.w/2<=r.length+.001,r.id+' '+e.u)
     last=e.u+e.w/2
   }
   for(const [a,b]of r.spans){
     if(b-a<.25)continue
     const p=r.point((a+b)/2,r.wall[1]*.5)
     assert.ok(!s.safe(p,.069),r.id+' franqueable en '+p)
   }
 }
})
test('B4 · solo se retiran los segmentos de la misma vía y firma',()=>{
 const once=new Set()
 for(const [kind,id,j,signature,start,end,view]of cortesB4){
   const key=kind+id+'/'+j,line=(kind==='b'?map.borders:map.walls)[id][1]
   assert.ok(!once.has(key),key)
   once.add(key)
   assert.ok(view&&start>=0&&end>start&&end<=1,key)
   assert.equal([line[j],line[j+1]].join('/'),signature,key)
   assert.deepEqual(lots.cut.get(line).get(j),{start,end,view},key)
   assert.equal(keepLine(lots.cut,line,j).length,Number(start>0)+Number(end<1))
   assert.deepEqual(keepLine(lots.cut,line.slice(),j),[[line[j],line[j+1]]])
 }
})
test('B4 · ida y vuelta a cada hoja o paso abierto',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows),count)
})
test('Elíes · empalmes con A, dos entradas y dos porches practicables',()=>{
 assert.deepEqual(row('arcadas-porton').b,row('arcadas-remate').a)
 assert.deepEqual(row('paso-peris').b,row('hiedra-arcadas').a)
 const r=row('villa-azul'),front=row('elies-azul')
 assert.deepEqual(front.entries.map(e=>e.w),[1.024,2.411])
 assert.equal(lots.obstacles.filter(o=>o.lot===r.id).length,6)
 for(const u of [3.7,11.31])assert.ok(!s.safe(r.point(u,4),.072))
 for(const [l,h,a,b]of r.solids.slice(2))assert.ok(!s.safe(r.point((l+h)/2,(a+b)/2),.069))
 around([r.point(11.48,-4.01),r.point(11.48,-.57)])
 around([r.point(10.49,10.72),r.point(10.49,6.732)])
 const batch={add(){},block(){}},stone=new Surface(),tiles=new Surface(),garden=new Surface()
 boundary(r,{b:batch,trim:batch,forest:batch,foliage:batch,height,stone,tiles,garden})
 const y=[...stone.p,...tiles.p].filter((_,i)=>i%3===1)
 assert.ok(Math.max(...y)>height(...r.point(6,5))+7.33)
 assert.ok((stone.p.length+tiles.p.length+garden.p.length)/9<180)
})
test('Peris · solar sin vivienda ni paso transversal al jardín',()=>{
 const a=row('peris-obra'),b=row('elies-obra')
 assert.deepEqual(row('peris-colorado-2').b,a.a)
 assert.deepEqual(row('elies-azul').a,b.b)
 assert.ok(s.safe([-774.4,78.61],1.28))
 assert.ok(!s.safe(row('elies-fondo-solar').point(21.3,.11),.072))
})
