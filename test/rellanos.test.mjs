import test from 'node:test'
import assert from 'node:assert/strict'
import {recipe,skyline,shell,details,STRIDE} from '../src/blocks.js'
import {inlandPlan} from '../src/survey.js'
import {dist,nearRoad,buildingIndex} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {partyWalls} from '../src/partyWalls.js'
import {privatePools} from '../src/privatePools.js'
import {steppedRows,paintPoint} from '../src/painterRows.js'
import {painterGates} from '../src/painterGates.js'
import {apertures,batches,records,surveyLevels,sideCandidates} from '../scripts/rellanos.mjs'
import {raisedWindows,sideTile,sideTrim} from '../src/sideWalls.js'
import {sideWalls} from '../src/rowHomes.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {planSignature} from '../src/roofPlan.js'
import map from '../data/benicassim.json' with {type:'json'}
import info from '../data/rellanos.json' with {type:'json'}
import families from '../data/familias.json' with {type:'json'}

test('Un volumen inferior oculta solo los huecos que realmente tiene delante',()=>{
 const q={base:2,levels:4,w:12,height:12,gap:5,at:(x,z)=>[x,z]}
 const flat={horizon:()=>-Infinity,pool:()=>false}
 const b=apertures(q,4,flat)
 assert.deepEqual(b,{starts:[0,0,0,0],deep:true,free:16})
 const horizon=(x,z)=>z>2?-100:x< -3?2:x<0?5.3:x<3?8.2:17
 const a=apertures(q,4,{...flat,horizon})
 assert.deepEqual(a,{starts:[0,1,2,4],deep:false,free:9})
 assert.equal(apertures(q,4,{...flat,horizon:()=>25}),undefined)
 assert.equal(apertures(q,4,{...flat,pool:()=>true}).deep,false)
 assert.equal(apertures({...q,gap:1.04},4,flat).deep,false)
})

test('Un paño liso y sus jambas se recortan por columna, de cerca y desde el aire',()=>{
 const starts=[0,1,1,3,4],levels=4
 const face={seed:631,levels,reach:.19,module:{bays:5,trim:0,starts},bottom:17}
 const sills=[]
 sideTrim((c,x,y)=>sills.push([x,y]),face,15,12)
 for(const side of [1,-1]){
   const spans=[]
   raisedWindows(null,{...face,side},[0,0],[15,0],14,29,'#fff',(s,a,b,c,d,paint,w,h,v,u)=>{
     spans.push({a,b,w,base:-v-1,u})
     assert.equal(h,5)
     assert.equal((b[0]-a[0])/3,w)
   })
   assert.equal(spans.length,4)
   for(let j=0;j<starts.length;j++){
     const x=side>0?j:4-j
     const span=spans.find(t=>t.u<=x&&t.u+t.w>x)
     assert.equal(span.base,starts[j])
     for(let k=0;k<levels;k++){
       assert.equal(sideTile(face,j,k)!==-1,k>=starts[j])
       assert.equal(sills.slice(1).some(([p,y])=>Math.abs(p-(j-2)*3)<.03&&Math.floor(y/3)===k),k>=starts[j])
     }
   }
 }
})

const survey=surveyLevels(map)
const {buildings,known,fronts:before,refs}=survey
const live=cityBlocks(survey.source).fronts

test('Al calcular la vista de cada ventana se cuenta la altura de los tejados sin modificar la cartografía',()=>{
 // Eran 798 cubiertas deducidas. Las que ya tienen la suya medida salen de aquí.
 // Quedan 275 al medir también la Parreta este (25), Montornés oeste (35), El Refugi (16),
 // el centro de Montornés (30), casas sueltas (11) y cuerpos traseros (5).
 assert.ok(before.roofFamilies.size>=275)
 assert.ok(before.joints.size>=6)
 assert.ok(buildings.some(b=>b.roofRecord))
 assert.ok(!map.buildings.some(b=>b.roofRecord))
 for(const [b,r]of before.roofFamilies){
   const [x,z]=before.joints.get(b)??b.p[0]
   const top=survey.height(x,z)+b.h+r.lift
   assert.ok(survey.horizon(x,z,.1)>=top-.01)
 }
})

test('La selección respeta las medidas, la altura y los acabados originales',()=>{
 assert.equal(info.signature,planSignature(map.buildings))
 const rebuilt=records(map,survey)
 assert.deepEqual(rebuilt,info)
 const homes=new Set(),used=new Set()
 let stepped=0,hidden=0,overhang=0
 const grouped=new Map()
 for(const series of families.pairs)for(const [id]of series)grouped.set(id,series[0][0])
 let paired=0
 for(const [bi,edge,stamp,bays,run]of info.rows){
   const source=buildings[bi]
   const ref=refs.get(source.levels).find(t=>t.bi===bi&&t.edge===edge)
   assert.ok(ref)
   assert.equal(ref.bays,bays)
   for(const [id,i,mark,reach,starts]of run){
     const b=buildings[id],q=sideCandidates(b,id,survey).find(t=>t.i===i)
     assert.ok(!known.has(b)&&!before.has(b)&&q)
     assert.equal(q.levels,source.levels)
     assert.ok(Math.abs(q.height-source.h)<=.59)
     assert.ok(Math.min(ref.width,q.w)>.81*Math.max(ref.width,q.w))
     assert.ok(!used.has(mark));used.add(mark)
     homes.add(id)
     const f=live.get(b)[i]
     assert.equal(f.style,'side')
     assert.equal(f.side,q.sign)
     assert.equal(f.module.entry,-1)
     assert.equal(f.module.gate,-1)
     assert.equal(f.module.bays,bays)
     assert.ok(!f.stores&&f.plate==null)
     if(grouped.has(id)){
       assert.equal(f.tint,before.finishes.get(b).tint)
       paired++
     }
     if(f.module.balcony){assert.ok(!starts&&Math.abs(reach)>60);overhang++}
     if(!starts)continue
     stepped++
     assert.deepEqual(f.module.starts,starts)
     const size=q.w/bays
     for(let j=0;j<bays;j++){
       if(starts[j]===b.levels)hidden++
       for(let k=0;k<b.levels;k++)assert.equal(sideTile(f,j,k)<0,k<starts[j])
       if(starts[j]===b.levels)continue
       const sill=q.base+starts[j]*q.height/q.levels+.634
       for(let d=-.346;d<=.35;d+=.086){
         const x=size*(j+.5+d)-q.w/2
         for(const z of [.206,.702,1.31]){
           assert.ok(survey.horizon(...q.at(x,z),.075)<sill,id+' · '+i+' / '+j)
         }
       }
     }
   }
 }
 assert.ok(homes.size>0&&paired>0&&stepped>0&&hidden>0&&overhang>0)
 // La única hilera retirada es la que tapa el volumen observado vecino.
 assert.equal(live.buried.length,1)
 for(const [b,faces]of before)if(live.has(b)){
   const kept={...faces}
   for(const [other,j]of live.buried)if(other===b)delete kept[j]
   assert.deepEqual(live.get(b),kept)
 }
})

test('Cambiar la referencia o retocar una de las fachadas anula solo la copia afectada',()=>{
 const row=info.rows.find(t=>t[4].length>1&&t[4][0][0]!==t[4][1][0])
 const [[a,j],[b,k]]=row[4]
 const result=new Map();result.finishes=new Map()
 const source=buildings[row[0]],wall=buildings[a],other=buildings[b]
 const faces=known.get(source)
 sideWalls(result,buildings,known,[[row[0],row[1],row[2]+1,row[3],row[4]]])
 assert.equal(result.size,0)
 const confirmed=new Map([[source,faces],[wall,{[j]:{style:'specific'}}]])
 sideWalls(result,buildings,confirmed,[row])
 assert.ok(!result.has(wall)&&result.get(other)[k])
 const stale=new Map();stale.finishes=new Map()
 const data=[...row]
 data[4]=[[a,j,row[4][0][2],19,[999]]]
 sideWalls(stale,buildings,known,[data])
 assert.equal(stale.size,0)
})

test('La alineación en dientes de sierra conserva la calle, la acera y la proporción de las casas',()=>{
 const make=(id,x,z=11,w=5)=>({id,i:2,x,z,w,height:9.7,levels:3,dx:.81,dz:.58643,sign:-1,base:0})
 const road={name:'Carrer',a:[-40,0],b:[200,0],w:4.4,l:240}
 const refs=new Map([[3,[{bi:15,width:5,height:9.7,bays:2,x:0,z:100}]]])
 const test=[make(5,32),make(2,8,11.44,4.52),make(3,16,11.75,5.25),make(1,0),make(4,24,11.36)]
 const other=[make(6,13,-11.2),make(7,8,17),make(8,40,11,7.36),{...make(9,49),height:6.3},make(10,102)]
 const groups=items=>batches(items,{pairs:[]},{refs,roads:()=>[road]}).map(g=>g.map(t=>t.id))
 assert.deepEqual(groups(test),[[1,2,3,4,5]])
 assert.deepEqual(groups([...other,...test].reverse()),[[1,2,3,4,5],[6],[7],[8],[9],[10]])
})

test('Un paño protegido o un tramo de otra anchura no cambia la familia de los vecinos',()=>{
 const rows=new Map(),placed=new Map()
 const seen=new Set()
 for(const [bi,i,,bays,run]of info.rows)for(const [id,j,,,,joint]of run){
   if(joint==null)continue
   const f=live.get(buildings[id])[j]
   if(!rows.has(joint))rows.set(joint,{donor:[bi,i,bays],ids:new Set()})
   const group=rows.get(joint)
   assert.deepEqual(group.donor,[bi,i,bays])
   assert.ok(!group.ids.has(id))
   group.ids.add(id)
   assert.equal(f.module.entry,-1)
   if(!before.finishes.has(buildings[id])){
     if(placed.has(joint))assert.equal(f.module.trim,placed.get(joint))
     placed.set(joint,f.module.trim)
   }
 }
 const list=[...rows.values()].map(q=>[...q.ids].sort((a,b)=>a-b)).filter(t=>t.length>1)
 for(const ids of list)for(const id of ids)seen.add(id)
 assert.ok(list.length>=50&&seen.size>=155)
 assert.ok(list.some(t=>t.join(',')==='2588,2594,2600,2606,2613'))
 assert.ok(list.some(t=>t.includes(2716)&&t.length>=7))
})

test('Las dos hileras de pintores usan una familia por vivienda y una cumbrera para dos polígonos',()=>{
 const homes=live.painters
 assert.equal(homes.size,101)
 const main=[...homes].filter(([,t])=>!t.part)
 assert.equal(main.filter(([,p])=>p.external).length,9)
 assert.equal(main.filter(([,p])=>!p.external).length,16)
 assert.deepEqual(main.filter(([,p])=>p.solar).map(([,p])=>p.id),[7747])
 for(const [b,t]of main){
   const group=[...homes].filter(([,p])=>p.id===t.id).map(([v])=>v)
   assert.ok(t.w>4.9&&t.w<6.2)
   assert.ok(t.depth>.6&&t.depth<1)
   assert.ok(t.frame.d>6&&t.frame.d<8.1)
   assert.equal(b,buildings[t.id])
   const emit=items=>recipe(items,0,0,survey.height,()=>0,live)
   const spec=emit(group)
   const independent=emit([b]).group[0]
   assert.deepEqual(spec.group[0],independent)
   for(const block of spec.group){
     assert.equal(block.base,independent.base)
     assert.equal(block.civic,t.tint)
     assert.ok(!block.fronts)
     if(block.painter.part===1)assert.deepEqual(block.painter.frame,t.frame)
   }
   assert.equal(spec.group.filter(v=>v.painter.frame).length,2)
   const high=independent.base+b.h
   for(const geometry of [skyline(spec).tops,shell(spec).tops]){
     const y=geometry.position.filter((u,i)=>i%3===1)
     assert.ok(geometry.position.every(Number.isFinite)&&geometry.uv.every(Number.isFinite))
     assert.ok(Math.max(...y)>high+1.16&&Math.max(...y)<high+1.29)
   }
   const trim=details(spec)
   assert.equal(trim.length%STRIDE,0)
   assert.ok(trim.every(Number.isFinite))
   assert.ok(trim.length>(t.external?65:12)*STRIDE)
 }
 const replacement=buildings.slice()
 const home=buildings[7747]
 replacement[7747]={...home,h:home.h+.01}
 assert.equal(steppedRows(replacement).size,65)
 assert.equal(steppedRows(buildings,new Map([[home,{1:{house:'measured'}}]])).size,65)
})

test('Los acabados de una hilera no dependen de si se leyó antes el lateral o el testero',()=>{
 const data=info.rows.slice().reverse().map(t=>[...t.slice(0,4),t[4].slice().reverse()])
 const table=Object.assign(new Map(),{finishes:before.finishes})
 sideWalls(table,buildings,known,data,true)
 const families=new Map()
 for(const [,,,,run]of data)for(const [i,j,,,,joint,anchor]of run){
   if(anchor==null)continue
   const b=buildings[i],f=table.get(b)[j],current=live.get(b)[j]
   assert.equal(f.house,current.house)
   assert.equal(f.tint,current.tint)
   assert.equal(f.module.trim,current.module.trim)
   assert.equal(f.module.timber,current.module.timber)
   if(joint==null)continue
   const key=[f.house,f.module.trim,f.module.timber]
   if(families.has(joint))assert.deepEqual(key,families.get(joint))
   families.set(joint,key)
 }
 assert.ok(families.size>=50)
})

test('Los portones y los peldaños de Murillo y Ribera dejan la calzada y las aceras libres',()=>{
 const {rows,obstacles}=painterGates(map),solid=buildingIndex(buildings)
 assert.equal(rows.length,23)
 assert.equal(obstacles.filter(t=>t.stair).length,9)
 const fixed=buildingIndex([...inlandPlan(map).obstacles,...partyWalls(map).obstacles,...privatePools(map).obstacles])
 const roads=map.roads.filter(t=>t.name==='Carrer del Pintor Ribera'||t.name==='Carrer del Pintor Murillo')
 const hit=buildingIndex(obstacles)
 for(const {id,external,drive,parts}of rows){
   assert.ok(drive.flat().every(Number.isFinite))
   const t=live.painters.get(buildings[id])
   const width=dist(drive[0],drive[1])
   assert.ok(width>2.1&&width<3.36)
   if(external)assert.ok(hit(...paintPoint(t,t.w-1.11,4),.15))
   for(const {point,length}of parts)for(let k=0;k<=Math.ceil(length/.082);k++){
     const v=point(Math.min(k*.082,length))
     assert.ok(!solid(...v,.13)&&!fixed(...v,.13),id+' junto a '+v)
     assert.ok(hit(...v,.016))
     const road=nearRoad(roads,...v)
     assert.ok(road.d-laneWidth(road.r)/2>1.33)
   }
 }
})
