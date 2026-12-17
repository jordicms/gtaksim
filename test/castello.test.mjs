import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,move,dist,segment,yaw,collides} from '../src/geo.js'
import {castelloPlan,playPads,waterFeature} from '../src/castello.js'
import {trips,walkingPlace,jump} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {recipe,details,STRIDE} from '../src/blocks.js'
import {tables} from '../src/shopStands.js'
import {footprint} from '../src/ratlla.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map)
const {castello,obstacles,height}=map.street
const {axis,fixtures,parking}=castello
const solids=obstacles.filter(b=>b.castello)
const summary=type=>fixtures.filter(o=>o.type===type)
const near=id=>catalog.find(t=>t.id===id)
const journey=id=>trips.find(t=>t.id===id)
const area=buildingIndex([...map.buildings,...tables(map,catalog)])
const blocks=buildingIndex(solids)

function pass(a,b,r,step=.15){
 const d=dist(a,b),n=Math.ceil(d/step)
 for(let j=0;j<=n;j++){
   const p=move(a,yaw(a,b),j*d/n)
   assert.ok(s.safe(p,r),p.join(','))
 }
 return n+1
}
test('Cuatrocientos metros de avenida mantienen ambos carriles libres, con coches fuera de los pasos',()=>{
 assert.equal(castelloPlan({roads:[]}),null)
 assert.ok(parking.length>=8)
 let length=0
 for(let i=1;i<axis.length;i++){
   const a=axis[i-1],b=axis[i],r=yaw(a,b)
   length+=dist(a,b)
   for(const k of [-1,0,1])pass(move(a,r,0,k*1.49),move(b,r,0,k*1.49),1.32)
 }
 assert.equal(length.toFixed(2),'400.07')
 for(const car of parking){
   assert.ok(map.street.parked.includes(car))
   assert.ok(map.crossings.every(c=>dist(c,car.p)>4.35))
   assert.ok(blocks(...car.p,.05))
 }
 const ways=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-876&&x>-1126&&z>0&&z<920))
 for(const o of solids){
   for(const v of o.p){
     assert.ok(!area(...v,.08),o.castello+' '+v)
     for(const r of ways)for(let i=1;i<r.p.length;i++)assert.ok(segment(...v,r.p[i-1],r.p[i]).d>r.w/2+.065,r.name+' '+o.castello+' '+v)
   }
 }
})
test('El jardín del 19 deja paso entre la verja y las dos hojas abiertas',()=>{
 const door=near('kids-us')
 assert.equal(summary('grille').length,2)
 assert.equal(summary('gate').length,2)
 assert.equal(summary('bed').length,2)
 for(const {p} of [...summary('grille'),...summary('gate'),...summary('bed')])assert.ok(blocks(...p,.12))
 const {walk,p}=door
 pass(walk,move(p,yaw(p,walk),.81),.41)
})
test('Les Corts conserva la huella de la fuente y el barco, los dos juegos y el acceso a pie',()=>{
 assert.deepEqual(solids.find(t=>t.castello==='fountain').p,waterFeature)
 for(const [i,type] of ['ship','swing'].entries()){
   const [f]=summary(type)
   const box=footprint([...f.p,f.a],f.w,f.d)
   for(const p of box)assert.ok(collides(playPads[i],...p,0))
 }
 assert.ok(summary('pergola').length===2&&summary('bench').length>=20&&summary('tree').length>=60)
 for(const t of ['corts','avenida-castello']){
   const view=journey(t)
   jump(s,view)
   assert.equal(walkingPlace(s.foot),view.name)
   assert.ok(s.safe(s.foot,.66))
 }
 // Continuous routes through the play area and the zebra on Estadi,
 // along the shaded aisle and behind the benches on the shopping side.
 const paths=[
   [journey('corts').walk,[-1006.28,386.07],[-1000.26,386.11],[-995.88,385.91],[-986.42,385.83],near('templat').walk],
   [near('templat').walk,[-982.51,389.35],[-981.75,401.05],[-975,401.4],[-964.77,400.45],[-962.7,404.7],near('centre-de-salut').walk,[-964.3,415.94]],
   [near('templat').walk,[-977.99,376.39],[-938.45,373.43],[-916.76,368.99],[-916.91,351.51]],
   [journey('avenida-castello').walk,[-1004.1,319.77],[-1001.8,311.52],[-1002.77,302.57],[-1011.1,301.9],[-1018.01,301.42],...['abella','antonio-mata','portal-castello-62','telepizza'].map(id=>near(id).walk)]
 ]
 let samples=0
 for(const path of paths)for(let i=1;i<path.length;i++)samples+=pass(path[i-1],path[i],.44,.095)
 assert.ok(samples>1800)
})
test('Las naves mantienen su planta, los rótulos en altura y los acabados de los dos edificios públicos',()=>{
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 for(const id of ['caravanas-tauro','carpinteria-lopez','cooperativa-san-antonio','heliodoro','sport-salut','centre-de-salut','templat']){
   const {wall:[i,j]}=near(id),b=buildings[i],civic=id==='templat'||id==='centre-de-salut'
   const spec=recipe([b],0,0,height,s.edge,fronts),[block]=spec.group
   assert.equal(block.p,b.p)
   // Plain cladding now continues round the service elevations.
   const industrial=i>=16879&&i<=16886
   if(industrial)assert.equal(block.civic,block.hotel.body)
   else assert.equal(!!block.civic,civic)
   const face=block.fronts[j]
   if(!civic){
     assert.equal(b.levels,1)
     assert.ok(block.h>=5.2&&face.lintel-face.bottom>4.7,id)
   }
   const trim=details(spec)
   assert.ok(trim.length>STRIDE&&trim.length%STRIDE===0&&trim.every(Number.isFinite),id)
 }
})
