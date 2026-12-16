import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,dist,nearRoad,move} from '../src/geo.js'
import {matchingTrips,tripGroups} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {Surface} from '../src/art.js'
import {storefront} from '../src/shopPanes.js'
import {artwork,elevations,gallerySize,elevationTile} from '../src/shopStyle.js'
import {oliveresPanels} from '../src/oliveresShops.js'
import {caminsPanels} from '../src/caminsShops.js'
import {sanguesaPanels} from '../src/sanguesaShops.js'
import {caminsPots,ecoPlants,barberaPosts,bayWidth} from '../src/town.js'
import {recipe} from '../src/blocks.js'
import {groundFoot,suspended} from '../src/civic.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map),solid=buildingIndex(map.buildings)
const {fronts,buildings}=retailBlocks(map,solid)
const panels={...oliveresPanels,...caminsPanels,...sanguesaPanels}
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))
const shop=id=>rows.find(t=>t.id===id)
const block=i=>recipe([buildings[i]],-1080,0,map.street.height,()=>40,fronts).group[0]

test('La lavandería abre por el chaflán y los zaguanes de la finca quedan entre los comercios',()=>{
 assert.equal(rows.length,10)
 const drawn=[]
 for(const faces of fronts.values())for(const f of Object.values(faces))for(const store of f.stores||[]){
   const key=store.panel||store.id
   if(!Object.hasOwn(panels,key))continue
   assert.equal(artwork[store.elevation],key)
   assert.ok(store.right>store.left&&store.left>=0)
   if(store.corner)assert.equal(store.tables,undefined)
   drawn.push(key)
 }
 assert.deepEqual(drawn.sort(),[...Object.keys(panels),...Array(3).fill('eco-room')].sort())
 for(const row of catalog.filter(t=>/^(Les Oliveres|Quatre Camins|García Sangüesa),/i.test(t.address)))assert.ok(elevations.includes(row.id),row.id)
 const run=(i,j)=>{
   const b=buildings[i],list=fronts.get(b)[j].stores.slice().sort((a,b)=>a.left-b.left)
   assert.ok(list[0].left<.003)
   assert.ok(Math.abs(list.at(-1).right-dist(b.p[j],b.p[(j+1)%b.p.length]))<.003)
   for(let k=1;k<list.length;k++)assert.ok(Math.abs(list[k].left-list[k-1].right)<.002)
   return list.map(o=>o.panel||o.id)
 }
 assert.deepEqual(run(19921,0),['tucolada-glass','tucolada-gate'])
 assert.deepEqual(run(19921,1),['lacolada'])
 assert.deepEqual(run(19921,2),['oliveres-15','oliveres-17','oliveres-19','cris-ela','decomadera','oliveres-21'])
 assert.deepEqual(run(19921,3),['nou-side'])
 assert.deepEqual(run(19921,4),['nou-cafe'])
 assert.deepEqual(run(19215,1),['oliveres-sheds','la-seta-azul','oliveres-utility'])
 assert.deepEqual(run(20080,11),['butterfly-nails','butterfly-portal'])
 assert.ok(block(19921).fronts[2].balusters)
 assert.equal(block(19961).h,5.35)
})
test('Eco Avenida deja cuatro balcones escalonados con una sola lámina de habitación',()=>{
 const original=map.buildings[19148],porch=buildings[19148]
 assert.equal(original.p.length,24)
 assert.deepEqual(porch.p,groundFoot(original))
 assert.equal(groundFoot(porch),porch.p)
 assert.equal(porch.p.length,16)
 assert.deepEqual(shop('hotel-eco-avenida').wall.slice(0,2),[19148,14])
 const hotel=buildings[19145],rooms=fronts.get(hotel)
 const ids=new Set()
 for(const edge of [18,20,22,24]){
   const [store]=rooms[edge].stores
   assert.equal(store.panel,'eco-room')
   ids.add(store.elevation)
   const [x,z]=hotel.p[edge],end=hotel.p[edge+1]
   assert.ok(dist(hotel.p[edge],end)>3&&dist(hotel.p[edge],end)<3.5)
   assert.ok(!solid((x+end[0])*.5,(z+end[1])*.5-.4,.16))
 }
 assert.equal(ids.size,1)
})
test('TuColada se encuentra también por Lacolada y ambas clínicas mantienen su puerta',()=>{
 for(const [id,q] of [['lacolada','Lacolada'],['lacolada','TuColada'],['cris-ela','Cristina'],
     ['fisioterapia-y-osteopatia-maria-silvestre','Barberà 33']])
   assert.ok(matchingTrips(tripGroups.Todos,q).includes('local-'+id),q)
 assert.ok(shop('la-seta-azul').address.endsWith(', 23'))
 assert.equal(shop('jardines-mica').note,'Portal sin rótulo visible')
 assert.deepEqual(shop('clinica-dental-zaldivar').wall.slice(0,2),[19193,4])
 assert.ok(suspended(buildings[19196])&&!fronts.has(buildings[19196]))
 const physio=shop('fisioterapia-y-osteopatia-maria-silvestre')
 assert.deepEqual(physio.wall.slice(0,2),[20561,1])
 assert.ok(physio.walk[1]>physio.p[1]+4)
 assert.equal(fronts.get(buildings[20556])[1].stores[0].id,physio.id)
})
test('El letrero del hotel, las banderolas de esquina y los toldos comparten los píxeles de la fachada',()=>{
 for(const [id,quads] of [['hotel-eco-avenida',4],['decomadera',6],['cris-ela',3],['oliveres-21',4],
     ['butterfly-nails',4],['clinica-dental-zaldivar',4],['fisioterapia-y-osteopatia-maria-silvestre',4]]){
   const side=id==='oliveres-21'
   const [bi,i]=side?[19921,2]:shop(id).wall,p=buildings[bi].p
   const f=fronts.get(buildings[bi])[i],store=f.stores.find(t=>side?t.panel===id:t.id===id&&!t.corner)
   const g=new Surface(),length=dist(p[i],p[(i+1)%p.length])
   storefront(g,{...f,stores:[store]},length,(u,y,z)=>[u*length,y,z],0,3.2)
   assert.equal(g.p.length,18*quads,id)
   const [x,y,w,h]=elevationTile(store.elevation),[W,H]=gallerySize
   for(let j=0;j<g.uv.length;j+=2){
     const u=(g.uv[j]-1)*W,v=(1-g.uv[j+1])*H
     assert.ok(u>x&&u<x+w&&v>y&&v<y+h,id)
   }
   for(let j=18;j<g.p.length;j+=3){
     const [a,b,d]=g.p.slice(j,j+3)
     assert.ok(a>=store.left&&a<=store.right&&b>1.91&&d>=.08&&d<=store.reach,id)
   }
 }
})
test('Aparcamiento en batería junto al talud y en cordón delante de los portales',()=>{
 const r=map.roads.find(t=>t.id===23958107)
 const rows=[[],[]]
 for(const car of s.parked){
   const {d,x,z,yaw}=nearRoad([r],...car.p)
   if(z<=-118.7||z>=-65||d>7)continue
   const k=Math.sign(x-car.p[0])
   assert.ok(Math.abs(d-r.w*.5-bayWidth(r,z,k)*.5)<.01)
   assert.ok(Math.abs(Math.cos(car.a-yaw))*(k>0?1:-1)<(k>0?.01:-.99))
   rows[k>0?1:0].push(car)
   for(let j of [-2,2])assert.ok(!solid(...move(car.p,car.a,j),.93))
 }
 assert.ok(rows[0].length>=4&&rows[1].length>=6)
 for(const p of [...caminsPots,...ecoPlants,...barberaPosts]){
   assert.ok(s.blocked(...p,.1)&&!solid(...p,.24))
   const h=nearRoad(map.roads,...p,r=>!r.walk)
   assert.ok(h.d-h.r.w*.5>.19)
 }
})
