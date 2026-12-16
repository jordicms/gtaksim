import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist,move,yaw,buildingIndex} from '../src/geo.js'
import {matchingTrips,tripGroups,tripIndex,trips} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {Surface} from '../src/art.js'
import {storefront} from '../src/shopPanes.js'
import {artwork,elevations,gallerySize,elevationTile} from '../src/shopStyle.js'
import {segarraPanels} from '../src/segarraShops.js'
import {colonPanels} from '../src/colonShops.js'
import {albenizPanels} from '../src/albenizShops.js'
import {bySegarra,byAlbeniz,byColon} from '../src/streets.js'
import {streetCycles,bulevard} from '../src/town.js'
import {suspended} from '../src/civic.js'
import {seatingDepth,tablePoints} from '../src/shopStands.js'
import {recipe,details,STRIDE} from '../src/blocks.js'
import {measureFront} from '../src/fronts.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map)
const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
const panels={...segarraPanels,...colonPanels,...albenizPanels}
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))
const shop=id=>rows.find(t=>t.id===id)

test('Las fachadas siguen las entradas de la finca y los laterales comparten una sola ficha',()=>{
 assert.equal(rows.length,18)
 const drawn=[]
 for(const faces of fronts.values())for(const f of Object.values(faces))for(const store of f.stores||[]){
   const key=store.panel||store.id
   if(!Object.hasOwn(panels,key))continue
   assert.equal(artwork[store.elevation],key)
   assert.ok(store.right>store.left&&store.left>=0)
   if(store.corner)assert.equal(store.tables,undefined)
   drawn.push(key)
 }
 assert.deepEqual(drawn.sort(),Object.keys(panels).sort())
 for(const row of catalog.filter(t=>/Albéniz|Mestre Segarra|Cristóbal Colón/i.test(t.address)))assert.ok(elevations.includes(row.id),row.id)
 const run=id=>{
   const [bi,i]=shop(id).wall
   const stores=fronts.get(buildings[bi])[i].stores.slice().sort((a,b)=>a.left-b.left)
   for(let j=1;j<stores.length;j++)assert.ok(Math.abs(stores[j].left-stores[j-1].right)<.002,id)
   return stores.map(o=>o.panel||o.id)
 }
 assert.deepEqual(run('emily-boutique'),['roots-side','colon-portal','colon-doors','emily-boutique','hello-nails','clinica-del-pie'])
 assert.deepEqual(run('roger'),['segarra-corner','clam-zapateros','roger','segarra-eight','segarra-gates','segarra-six','adam'])
 assert.deepEqual(run('benivet'),['albeniz-grilles','benivet','albeniz-three','motorcasim-albeniz','albeniz-five','peluqueria-issa'])
 for(const n of [17782,17783,17785,17786,17787,18232,18235,18236,18237,18240,18241,18242,18243,18881,19698,19701,19703,19705,19707,19715]){
   assert.ok(suspended(buildings[n])&&!fronts.has(buildings[n]))
 }
})
test('Las banderolas se leen en ambos sentidos con los píxeles de la propia fachada',()=>{
 for(const id of ['hello-nails','clinica-del-pie','benivet','energy-bike','hotel-bulevard']){
   const [bi,i]=shop(id).wall,p=buildings[bi].p
   const f=fronts.get(buildings[bi])[i],store=f.stores.find(t=>t.id===id&&!t.corner)
   const g=new Surface(),length=dist(p[i],p[(i+1)%p.length])
   storefront(g,{...f,stores:[store]},length,(u,y,z)=>[u*length,y,z],0,3.2)
   assert.equal(g.p.length,18*(id==='benivet'?6:4))
   const [x,y,w,h]=elevationTile(store.elevation),[W,H]=gallerySize
   for(let j=0;j<g.uv.length;j+=2){
     const u=(g.uv[j]-1)*W,v=(1-g.uv[j+1])*H
     assert.ok(u>x&&u<x+w&&v>y&&v<y+h,id)
   }
   const sides=g.p.slice(18,72),uv=g.uv.slice(12,48)
   assert.ok(sides[2]<sides[5]&&sides[20]>sides[23])
   assert.deepEqual(uv.slice(0,12),uv.slice(12,24))
   for(let j=0;j<sides.length;j+=3){
     const [u,y,z]=sides.slice(j,j+3)
     assert.ok(u>=store.left&&u<=store.right&&z>=.09&&z<=store.reach)
     assert.ok(id==='hotel-bulevard'?y>=3.4:y>=1.97&&y<=3.04)
   }
 }
})
test('Los enlaces antiguos de Colón aún funcionan y los dos talleres tienen destinos distintos',()=>{
 const found=q=>matchingTrips(tripGroups.Todos,q).filter(t=>t.startsWith('local-'))
 for(const [old,q,id] of [['dos-mossets','Dos Mossets','emily-boutique'],['autoescola-emes','Autoescola Emes','hello-nails']]){
   assert.equal(trips[tripIndex('?vista=local-'+old)].id,'local-'+id)
   assert.deepEqual(found(q),['local-'+id])
 }
 for(const q of ['Victoria Martínez Cárdenas','Victoria Martínez Cadenas'])assert.deepEqual(found(q),['local-clinica-del-pie'])
 assert.deepEqual(found('Motorcasim').sort(),['local-motorcasim-albeniz','local-motorcasim-s-l'])
 assert.equal(shop('motorcasim-albeniz').address,'Albéniz, 3')
 assert.equal(catalog.find(t=>t.id==='motorcasim-s-l').address,'Isaac Peral, 5')
})
test('La verja del hotel permite cruzar el jardín por el itinerario del GPS',()=>{
 const {x,z,opening,slope}=bulevard
 for(const u of [-12,-opening-.3,opening+.3,12])assert.ok(s.blocked(x+u,z+slope*u,.08))
 const {point,bends,walk}=shop('hotel-bulevard')
 let start=point
 for(const end of [...bends,walk]){
   for(let d=0;d<dist(start,end);d+=.1)assert.ok(s.safe(move(start,yaw(start,end),d),.32))
   start=end
 }
 const row=buildings.slice(19662,19668)
 for(const b of row){
   assert.ok(suspended(b)&&!fronts.has(b))
   const spec=recipe([b],0,0,map.street.height,()=>40,fronts)
   const verts=details(spec)
   assert.ok(verts.length>STRIDE*3&&verts.every(Number.isFinite))
   for(let j=0;j<verts.length;j+=STRIDE)assert.ok(verts[j+3]>=spec.group[0].base)
 }
 const facing=Object.values(fronts.get(buildings[19668])).filter(f=>f.kind==='colon')
 assert.ok(facing.length>=6&&facing.every(f=>f.shutters&&!f.stores))
})
test('Los coches dejan ver cada escaparate y las bicis dejan paso en Mestre Segarra',()=>{
 const path=map.roads.filter(bySegarra)
 assert.ok(path.some(r=>r.walk)&&path.some(r=>r.one&&!r.walk))
 assert.ok(map.roads.some(byAlbeniz)&&map.roads.some(byColon))
 const fixtures=map.street.town.fixtures.filter(o=>o.kind==='segarra')
 assert.equal(fixtures.filter(o=>o.type==='bench').length,10)
 assert.equal(fixtures.filter(o=>o.type==='tree').length,20)
 for(const [x,z] of streetCycles)assert.ok(s.blocked(x,z,.1))
 const cars=buildingIndex(map.street.obstacles.filter(b=>b.parked))
 for(const {p,walk,point,id} of rows){
   assert.ok(s.safe(walk,.39)&&s.safe(point,1.35),id)
   for(let d=.4;d<dist(p,walk);d+=.16)assert.ok(!cars(...move(p,yaw(p,walk),d),.22),id)
 }
})
test('La acera queda libre delante de Doma y por detrás de las mesas de Albéniz',()=>{
 for(const [id,n] of [['cafe-rebeca',3],['la-corretgera',4],['meson-doma',3]]){
   const row=shop(id),[bi,i,k]=row.wall,building=buildings[bi],{p,levels}=building
   const a=p[i],b=p[(i+1)%p.length],f=measureFront(fronts.get(building)[i],a,b,levels,map.street.height)
   const store=f.stores.find(t=>t.id===id)
   assert.equal(store.tables.length,n)
   const atWall=id==='meson-doma'
   assert.ok(atWall?seatingDepth(id)<1:seatingDepth(id)>1.9)
   for(const [j,t] of store.tables.entries()){
     const [a0,,b0]=tablePoints(map,row,t)
     const centre=a0.map((v,k)=>(b0[k]+v)*.5)
     const walk=move(row.p,yaw(a,b),k*t,k*(atWall?2.16:.984))
     assert.ok(s.blocked(...centre,.08)&&s.safe(walk,.38),id+' '+t)
     if(!atWall)assert.ok(Math.abs(map.street.height(...centre)-.08-store.ground-store.steps[j])<.009)
   }
 }
})
