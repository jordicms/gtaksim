import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist,segment,nearRoad,move,yaw,buildingIndex} from '../src/geo.js'
import {matchingTrips,tripGroups} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {artwork} from '../src/shopStyle.js'
import {illustracioPanels} from '../src/illustracioShops.js'
import {footwayEdges} from '../src/courtyards.js'
import {byBodolz} from '../src/streets.js'
import {bayWidth} from '../src/town.js'
import {suspended} from '../src/civic.js'
import {tables} from '../src/shopStands.js'
import {recipe} from '../src/blocks.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map)
const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
const shops=catalog.filter(t=>Object.hasOwn(illustracioPanels,t.id))
const shop=id=>shops.find(t=>t.id===id)
const side=(p,hit)=>(p[0]-hit.x)*Math.cos(hit.yaw)+(p[1]-hit.z)*Math.sin(hit.yaw)
const fixtures=map.street.town.fixtures.filter(o=>o.kind==='bodolz')

test('Los rótulos comparten pared con los portales, sin duplicar la entrada de la esquina',()=>{
 assert.equal(shops.length,20)
 const panels=[]
 for(const faces of fronts.values())for(const f of Object.values(faces))for(const store of f.stores||[]){
   if(!shop(store.id))continue
   const id=store.panel||store.id
   assert.equal(artwork[store.elevation],id)
   assert.ok(store.right>store.left&&store.left>=0)
   if(store.corner)assert.equal(store.tables,undefined)
   panels.push(id)
 }
 assert.deepEqual(panels.sort(),Object.keys(illustracioPanels).sort())
 for(const q of ['Sun Magic Home','San Miguel e Hijos'])assert.deepEqual(matchingTrips(tripGroups.Todos,q),['local-san-miguel-e-hijos'])
 for(const id of ['centro-educativo-benicassim','clinica-torre-san-vicente'])assert.equal(shop(id).memory,true)
 const onSide=id=>{
   const {p}=shop(id)
   return Math.sign(side(p,nearRoad(map.roads,...p,byBodolz)))
 }
 assert.notEqual(onSide('acoserbe'),onSide('narsan'))
 assert.notEqual(onSide('farmacia-manuel-marti'),onSide('metro-y-nivel'))
 assert.ok(dist(shop('oficina-de-correos').p,shop('gloria-leon').p)>8)
})

test('Desde las veinte llegadas se ve la puerta desde fuera de las plazas de aparcamiento',()=>{
 const cars=buildingIndex(map.street.obstacles.filter(b=>b.parked))
 for(const {p,walk,point,id} of shops){
   const h=nearRoad(map.roads,...walk,byBodolz)
   const gap=h.d-h.r.w*.5-bayWidth(h.r,h.z,side(walk,h))
   assert.ok(gap>=.35&&s.safe(walk,.39)&&s.safe(point,1.4),id)
   assert.ok(fixtures.every(t=>segment(...t.p,p,walk).d>.68),id)
   for(let d=.4;d<dist(p,walk);d+=.16)assert.ok(!cars(...move(p,yaw(p,walk),d),.22),id)
 }
 const fixed=buildingIndex(map.street.obstacles.filter(b=>!b.parked))
 for(const {p,a} of map.street.parked){
   if(nearRoad(map.roads,...p,byBodolz).d>4.5)continue
   for(const d of [-1.4,0,1.4])assert.ok(!fixed(...move(p,a,d),.96),p.join(','))
 }
})

test('Las cuatro esquinas enlazan las aceras y las mesas dejan paso en medio de la terraza',()=>{
 const filled=new Set()
 footwayEdges(fronts,{},(_,a,b,w)=>{if(w>4.8)filled.add(a)})
 for(const id of ['san-miguel-e-hijos','petinats-piluka','autoescola-el-desert','nieves']){
   const {wall:[bi,i]}=shop(id)
   assert.ok(filled.has(buildings[bi].p[i]),id)
 }
 const nieves=shop('nieves')
 assert.equal(tables(map,[nieves]).length,2)
 const angle=yaw(nieves.p,nieves.walk)
 for(let t=.71;t<4.2;t+=.1)assert.ok(s.safe(move(nieves.p,angle,t),.39),'Nieves '+t)
})
test('Los miradores siguen el vuelo del piso alto y la fachada de ventanas altas carece de portal',()=>{
 const rows=buildings.filter(b=>suspended(b)&&b.p[0][0]>-1155&&b.p[0][0]<-1031&&b.p[0][1]>282&&b.p[0][1]<362)
 const {group}=recipe(rows,-1080,330,map.street.height,()=>40,fronts)
 // Includes the pre-existing return of Castelló at the eastern junction.
 assert.equal(group.length,32)
 for(const block of group){
   assert.equal(block.overhang,true)
   assert.ok(block.p.every(p=>block.foot>=map.street.height(...p)+3.09))
 }
 const hall=fronts.get(buildings[17788])[10]
 assert.equal(hall.style,'hall')
 assert.equal(hall.stores,undefined)
 assert.equal(hall.way,23957833)
})
