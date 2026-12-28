import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {Surface} from '../src/art.js'
import {portals} from '../scripts/parcelas-b4/portales.mjs'
import {lineSafe} from '../scripts/parcelas-a/pie.mjs'
import {matches} from '../src/parcelasA/alzados.js'
import {alzadosB4} from '../src/parcelasB4/alzados.js'
import {Color} from 'three'
import {recipe,details,STRIDE,skyline,shell} from '../src/blocks.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {keepLine} from '../src/parcelasA/parcelas.js'
import {limitesB4,cortesB4} from '../src/parcelasB4/cierres.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,checkWalls,lots,around,height,forms,buildings,fronts}=inspection(s,map)
const block=id=>recipe([buildings[id]],0,0,height,()=>40,fronts).group[0]
const own=new Set(limitesB4.map(r=>r.id))
const rows=lots.rows.filter(r=>r.b4&&own.has(r.id)),row=id=>lots.rows.find(r=>r.id===id)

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
test('B4 · todas las firmas BU coinciden y las dos siluetas se pueden construir',()=>{
 const keys=new Set()
 for(const [id,i,k,src,f] of alzadosB4){
   const key=id+'/'+i
   assert.ok(!keys.has(key)&&src,key)
   keys.add(key)
   assert.ok(matches(buildings[id],i,k,f),key)
 }
 forms(...new Set(alzadosB4.map(a=>a[0])))
})
test('Elíes · callejón del 30, paso bajo el vuelo y continuidad junto al barranco',()=>{
 const b=block(20471),c=block(20472)
 assert.equal(b.levels,5)
 assert.equal(block(20475).levels,2)
 assert.ok(c.overhang&&Math.abs(c.base-b.base-3.111)<.001)
 assert.ok(Math.abs(c.base+c.h-b.base-b.h)<.001)
 around([[-793,101.26],[-784,101.9],[-776,102.2],[-756,103.72],[-749,104]])
 around([[-740.3,118.84],[-731.5,111.4],[-723.82,106.27]])
 const gate=row('campo-puerta')
 assert.deepEqual(gate.a,block(21065).p[1])
 assert.deepEqual(gate.b,block(21072).p[0])
 assert.ok(!s.safe([-739,16.3],.157))
 const bed=row('romerets-hierba')
 for(const [u,d] of bed.beds[0].slice(1))assert.ok(bed.point(u,d)[1]>104.7)
})
test('Colón · seis vuelos alineados, sin bajar a la acera ni repetir las galerías',()=>{
 const house=block(19668),top=house.base+house.h
 assert.equal(house.levels,4)
 assert.ok(!house.fronts)
 let count=0
 for(const i of [19662,19663,19664,19665,19666,19667]){
   const b=block(i)
   assert.ok(b.overhang&&b.levels===3)
   assert.ok(Math.abs(b.base+b.h-top)<.011)
   count+=details({group:[b],seed:0}).length/STRIDE
 }
 assert.equal(count,24)
 const {ground,floors}=house.elevations[24]
 const doors=ground.filter(a=>a[3]===.06)
 assert.equal(doors.length,12)
 assert.deepEqual(doors.filter(r=>r[1]<2).map(a=>a[1]),[1.125,1.173])
 assert.ok(floors[0]-floors.at(-1)>1.8)
})
test('B4 · aproximación a los portales en fachada desde su acera',()=>{
 const doors=portals(map)
 assert.ok(doors.length>=22)
 for(const {point,id,index,u,w,step,depth} of doors){
   const key=id+'/'+index+' '+point(u).join('/')
   const last=point(u,depth-.457)
   assert.ok(w>0&&Number.isFinite(step),key)
   assert.ok(!s.safe(point(u,depth+.107),.19),key)
   const straight=[point(u,-1.554),point(u,-1.049),point(u+1.512,-.73),point(u-1.512,-.73)]
   if(straight.some(p=>lineSafe(s,p,point(u,-.457),.331)&&lineSafe(s,point(u,-.457),last,.331)))continue
   // The car in front of Las Olas rules out a diagonal from the kerb.
   // Test a real approach alongside it from the portal in both directions.
   assert.ok(id===19675&&index===18,key)
   const side=[point(u-3.68,-1.247),point(u-3.68,-.54),point(u,-.54),last]
   for(let j=1;j<side.length;j++)assert.ok(lineSafe(s,side[j-1],side[j],.334),key)
   around(side)
 }
})
test('Bulevard · dos accesos al jardín, hotel abierto y ala de Querol sin vuelos',()=>{
 const long=row('bulevard-colon'),east=row('bulevard-peris'),west=row('bulevard-querol')
 assert.deepEqual(east.b,long.a)
 assert.deepEqual(long.b,west.a)
 const b=block(18829),c=block(18831)
 assert.deepEqual(b.p[3],west.b)
 assert.equal(b.elevations[2].upper.length,1)
 assert.equal(b.elevations[2].rails[0][2],.158)
 assert.ok(Math.abs(c.base+c.h*.75-b.base-b.h)<.001)
 for(const f of [b.fronts[3],c.fronts[5],b.fronts[9]])assert.equal(f.stores[0].id,'hotel-bulevard')
 const {u,w}=east.entries[0]
 assert.equal(w,1.49)
 assert.ok(!s.safe(east.point(u-w/2-.125,.106),.079))
 assert.ok(!s.safe(east.point(u+w/2+.125,.106),.079))
 around([east.point(u,-.821),east.point(u,4.876),[-823.1,178.32],[-834.9,177.62],[-835.66,169.01],[-843.43,166.86]])
})
test('Peris 42 · sin brecha entre las fincas y con paso hasta la reja del zaguán',()=>{
 const b=block(19639),doors=portals(map).filter(o=>o.id===19639)
 assert.equal(doors.length,7)
 assert.deepEqual(b.p[0],block(19660).p[7])
 assert.equal(b.levels,3)
 const arches=b.elevations[0].bays.flatMap(([,,f])=>f.rows[1]).filter(slot=>slot[2]==='luneta')
 assert.equal(arches.length,4)
 for(let z=128.1;z<147.3;z+=.163)assert.ok(!s.safe([-820.713,z],.081),z)
 const portal=doors.find(q=>q.kind==='portal')
 const p=portal.point(portal.u,.568)
 assert.ok(s.safe(p,.335))
 assert.ok(!s.safe(portal.point(portal.u,1.128),.061))
 around([[-817.45,149],[-817.59,141],portal.point(portal.u,-1.147),p,
   portal.point(portal.u,-1.147),[-818.13,131.4],[-818.7,126.31],[-819.08,119.123]])
})
test('Sequiota · los cajones cambian de color al girar y la tribuna respeta El Lavadero',()=>{
 const b=block(19656),laundry=block(19651)
 assert.deepEqual(b.elevations[4].bays.filter(([,d])=>d>.7).map(([,,f])=>f.tone),['#365497','#365497'])
 assert.equal(b.elevations[5].bays[1][2].tone,'#c7c3bb')
 assert.equal(laundry.elevations[1].bays[1][2].curved.panes,4)
 assert.equal(laundry.fronts[1].stores[0].id,'el-lavadero')
 const academy=block(22799)
 assert.equal(academy.fronts[0].stores.length,3)
 assert.ok(!academy.elevations)
 const portalsHere=portals(map).filter(o=>[22799,19651,19656].includes(o.id))
 assert.equal(portalsHere.length,9)
})
test('Querol · un único mirador curvo, dos frentes de pesca y un paso continuo al zaguán',()=>{
 const b=block(19644)
 assert.ok(b.elevations[5].cornerRibbon)
 assert.ok(b.elevations[6].groundOnly&&!b.elevations[6].cornerRibbon)
 assert.equal(b.fronts[1].stores[0].id,'orbe')
 assert.equal(b.fronts[5].stores[0].id,'pescalamarsala')
 assert.equal(b.fronts[6].stores[0].panel,'cebo-side')
 assert.equal(block(19642).levels,1)
 const p=portals(map).find(q=>q.id===19644&&q.kind==='portal')
 assert.ok(s.safe(p.point(p.u,.397),.337))
 around([[-860.5,92],[-863.99,90.34],[-865.43,91.68],[-865,95.3],[-865.551,100.16],
   // Junto a la fila de coches se pasa por la acera, que ahí deja un metro.
   [-864.95,106.31],[-865.5,112],[-866.1,118.3]])
})
test('Querol 15 y Peris 16 · el vacío entre las dos hileras no es una calle',()=>{
 const a=row('querol-15'),b=row('peris-16')
 assert.equal(a.plot,b.plot)
 for(const q of [a,b]){
   assert.ok(q.entries[0].head&&q.entries[0].w<1.3)
   for(let u=.02;u<q.length;u+=.057){
     const x=q.point(u,-.529)
     assert.ok(!lineSafe(s,x,q.point(u,.659),.11),q.id+' '+u)
   }
   // Por la acera, entre la tapia y la fila de coches.
   around([q.point(.47,-.55),q.point(q.length-.47,-.55)])
 }
})
test('Peris 4 · tres paños de tribuna, dos óculos y azotea sobre el garaje de una planta',()=>{
 const b=block(19599),f=b.elevations[4],garage=block(19598)
 assert.deepEqual(b.p[4],garage.p[3])
 assert.equal(garage.levels,1)
 assert.equal(b.levels,2)
 assert.equal(f.rosettes.length,2)
 assert.equal(f.friezes.filter(a=>a[4]==='ojo').length,2)
 assert.deepEqual(f.bays.map(([,d,,end=d])=>[d,end]),[[0,0],[0,.571],[.571,.571],[.571,0],[0,0]])
 assert.ok(f.corona[0][2]>1.8)
 around([[-827.9,1.8],[-827.74,4.8],[-827.3,8.48],[-827.16,12.451],[-826.743,13.8]])
})
test('Sunna · continúa la celosía original de A con el paso de servicio junto al garaje',()=>{
 const b=block(19600),q=block(19603),f=b.elevations[6]
 assert.equal(f.source,'3bv')
 assert.equal(q.elevations[5].source,'3bs')
 assert.equal(f.rails[0][3],'trama')
 assert.deepEqual(b.p[7],block(19598).p[2])
 assert.equal([...f.ground,...q.elevations[5].ground].filter(p=>p[3]>.06&&p[4]<.7&&p[6]==='barras').length,5)
 const p=portals(map).find(a=>a.id===19600)
 around([p.point(p.u,-1.7),p.point(p.u,.511)])
 assert.ok(!s.safe(p.point(p.u,1.19),.19))
})
test('Querol y Peris · dos miradores en vuelo en una sola BU, con el patio y las puertas bajo ellos',()=>{
 const b=block(19591)
 assert.deepEqual(b.holes,buildings[19591].holes)
 for(const id of [19592,19596]){
   const q=block(id)
   assert.ok(q.overhang)
   assert.ok(Math.abs(q.base+q.h-b.base-b.h)<.001)
 }
 const p=portals(map).find(q=>q.id===19591&&q.index===0&&q.kind==='puerta')
 assert.ok(s.safe(p.point(p.u,.137),.129))
 assert.ok(!s.safe(p.point(p.u,.511),.091))
 around([[-856.22,16.9],[-856.68,22.09]])
 around([[-826.64,13.2],[-826.74,17.7]])
})
test('Querol 5, 15 y 21 · volumen junto al hostal, medianeras ciegas y dos umbrales en la casa amarilla',()=>{
 const house=block(19632),flight=block(19633)
 assert.ok(flight.overhang)
 assert.ok(Math.abs(flight.base+flight.h-house.base-house.h)<.001)
 assert.equal(flight.elevations[1].ground.length,2)
 const bay=portals(map).find(a=>a.id===19632&&a.kind==='cochera')
 assert.ok(s.safe(bay.point(bay.u,-.39),.34))
 assert.ok(!s.safe(bay.point(bay.u,.321),.08))
 assert.equal(block(19590).elevations[5].finish,'mamposteria')
 assert.deepEqual(block(19588).elevations[1].upper,[])
 const yellow=block(19582).elevations[0]
 assert.equal(yellow.recesses.length,2)
 assert.equal(yellow.folded[0].edge.length,6)
})
test('Querol 27 · el panel del taller sigue bajo una tribuna y la escalera tiene su propia puerta',()=>{
 const b=block(19573),c=block(19572),f=block(19577).elevations[0]
 assert.equal(b.fronts[0].stores[0].id,'dizmotors')
 assert.equal(b.elevations[0].bays[1][2].rows.length,2)
 assert.equal(c.elevations[3].patches[0][5],'chapaVertical')
 assert.deepEqual(c.p[3],block(19574).p[0])
 assert.deepEqual(c.p[0],block(19626).p[2])
 assert.deepEqual(block(19574).elevations[12].upper,[])
 assert.equal(f.stairLight[1],1.011)
 around([[-861.675,64.7],[-862.24,69.2],[-862.2,74],[-862.834,78.9]])
})
test('Sequiota · las cuatro rejas azules y la puerta de tijera preceden al portón gris',()=>{
 const b=block(19626),f=b.elevations
 assert.equal(b.levels,1)
 assert.equal([...f[0].ground,...f[1].ground].filter(p=>p[6]==='#234f98').length,4)
 assert.ok(f[0].medallion&&f[0].overlays[0][5]==='tijera')
 assert.equal(f[8].ground[0][1],3.37)
 assert.deepEqual(b.p[8],block(19624).p[1])
})
test('Sequiota 19 · hastial descentrado, puerta entre los vanos y terraza accesible',()=>{
 const b=block(19625),p=block(19624),front=b.fronts[6]
 assert.equal(front.stores[0].tables.length,5)
 assert.equal(b.elevations[6].raconet,true)
 assert.equal(b.shelter,true)
 assert.ok(Math.abs((front.lintel+front.bottom)/2-p.base-p.h)<.001)
 assert.equal(b.elevations[5].recesses.length,1)
 assert.equal(p.elevations[0].flues.length,2)
 const n=details({group:[b],seed:0}).length/STRIDE
 assert.ok(n<235,'Revisar duplicación de la mampostería, '+n)
 const d=portals(map).find(a=>a.id===19625&&a.index===6)
 assert.equal(d.kind,'acceso')
 for(const x of [-3,4.14,10.971])assert.ok(lineSafe(s,d.point(d.u+x,-.691),d.point(d.u,-.646),.335))
})
test('Peris 26 a 30 · el zaguán común no tiene una pared entre las dos hojas',()=>{
 const doors=portals(map)
 const [p,q]=doors.filter(e=>e.id===19618)
 const outer=block(19622).elevations[2]
 assert.equal(outer.rails.length,3)
 assert.equal(doors.filter(e=>e.id===19622).length,2)
 assert.equal(block(19618).elevations[11].diamante.length,3)
 assert.equal(block(19616).levels,1)
 assert.equal(p.depth,q.depth)
 const project=e=>e.point(e.u,.403)
 around([p.point(p.u,-1.041),project(p),project(q),q.point(q.u,-1.041)])
 assert.ok(!s.safe(q.point(q.u,p.depth+.15),.137))
})
test('Peris 22 y 24 · forjados y cochera alineados con los dos tramos de la tribuna',()=>{
 const b=block(19614),c=block(19612)
 assert.equal(b.base,c.base)
 assert.equal(b.levels,3)
 assert.equal(c.levels,3)
 assert.deepEqual(b.p[11],c.p[3])
 assert.equal(b.elevations[11].bays[1][3],.966)
 assert.ok(c.elevations[2].ledges.some(l=>l[2]+l[3]>11.5))
 assert.equal(block(19610).levels,1)
 assert.equal(block(19610).elevations[5].recesses.length,1)
})
test('Peris 12 a 20 · las puertas 12, 14 y 18 siguen la alineación a ambos lados del solar',()=>{
 const doors=portals(map)
 const p=doors.find(d=>d.id===19608&&d.kind==='cochera')
 assert.ok(p.w>2.91)
 assert.ok(s.safe(p.point(p.u,.367),.089))
 assert.equal(block(19609).elevations[10].bays[2][2].teja,true)
 assert.equal(block(19605).elevations[10].bays[3][2].folded[0].bulge,.104)
 assert.equal(block(19604).elevations[4].cap[1],3)
 assert.equal(doors.filter(q=>q.id===19604).length,2)
})
test('Querol 24 y 36 · puerta y portón en el patio, nave con cubierta y fondo cerrado',()=>{
 const front=row('querol-patio-24'),second=row('querol-36')
 assert.deepEqual(front.a,block(19847).p[2])
 assert.deepEqual(front.b,block(19845).p[7])
 assert.equal(front.entries.length,2)
 assert.equal(second.entries[0].w,3.041)
 for(const r of [front,second])for(const e of r.entries)assert.ok(!s.safe(r.point(e.u,e.recess+.05),.067))
 assert.equal(lots.obstacles.filter(t=>t.part==='garage'&&t.lot===second.id).length,1)
 for(const d of [1.667,8.086,19.344])assert.ok(!s.safe(second.point(5.11,d),.079))
})
test('Querol 6 y 8 · la reja queda bajo el ventanal y los miradores dejan libre el acceso',()=>{
 const a=block(19823).elevations[6],b=block(19825),q=block(19827)
 assert.ok(a.ground[0][4]<a.ground[1][3])
 assert.equal(a.upper.length,4)
 assert.equal(a.ground.filter(p=>p[4]<1).length,3)
 assert.ok(b.overhang)
 assert.ok(Math.abs(b.base+b.h-q.base-q.h)<.001)
 assert.equal(b.elevations[1].ground.length,3)
 for(const p of portals(map).filter(a=>a.id===19827||a.id===19823)){
   // Desde la acera: más afuera aparcan los coches.
   around([p.point(p.u,-1.3),p.point(p.u,-.411)])
   assert.ok(!s.safe(p.point(p.u,.572),.19))
 }
})
test('Querol pares · dos óculos, tres balconeras y puertas contiguas con diferente dintel',()=>{
 const a=block(19830).elevations[8],b=block(19835).elevations[7]
 assert.deepEqual(a.friezes.map(t=>t[4]),['ojo','ojo'])
 assert.equal(b.upper.length,3)
 assert.equal(b.pots.length,2)
 const e=block(19845).elevations[6]
 assert.ok(e.ground[0][4]<e.ground[1][4])
 assert.equal(block(19847).levels,1)
 const p=portals(map).find(a=>a.id===19830)
 around([p.point(p.u,-1.333),p.point(p.u,.206)])
 assert.ok(!s.safe(p.point(p.u,.802),.127))
})
test('Querol 18 y 30 · los dos locales quedan bajo el mirador y el paso no tropieza en el vuelo',()=>{
 for(const [id,index,name,back,edge]of [[19843,1,'asesoria-garcia-julve',19842,7],[19856,2,'fuit-lounge',19850,15]]){
   const b=block(id),carrier=block(back),f=b.fronts[index],original=buildings[id].p
   assert.equal(f.stores[0].id,name)
   assert.ok(b.shelter&&b.elevations[index].bays)
   assert.equal(carrier.levels,b.levels)
   assert.ok(carrier.elevations[edge].continuation)
   assert.ok(Math.abs(carrier.base+carrier.h-b.base-b.h)<.005)
   // Compare along the normal. The skin of the bar extends past the
   // jamb of the oriel and covers the wall up to the neighbouring garage.
   const [x,z]=original[index],[u,v]=original[index+1]
   for(const [a,c]of b.p.slice(index,index+2)){
     const clearance=((x-a)*(v-z)-(z-c)*(u-x))/Math.hypot(u-x,v-z)
     assert.ok(clearance>.953&&clearance<1.216,id+' '+clearance)
   }
   const {point,u:center}=portals(map).find(a=>a.id===id)
   around([point(center,-1.546),point(center,-.495)])
   assert.ok(!s.safe(point(center,.113),.144))
 }
 const p=portals(map).find(a=>a.id===19856&&a.kind==='puerta')
 assert.deepEqual(p.point(p.u).map(v=>+v.toFixed(3)),[-869.732,62.143])
})
test('Sequiota · la persiana y el umbral de madera quedan debajo del vuelo, no en la acera',()=>{
 const b=block(19850)
 const doors=portals(map)
 for(const i of [20,21]){
   const p=doors.find(a=>a.id===19850&&a.index===i)
   around([p.point(p.u,-1.445),p.point(p.u,-.433)])
   assert.ok(!s.safe(p.point(p.u,.276),.169))
 }
 assert.ok(b.elevations[18].returnRail&&b.elevations[21].openGallery)
 for(const id of [19852,19853,19854,19855]){
   const q=block(id)
   assert.ok(q.overhang&&q.levels===3)
   assert.ok(Math.abs(q.base+q.h-b.base-b.h)<.048)
 }
 assert.deepEqual(b.fronts[22].stores.map(t=>t.panel??t.id),['pizarro','kofu','portal15'])
})
test('Querol · no queda una ranura entre la esquina y los bajos bajo el vuelo',()=>{
 for(const [id,index,back,start,end]of [[19843,1,19842,7,0],[19856,2,19850,13,16]]){
   const b=block(id),p=block(back).p
   assert.deepEqual(b.p[index],p[start])
   assert.deepEqual(b.p[index+1],p[end])
 }
})
test('Segarra · las cuatro parejas de vuelos terminan a la misma cota y liberan el zaguán',()=>{
 const b=block(19706),top=b.base+b.h
 for(const id of [19699,19700,19701,19702,19703,19704,19705,19707]){
   const q=block(id)
   assert.ok(q.overhang&&q.levels===4,id)
   assert.ok(Math.abs(q.base+q.h-top)<.033,id+' '+(q.base+q.h-top))
 }
 assert.equal(b.fronts[15].stores.length,7)
 assert.equal(b.elevations[17].bays[0][2].patches.length,4)
 const p=portals(map).filter(a=>a.id===19706&&a.index===24)
 assert.equal(p.length,2)
 for(const {point,u,depth}of p){
   around([point(u,-1.69),point(u,depth-.467)])
   assert.ok(!s.safe(point(u,depth+.167),.121))
 }
})
test('Querol · las tres casas de familia mantienen sus revocos y la celosía no cierra el portón del 38',()=>{
 for(const [id,tone]of [[19588,'#edbda7'],[19585,'#fff9ef'],[19582,'#dfb86e']]){
   const b=block(id),job={group:[b],seed:517}
   assert.equal(b.elevations[0].tone,tone)
   const pigment=new Color(tone).toArray()
   for(const {tops}of [shell(job),skyline(job)]){
     assert.ok(tops.color.some((c,j,m)=>!(j%3)&&pigment.every((k,n)=>Math.abs(k-m[j+n])<.0001)),id)
     assert.equal(b.levels,2)
     assert.ok(tops.position.some((y,j)=>j%3===1&&Math.abs(y-(b.base+b.h))<.021),id)
   }
 }
 const f=block(19718).elevations[2]
 assert.equal(f.overlays.filter(a=>a[5]==='rombos').length,10)
 assert.equal(f.ground[f.recesses[1][0]][2],'cuatro')
 assert.equal(block(19718).levels,1)
})
test('Las Olas · los dos vuelos arrancan sobre el bajo y las persianas y puertas quedan en su plano',()=>{
 const b=block(19675),portal=portals(map).filter(a=>a.id===19675)
 for(const id of [19673,19674]){
   const box=block(id)
   assert.ok(box.overhang&&box.levels===4)
   assert.ok(Math.abs((box.base+box.h)-(b.base+b.h))<.021)
 }
 assert.equal(b.fronts[18].stores[0].panel,'colon-olas')
 assert.equal(b.fronts[19].stores[0].id,'peluqueria-oclock')
 assert.equal(portal.filter(p=>p.kind==='persiana').length,2)
 const e=portal.find(p=>p.index===16)
 around([e.point(e.u,-1.333),e.point(e.u,e.depth-.419)])
 assert.ok(!s.safe(e.point(e.u,e.depth+.094),.119))
})
test('Querol con Colón · seis miradores suspendidos y acceso entre los dos del lado sur',()=>{
 const b=block(18911),all=portals(map).filter(a=>a.id===18911)
 for(const id of [18923,18924,18925,18926,18927,18928]){
   const q=block(id)
   assert.ok(q.overhang&&q.levels===2&&!q.fronts,id)
   assert.ok(Math.abs((q.base+q.h)-(b.base+b.h))<.021,id)
 }
 assert.equal(b.fronts[6].stores[0].id,'itinerantur-estatut')
 const e=all.find(p=>p.index===25)
 around([e.point(e.u,-1.112),e.point(e.u,e.depth-.45)])
 assert.ok(!s.safe(e.point(e.u,e.depth+.091),.115))
 for(const n of [22,26]){
   const p=all.find(p=>p.index===n)
   assert.ok(p.w>2&&s.safe(p.point(p.u,.07),.098))
   assert.ok(!s.safe(p.point(p.u,p.depth+.07),.098))
 }
})

test('Tramuntana · solo una valla en el empalme, cuatro recortes y una bajada dentro del 10',()=>{
 const one=row('tramuntana-8'),wall=row('tramuntana-10-puntas')
 assert.deepEqual(one.b,row('tramuntana-empalme').a)
 assert.deepEqual(keepLine(lots.cut,map.walls[274][1],2),[])
 assert.equal(wall.profile.points.filter(([,h])=>h<2).length,8)
 const ten=row('tramuntana-10-verde'),twelve=row('tramuntana-12')
 assert.deepEqual(twelve.b,wall.a)
 assert.deepEqual(wall.b,ten.a)
 assert.deepEqual(ten.b,one.a)
 assert.ok(Math.abs(wall.profile.points.at(-1)[0]-wall.length)<.001)
 const well=lots.ramps.find(g=>g.lot===ten.id)
 assert.equal(well.depth,16.224)
 assert.ok(well.start>ten.entries[1].recess)
 assert.ok(!lots.ramps.some(g=>g.lot===twelve.id))
 assert.ok(!s.safe(ten.point(well.u,7),.226))
 for(const t of [ten,twelve]){
   const [e,c]=t.entries
   assert.equal(e.steps[4],1)
   assert.ok(c.w>2.8)
   assert.ok(s.safe(t.point(c.u,-1.34),1.08))
   assert.ok(!s.safe(t.point(c.u,c.recess),1.08))
 }
})

test('Tramuntana · del jardín a los porches del 8 y el 12 por sus escaleras',()=>{
 for(const id of [21187,21195]){
   const b=block(id),r=lots.landings.find(t=>t.origin===b.p[id===21187?1:7]||
     t.origin?.join()===b.p[id===21187?1:7].join())
   assert.ok(r)
   const x=(r.l+r.r)/2,pts=[-4,-1,-.5,.117,1.455].map(v=>r.point(x,v))
   assert.ok(lineSafe(s,pts[0],pts.at(-1),.334))
   around(pts)
   assert.ok(r.elevation(...pts[3])>r.elevation(...pts[2]))
   assert.ok(!s.safe(r.point(.119,.092),.069))
 }
 assert.ok(block(21191).elevations[0].colonnade)
 assert.ok(!s.safe([-563.15,26.67],.133))
 assert.ok(s.safe([-563.78,24.37],.338))
 for(const group of [[21187,21188],[21189,21190,21191,21192],[21193,21194,21195,21196]]){
   assert.equal(new Set(group.map(id=>block(id).base)).size,1)
 }
})

test('Tramuntana · un dintel, tres paños y un portillo en la propia hoja del 18',()=>{
 const shutter=row('tramuntana-14-0'),rings=row('tramuntana-14-1')
 const a=row('tramuntana-pareja-0'),b=row('tramuntana-pareja-1')
 assert.deepEqual(shutter.b,rings.a)
 assert.deepEqual(shutter.a,b.b)
 assert.deepEqual(b.a,a.b)
 assert.equal(shutter.panels.filter(t=>t[4]==='lamasBlancas').length,3)
 assert.ok(shutter.entries[0].head&&!shutter.entries[0].basement)
 assert.ok(shutter.entries[0].pad[0]<1.4)
 assert.ok(rings.entries.every(e=>e.arc&&e.rings))
 assert.equal(a.entries.length,1)
 assert.equal(b.entries.length,2)
 const e=b.entries[1]
 assert.ok(lineSafe(s,b.point(e.u,-1.271),b.point(e.u,.713),.331))
 assert.ok(!s.safe(b.point(e.u,e.recess),.041))
 assert.ok(!s.safe(b.point(e.u+e.w/2+.065,.728),.041))
})

test('Tramuntana · tres pilastras intermedias, giro de ocho cuerdas y dos puertas distintas',()=>{
 const arc=rows.filter(t=>t.courtBend),a=row('tramuntana-20'),b=row('tramuntana-20-cochera')
 assert.equal(arc.length,8)
 assert.equal(arc.flatMap(t=>t.piers).length,3)
 assert.deepEqual(b.b,arc[0].a)
 assert.deepEqual(arc.at(-1).b,a.a)
 for(let i=1;i<arc.length;i++){
   const left=arc[i-1],right=arc[i]
   assert.deepEqual(left.b,right.a)
   const l=left.point(left.length+left.courtBend[1]*.823,.823)
   const r=right.point(right.courtBend[0]*.823,.823)
   assert.ok(Math.hypot(l[0]-r[0],l[1]-r[1])<.000001)
   assert.ok(!s.safe(right.a,.069))
 }
 assert.ok(a.entries[0].w<1.1&&b.entries[0].w>2.8)
 assert.ok(s.safe(b.point(b.entries[0].u,-1.37),1.09))
 assert.deepEqual(a.b,row('tramuntana-pareja-0').a)
})

test('Tramuntana · pórtico de cuatro columnas, centro accesible y luneto alto en ambos niveles',()=>{
 const b=block(21084),r=row('tramuntana-20-umbral')
 assert.ok(b.shelter&&b.elevations[1].colonnade.classic)
 assert.ok(b.h>6.5)
 assert.equal(b.base,block(21081).base)
 for(const x of b.elevations[1].colonnade.centres)assert.ok(!s.safe(r.point(x*r.length,.367),.055))
 const path=[-2.04,.38,1.94,2.623].map(d=>r.point(r.length/2,d))
 assert.ok(lineSafe(s,path[0],path.at(-1),.334))
 around(path)
 assert.ok(!s.safe(r.point(r.length/2,3.34),.097))
 const job={group:[b],seed:1}
 assert.equal(details(job).length,0)
 const close=shell(job).tops.position,distant=skyline(job).tops.position
 for(const a of [close,distant]){
   assert.ok(a.some((v,i)=>i%3===1&&v>b.base+8.64))
   assert.ok(a.length/9<740)
 }
 assert.ok(distant.length<close.length)
})

test('Paseo · giro y tres puertas de malla, sin verja entre los dos eriales',()=>{
 const rows=Array.from({length:9},(_,i)=>row('paseo-curva-'+i))
 const west=row('paseo-solar-oeste'),east=row('paseo-solar-centro'),drive=row('paseo-pista')
 assert.deepEqual(west.b,rows[0].a)
 assert.deepEqual(rows.at(-1).b,drive.a)
 for(let j=1;j<rows.length;j++)assert.deepEqual(rows[j-1].b,rows[j].a)
 assert.equal(rows.flatMap(r=>r.entries||[]).length,1)
 for(const q of [west,east,rows[3]]){
   assert.equal(q.top[1],'alambre')
   assert.ok(q.entries[0].brace&&q.entries[0].w<1.2)
 }
 assert.ok(lineSafe(s,[-658.107,162.64],[-651.264,164.31],.335))
 assert.ok(!s.safe([-665.87,147.98],.137))
 checkDoors([drive],{cars:true})
})

test('Paseo · entradas independientes desde las lamas de nogal hasta la verja vertical',()=>{
 const fronts=[5696,5702,5703,5704,5705].map(plot=>rows.filter(r=>r.plot===plot&&r.entries?.length))
 for(const group of fronts){
   const entries=group.flatMap(r=>r.entries)
   assert.equal(entries.length,2)
   assert.ok(entries[0].w<1.2&&entries[1].w>3.18)
   checkDoors(group,{cars:true})
 }
 assert.ok(row('paseo-nogal').entries[0].recess>.5)
 assert.deepEqual(row('paseo-e-3').b,row('paseo-solar-centro').a)
 assert.equal(row('paseo-f-2').entries.filter(e=>e.head).length,2)
 assert.equal(row('paseo-antracita').top[1],'nervios')
 assert.equal(row('paseo-g-1').source,'F5704')
 assert.ok(!s.safe([-592.61,166.03],.148))
})

test('Paseo · se accede bajo la placa blanca por el lado de la piedra',()=>{
 const b=block(20414),q=row('paseo-cochera-nogal')
 // The projection of the two posts is offset from the centre of the
 // gate. Keep a 2.252 m corridor through both spans, 44 cm to the right.
 const offset=q.entries[0].u+.44
 assert.ok(q.entries[0].w/2-.44>1.126)
 const points=[1.54,2.7,3.8,5.6,7.53].map(z=>q.point(offset,z))
 assert.ok(b.shelter&&b.elevations[2].flatPatio)
 assert.equal(b.base,block(20412).base)
 assert.equal(block(20411).h,block(20412).elevations[1].partyTop)
 assert.ok(lineSafe(s,points[0],points.at(-1),1.126))
 around(points)
 for(const p of [[-636.75,152.8],[-640.11,151.88],[-634.3,155.33]]){
   assert.ok(!s.safe(p,.094),p.join())
 }
 const job={group:[b],seed:1}
 assert.ok(shell(job).tops.position.length/9<113)
 assert.ok(skyline(job).tops.position.length/9<75)
 assert.equal(details(job).length,0)
})

test('Paseo · un testero de peto en pendiente y un patio de doble altura en cada finca',()=>{
 for(const [house,front,id,u,d] of [[20420,7,20421,.98,4.987],[20423,8,20425,.96,5.627],[20428,10,20429,1.14,5.64]]){
   const b=block(house),g=block(id),profile=b.elevations[front].rake
   assert.equal(b.base,g.base)
   assert.equal(g.levels,1)
   assert.equal(g.h,b.h)
   assert.ok(g.shelter&&profile?.rise>1.2)
   for(const render of [shell,skyline]){
     const y=render({group:[b],seed:1}).tops.position
     assert.ok(y.some((v,i)=>i%3===1&&v>b.base+b.h+1.2))
   }
   assert.ok(Object.values(g.elevations).every(f=>f.ground))
   const a=g.p[1],v=g.p[0],len=Math.hypot(v[0]-a[0],v[1]-a[1])
   const x=(v[0]-a[0])/len,z=(v[1]-a[1])/len
   const point=(u,d)=>[a[0]+u*x+d*z,a[1]+u*z-d*x]
   assert.ok(!s.safe(point(.71,.104),.082))
   const [l,r,q,t]=g.elevations[0].flatPatio.feet[0]
   assert.ok(!s.safe(point((l+r)/2,(q+t)/2),.052))
   const path=[point(-2.01,2.159),point(u,2.159),point(u,d),point(-1.781,d)]
   around(path)
 }
})

test('Paseo · desde el reverso de cada portón hasta el fondo de la zona cubierta',()=>{
 const passages=[
   ['paseo-e-3',0,[[.274,1.628],[.669,4.524],[.938,8.981],[1.274,13.871]]],
   ['paseo-f-2',1,[[0,1.566],[0,2.437],[.159,14.971]]],
   ['paseo-g-1',1,[[.265,1.626],[.398,7.431],[.72,13.738]]],
   ['paseo-antracita',1,[[.62,1.623],[1.573,7.771],[2.3,15.137],[2.596,19.22]]]
 ]
 for(const [id,index,turns] of passages){
   const r=row(id),e=r.entries[index],path=turns.map(([x,z])=>r.point(e.u+x,z))
   assert.ok(Math.abs(turns[0][0])+1.126<e.w/2)
   for(let j=1;j<path.length;j++)assert.ok(lineSafe(s,path[j-1],path[j],1.126),id+' / '+j)
   around(path)
 }
})

test('Paseo · se ve la hoja de vidrio al girar hacia el retranqueo',()=>{
 for(const id of [20426,20431]){
   const b=block(id),first=b.elevations[0],p=b.p
   const len=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])
   assert.ok(first.ground[0][1]>2&&first.patches[0][1]<len)
   assert.ok(!b.elevations[1].continuation&&b.elevations[2].continuation)
   assert.ok(b.elevations[3].continuation)
 }
})

test('Paseo · dos bastidores sin estor sobre los paños de la última casa',()=>{
 const b=block(20433),f=b.elevations[6]
 assert.equal(f.awningFrames.length,2)
 const job={group:[b],seed:1}
 assert.ok(skyline(job).tops.position.length<shell(job).tops.position.length)
 assert.equal(details(job).length,0)
 assert.equal(b.base,block(20432).base)
 assert.equal(b.base,block(20434).base)
 assert.equal(b.base,block(20435).base)
})

test('Romerets · hasta la cancela con un paso de 2,75 metros',()=>{
 const road=map.roads.find(r=>r.id==52099246),[a,b]=road.p
 assert.ok(road.walk&&road.w===2.75)
 const start=[a[0]+(b[0]-a[0])*(180.9-a[1])/(b[1]-a[1]),180.9]
 const last=row('romerets-fondo')
 around([start,a,last.point(1.902,-.55)])
 assert.ok(lineSafe(s,start,a,road.w/2))
 assert.ok(!s.safe(last.point(1.902,.156),.086))
 const white=row('romerets-blanca'),front=row('romerets-seto')
 assert.deepEqual(white.b,front.a)
 assert.deepEqual(white.entries.map(e=>e.w),[1.098,3.257])
 around([[1.122,.543],[1.274,.827],[2.685,.949],[4.154,2.104],[6.413,4.889]].map(([u,d])=>white.point(u,d)))
 for(const z of [1.052,7.043,15.944])assert.ok(!s.safe(front.point(z,.412),.106))
})

test('Romerets · alero de dos cuerpos sobre el vuelo de esquina',()=>{
 const house=block(19568),corner=block(19569),shed=block(19565)
 assert.ok(corner.overhang&&corner.levels===1)
 assert.equal(house.levels,2)
 assert.ok(Math.abs(corner.base+corner.h-house.base-house.h)<.001)
 assert.ok(corner.elevations[1].hip&&house.elevations[5].hip)
 assert.equal(shed.elevations[7].ground.length,2)
 assert.ok(s.safe([-716.01,157.41],.333))
})

test('Tramuntana · lamas y balaustres desde la pasarela hasta el garaje',()=>{
 const r=row('tramuntana-20-lamas'),g=block(21083),f=block(21081)
 assert.equal(r.scallops,13)
 assert.deepEqual(r.a,row('tramuntana-20-testero').b)
 assert.deepEqual(r.b,g.p[1])
 assert.deepEqual(g.p[3],row('tramuntana-20-costado').a)
 assert.equal(f.elevations[16].rails[0][3],'balaustre')
 assert.equal(f.elevations[17].upper.length,2)
})

test('B4 · ni carpintería inferida ni paños comerciales ficticios en las casas completas',()=>{
 for(const [id,,,,f]of alzadosB4)if(f.whole&&f.domestic){
   const b=block(id)
   if(b.fronts)assert.ok(Object.values(b.fronts).some(t=>t.stores?.length),'BU '+id)
 }
})

test('Romerets · la pista es privada y la casa de aperos cierra el arco',()=>{
 const gate=row('paseo-pista'),net=row('pista-red-romerets'),low=row('pista-seto-bajo')
 assert.deepEqual(gate.b,net.a)
 assert.deepEqual(row('pista-curva-2').b,block(20410).p[1])
 assert.deepEqual(low.a,block(20410).p[5])
 assert.equal(net.beds[1][0],'#be7466')
 assert.ok(!s.safe(net.point(2.755,.067),.075))
 assert.ok(lineSafe(s,net.point(6.6,4.015),net.point(6.6,26.095),.342))
})

test('Romerets · la escalera del jardín llega al arco sobre la piscina',()=>{
 const b=block(20409),r=row('romerets-escalera'),[u,w,start,t,n,rise]=r.steps
 assert.deepEqual(b.p[4],r.a)
 assert.deepEqual(b.p[3],r.b)
 const side=b.elevations[3].loggias
 assert.equal(side.length,3)
 assert.ok(Math.abs(r.length*side[0].t-u)<.015)
 const top=b.base+b.h/2+side[0].wall
 assert.ok(Math.abs(height(...r.point(u,start))+.024+n*rise-top)<.02)
 around([r.point(u,start-1),r.point(u,-.529)])
 for(const sign of [-1,1])assert.ok(!s.safe(r.point(u+w/2*sign,start+2),.12))
})

test('Romerets · la galería tiene paso en escuadra y el pilar intermedio lo detiene',()=>{
 const b=block(20396),opening=b.elevations[6].whiteArcade
 assert.equal(opening.depth,3.968)
 around([[-678.821,171.437],[-681.43,171.437],[-681.43,168.493]])
 around([[-681.736,171.264],[-683.061,171.258],[-683.061,168.985]])
 for(const x of [-680.149,-681.971])assert.ok(!s.safe([x,169.838],.17))
})

test('Romerets · el anexo cierra la diagonal sin comerse el paso al patio blanco',()=>{
 const b=block(20408)
 assert.deepEqual(row('romerets-aperos').b,b.p[1])
 assert.deepEqual(row('romerets-salida').a,b.p[0])
 assert.deepEqual(row('romerets-retranqueo-0').b,row('paseo-seto').a)
 const p=[[-692.382,157.41],[-685.854,158.462],[-680.529,162.038],[-673.574,166.771],[-674.2,170.467],[-676.5,174.823]]
 around(p)
 for(let i=1;i<p.length;i++)assert.ok(lineSafe(s,p[i-1],p[i],1.091))
 assert.ok(!s.safe([-682.85,158.85],.28))
})

test('Elíes · testeros ciegos y banda de luz alta entre los campos',()=>{
 const b=block(21071)
 assert.equal(b.levels,1)
 for(const i of [0,4])assert.equal(b.elevations[i].ground.length,0)
 for(const i of [1,7]){
   const f=b.elevations[i]
   assert.equal(f.patches.length,9)
   assert.ok(f.patches.every(a=>a[2]>2.5))
 }
 around([[-658.9,75.3],[-663.637,74.189],[-664.55,66.431],[-667.072,34.911]])
 around([[-658.9,75.3],[-652.732,74.122],[-652.209,66.448],[-655.19,34.084]])
})
