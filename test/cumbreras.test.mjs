import test from 'node:test'
import assert from 'node:assert/strict'
import {Surface} from '../src/art.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {elevation,collides} from '../src/geo.js'
import {fittingHeight} from '../src/slopes.js'
import {covering} from '../src/roofs.js'
import {recipe,skyline,shell} from '../src/blocks.js'
import {rowStamp,roofFamilies} from '../src/roofFamilies.js'
import {floorPoint,worldPoint,installSurvey,roofFrame,roofSheet,sampleStep} from '../src/roofPlan.js'
import {evidence,collections,classify} from '../scripts/cumbreras.mjs'
import map from '../data/benicassim.json' with {type:'json'}
import records from '../data/cubiertas.json' with {type:'json'}
import designs from '../data/cumbreras.json' with {type:'json'}

const input={...map,buildings:map.buildings.map(b=>({...b}))}
assert.ok(installSurvey(input.buildings,records))
const {fronts,buildings,surveyed}=cityBlocks(input)
const height=elevation(input)
const surfaceArea=p=>Math.abs(p.reduce((acc,[x,z],i)=>{
 const a=p[(i+1)%p.length]
 return acc+x*a[1]-z*a[0]
},0))/2

test('Una mancha de luz o una sombra aislada no dibujan una cumbrera',()=>{
 const prepare=rgb=>evidence(Array.from({length:144},(_,k)=>{
   const u=(k%12+.5)/12,v=(Math.floor(k/12)+.5)/12
   return [u,v,rgb(u,v)]
 }))
 const tile=prepare((x,z)=>z<.5?0xc68a62:0xa56649)
 assert.equal(tile.clay,1)
 assert.ok(tile.contrast[0]>25&&tile.contrast[1]===0)
 const spot=prepare((x,z)=>x<.25&&z<.5?0xfcb69b:0xc68961)
 assert.deepEqual(spot.contrast,[0,0])
 const patio=prepare((x,z)=>x<.5?0xb7b4af:0xe1dfd7)
 assert.deepEqual(patio.contrast,[0,0])
 assert.equal(patio.pale,1)
 assert.equal(patio.clay,0)
 const homes=[0,1,2,3,4].map(k=>{
   const x=k*7.5
   return {levels:2,h:6.8,p:[[x,0],[x+7.5,0],[x+7.5,9],[x,9]]}
 })
 const run=collections(homes,[[0,tile],[1,tile],[2,patio],[3,patio],[4,prepare(()=>0x264f18)]],
   homes.map(()=>1351),{rows:[],pairs:[],yards:[]})
 assert.deepEqual(run.map(t=>[t[0],t[3].map(q=>q[0])]),[['gable',[0,1]],['terrace',[2,3]]])
})

test('La sombra de un solo tejado gris no se propaga. Las piezas claras y oscuras se apoyan dentro del pretil',()=>{
 const homes=Array.from({length:5},(_,i)=>({levels:3,h:9.7,p:[[0,5*i],[8,5*i],[8,5*i+5],[0,5*i+5]]}))
 const prepare=rgb=>evidence(Array.from({length:160},(_,k)=>{
   const u=(k%16+.5)/16,v=(Math.floor(k/16)+.5)/10
   return [u,v,rgb(u,v)]
 }))
 const flat=prepare(()=>0xccc8c2)
 const ridge=prepare(x=>x<.5?0xb3ada4:0xccc6c0)
 const shadow=prepare(x=>x<.5?0xaca9a4:0xd9d3ca)
 const roof=spots=>collections(homes,spots.map((p,i)=>[i,p]),homes.map(()=>1351),{rows:[],pairs:[],yards:[]})
 assert.equal(roof([ridge,flat,flat,flat,flat])[0][0],'terrace')
 assert.equal(roof(homes.map(()=>ridge))[0][0],'gable')
 assert.equal(roof(homes.map(()=>shadow))[0][0],'terrace')
 for(const [kind,colour] of [0x43494b,0xfefefa].entries()){
   const patch=prepare((u,v)=>Math.hypot(u-.5,v-.5)<.164?colour:0xbdb9b6)
   const [[type,,,group]]=roof(homes.map(()=>patch))
   assert.equal(type,'terrace')
   assert.equal(group.length,homes.length)
   for(const [,,mark] of group)assert.deepEqual(mark,[kind,50,50])
 }
})

test('Un cambio en una medianera o en el recorte aéreo retira la hilera afectada',()=>{
 const row=designs.rows.find(r=>r[0]==='gable'&&r[3].length>2)
 const ids=row[3].map(t=>t[0]),[i]=ids
 assert.equal(rowStamp(ids,buildings),row[2])
 const changed=buildings.slice(),b=buildings[i]
 const plan={rows:[row]},plates=new Map()
 const tryRun=()=>{
   const table=new Map()
   table.covers=new Map()
   table.verandas=new Map()
   roofFamilies({buildings:changed},changed,table,plates,plan)
   return table.roofFamilies.size
 }
 assert.equal(tryRun(),ids.length)
 changed[i]={...b,p:b.p.map((p,j)=>j===2?[p[0]+.1,p[1]]:p)}
 assert.equal(tryRun(),0)
 changed[i]={...b,roofRecord:b.roofRecord+32}
 assert.equal(tryRun(),0)
 changed[i]=b
 plates.set(b,{})
 assert.equal(tryRun(),0)
})

test('Las cubiertas inferidas se apartan de locales, patios, villas y edificios con diseño propio',()=>{
 const original=Object.assign(new Map(fronts),fronts,{roofFamilies:null})
 const expected=designs.rows.flatMap(r=>r[3])
 assert.equal(expected.length,fronts.roofFamilies.size)
 assert.equal(new Set(expected.map(t=>t[0])).size,expected.length)
 for(const [kind,rise,stamp,group] of designs.rows){
   const ids=group.map(t=>t[0])
   assert.equal(rowStamp(ids,buildings),stamp)
   for(const i of ids){
     const b=buildings[i],profile=fronts.roofFamilies.get(b)
     assert.equal(input.buildings[i],b)
     assert.ok(!surveyed.has(b)&&!fronts.verandas.has(b)&&!fronts.covers.has(b))
     assert.ok(!b.holes?.length&&!(b.roofRecord>>>27))
     assert.equal(profile.kind,kind)
     assert.equal(profile.lift,rise/100)
     const [block]=recipe([b],0,0,height,()=>0,fronts).group
     assert.equal(block.p,b.p)
     const measured=Object.values(fronts.elevations.get(b)||{}).find(f=>f.storeys)
     assert.equal(block.h,measured?.storeys[1]??b.h)
     assert.equal(block.levels,measured?.storeys[0]??b.levels)
     // The downhill end can have a lower datum than the entrance.
     // Preserve the original adjustment of the entire street elevation.
     const {profile:applied,...walls}=block
     const [before]=recipe([b],0,0,height,()=>0,original).group
     assert.deepEqual(walls,before)
     assert.equal(applied,profile)
     assert.ok(!block.hotel&&!block.civic&&!block.cover&&!block.overhang)
   }
 }
})

test('Cada faldón reparte la planta una vez y conserva las coordenadas del PNOA y la altura del perfil lejano',()=>{
 const totals={gable:0,hip:0,terrace:0}
 for(const [b,profile] of fronts.roofFamilies){
   totals[profile.kind]++
   const spec=recipe([b],0,0,height,()=>0,fronts)
   const [block]=spec.group
   const frame=roofFrame(b.p),roof=block.base+block.h
   const a=b.roofRecord>>>5&2047,c=b.roofRecord>>>16&2047
   const expected=surfaceArea(b.p)
   for(const far of [false,true]){
     const skin=new Surface()
     covering(skin,block,null,'#ffffff',far)
     let area=0,peak=-Infinity
     for(let j=0;j<skin.p.length;j+=9){
       const face=[j,j+3,j+6].map(k=>skin.p.slice(k,k+3))
       const [p,q,r]=face
       const cross=(q[2]-p[2])*(r[0]-p[0])-(q[0]-p[0])*(r[2]-p[2])
       const m=j*2/3
       assert.ok(face.flat().every(Number.isFinite))
       peak=Math.max(peak,p[1],q[1],r[1])
       if(far){
         // No facade coordinates on the silhouette. Even the vertical
         // ends of a gable must not acquire windows from the shader.
         for(let u=m;u<m+6;u++)assert.equal(skin.uv[u],0)
         if(profile.kind==='terrace'&&Math.max(p[1],q[1],r[1])>roof+.001)continue
         if(Math.abs(cross)<1e-7)continue
       }else{
         if(skin.uv[m]<2)continue
         for(const [i,[x,,z]] of face.entries()){
           const [u,v]=floorPoint(frame,x,z)
           const tx=skin.uv[m+2*i],tz=skin.uv[m+2*i+1]
           if(profile.kind!=='terrace')assert.equal(Math.floor(tx),5)
           assert.ok(Math.abs((tx%1)*roofSheet-a-u/sampleStep)<1e-6)
           assert.ok(Math.abs((tz%1)*roofSheet-c-v/sampleStep)<1e-6)
         }
       }
       assert.ok(cross>0)
       area+=cross*.5
       const x=(p[0]+q[0]+r[0])/3,z=(p[2]+q[2]+r[2])/3
       assert.ok(collides(b.p,x,z,.001))
     }
     assert.ok(Math.abs(expected-area)<.0001)
     const delta=peak-roof-(profile.fitting?fittingHeight[profile.fitting[0]]:profile.lift)
     const trim=profile.fitting?(profile.fitting[0]?.008:.018):.075
     assert.ok(Math.abs(delta)<.001||!far&&Math.abs(delta-trim)<.001)
   }
 }
 assert.ok(totals.gable>0&&totals.hip>0&&totals.terrace>0)
})

test('A pie de calle solo queda una cubierta en las siete casas de Europa, Amèrica y Las Vegas',()=>{
 const scanned=new Set()
 classify(input,records,{rows:[],pairs:[],yards:[]},i=>{scanned.add(i)})
 for(const i of [944,945,959,966,980,981,983]){
   const b=buildings[i],job=recipe([b],0,0,height,()=>0,fronts)
   const [block]=job.group
   assert.equal(scanned.has(i),false)
   assert.equal(fronts.roofFamilies.has(b),false)
   assert.ok(Object.values(block.elevations).some(f=>f.hip||f.pitch))
   assert.equal(block.p,b.p)
   assert.equal(block.profile,undefined)
   // The PNOA base stays level and the signed eaves are visible in
   // both meshes. No other gable can poke up through that roof.
   for(const far of [false,true]){
     const skin=new Surface(),base=block.base+block.h
     covering(skin,block,null,'#ffffff',far)
     for(let k=1;k<skin.p.length;k+=3)assert.ok(Math.abs(skin.p[k]-base)<.0001)
     const parts=far?skyline(job):shell(job)
     const y=Math.max(...Object.values(parts).flatMap(g=>g?[...g.position].filter((v,k)=>k%3===1):[]))
     assert.ok(y>base+.39&&y<base+2.01,i+' · '+(y-base))
   }
 }
 // The low parapets are still useful where only the cornice moves.
 for(const i of [499,512,524,943,21685,22291,22310,22504,22545]){
   const b=buildings[i]
   assert.ok(scanned.has(i),i)
   assert.equal(fronts.roofFamilies.get(b).kind,'terrace')
   assert.equal(recipe([b],0,0,height,()=>0,fronts).group[0].p,b.p)
 }
})

test('El faldón respeta el retranqueo en el borde y deja el patio vecino al descubierto',()=>{
 const p=[[0,0],[11,0],[11,7],[7,7],[7,5.4],[5,5.4],[5,7],[0,7]]
 for(const axis of [0,1])for(const kind of ['hip','gable']){
   const base=3,h=6,profile={kind,axis,lift:1.04}
   const group=[{p,h,base,foot:0,levels:2,roofRecord:268311,profile}]
   const opts={group,seed:66}
   for(const mesh of [shell(opts).tops,skyline(opts).tops]){
     assert.ok(mesh.normal.every(Number.isFinite))
     for(let i=0;i<mesh.position.length;i+=9){
       const v=mesh.position
       const x=(v[i]+v[i+3]+v[i+6])/3,z=(v[i+2]+v[i+5]+v[i+8])/3
       assert.ok(x<=5.001||x>=6.999||z<=5.401)
     }
   }
 }
})

test('Las hileras repiten el tipo y la altura sin mover las viviendas ni las instalaciones fuera de sus muros',()=>{
 const rows=designs.rows.filter(t=>t[3].length>1)
 let repeated=0,marks=0
 for(const [kind,h,,row] of rows){
   repeated+=row.length
   for(const [id,,mark] of row){
     const b=buildings[id],q=fronts.roofFamilies.get(b)
     assert.equal(q.lift,h/100)
     assert.equal(b.levels,buildings[row[0][0]].levels)
     if(!mark)continue
     marks++
     const frame=roofFrame(b.p)
     const [type,ux,uz]=mark
     assert.equal(kind,'terrace')
     assert.ok(type===0||type===1)
     for(const x of [-.88,.88])for(const z of [-.63,.63]){
       const p=worldPoint(frame,frame.w*ux*.01+x,frame.d*uz*.01+z)
       assert.ok(collides(b.p,...p,0))
     }
   }
 }
 // Cada cubierta medida retira la suya de esta lista: D y E se llevan dos
 // hileras; F centro, nueve; F norte, veinticuatro, y F sur, cinco.
 assert.ok(rows.length>=31&&repeated>=109&&marks>=35)
 const profile=i=>fronts.roofFamilies.get(buildings[i])
 const abril=designs.rows.find(r=>r[3][0][0]===19296)
 assert.equal(abril[3].length,17)
 assert.ok(abril[3].every(([i])=>profile(i).fitting?.[0]===0))
 assert.ok([749,752,753,756,757,759].every(i=>profile(i).kind==='gable'&&profile(i).grey))
 assert.ok(!profile(7857)&&!profile(8650)&&!profile(10740)&&!profile(12900))
})
