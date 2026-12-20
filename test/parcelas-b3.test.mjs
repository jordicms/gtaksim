import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {privateGround} from '../src/parcelasA/porches.js'
import {lineFrame,keepLine} from '../src/parcelasA/parcelas.js'
import {surveyedFaces,matches} from '../src/parcelasA/alzados.js'
import {limitesB3,cortesB3} from '../src/parcelasB3/cierres.js'
import {recipe,shell} from '../src/blocks.js'
import {collides} from '../src/geo.js'
import plots from '../data/plots.json' with {type:'json'}
import {towerBase} from '../src/parcelasB3/pilaresVegas.js'
import {lineSafe} from '../scripts/parcelas-a/pie.mjs'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,checkWalls,forms,buildings,fronts,height,lots,around}=inspection(s,map)
const edge=(id,i)=>fronts.elevations.get(buildings[id])[i]
const rows=lots.rows.filter(r=>limitesB3.some(v=>v.id===r.id))
const row=id=>rows.find(r=>r.id===id)
const block=id=>recipe([buildings[id]],0,0,height,()=>40,fronts).group[0]
const zone=key=>rows.filter(r=>r.source.startsWith(key))

test('B3 · firmas, geometría lejana, cercana y cierres con el mismo trazado que las colisiones',()=>{
 const ids=new Set()
 for(const [id,i,stamp,source,spec]of surveyedFaces){
   if(!/^3[1-4][a-z]/.test(source)&&!['F6221','F6226'].includes(source))continue
   assert.equal(edge(id,i).source,source,id+'/'+i)
   assert.ok(matches(buildings[id],i,stamp,spec))
   if(spec.domestic||spec.envelope?.domestic)
     assert.ok(!Object.values(fronts.get(buildings[id])||{}).some(f=>f.stores?.length),'local en '+id)
   ids.add(id)
 }
 assert.ok(ids.size>=53)
 forms(...ids)
 assert.equal(rows.length,limitesB3.length)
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
test('B3 · los huecos de las terrazas superiores se sitúan en su planta',()=>{
 const seen=new Set()
 for(const [id,i,,source,spec]of surveyedFaces){
   if(!/^3[1-4]/.test(source))continue
   for(const box of spec.loggias||[]){
     if(box.from===0||!box.slots?.length)continue
     const {levels,h}=block(id)
     const base=(box.from??1)*h/levels
     for(const [,,y,height]of box.slots){
       const sill=box.relative?base+y:y
       assert.ok(sill>=base&&sill+height<=base+h/levels,id+'/'+i+' '+source)
     }
     seen.add(id)
   }
 }
 for(const id of [22423,22429,22441,22541,22543])assert.ok(seen.has(id))
})

test('B3 · solo se retira el tramo firmado del muro genérico',()=>{
 const once=new Set()
 for(const [kind,id,j,signature,start,end,view]of cortesB3){
   const key=kind+id+'/'+j,line=(kind==='b'?map.borders:map.walls)[id][1]
   assert.ok(!once.has(key),key)
   once.add(key)
   assert.equal([line[j],line[j+1]].join('/'),signature,key)
   assert.deepEqual(lots.cut.get(line).get(j),{start,end,view},key)
   assert.equal(keepLine(lots.cut,line,j).length,Number(start>0)+Number(end<1))
   assert.deepEqual(keepLine(lots.cut,line.slice(),j),[[line[j],line[j+1]]])
 }
})
test('Pérez Bayer · el mural y cuatro plantas sustituyen la torre, el vacío y los dos cuerpos apoyados en la calle',()=>{
 const ground=privateGround(data)
 for(const [id,n]of [[21224,2],[21228,3],[21240,2],[21237,5],[21695,3],[21691,4],[21640,4],[21642,2],[21635,2],[21673,2]])
   assert.equal(block(id).levels,n,String(id))
 for(const id of [21695,21691,21685,21640,21679,21673])
   assert.deepEqual(block(id).p,ground[id].p,String(id))
 assert.ok(block(21640).elevations[0].unfinished)
 assert.equal(data.buildings[21640].levels,7)
 const other=data.buildings.slice(),p=other[21640].p.slice()
 p[8]=[p[8][0]+.1,p[8][1]]
 other[21640]={...other[21640],p}
 assert.equal(privateGround({buildings:other})[21640].p,p)
 for(const id of [21684,21680]){
   assert.ok(block(id).shelter)
   assert.ok(block(id).overhang)
 }
 const front=lineFrame({a:[-858.9,-270.2],b:[-861.3,-292.1]})
 for(let u=.49;u<front.length-.44;u+=.321){
   assert.ok(!s.walkable(front.point(u,.15)),'tapia '+u)
   assert.ok(s.walkable(front.point(u,-.629)),'paseo '+u)
 }
 assert.ok(around([[-855.9,-266],[-857.7,-266.3]]).metres>3)
 assert.ok(around([[-859.6,-295],[-860.8,-295]]).metres>2)
 for(const [i,j,id]of [[21237,2,'nou-casino'],[21698,0,'cristaleria-paolo-paterno'],[21672,1,'rebost-dels-roures'],[21667,5,'meson-estafeta'],[21760,0,'solet']]){
   assert.ok(fronts.get(buildings[i])[j].stores.some(t=>t.id===id))
   assert.equal(edge(i,j).ground,undefined)
 }
})
test('El Clot · puerta doble de la glorieta, seto alrededor del agua, torre y malla hasta Asín',()=>{
 assert.equal(checkDoors(zone('31'),{cars:true}),9)
 assert.ok(block(22475).h>7)
 assert.ok(row('clot-granate').entries[0].recess>2)
 assert.ok(s.walkable([-779.1,-222.4]))
 assert.ok(lineSafe(s,[-761.2,-210.8],[-760,-213]))
 for(const t of zone('31').filter(r=>r.id.startsWith('clot-jardin'))){
   const mid=t.point(t.length/2,.287)
   assert.ok(!s.walkable(mid))
   assert.ok(!s.safe(mid,1.126))
 }
 assert.ok(lineSafe(s,[-804.3,-219.2],[-806.4,-249.3]))
 assert.ok(lineSafe(s,[-796.3,-266.6],[-736.6,-262.44]))
})
test('Borriana · entrada entre las piscinas y el solar libre en toda su longitud',()=>{
 for(let z=-330;z<=-305;z+=.163){
   const p=[-758.5+.071*(z+330),z]
   assert.ok(s.safe(p,1.126),p.join())
   assert.ok(s.walkable(p))
 }
 assert.ok(lineSafe(s,[-816.3,-349.5],[-813.4,-330.7]))
 assert.ok(lineSafe(s,[-804,-306.5],[-759.4,-303.76]))
})

test('B3.2 · los portillos se alcanzan a pie y las rampas empiezan dentro de la finca',()=>{
 const fronts32=zone('32')
 assert.equal(checkDoors(fronts32),63)
 let drives=0,wells=0
 for(const r of fronts32)for(const e of r.entries||[]){
   if(e.w<=2.65)continue
   drives++
   assert.ok(s.safe(r.point(e.u,-1.36),1.126),r.id)
   assert.ok(!s.safe(r.point(e.u,e.recess??0),1.126),r.id)
   if(e.basement){
     wells++
     const a=lots.ramps.find(g=>g.lot===r.id&&g.u===e.u)
     assert.ok(a.start>0&&a.depth>a.start)
     assert.ok(!s.walkable(r.point(e.u,1.228)),r.id)
   }
 }
 assert.equal(drives,36)
 assert.equal(wells,11)
})
test('Martí · dos pasos abiertos, el portón del 17 y la puerta junto a los armarios',()=>{
 for(const [a,b] of [[[-600.871,-205.82],[-601.744,-185.45]],[[-576.66,-204.784],[-577.391,-186.84]]]){
   assert.ok(lineSafe(s,a,b))
   for(let j=0;j<=100;j++){
     const p=a.map((v,k)=>v+(b[k]-v)*j/100)
     assert.ok(s.safe(p,1.126),p.join())
   }
 }
 assert.ok(!s.walkable([-554.42,-200.03]))
 assert.equal(row('marti-paso2-seto').yard,22427)
 const gate=row('marti-17')
 assert.ok(gate.entries[1].recess>1.3)
 assert.ok(lineSafe(s,gate.point(43.945,-1.567),gate.point(43.945,.84)))
 assert.equal(block(22413).levels,2)
 assert.equal(edge(22414,11).source,'4eb')
 assert.equal(edge(22414,7).source,'32at')
 assert.deepEqual(row('marti-empalme').b,lots.rows.find(r=>r.id==='tirant-calado').a)
})
test('Doloretes · vestíbulo, cerco del patio y testero hacia Lleida',()=>{
 assert.ok(lineSafe(s,[-685.868,-269.81],[-685.768,-272.957]))
 assert.ok(!s.walkable([-685.78,-273.761]))
 assert.ok(!s.walkable(row('aula-patio').point(6,.115)))
 assert.ok(block(22548).h<4.4&&block(22545).h>6.8)
 assert.equal(edge(22548,26).classroom,'north')
 assert.equal(edge(22548,68).classroom,'south')
 assert.equal(edge(22548,45).patches.length,1)
 assert.equal(edge(22548,45).ground.length,0)
})
test('Terramar, Lleida y Alacant · esquinas permeables solo por la calle, sin tapar la calzada',()=>{
 assert.ok(lineSafe(s,[-703.526,-356.97],[-700.05,-311.828]))
 assert.ok(lineSafe(s,[-697.542,-303.946],[-696.838,-316.221]))
 assert.ok(lineSafe(s,[-651.481,-339.848],[-648.855,-308.931]))
 assert.ok(lineSafe(s,[-646.948,-339.829],[-644.767,-309.261]))
 assert.ok(row('terramar-calado').doubleLoops)
 assert.ok(edge(22181,8).paves.length===5&&edge(22181,9).paves.length===5)
 assert.ok(edge(22275,0).curvedTerrace)
 assert.equal(edge(22217,1).upper.length,0)
 assert.equal(edge(22217,22).upper.length,0)
})

test('B3.3 · se alcanza cada hoja y las dos nuevas pendientes arrancan en la parcela',()=>{
 const fronts33=zone('33')
 assert.equal(checkDoors(fronts33),79)
 let drives=0,wells=0
 for(const r of fronts33)for(const e of r.entries||[]){
   if(e.w<=2.65)continue
   drives++
   const approach=r.point(e.u,-1.36)
   // Parking belongs to the B3 road work. If the car goes away,
   // the approach must be available like the other 32.
   const occupied=r.id==='jaume-marco'&&map.street.obstacles.some(o=>
     o.parked&&collides(o.p,...approach,1.126))
   assert.ok(occupied||s.safe(approach,1.126),r.id)
   assert.ok(!s.safe(r.point(e.u,e.recess??0),1.126),r.id)
   if(e.basement){
     wells++
     const a=lots.ramps.find(g=>g.lot===r.id&&g.u===e.u)
     assert.ok(a.start>0&&a.depth>a.start)
     assert.ok(!s.walkable(r.point(e.u,1.228)),r.id)
   }
 }
 assert.equal(drives,33)
 assert.equal(wells,2)
})
test('Oceania y Jaume I · unión con A y giros a ambas calles',()=>{
 const link=(x,y)=>assert.deepEqual(row(x).b,lots.rows.find(r=>r.id===y).a)
 assert.deepEqual(row('marti-ultimo').a,lots.rows.find(r=>r.id==='oceania-20').b)
 assert.deepEqual(row('jaume-marco').a,lots.rows.find(r=>r.id==='recreo-entrada').b)
 link('oceania-cana','palma-12')
 link('jaume-balaustres','lazos-norte')
 assert.equal(edge(22311,0).source,'33af')
 assert.equal(block(22288).levels,1)
 assert.equal(block(1014).levels,2)
 assert.ok(lineSafe(s,[-518.776,-316.641],[-519.728,-301.752]))
 assert.ok(lineSafe(s,[-513.41,-303.04],[-514.402,-291.895]))
})
test('Las Vegas · ocho plantas sobre pilares, núcleos macizos y accesos bajo marquesina',()=>{
 for(const id of [547,549]){
   const b=block(id)
   assert.equal(b.levels,9)
   assert.ok(edge(id,0).twin)
   assert.equal(edge(id,0).twin.glass.length,4)
   const columns=towerBase(b.p)
   assert.equal(columns.length,20)
   for(const polygon of columns){
     const centre=[0,1].map(k=>polygon.reduce((n,p)=>n+p[k],0)/polygon.length)
     assert.ok(!s.walkable(centre))
     assert.ok(!s.safe(centre,.05))
   }
   for(let j=0;j<4;j++){
     const l=b.p[j],a=b.p[(j+1)%4],q=b.p[(j+3)%4]
     const opening=l.map((x,k)=>x+(a[k]-x)*.15+(q[k]-x)*.199)
     assert.ok(s.walkable(opening))
     assert.ok(s.safe(opening,1.126))
   }
 }
 for(const p of [[-372.88,-291.6],[-374.35,-265.4]])assert.ok(!s.walkable(p))
 for(const p of [[-380.95,-250.27],[-373.13,-307.45],[-353.46,-272.84],[-395.2,-271.65]]){
   assert.ok(s.safe(p,1.126)&&s.walkable(p))
 }
 for(const i of [546,551,552,553]){
   assert.ok(edge(i,0).shelter)
   assert.equal(edge(i,0).plain,true)
 }
})
test('Europa y Las Vegas · las cubiertas no cruzan la linde ni superan la altura de una planta sobre la cornisa',()=>{
 for(const [cp,ids] of [[1178,[536,539]],[1181,[554,555,557]],[1096,[117,118,120]]]){
   for(const id of ids){
     const job=recipe([buildings[id]],0,0,height,()=>40,fronts)
     const {base,h}=job.group[0]
     for(const g of Object.values(shell(job))){
       if(!g)continue
       const p=g.position
       for(let j=0;j<p.length;j+=3){
         if(p[j+1]<base+h-.06)continue
         assert.ok(p[j+1]<base+h+3.038,'altura BU '+id)
         assert.ok(collides(plots[cp],p[j],p[j+2],.36),'vuelo BU '+id)
       }
     }
   }
 }
})

test('Oceania y Amèrica · malla de la pista, patio libre y peldaños tras el portillo',()=>{
 const net=row('pista-red'),face=row('pista-entrada')
 assert.ok(Math.abs(net.length-12.202)<.01)
 assert.ok(!s.walkable(net.point(6,.024)))
 assert.ok(s.walkable(face.point(6,5)))
 assert.ok(s.walkable(face.point(6,21)))
 assert.ok(!s.walkable(face.point(7.382,.047)))
 assert.deepEqual(row('america-arcos').steps.slice(4,6),[3,.161])
 assert.equal(edge(1010,12).loggias.filter(l=>l.arc).length,2)
 assert.equal(edge(22288,0).cantilever[0],2.986)
})
