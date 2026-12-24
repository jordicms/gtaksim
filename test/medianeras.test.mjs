import test from 'node:test'
import assert from 'node:assert/strict'
import {partyLines,partition,material,surveys,wallPieces} from '../scripts/medianeras.mjs'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {partyWalls,dividers} from '../src/partyWalls.js'
import {gardenDivider} from '../src/dividerView.js'
import {gardenKey} from '../src/outdoorFloors.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe} from '../src/blocks.js'
import {installSurvey} from '../src/roofPlan.js'
import {rocFront} from '../src/rocGardens.js'
import {gardenScreen} from '../src/patioView.js'
import records from '../data/cubiertas.json' with {type:'json'}
import {elevation,rect,dist,collides,buildingIndex,segment,nearRoad} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation,yaw} from '../src/sim.js'
import {jump,trips} from '../src/trips.js'
import {poolOutline} from '../src/pools.js'
import {privatePools} from '../src/privatePools.js'
import {survey,inlandPlan} from '../src/survey.js'
import {storefrontView} from '../src/shopPaths.js'
import {localIndex} from '../scripts/retranqueos.mjs'
import map from '../data/benicassim.json' with {type:'json'}
import inventory from '../data/medianeras.json' with {type:'json'}
import land from '../data/plots.json' with {type:'json'}


// Search from the actual arrival point and ask the same door selection
// code as a tap or E. Checking the endpoints alone misses a blocked gate.
function streetExit(s,step=.39,limit=8500){
 const origin=s.foot.slice(),car=s.car,seen=new Set(),fringe=[]
 const add=(i,j,cost)=>{
   const key=i*1e5+j
   if(seen.has(key))return
   seen.add(key)
   const p=[origin[0]+step*i,origin[1]+step*j]
   if((i||j)&&!s.walkable(p,Math.hypot(.32,step/2)))return
   const gap=dist(p,car)
   const score=gap+cost*.42
   let lo=0,hi=fringe.length
   while(lo<hi){
     const m=(lo+hi)>>1
     if(fringe[m].score<score)hi=m
     else lo=m+1
   }
   fringe.splice(lo,0,{i,j,p,gap,cost,score})
 }
 add(0,0,0)
 while(fringe.length&&seen.size<limit){
   const {i,j,p,cost,gap}=fringe.pop()
   s.foot=p
   if(gap<4.2&&s.rides().some(v=>v.target===s))return true
   for(const [a,b]of [[1,0],[0,1],[-1,0],[0,-1]])add(i+a,j+b,cost+step)
 }
 return false
}
function nearFence(wall,t){
 if(!t.walk||!t.point)return false
 const steps=Math.ceil(dist(t.point,t.walk))
 for(let i=0;i<=steps;i++){
   const p=t.walk.map((v,k)=>v+(t.point[k]-v)*i/Math.max(1,steps))
   if(wall(...p,4.35))return true
 }
 return false
}

test('Se puede volver andando al coche desde las paradas próximas a un lindero o el borde de una piscina',()=>{
 const walls=buildingIndex(partyWalls(map).obstacles),basins=buildingIndex(privatePools(map).obstacles)
 const s=simulation({...map,street:survey(map)})
 const near=trips.filter(t=>nearFence(walls,t)||nearFence(basins,t))
 assert.ok(near.length>=28)
 for(const t of near){
   jump(s,t)
   assert.ok(streetExit(s),t.id)
 }
})

const west=[[-5,-5],[5,-5],[5,-1],[5,3],[5,5],[-5,5]]
const east=[[5,-5],[15,-5],[15,5],[5,5],[5,3],[5,-1]]
function pair(a,b){
 return {yards:[['patio',a],['lawn',b]],pools:[],buildings:[]}
}

test('Los vecinos comparten un solo lindero aunque el plano invierta un contorno o repita una parcela',()=>{
 for(const b of [east,east.slice().reverse()]){
   const city=pair(west,b)
   const lines=partyLines(city,[west,b,b])
   assert.equal(lines.length,1)
   assert.deepEqual(lines[0].a,[5,-5])
   assert.deepEqual(lines[0].b,[5,5])
 }
 for(const b of [west.slice().reverse(),rect(10,10,10,10),rect(11,0,10,10)]){
   assert.deepEqual(partyLines(pair(west,b),[west,b]),[])
 }
 const city=pair(west,east)
 city.yards.pop()
 assert.deepEqual(partyLines(city,[west,east]),[])
 city.buildings.push({p:rect(10,0,7,6)})
 assert.equal(partyLines(city,[west,east]).length,1)
})

test('Un acceso protegido corta el tabique y un cambio en el plano lo invalida',()=>{
 const city=pair(west,east)
 const lines=partyLines(city,[west,east])
 const blocked=(x,z)=>Math.abs(z)<1.02
 const rows=partition(lines,{existing:new Map(),blocked,height:()=>5},()=>0x46953d)
 assert.equal(rows.length,2)
 const info={signature:gardenKey(city),rows}
 const {runs,obstacles}=dividers(city,info)
 assert.equal(runs.length,2)
 const hit=buildingIndex(obstacles)
 assert.ok(!hit(5,0,.91)&&hit(5,3,.18)&&hit(5,-3,.18))
 assert.ok(runs.every(t=>t.kind==='hedge'))
 assert.equal(dividers(pair(west,rect(11,0,10,10)),info).runs.length,0)
 assert.deepEqual(partition(lines,{existing:new Map(),blocked,height:(x,z)=>z},()=>0xffffff),[])
})

test('Un árbol aislado no convierte todo el muro en seto y se conserva la carpintería vecina',()=>{
 const sheet=(c,n)=>Array.from({length:n},()=>[c,c,c,c,c])
 const white=sheet(0xcccbc3,12),green=sheet(0x488735,2)
 assert.equal(material(white),'white')
 assert.equal(material(white.concat(green)),'white')
 assert.equal(material(white,'slats'),'slats')
 assert.equal(material(sheet(0xc7865f,9)),'clay')
 assert.equal(material(white.concat(sheet(0x488735,14))),'hedge')
})

test('Los tramos se pueden volver a deducir de los dos vecinos sin la ortofoto ni las decisiones de acabado',()=>{
 const candidate=partyLines(map,land)
 const pieces=partition(candidate,surveys(map),()=>0)
 const strip=a=>a.map(t=>t.slice(0,5))
 assert.deepEqual(strip(pieces),strip(inventory.rows))
 const runs=partyWalls(map).runs
 assert.equal(runs.length,inventory.rows.length)
 const bySite=new Map(candidate.map(t=>[[t.yard,t.first,t.last].join(':'),t]))
 const grid=localIndex()
 for(const q of runs){
   const {yard,i,j,length,point}=q
   const ref=bySite.get([yard,i,j].join(':'))
   assert.ok(ref)
   const line=[point(0),point(length)]
   for(const a of line){
     assert.ok(segment(...a,ref.a,ref.b).d<.001)
     assert.ok(collides(land[ref.other],...a,.14))
   }
   const mid=point(length/2)
   for(const old of grid.at(...mid)){
     const [a,b]=old
     const m=segment(...mid,a,b)
     if(m.d>.071||m.t<.01||m.t>.99)continue
     const turn=Math.abs((b[0]-a[0])*Math.sin(q.yaw)+(b[1]-a[1])*Math.cos(q.yaw))
     assert.ok(turn/dist(a,b)>.008,'El lindero solo debe tener un muro')
   }
   grid.register(line,line,.28)
 }
})

test('Los muros respetan los vasos de piscina, las viviendas, el mobiliario y los itinerarios entre destinos',()=>{
 const {runs,obstacles}=partyWalls(map),wall=buildingIndex(obstacles)
 const gardens=privatePools(map)
 const fixture=buildingIndex([...inlandPlan(map).obstacles,...gardens.obstacles])
 const water=buildingIndex(gardens.aros.map(p=>({p:gardens.edges.get(p)?.outer??poolOutline(p)?.rim??p})))
 const solid=buildingIndex(map.buildings)
 for(const {point,length}of runs)for(let i=0;i<length+.29;i+=.29){
   const p=point(Math.min(length,i))
   assert.ok(!solid(...p,.227))
   assert.ok(!fixture(...p,.292))
   assert.ok(!water(...p,.229))
   assert.ok(!storefrontView(...p,1.05))
 }
 for(const t of trips){
   if(t.walk)assert.ok(!wall(...t.walk,.51),t.id)
   if(t.point)assert.ok(!wall(...t.point,1.97),t.id)
 }
})

test('Las separaciones siguen la pendiente y conservan la forma en la malla lejana',()=>{
 const {runs}=partyWalls(map),{height}=inlandPlan(map)
 let bars=0,bushes=0
 const check=(c,...dimensions)=>{
   assert.ok(c&&dimensions.every(Number.isFinite))
   assert.ok(dimensions.slice(3,6).every(t=>t>0))
 }
 const near={block:check,add:(shape,...args)=>{assert.ok(shape);check(...args);bushes++}}
 const b={block:(...args)=>{check(...args);bars++}}
 for(const q of runs){
   const n=wallPieces(q,height),before=bars
   assert.ok(n>0&&n<=Math.ceil(q.length/4.61))
   assert.equal(q.pieces,n)
   for(let j=0;j<n;j++)gardenDivider(q,j,n,q.length/n,b,near,height,{Seto:{}})
   assert.ok(bars-before>=2*n)
 }
 assert.ok(bushes>0)
})

test('Queda libre el trayecto entre cada portón y su porche, también en las esquinas',()=>{
 const {setbacks}=inlandPlan(map)
 const walls=buildingIndex(partyWalls(map).obstacles)
 // Las 1.020 fincas de familias incluyen las ya levantadas a mano.
 // Una sin portón puede faltar en setbacks.measured. Verificar por
 // finca y por paso impide contar dos veces el mismo patio.
 const measured=lotPlan(map).rows.filter(r=>r.yard!=null)
 const homes=[...setbacks.plots.map(r=>r.index),...measured.map(r=>r.yard)]
 assert.equal(new Set(homes).size,homes.length)
 assert.equal(homes.length,1020)
 for(const row of measured)for(const e of row.entries||[]){
   const length=e.pad?.[0]??e.basement?.[0]??1.4
   for(let d=-1;d<length-.31;d+=.22){
     assert.ok(!walls(...row.point(e.u,d),.46),row.id+' · '+d)
   }
 }
 for(const t of setbacks.plots){
   for(let d=-1;d<t.depth-.31;d+=.22){
     assert.ok(!walls(...t.point(t.gate,-d),.46),t.index+' · '+d)
   }
 }
})

test('Sant Roc conserva el margen de la calle y hay paso hasta los cinco porches junto a las piscinas',()=>{
 const {frames,obstacles}=partyWalls(map),deck=privatePools(map)
 const walls=buildingIndex(obstacles)
 const water=buildingIndex(deck.aros.map(p=>({p:deck.edges.get(p)?.outer??p})))
 const roads=map.roads.filter(t=>t.id===24884197)
 assert.equal(frames.length,5)
 const s=simulation({...map,street:survey(map)})
 s.free()
 jump(s,trips.find(t=>t.id==='las-piscinas-de-sant-roc'))
 for(const {yard,walk,road,parts}of frames){
   for(const {w,at}of parts)for(let k=0;k<=Math.ceil(w/.043);k++){
     const v=at(Math.min(w,k*.043))
     assert.ok(collides(map.yards[yard][1],...v,.018),yard)
     const lane=nearRoad(roads,...v)
     assert.ok(lane.d-laneWidth(lane.r)/2>1.4)
     assert.ok(!water(...v,.168),yard)
     assert.ok(walls(...v,.031))
   }
   const path=[road,...walk]
   for(let j=1;j<path.length;j++){
     const a=path[j-1],b=path[j],n=Math.ceil(dist(a,b)/.135)
     for(let k=0;k<=n;k++){
       const p=a.map((v,i)=>v+(b[i]-v)*k/n)
       assert.ok(!water(...p,.432)&&!walls(...p,.432)&&s.walkable(p,.406),yard+' · '+p)
     }
   }
   s.foot=road
   s.angle=yaw(road,walk[0])
   for(let i=0;i<38;i++)s.tick(1/60,{up:true,run:true})
   assert.ok(dist(s.foot,road)>3.2)
 }
})

test('Cada pareja de Sant Roc dibuja un único caballete, con la misma cota aunque cruce un sector',()=>{
 const city={...map,buildings:map.buildings.map(b=>({...b}))}
 assert.ok(installSurvey(city.buildings,records))
 const {buildings,fronts}=cityBlocks(city)
 const height=elevation(city)
 // Los alzados observados del lote A fijan además su propia cota.
 const aligned=b=>Object.values(fronts.elevations.get(b)||{}).some(t=>t.align)
 assert.equal([...fronts.joints.keys()].filter(b=>!aligned(b)).length,6)
 for(const pair of [[15771,15768],[15767,15765],[15763,15761]]){
   const [l,r]=pair.map(i=>{
     const block=recipe([buildings[i]],0,0,height,()=>0,fronts).group[0]
     const {p,profile,base,h}=block
     const {joint,lift}=profile
     assert.ok(Number.isInteger(joint)&&profile.kind==='gable')
     return {line:[p[joint],p[(joint+1)%p.length]],crest:base+h+lift,base}
   })
   assert.deepEqual(l.line,r.line.reverse())
   assert.equal(l.crest,r.crest)
   assert.equal(l.base,r.base)
 }
})

test('El ladrillo de las lamas llega al suelo y las celosías dejan tres huecos abiertos en cada pieza',()=>{
 const {frames,lot,obstacles}=partyWalls(map)
 const height=elevation(map)
 assert.equal(obstacles.filter(t=>t.shade).length,4)
 assert.equal(obstacles.filter(t=>t.oldCourt).length,3)
 assert.equal(lot.segments.length,3)
 const grid=gardenScreen('sant-roc')
 assert.equal(grid.parameters.shapes.holes.length,3)
 let panels=0,base=0
 const brick={at:({p,y0})=>(x,z,y,w,h,d)=>{
   assert.equal(y0,height(p[0],p[1]))
   assert.ok(y-h/2<0&&y+h/2>.77&&w>0&&d>0)
   if(w>1)base++
 }}
 const trim={block(){},add(shape){if(shape===grid)panels++}}
 const count=frames.map(frame=>{
   const start=panels
   rocFront(frame,trim,trim,{Seto:{}},height,brick)
   return panels-start
 })
 assert.deepEqual(count,[0,0,23,24,23])
 assert.equal(base,3)
})
