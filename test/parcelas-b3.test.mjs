import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {Surface} from '../src/art.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {privateGround} from '../src/parcelasA/porches.js'
import {partyWalls} from '../src/partyWalls.js'
import {lineFrame,keepLine} from '../src/parcelasA/parcelas.js'
import {surveyedFaces,matches} from '../src/parcelasA/alzados.js'
import {limitesB3,cortesB3} from '../src/parcelasB3/cierres.js'
import {recipe,shell,skyline,details} from '../src/blocks.js'
import {collides,dist,move} from '../src/geo.js'
import {overlap} from '../src/contact.js'
import arrivals from '../data/calles.json' with {type:'json'}
import families from '../data/familias.json' with {type:'json'}
import {edge as kerb,outer,opening} from '../src/viario/curbs.js'
import plots from '../data/plots.json' with {type:'json'}
import {cornerPlan} from '../src/parcelasA/esquinero.js'
import {vegasGround} from '../src/parcelasB3/plantaVegas.js'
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
const catastro=/^F(6221|6226|115[0-5]|1289|1290|1291|1337)$/

test('B3 · firmas, geometría lejana, cercana y cierres con el mismo trazado que las colisiones',()=>{
 const ids=new Set()
 for(const [id,i,stamp,source,spec]of surveyedFaces){
   if(!/^3[1-4][a-z]/.test(source)&&!catastro.test(source))continue
   assert.equal(edge(id,i).source,source,id+'/'+i)
   assert.ok(matches(buildings[id],i,stamp,spec))
   if(spec.domestic||spec.envelope?.domestic)
     assert.ok(!Object.values(fronts.get(buildings[id])||{}).some(f=>f.stores?.length),'local en '+id)
   ids.add(id)
 }
 assert.ok(ids.size>=480)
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
test('B3 · en pendiente, ambos lados de la hoja llegan al pavimento y el dintel queda a nivel',()=>{
 const batch={add(){},block(){}}
 const tested=new Set()
 for(const r of rows)for(const e of r.entries||[]){
   if(!e.pad||!e.leaf)continue
   const ends=[-1,1].map(side=>r.point(e.u+side*e.w/2,e.recess||0))
   const grade=ends.map(p=>height(...p))
   if(Math.abs(grade[1]-grade[0])<.046)continue
   const stone=new Surface(),tiles=new Surface(),garden=new Surface()
   boundary(r,{b:batch,trim:batch,forest:batch,foliage:batch,props:batch,height,stone,tiles,garden})
   const top=ends.map(([x,z],k)=>{
     const ys=[]
     for(const {p} of [stone,tiles,garden])for(let i=0;i<p.length;i+=3)
       if(Math.hypot(p[i]-x,p[i+2]-z)<1e-6)ys.push(p[i+1])
     assert.ok(Math.min(...ys)<=grade[k]+.026,r.id+' pie '+k)
     assert.ok(Math.max(...ys)>grade[k]+1,r.id+' cabeza '+k)
     return Math.max(...ys)
   })
   assert.ok(Math.abs(top[0]-top[1])<1e-5,r.id)
   tested.add(r.id)
 }
 for(const id of ['borriana-doble','borriana-caja','marti-17','tirant-sombra',
     'oceania-madera','oceania-borriana','oceania-ultima','oceania-caduco'])assert.ok(tested.has(id),id)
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

test('B3 · paso entre el bordillo y los cierres, incluso en las aceras de 60 y 70 cm',()=>{
 const plan=map.street.viario.b3
 for(const [id,k]of [[317109207,-1],[317109207,1],[24003241,-1],[24034795,1],[24034796,-1],[24034796,1],[23995891,1]]){
   const r=plan.runs.get(id)
   let length=0
   for(let t=.125;t<r.length;t+=.125){
     const a=kerb(r,t,k),b=outer(r,t,k)
     if(b<=a||opening(r,t,k))continue
     length+=.125
     const p=r.at(t,k*(a+b)/2)
     if(s.walkable(p))continue
     // A bin or a parked car can occupy the middle of Martí. The
     // alternative must fit within this pavement, on the same side.
     assert.ok(b-a>=.664&&(s.walkable(r.at(t,k*(a+.332)))||s.walkable(r.at(t,k*(b-.332)))),id+' '+k+' en '+p)
   }
   assert.ok(length>90,id)
 }
 for(const [id,n,d]of [[24003241,-600,-4],[24034796,-350,3]]){
   const r=plan.runs.get(id)
   assert.ok(s.safe(r.at(r.chain(n),d),.34),id+' observador')
 }
})
test('Martí · el seto y el tabique terminan en el zócalo de las rampas y dejan libre la acera',()=>{
 const r=map.street.viario.b3.runs.get(24003241)
 const {runs}=partyWalls(map)
 for(const [yard,left,right]of [[2862,'marti-14','marti-12'],[2861,'marti-12','marti-10']]){
   const [a,b]=[row(left),row(right)]
   assert.deepEqual(a.b,b.a)
   const {point,p}=runs.find(e=>e.yard===yard&&e.i===1&&e.j===2)
   const wall=lots.obstacles.filter(o=>[left,right].includes(o.lot)&&o.part==='wall')
   assert.ok(wall.some(o=>collides(o.p,...point(0),0)),right)
   // Test both corners of the collision shape, and the pavement at
   // centre and heel, where the original cadastral ends protruded.
   for(const [x,z]of [p[0],p[3]]){
     const t=r.chain(x)
     assert.ok(z<r.at(t,-outer(r,t,-1))[1],right)
   }
   for(let i=-16;i<=16;i++){
     const t=r.chain(b.a[0])+i*.05,outerEdge=outer(r,t,-1)
     for(const d of [outerEdge-.32,(outerEdge+kerb(r,t,-1))*.5])
       assert.ok(s.walkable(r.at(t,-d)),right+' '+t)
   }
   assert.ok(!s.safe(point(.36),.08),right)
 }
})
test('Lleida · la curva rodea la piscina y deja girar al Pinar desde Borriana',()=>{
 // Front sweep from the physics run EstacioEuropa at 5d29e3a.
 const path=[[-642.85,-303.261],[-643.112,-304.173],[-643.507,-305.038],[-644.019,-305.837],
   [-644.565,-306.596],[-645.131,-307.335],[-645.674,-308.084]]
 for(let i=1;i<path.length;i++)assert.ok(lineSafe(s,path[i-1],path[i],1.04))
 const pool=map.pools.find(p=>p.some(([x,z])=>x===-640&&z===-305.2))
 assert.ok(pool)
 const bend=lots.obstacles.filter(o=>o.lot?.startsWith('lleida-sureste-'))
 assert.ok(bend.length>=4)
 for(const o of bend)for(const p of pool)assert.ok(!collides(o.p,...p,.025))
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
test('B3 · las 31 referencias heredadas mantienen su eje y no duplican el jardín ni las puertas medidas',()=>{
 const {streetSide,measured,plots}=map.street.setbacks
 const kept=streetSide.plots.filter(t=>t.kerbOnly&&row(t.kerbOnly))
 const original=new Map(families.yards.flatMap(([,a])=>a).map(entry=>[entry[0],entry]))
 assert.equal(kept.length,31)
 assert.deepEqual(new Set(kept.map(t=>t.kerbOnly)),new Set(rows.filter(r=>r.keepKerb).map(r=>r.id)))
 for(const t of kept){
   const r=row(t.kerbOnly)
   assert.equal(r.yard,t.index)
   assert.equal(r.plot,t.parcel)
   assert.ok(!plots.some(p=>p.index===t.index))
   assert.ok(!measured.some(p=>p.index===t.index))
   const [,,parcel,road,x,z,X,Z,,offset,width]=original.get(t.index)
   assert.deepEqual([t.parcel,t.road,t.width],[parcel,road,width*.01])
   const [a,b]=t.point(t.gate),length=Math.hypot(X-x,Z-z)
   assert.ok(Math.abs(a-(x+X)*.005-(X-x)*offset*.01/length)<1e-6,t.kerbOnly)
   assert.ok(Math.abs(b-(z+Z)*.005-(Z-z)*offset*.01/length)<1e-6,t.kerbOnly)
 }
})
test('B3 · la vista de calle se acerca al cierre sin atravesar el jardín del Clot ni la cancela de Borriana',()=>{
 for(const [id,bu,street] of [['clot-parra',22475,'Carrer del Clot'],['borriana-caja',22477,'Carrer de Borriana']]){
   const r=row(id),t=arrivals.find(t=>t.name===street)
   assert.deepEqual(r.frontage,[bu,0])
   assert.ok(fronts.get(buildings[bu])[0].plate!=null)
   assert.ok(t.walk[0]>=-900&&t.walk[0]<-720&&t.walk[1]>=-360&&t.walk[1]<-180)
   assert.ok(s.safe(t.walk,.46)&&s.safe(t.point,2))
   // Include the ends of the chase camera and the point the player sees.
   const at=d=>move(t.walk,t.look,d)
   assert.ok(lineSafe(s,at(-5.95),at(1.72),.4),street)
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
 assert.deepEqual(row('borriana-caja').b,row('borriana-este').a)
 assert.deepEqual(row('borriana-este').b,row('borriana-escalon').a)
 assert.deepEqual(row('borriana-escalon').b,row('borriana-retorno').a)
 assert.deepEqual(row('borriana-retorno').b,row('borriana-palmas').b)
 assert.deepEqual(row('borriana-palmas').a,row('borriana-testero').a)
 assert.deepEqual(row('borriana-testero').b,row('borriana-gris').b)
 for(let z=-336;z<=-305;z+=.163){
   const p=[-758.5+.071*(z+330),z]
   assert.ok(s.safe(p,1.126),p.join())
   assert.ok(s.walkable(p))
 }
 assert.ok(lineSafe(s,[-816.3,-349.5],[-813.4,-330.7]))
 assert.ok(lineSafe(s,[-804,-306.5],[-759.4,-303.76]))
})

test('Continuidad de las tapias hasta los setos existentes de Oceania y Las Vegas',()=>{
 // Walk the last metre before each previously passable joint, from
 // the new wall into the inherited hedge. Keep both carports open.
 for(const [a,b]of [
   [[-508.7,-251.76],[-505.82,-251.59]],
   [[-272,-202.81],[-271.56,-205.84]],
   [[-271.8,-203.2],[-268.47,-203.03]],
   [[-270.62,-212.04],[-270.3,-214.34]]
 ]){
   for(let j=0;j<=32;j++){
     const p=a.map((x,k)=>x+(b[k]-x)*j/32)
     assert.ok(!s.walkable(p),p.join())
   }
 }
})

test('Tirant · empalme con A, dos bastidores distintos y separación de los solares',()=>{
 const order=['tirant-cipreses','tirant-cipreses-sur','tirant-portillo','tirant-doble','tirant-campo','tirant-junto']
 for(let i=1;i<order.length;i++){
   const prev=lots.rows.find(r=>r.id===order[i-1])
   assert.deepEqual(prev.b,row(order[i]).a)
 }
 const wicket=row('tirant-portillo'),double=row('tirant-doble')
 assert.equal(wicket.entries[0].sections,1)
 assert.equal(double.entries[0].sections,2)
 assert.deepEqual(row('tirant-cuadros').a,wicket.b)
 assert.deepEqual(row('tirant-cipreses-fondo').a,wicket.a)
 assert.deepEqual(row('tirant-cipreses-fondo').b,row('tirant-fondo-uno').b)
 assert.deepEqual(row('tirant-fondo-dos').a,row('tirant-fondo-casa').b)
 for(const x of [row('tirant-cipreses-sur'),row('tirant-cipreses-fondo')]){
   for(let u=.16;u<x.length;u+=.287){
     assert.ok(!s.walkable(x.point(u,.718)),x.id+' '+u)
   }
 }
})

test('B3.2 · los portillos se alcanzan a pie y las rampas empiezan dentro de la finca',()=>{
 const fronts32=zone('32')
 assert.equal(checkDoors(fronts32),65)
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
   assert.ok(s.safe(approach,1.126),r.id)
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
test('Jaume I · el cordón deja libres las tres bocas y el giro de la Pinar',()=>{
 const b3=map.street.viario.b3,road=b3.runs.get(467794289)
 const car=simulation(map)
 car.garage.id='pinar'
 for(const id of ['jaume-pinos','jaume-mallorquinas','jaume-marco']){
   const front=row(id),{u,w}=front.entries.find(e=>e.w>2.65)
   const gate=front.point(u),{s:at,offset}=road.project(...gate),k=Math.sign(offset)
   // Toda la aproximación perpendicular, no solo el punto junto a la hoja.
   for(let d=1.36;d<Math.abs(offset);d+=.05)assert.ok(s.safe(front.point(u,-d),1.126),id)
   const walk=i=>road.at(at+i,k*(kerb(road,at+i,k)+.72))
   assert.ok(lineSafe(s,walk(-6),walk(0))&&lineSafe(s,walk(0),walk(6)),id)

   // Giro a la derecha a baja velocidad desde el carril propio. La hoja
   // está cerrada. Se frena delante y se deshace el giro marcha atrás.
   car.free()
   car.travel(car.net.snap(gate,true))
   assert.equal(car.vehicle.id,'pinar')
   const [length]=car.vehicle.size,radius=1/car.vehicle.lock
   for(const slot of b3.slots)if(slot.id===road.id&&slot.k===k)
     assert.ok(Math.abs(slot.s-at)>w/2+length,id+' plaza en la boca')
   const angle=road.angle(at)+(k<0?Math.PI:0)
   car.car=road.at(at-k*(radius+3),k*1.3)
   car.angle=angle
   car.near=car.net.snap(car.car)
   car.goldRun=true
   const neighbours=car.parked.filter(v=>dist(v.p,gate)<13)
   for(const dir of [1,-1]){
     for(let i=0;i<600;i++){
       const p=road.project(...car.car),turn=car.angle-angle
       const stop=dir>0?Math.abs(offset-p.offset)<length+.28:turn<.013
       const right=dir>0?(at-p.s)*k<radius+.17:!stop
       car.tick(1/60,{up:!stop&&dir>0&&car.speed<1.6,down:!stop&&dir<0&&car.speed> -1.6,brake:stop,right})
       assert.ok(!car.damage&&!car.crash&&!car.worst,id+' contacto')
       assert.ok(!neighbours.some(v=>overlap(car.car,car.angle,v,car.vehicle.size)),id+' roce')
       if(stop&&!car.speed)break
     }
     assert.ok(car.speed===0,id) // Al frenar marcha atrás el motor devuelve −0.
     if(dir>0)assert.ok(dist(move(car.car,car.angle,length),gate)<.85,id+' llegada')
     else assert.ok(Math.abs(car.angle-angle)<.05&&Math.abs(road.project(...car.car).offset-k*1.3)<.25,id+' salida')
   }
 }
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

test('B3.4 · se llega a los 56 umbrales, dos rampas y un paso sin hoja',()=>{
 const fronts34=rows.filter(r=>r.source.startsWith('34')||/^F115[1-5]$/.test(r.source))
 assert.equal(checkDoors(fronts34),56)
 const open=[],ramps=[]
 let cars=0
 for(const r of fronts34)for(const e of r.entries||[]){
   if(e.w<=2.65)continue
   cars++
   assert.ok(s.safe(r.point(e.u,-1.36),1.126),r.id)
   assert.equal(s.safe(r.point(e.u,e.recess??0),1.126),!e.leaf,r.id)
   if(!e.leaf)open.push(r.id)
   if(e.basement){
     ramps.push(r.id)
     const a=lots.ramps.find(g=>g.lot===r.id&&g.u===e.u)
     assert.ok(a.start>0&&a.depth>a.start)
     assert.ok(!s.walkable(r.point(e.u,1.228)),r.id)
   }
 }
 assert.equal(cars,27)
 assert.deepEqual(open,['vegas-patio-abierto'])
 assert.deepEqual(ramps.sort(),['america-bajada','america-ondas'])
 assert.equal(row('vegas-dos').entries[0].w,2.433)
})
test('Europa · los dos pórticos se pueden cruzar bajo ambos arcos, sin atravesar el pilar',()=>{
 for(const [id,i]of [[507,2],[513,1]]){
   const spec=edge(id,i).cornerPorch
   assert.equal(spec.arches.length,2)
   assert.ok(spec.arches.every(h=>h>1))
   const {at}=cornerPlan(block(id).p,i,spec)
   assert.ok(!s.walkable(at(.12,.12)))
   assert.ok(lineSafe(s,at(1.34,-.61),at(1.34,1.42)))
   assert.ok(lineSafe(s,at(1.34,1.42),at(-.61,1.42)))
   assert.ok(!s.walkable(at(1.34,spec.depth+.06)))
 }
 const left=row('ramal-patio'),right=row('ramal-listones')
 assert.deepEqual(left.a,right.b)
 assert.ok(lineSafe(s,[-211.504,-280.571],[-210.61,-302.343]))
 assert.equal(row('europa-ramal-palma').plot,1284)
})
test('Amèrica · el mirador curvo ocupa el jardín y las lamas dejan el hueco de la cochera',()=>{
 const [t,,d]=edge(519,0).glazedBay
 const [b,a]=block(519).p,frame=lineFrame({a,b})
 const u=t*frame.length
 assert.ok(!s.walkable(frame.point(u,-d+.082)))
 assert.ok(s.walkable(frame.point(u,-d-.537)))
 const gate=row('america-antracita')
 assert.equal(gate.entries.length,2)
 assert.equal(row('vegas-antracita').entries,undefined)
 assert.equal(edge(942,1).loggias[0].d,.424)
 assert.equal(block(1225).levels,1)
 assert.equal(row('america-balaustres').plot,1174)
 for(const id of ['america-anillos','europa-anillos','escoin-seto']){
   const hedge=row(id)
   assert.ok(!s.walkable(hedge.point(hedge.length*.46,.2)))
 }
})
test('Las Vegas 1 · planta baja diáfana, nueve cuerpos, dos cajas de escalera y vestíbulo',()=>{
 let piers=0
 for(const id of [447,449,450,451,452,455,456,457,458]){
   assert.equal(block(id).levels,11)
   const profile=edge(id,0).vegas
   piers+=profile.piers.length
   for(const ring of vegasGround(profile)){
     const centre=[0,1].map(k=>ring.reduce((n,p)=>n+p[k],0)/ring.length)
     assert.ok(!s.walkable(centre))
     assert.ok(!s.safe(centre,.05))
   }
 }
 assert.equal(piers,34)
 for(const id of [448,454])assert.equal(block(id).levels,12)
 for(const p of [[-215,-214],[-196,-214],[-211.151,-214.483]])assert.ok(!s.walkable(p))
 // A straight path at X=-205.384 brushes the offset pier by 5 cm.
 // Pass between that rear pier and the metal post at the front.
 assert.ok(!s.walkable([-205.384,-209.877],.334))
 for(const x of [-222.173,(-205.883-204.146)/2,-200.318,-189.675,-179.215]){
   assert.ok(lineSafe(s,[x,-221.452],[x,-207.908]),'paso '+x)
 }
 assert.deepEqual(row('vegas-azul').a,row('vegas-cochera').b)
})
test('Las Vegas 1 · un solo frente de terrazas con el mismo forjado y vidrio de cerca y de lejos',()=>{
 // These are the three bay faces that previously borrowed a balcony
 // from BU 10524. The custom slab meets the side returns at each end.
 const ids=[452,456,457]
 const sample=list=>recipe(list.map(k=>buildings[k]),0,0,height,()=>40,fronts)
 const together=sample(ids).group
 for(const [j,id]of ids.entries()){
   const job=sample([id]),b=job.group[0],i=[3,2,3][j]
   assert.equal(fronts.high.has(buildings[id]),false)
   assert.deepEqual(together[j],b)
   assert.equal(b.balcony,undefined)
   assert.equal(details(job).length,0,id+' · no debe haber un segundo toldo ni otra baranda')
   assert.equal(b.levels,11)
   assert.equal(b.h,33.968)
   const {edges,closed}=b.elevations[0].vegas.terrace
   assert.ok(edges.includes(i))
   const a=b.p[i],end=b.p[(i+1)%b.p.length],dx=end[0]-a[0],dz=end[1]-a[1],w=Math.hypot(dx,dz)
   const near=shell(job),far=skyline(job)
   const has=(mesh,p,h,d)=>{
     const {position:v}=mesh,x=p[0]-dz*d/w,z=p[1]+dx*d/w
     for(let k=0;k<v.length;k+=3)
       if(Math.abs(v[k]-x)<.0005&&Math.abs(v[k+1]-b.base-h)<.0005&&Math.abs(v[k+2]-z)<.0005)return true
     return false
   }
   for(let n=1;n<=b.levels;n++){
     const y=n*b.h/b.levels
     for(const m of [near,far]){
       assert.ok(has(m.tops,a,y,-.011),id+' · frente '+n)
       assert.ok(has(m.tops,end,y-.267,-.011),id+' · canto '+n)
     }
     if(n===b.levels)continue
     for(const m of [near.carpentry,far.tops]){
       assert.equal(has(m,a,y+.012,.085),closed.includes(n),id+' · vidrio '+n)
     }
   }
 }
})

test('Las Vegas y Àfrica · puerta en la medianera, patio abierto y calado de la esquina',()=>{
 const r=row('vegas-patio-abierto'),lateral=row('vegas-patio-medianera')
 assert.equal(r.entries[0].w,3.91)
 assert.deepEqual(lateral.a,r.a)
 assert.ok(lineSafe(s,r.point(1.95,-3.117),r.point(1.95,12.803)))
 assert.ok(!s.walkable(lateral.point(3.795,.108)))
 assert.equal(lateral.entries[0].w,4.212)
 assert.deepEqual(row('vegas-calado').a,r.b)
 assert.equal(row('vegas-hilera-0').entries.length,1)
})
test('Mossén Escoin · bocas norte y sur, giro y remate con la obra de A',()=>{
 assert.ok(lineSafe(s,[-317.174,-240.683],[-314.665,-282.261]))
 assert.ok(lineSafe(s,[-307.4,-239.8],[-311.7,-204.6]))
 assert.ok(lineSafe(s,[-311.7,-204.6],[-295.7,-210.2]))
 assert.ok(lineSafe(s,[-295.7,-210.2],[-292.7,-203.4]))
 assert.equal(row('vegas-cinco-3').entries.length,1)
 assert.deepEqual(row('escoin-palilleria-fin').b,lots.rows.find(r=>r.id==='escoin-palilleria-larga').a)
 assert.deepEqual(row('escoin-patio-piscina').b,row('escoin-palilleria-fin').a)
 const passage=row('vegas-cinco-3').b,opposite=row('vegas-hilera-0').a
 assert.ok(Math.hypot(...passage.map((v,k)=>v-opposite[k]))>4)
 for(const p of [[-307.579,-237.044],[-307.71,-236.498],[-308.654,-229.325]])assert.ok(s.safe(p,1.126))
})
