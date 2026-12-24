import test from 'node:test'
import assert from 'node:assert/strict'
import {balcony,records,samples,match,recess} from '../scripts/balconadas.mjs'
import {highBalconies,towerStamp,bayFrame,returns} from '../src/highBalconies.js'
import {archedOpening} from '../src/coastalEnds.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {apartmentBand} from '../src/promenadeFlats.js'
import {recipe,skyline,shell,details,STRIDE} from '../src/blocks.js'
import {dist,collides,elevation,rect} from '../src/geo.js'
import map from '../data/benicassim.json' with {type:'json'}
import inventory from '../data/balconadas.json' with {type:'json'}

const {buildings,fronts,surveyed}=cityBlocks(map)
const height=elevation(map)
const carried=inventory.rows.flatMap(t=>t[1]),panels=inventory.rows.flatMap(t=>t[2])
const sample=ids=>recipe(ids.map(i=>buildings[i]),0,0,height,()=>0,fronts)
// A measured face with its own terraces replaces the inferred panel.
const replaced=new Set(panels.filter(([id,i])=>fronts.elevations.get(buildings[id])?.[i]?.ownTerraces).map(t=>t[0]))

test('Una pared corta, una esquina o un garaje bajo no sirven de respaldo a las balconadas',()=>{
 const tower={levels:10,h:31.4,p:rect(0,0,9,2)}
 const rear={levels:11,h:34.5,p:rect(0,6,9,10)}
 const find=(b=rear,edge=2,solid=()=>false)=>balcony(0,[tower,b],{[edge]:1},solid)
 const q=find()
 assert.equal(q.i,0)
 assert.deepEqual(q.behind,[1])
 assert.equal(q.depth,148)
 assert.equal(find({...rear,levels:1}),undefined)
 assert.equal(find(rear,3),undefined)
 assert.equal(find(rear,2,x=>x>3),undefined)
 assert.equal(recess([[0,0],[10,0],[10,2],[5,1.12],[0,2]],10,1.24),undefined)
 assert.equal(recess([[0,0],[10,0],[10,2],[1,2]],10,1.24),undefined)
})

test('Un paño solo admite el módulo de un piso de anchura y altura compatibles',()=>{
 const refs=samples(buildings)
 assert.equal(refs.length,6)
 assert.deepEqual(new Set(refs.map(t=>t.band)),new Set([0,3,12,15]))
 const front={w:10.73,step:3.14,space:[15,15]}
 const fit=match(front,refs)
 assert.ok(fit.fit>.97&&fit.bays===2&&fit.band===12)
 assert.equal(match({...front,w:2.99},refs),undefined)
 assert.equal(match({...front,step:3.68},refs),undefined)
})

test('Cada conjunto se reconoce por sus propios volúmenes y pierde el acabado si se altera la planta',()=>{
 assert.deepEqual(records(map),inventory)
 assert.equal(new Set(carried).size,carried.length)
 assert.equal(new Set(panels.map(t=>t[0])).size,panels.length)
 assert.equal(fronts.high.size,carried.length)
 assert.ok(carried.length>=panels.length&&panels.length>70)
 const [[band,ids,parts,signature]]=inventory.rows
 assert.equal(towerStamp(buildings,ids,parts),signature)
 const list=buildings.slice(),id=ids[0]
 list[id]={...list[id],levels:7.5}
 const empty=new Map()
 empty.finishes=new Map()
 const installed=highBalconies({...map,buildings:list},list,empty,{rows:[[band,ids,parts,signature]]})
 assert.equal(installed.size,0)
 for(const i of carried){
   const b=buildings[i]
   assert.ok(!fronts.has(b)&&!surveyed.has(b)&&!fronts.finishes.has(b))
   assert.equal(apartmentBand(...b.p[0]),undefined)
   assert.equal(b,map.buildings[i])
 }
})

test('Cada terraza conserva la planta y la altura del edificio al atravesar un cambio de sector',()=>{
 const refs=samples(buildings)
 for(const [band,ids,parts]of inventory.rows){
   const spec=sample(ids).group
   assert.equal(spec.length,ids.length)
   const byId=new Map(ids.map((id,j)=>[id,spec[j]]))
   for(const block of spec)assert.equal(block.family.band,band)
   for(const [id,index,l,r,d,source,j,count]of parts){
     const b=byId.get(id),actual=buildings[id]
     if(replaced.has(id)){assert.equal(b.balcony,undefined);continue}
     const f=bayFrame(b)
     assert.equal(b.p,actual.p)
     assert.equal(b.h,actual.h)
     assert.equal(b.levels,actual.levels)
     assert.ok(!b.fronts&&!b.hotel&&!b.veranda&&!b.overhang)
     const independent=sample([id]).group[0]
     assert.deepEqual(b,independent)
     const unit=refs.find(t=>t.id===source&&t.j===j)
     assert.ok(unit)
     assert.equal(f.bays,count)
     assert.equal(f.style,band)
     assert.equal(b.balcony.sample,unit.band)
     assert.ok(Math.abs(unit.step-f.step)<=.048)
     assert.ok(Math.min(unit.bay/(f.bay-.16),(f.bay-.16)/unit.bay)>=.81)
     assert.ok(dist(b.p[index],b.p[(index+1)%b.p.length])>l*.01+r*.01)
     assert.equal(f.depth,d*.01)
     for(const u of [f.left,(f.left+f.end)*.5,f.end])for(const v of [.05,f.depth*.5,f.depth]){
       const [x,,z]=f.pt(u,0,v)
       assert.ok(collides(actual.p,x,z,0),id)
     }
   }
 }
})

test('El suelo de cada piso y el vidrio interior se mantienen al pasar de cerca a lejos',()=>{
 // C Voramar mide las terrazas de las torres de Pilar Coloma y de los bloques de la avenida.
 // D norte, las de la torre oliva y las torres a rayas de Boniche.
 // D centro mide las de ocho bloques de la CP 5279.
 // E sur, las de Algímia 33 y la Punta 25.
 // D sur, las de 24 bloques de Terrers, Lluís Vives y Frares.
 // F centro, las de los bloques de Delicias, Fleming, Xert, Ribalta y el Palmeral.
 // F norte, las de las torres y bloques de Palmeral, Sénia, Columbretes y Moncofa.
 // F sur, las de la franja del mar: 4049, 3807, 3681 y 3802.
 assert.deepEqual([...replaced].sort((a,b)=>a-b),[1205,1340,1341,1343,1734,1738,1747,1749,1751,1753,1760,2144,2314,2320,2321,3193,3196,3200,3202,3344,3348,3349,3354,9702,10489,10543,11651,12081,12082,12085,12086,12090,12094,12099,12102,12106,12110,12111,12112,12113,12312,12313,12315,12319,12323,12330,12387,12389,12392,12394,12485,12488,13028,13030,13032,13033,13475,13481,13486,13499,13504,13589,13694,13702,13917,13924,13986,15045,15048,15102,15104,15108,15110,15310,15323,15324,15325,16676,16679,16681,16682,16944,16945,16950,16951,17026,17027,17028,17029,17032,17036,17037,17511,17512,17519,17520,17521,17529,17537,17539,17544,18605,18606,18609,18610,18613,18614,18617,18618,20170,20171,20327,20339])
 for(const [id]of panels.filter(t=>!replaced.has(t[0]))){
   const spec=sample([id]),b=spec.group[0],f=bayFrame(b)
   const far=skyline(spec),near=shell(spec),trim=details(spec)
   assert.ok(near.skin&&near.tops&&!near.town&&!near.shops)
   assert.ok(far.tops)
   const has=(attr,p)=>{
     for(let i=0;i<attr.length;i+=3)if(Math.abs(attr[i]-p[0])<.0005&&Math.abs(attr[i+1]-p[1])<.0005&&Math.abs(attr[i+2]-p[2])<.0005)return true
     return false
   }
   for(const {position,uv,color}of [near.skin,near.tops,far.tops]){
     assert.ok(position.length%9===0)
     assert.equal(position.length,color.length)
     assert.equal(position.length*2,uv.length*3)
     assert.ok(position.every(Number.isFinite)&&color.every(Number.isFinite)&&uv.every(Number.isFinite))
   }
   for(let i=1;i<=b.levels;i++){
     const a=f.pt(f.left,i*f.step,0),z=f.pt(f.end,i*f.step-.164,0)
     for(const m of [near,far]){
       assert.ok(has(m.tops.position,a),id)
       assert.ok(has(m.tops.position,z),id)
     }
   }
   const back=f.pt(f.end,b.h,f.depth)
   assert.ok(has(near.skin.position,back)&&has(far.tops.position,back))
   assert.ok(trim.length>0&&trim.every(Number.isFinite))
   for(let j=0;j<trim.length;j+=STRIDE){
     const x=trim[j+2],z=trim[j+4]
     assert.ok(trim[j+5]>0&&trim[j+6]>0&&trim[j+7]>0)
     assert.ok(collides(b.p,x,z,.002),id)
   }
 }
})

test('La fila verde de Sant Roc dobla las cuatro esquinas y conserva la cota de los forjados en la distancia',()=>{
 const ids=[15690,15692,15693,15694,15695,15696,15697]
 const blocks=sample(ids).group
 assert.equal(new Set(blocks.map(t=>t.base)).size,1)
 assert.equal(blocks.filter(b=>b.endWall?.corner).length,4)
 for(const [j,block] of blocks.entries()){
   assert.equal(block.family.site,'roc')
   assert.equal(block.family.tint,'#a9cba8')
   const spec=sample([ids[j]])
   assert.deepEqual(block,spec.group[0])
   const trim=details(spec)
   assert.ok(trim.length>0&&trim.every(Number.isFinite))
   if(!block.endWall?.corner)continue
   const near=shell(spec).tops.position,far=skyline(spec).tops.position
   const step=block.h/block.levels
   for(const at of [near,far]){
     const levels=new Set()
     for(let i=0;i<at.length;i+=3){
       const x=at[i],z=at[i+2],y=at[i+1]-block.base
       assert.ok(collides(block.p,x,z,.129),ids[j])
       if(Math.abs(y/step-Math.round(y/step))<.001)levels.add(Math.round(y/step))
     }
     for(let k=1;k<=block.levels;k++)assert.ok(levels.has(k))
   }
 }
})

test('Los toldos rayados descienden hasta la cenefa también cuando la pared mira hacia dentro',()=>{
 let shades=0
 for(const id of [15693,15694]){
   const trim=details(sample([id]))
   for(let j=0;j<trim.length;j+=STRIDE){
     if(![0x906f42,0x917452].includes(trim[j+1])||trim[j+6]>.08)continue
     const depth=trim[j+7],pitch=trim[j+9]
     const edge=j+STRIDE
     const dx=trim[edge+2]-trim[j+2],dz=trim[edge+4]-trim[j+4]
     const dy=trim[edge+3]-trim[j+3]
     assert.ok(pitch<0&&dy<0)
     assert.ok(Math.abs(Math.hypot(dx,dz)-depth*.5*Math.cos(pitch))<.035)
     assert.ok(Math.abs(dy-depth*.5*Math.sin(pitch))<trim[edge+6]*.5)
     shades++
   }
 }
 assert.ok(shades>0)
})

test('La clave y el arranque de los arcos dejan el vano libre aunque la calle suba',()=>{
 for(const offset of [0,4.31,-.87,18.75])for(const far of [false,true]){
   const pt=(x,y,v)=>[x,offset+y,71+v]
   const sides=[],soffits=[]
   const draw={quad(a,b,c,d){(a[2]===c[2]?sides:soffits).push([a,b,c,d])}}
   archedOpening(draw,pt,2,6,23,24.75,24.94,far)
   assert.equal(sides.length,far?6:14)
   for(const [a,b,c,d]of sides){
     assert.ok(b[1]>a[1]&&c[1]>d[1])
     assert.equal(b[1],offset+24.94)
     assert.equal(c[1],offset+24.94)
     assert.ok(a[1]>=offset+23)
   }
   assert.equal(sides[sides.length/2][0][1],offset+24.75)
   assert.equal(soffits.length,far?0:sides.length)
 }
})

test('En les Barraques se repiten los extremos curvos y los arcos sobre las dos galerías laterales',()=>{
 for(const group of [[15721,15722,15724,15725,15735],[15728,15729,15734,15732,15733]]){
   const blocks=sample(group).group
   assert.equal(new Set(blocks.map(t=>t.base)).size,1)
   assert.ok(blocks.every(b=>b.family.site==='barraques'&&b.family.tint==='#d8cbb4'))
   assert.equal(blocks.filter(b=>b.endWall?.corner).length,2)
   const main=blocks[1]
   assert.equal(main.endWall.returns.length,2)
   const spec=sample([group[1]]),far=skyline(spec),near=shell(spec)
   assert.ok(details(spec).every(Number.isFinite))
   for(const i of main.endWall.returns){
     const wing=returns(main,i)
     const {left,end,bay,step,depth,pt}=bayFrame(wing)
     for(const u of [left,end])for(const v of [0,depth/2,depth]){
       const [x,,z]=pt(u,0,v)
       assert.ok(collides(main.p,x,z,.001))
     }
     const w=bay-.16,y=main.h-step
     for(const m of [near,far]){
       for(const x of [left+w/2,end-w/2]){
         const head=pt(x,main.h-.319)
         assert.ok(head.every(Number.isFinite))
         let peak=0
         const points=m.tops.position
         for(let j=0;j<points.length;j+=3){
           if(Math.hypot(points[j]-head[0],points[j+2]-head[2])<.001&&points[j+1]>y+main.base+1.769&&Math.abs(points[j+1]-head[1])<.002)peak++
         }
         assert.ok(peak)
       }
     }
   }
 }
})

test('Los conjuntos de planta repetida conservan su familia de cerramientos y el ritmo de ventanas de cada ala',()=>{
 const rows=inventory.rows
 const pairings=rows.map(([band,ids,panels])=>{
   const high=Math.max(...ids.map(i=>buildings[i].levels))
   const outer=([id,i])=>[buildings[id].p[i],buildings[id].p[(i+1)%buildings[id].p.length]]
   const [a,b]=panels.map(outer).sort((a,b)=>dist(...b)-dist(...a))[0]
   const w=dist(a,b),x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
   const plan=ids.flatMap(i=>buildings[i].p)
   const range=values=>{
     const l=Math.min(...values),r=Math.max(...values)
     return [(r+l)/2,r-l]
   }
   const [u,length]=range(plan.map(([a,b])=>a*x+b*z))
   const [v,depth]=range(plan.map(([a,b])=>b*x-a*z))
   const area=ids.reduce((sum,id)=>{
     const p=buildings[id].p
     return sum+p.reduce((s,[x,z],i)=>{
       const [a,b]=p[(i+1)%p.length]
       return s+x*b-z*a
     },0)/2
   },0)
   return {band,high,x,z,length,depth,area,p:[u*x-v*z,u*z+v*x]}
 })
 const fit=(a,b)=>Math.max(a,b)/Math.min(a,b)
 const paired=new Set()
 for(const [i,t]of pairings.entries())for(let j=i+1;j<pairings.length;j++){
   const q=pairings[j]
   if(t.high!==q.high||dist(t.p,q.p)>185||Math.abs(t.x*q.x+t.z*q.z)<.945||
     fit(t.length,q.length)>1.17||fit(t.depth,q.depth)>1.17||fit(t.area,q.area)>1.19)continue
   paired.add(i);paired.add(j)
   assert.equal(t.band,q.band,i+' / '+j)
 }
 assert.ok(paired.size>=12)
})
