import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {centreFinish} from '../src/centreFinish.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {edgeMark,residentialFronts,homeTile} from '../src/rowHomes.js'
import {rowGardens} from '../src/rowGardens.js'
import {collections,serial,neighbours} from '../scripts/familias.mjs'
import {elevation,buildingIndex,nearRoad,dist} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {poolIndex} from '../src/pools.js'
import {recipe,details,STRIDE,shell,skyline} from '../src/blocks.js'
import survey from '../data/cubiertas.json' with {type:'json'}
import map from '../data/benicassim.json' with {type:'json'}

const {series,plans}=collections(map,survey)
const {fronts,surveyed,buildings,labels}=cityBlocks(map)
const height=elevation(map)
const ratio=(a,b)=>Math.min(a,b)/Math.max(a,b)
const addressed=series.flatMap(t=>t.row)
const measured=(b,i=0)=>recipe([b],i,-i,height,()=>0,fronts)
const checked=plans.rows.filter(r=>r[5])

test('Las familias se regeneran sin perder viviendas al cambiar de sector o de calle',()=>{
 assert.equal(serial(plans),read('data/familias.json','utf8'),'Ejecuta npm run familias')
 assert.equal(new Set(addressed.map(t=>t.bi)).size,addressed.length)
 assert.ok(addressed.length>=1900)
 assert.ok(new Set(addressed.map(t=>t.road.name)).size>=315)
 assert.ok(checked.length>=12)
 assert.equal(labels.length,78)
 for(const {ref,row} of series){
   for(const q of row){
     const f=fronts.get(buildings[q.bi])[q.edge]
     assert.ok(f.module)
     assert.equal(f.module.bays,ref.bays)
     assert.equal(f.house,ref.house)
     assert.equal(f.module.paired,row.length>1)
     assert.equal(q.levels,buildings[ref.bi].levels)
     assert.ok(ratio(ref.width,q.w)>.81&&q.w/ref.bays>=2.21&&q.w/ref.bays<4.77)
     assert.ok(row.length===1||row.some(n=>n!==q&&neighbours(n,q)))
     assert.ok(f.reach<=q.d-q.road.w*.5-.32)
     assert.ok(!f.stores&&!f.upper&&f.plate==null)
   }
 }
})
test('Se conservan los comercios, los lugares singulares, las placas y la hilera de Ferrocarril',()=>{
 for(const [b,r] of surveyed)for(const [i,t] of Object.entries(r)){
   if(t.stores||t.house||t.plate!=null||t.style==='school'||t.upper!=null||t.tint)
     assert.equal(fronts.get(b)[i],t)
 }
 const [bi,i,mark,bays,row]=checked[0]
 const b=buildings[row[0][0]]
 for(const rows of [[[bi,i,mark+1,bays,row]],[[bi,i,mark,bays,[[row[0][0],row[0][1],0,-102]]]]]){
   assert.equal(residentialFronts(buildings,surveyed,{rows,pairs:[]}).get(b),surveyed.get(b))
 }
 const homes=addressed.map(q=>buildings[q.bi])
 assert.ok(homes.every(b=>!fronts.finishes.has(b)))
 assert.ok(homes.every(b=>!b.arcade&&!b.holes?.length))
})
test('La disposición se refleja por parejas, las persianas varían y se evitan las piscinas',()=>{
 const pool=poolIndex(map),ids=new Set()
 let closed=0,mirrors=0
 for(const [bi,i,mark,bays,run,site] of plans.rows){
   const choices=[]
   for(const [k,[index,j,stamp,gap,blocked=0]] of run.entries()){
     const b=buildings[index],t=fronts.get(b)[j],m=t.module
     const {entry,gate}=m
     assert.equal(stamp,edgeMark(b,j))
     if(entry<0)closed++
     if(blocked){
       assert.equal(gate,-1)
       if(blocked===3)assert.equal(entry,-1)
       if(entry===0)assert.equal(blocked&1,0)
       if(entry===bays-1)assert.equal(blocked&2,0)
     }
     if(entry>=0&&run.length>1&&!blocked){
       assert.equal(entry,k%2?0:bays-1)
       mirrors++
     }
     if(site)ids.add(site)
     choices.push([homeTile(t,0),homeTile(t,1,1)].join('/'))
     if(site==='ochre'){
       assert.equal(entry,-1)
       assert.equal(gate,-1)
     }
   }
   if(site==='colom'||site==='comin')assert.ok(new Set(choices).size>1)
 }
 assert.ok(mirrors>150&&closed>10)
 assert.ok(ids.has('ochre')&&ids.has('colom')&&ids.has('comin'))
 for(const {bi,edge,x,z,d,w,dx,dz,side,nx,nz,road} of addressed){
   const {entry,bays}=fronts.get(buildings[bi])[edge].module
   if(entry<0)continue
   const u=side*w*((entry+.5)/bays-.5)
   for(let v=.28;v<d-road.w*.5;v+=.62)assert.ok(!pool(x+dx*u+nx*v,z+dz*u+nz*v,1.08))
 }
})
test('Los conjuntos interiores solo heredan el acabado, también a distancia',()=>{
 assert.ok(plans.pairs.length>=215&&fronts.finishes.size>=660)
 assert.equal(fronts.finishes.size,plans.pairs.flat().length)
 for(const group of plans.pairs){
   const exemplar=fronts.finishes.get(buildings[group[0][0]])
   for(const [i] of group){
     assert.ok(!surveyed.has(buildings[i]))
     assert.equal(fronts.finishes.get(buildings[i]),exemplar)
     assert.equal(measured(buildings[i]).group[0].family,exemplar)
   }
 }
 const b=buildings[plans.pairs[0][0][0]],spec=measured(b)
 assert.deepEqual(shell(spec).skin.color.slice(0,3),skyline(spec).tops.color.slice(0,3))
 assert.deepEqual(skyline(spec).tops.color.slice(0,3),skyline(measured(b,3)).tops.color.slice(0,3))
})
test('La primera fila mantiene el color y el mismo número de plantas cerca y lejos',()=>{
 for(const [, , ,bays,run] of checked){
   for(const [i,j] of run){
     const b=buildings[i],spec=measured(b),outer=skyline(spec).tops,near=shell(spec)
     assert.ok(near.town)
     assert.equal(outer.position.length,skyline(recipe([b],0,0,height,()=>0)).tops.position.length)
     const uv=outer.uv.slice(j*12,j*12+12)
     assert.equal(uv[4],bays)
     assert.equal(uv[3],b.levels)
     assert.ok(uv[1]<0)
     assert.ok(near.town.uv.every(u=>u>=0&&u<=1))
   }
 }
 const sample=addressed.map(q=>buildings[q.bi])
 const blocks=recipe(sample,0,0,height,()=>0,fronts)
 const data=details(blocks)
 assert.ok(data.every(Number.isFinite))
 for(let i=0;i<data.length;i+=STRIDE)assert.ok(data[i+5]>0&&data[i+6]>0&&data[i+7]>0)
 for(const b of blocks.group)for(const t of Object.values(b.fronts)){
   if(!t.module)continue
   const first=t.bottom+(t.lintel-t.bottom)/t.levels
   assert.ok(first-Math.max(...(t.sills||[t.bottom]))>2.549)
 }
})
test('La silueta lejana respeta cada planta de los bajos, los patios y las torres',()=>{
 const shapes=[]
 for(const levels of [1,2,3,7,18]){
   const p=[[1,4],[12,4],[12,16],[1,16]],holes=[[[5,7],[5,11],[9,11],[9,7]]]
   const b={p,h:levels*3.1+.4,levels,holes}
   const data=skyline(recipe([b],0,0,()=>27,()=>0)).tops
   for(let j=0;j<8;j++){
     const v=data.uv.slice(j*12,j*12+12)
     assert.equal(v[3],levels)
     assert.ok(v[1]<0&&v[1]>-1)
     assert.ok(Math.abs(v[1]+3*levels/b.h)<.00001)
   }
   shapes.push(data.position.length)
 }
 assert.equal(new Set(shapes).size,1)
 for(const i of [19679,18914,19766,19890,20504,buildings.findIndex(b=>b.id==='kilkenny-centro-de-ingles')]){
   const b=buildings[i],spec=measured(b),block=spec.group[0]
   assert.equal(block.hotel,centreFinish(b))
   assert.ok(block.hotel)
   const far=skyline(spec).tops
   for(const [j,face] of Object.entries(block.fronts)){
     const uv=far.uv.slice(j*12,j*12+12)
     assert.equal(uv[3],b.levels)
     assert.equal(uv[4],face.bays)
     assert.ok(uv[1]<0)
   }
 }
})
test('Las piezas de una misma finca en Estatut comparten acabado a los dos lados de la esquina',()=>{
 for(const group of [[19706,19695,19696,19697,19692],[19675,19679],[18911,18913,18914,18917]]){
   const finish=centreFinish(buildings[group[0]])
   assert.ok(finish)
   for(const i of group){
     assert.equal(centreFinish(buildings[i]),finish)
     const spec=measured(buildings[i])
     assert.equal(spec.group[0].hotel,finish)
     for(const face of Object.values(spec.group[0].fronts||{}))assert.equal(face.tint,finish.body)
   }
 }
})
test('Los muros de los jardines dejan paso en la acera y no atraviesan viviendas ni piscinas',()=>{
 const fences=[],gardens=rowGardens(map,fences)
 const pool=poolIndex(map),solid=buildingIndex(map.buildings),hit=buildingIndex(fences)
 assert.equal(fences.length,69)
 assert.equal(gardens.plots.length,fences.length)
 for(const t of gardens.plots){
   assert.ok(hit(t.x,t.z,.01))
   assert.ok(!hit(...t.point(0,.965),.456))
   for(let i=0;i<=10;i++){
     const a=t.point(t.w*(i*.1-.5),0)
     const {r,d}=nearRoad(map.roads,...a,q=>!q.walk)
     assert.ok(d-laneWidth(r)*.5>1.28)
     assert.ok(!pool(...a,.26)&&!solid(...a,.234))
     assert.ok(dist(a,t.left)<=t.w+.001)
   }
 }
})
