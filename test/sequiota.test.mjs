import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist,segment,nearRoad,move,yaw,buildingIndex} from '../src/geo.js'
import {matchingTrips,tripGroups} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {Surface} from '../src/art.js'
import {storefront} from '../src/shopPanes.js'
import {artwork,elevations,gallerySize,elevationTile} from '../src/shopStyle.js'
import {chornetPanels} from '../src/chornetShops.js'
import {sequiotaPanels} from '../src/sequiotaShops.js'
import {bySequiota} from '../src/streets.js'
import {bayWidth} from '../src/town.js'
import {suspended} from '../src/civic.js'
import {seatingDepth,tablePoints} from '../src/shopStands.js'
import {measureFront} from '../src/fronts.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map)
const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
const panels={...chornetPanels,...sequiotaPanels}
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))
const shop=id=>rows.find(t=>t.id===id)
const side=(p,h)=>(p[0]-h.x)*Math.cos(h.yaw)+(p[1]-h.z)*Math.sin(h.yaw)
const onStreet=r=>bySequiota(r)||r.id===23995531

test('Las fachadas siguen las entradas de la finca y los laterales comparten una sola ficha',()=>{
 assert.equal(rows.length,24)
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
 for(const row of catalog.filter(t=>/Sequiota|Chornet/i.test(t.address)))assert.ok(elevations.includes(row.id),row.id)
 const run=id=>{
   const [bi,i]=shop(id).wall
   const stores=fronts.get(buildings[bi])[i].stores.slice().sort((a,b)=>a.left-b.left)
   for(let j=1;j<stores.length;j++)assert.ok(Math.abs(stores[j].left-stores[j-1].right)<.002,id)
   return stores.map(o=>o.panel||o.id)
 }
 assert.deepEqual(run('kofu'),['kofu','portal15','pizarro'])
 assert.deepEqual(run('seguros-ocaso'),['marhhe-side','seguros-ocaso'])
 assert.deepEqual(run('la-suculenta'),['la-suculenta','fils-i-llanes'])
 assert.deepEqual(run('benilex'),['benilex-blind','benilex','benilex-porch'])
 for(const n of [19727,19728,19733,19852,19853,19748,19751,19816,19862]){
   assert.ok(suspended(buildings[n])&&!fronts.has(buildings[n]))
 }
})
test('Los rótulos de las telas ocupan la misma celda de textura en el plano y el faldón',()=>{
 for(const [id,n] of [['pizarro',2],['el-mercado',3]]){
   const [bi,i]=shop(id).wall,p=buildings[bi].p
   const f=fronts.get(buildings[bi])[i],store=f.stores.find(t=>t.id===id)
   const geometry=new Surface(),length=dist(p[i],p[(i+1)%p.length])
   storefront(geometry,{...f,stores:[store]},length,(u,y,z)=>[u*length,y,z],0,3.2)
   assert.equal(geometry.p.length,18*(1+2*n))
   const [x,y,w,h]=elevationTile(store.elevation),[W,H]=gallerySize
   for(let j=0;j<geometry.uv.length;j+=2){
     const u=(geometry.uv[j]-1)*W,v=(1-geometry.uv[j+1])*H
     assert.ok(u>x&&u<x+w&&v>y&&v<y+h,id)
   }
   for(let j=18;j<geometry.p.length;j+=3){
     const [u,y,z]=geometry.p.slice(j,j+3)
     assert.ok(u>=store.left&&u<=store.right&&y>2.32&&z<=store.reach)
   }
 }
})

test('Gimnasio, prensa y peluquería distinguen las mudanzas, la playa y los portales aproximados',()=>{
 const found=q=>matchingTrips(tripGroups.Todos,q).filter(t=>t.startsWith('local-'))
 for(const q of ['Oxyform','EnergyFit'])assert.deepEqual(found(q),['local-oxyform'])
 assert.deepEqual(found('Köfu'),['local-kofu'])
 assert.deepEqual(found('Electro Valero'),['local-valero'])
 assert.deepEqual(found('Pizarro').sort(),['local-kiosco-pizarro-playa','local-pizarro'])
 assert.equal(shop('la-barberia-de-benicassim').address,'Bad Salzdetfurth, 2')
 assert.equal(shop('ariber').memory,true)
 for(const id of ['como-en-casa','fils-i-llanes','etre-jolie'])assert.equal(shop(id).note,'Portal aproximado')
})

test('El aparcamiento sigue la acera par en ambos sentidos y deja ver los rótulos',()=>{
 for(const r of map.roads.filter(bySequiota)){
   const h=nearRoad([r],...shop(r.id===23957522?'el-lavadero':'as-alba-soler').p)
   const k=side(shop(r.id===23957522?'el-lavadero':'as-alba-soler').p,h)
   assert.ok(bayWidth(r,h.z,k)>1.9)
   assert.equal(bayWidth(r,h.z,-k),0)
 }
 const cars=buildingIndex(map.street.obstacles.filter(b=>b.parked))
 const fixtures=map.street.town.fixtures.filter(o=>['tree','lamp','bench'].includes(o.type))
 for(const {p,walk,point,id} of rows){
   const h=nearRoad(map.roads,...walk,onStreet)
   const margin=h.d-h.r.w*.5-bayWidth(h.r,h.z,side(walk,h))
   assert.ok(margin>=.35&&s.safe(walk,.39)&&s.safe(point,1.4),id)
   assert.ok(fixtures.every(t=>segment(...t.p,p,walk).d>.68),id)
   for(let d=.4;d<dist(p,walk);d+=.16)assert.ok(!cars(...move(p,yaw(p,walk),d),.22),id)
 }
})
test('Cada mesa tiene una base a la cota del bordillo y deja paso entre sillas y fachada',()=>{
 for(const [id,n] of [['koppo',3],['kofu',4],['el-raconet',5]]){
   const row=shop(id),[bi,i,k]=row.wall,building=buildings[bi],{p,levels}=building
   const a=p[i],b=p[(i+1)%p.length],f=measureFront(fronts.get(building)[i],a,b,levels,map.street.height)
   const store=f.stores.find(t=>t.id===id)
   assert.equal(store.tables.length,n)
   assert.ok(seatingDepth(id)>1.9)
   for(const [j,t] of store.tables.entries()){
     const [a0,,b0]=tablePoints(map,row,t)
     const centre=a0.map((v,k)=>(b0[k]+v)*.5)
     const walk=move(row.p,yaw(a,b),k*t,k*.984)
     assert.ok(s.blocked(...centre,.08)&&s.safe(walk,.38),id+' '+t)
     if(id==='el-raconet')assert.ok(Math.abs(map.street.height(...centre)-.08-store.ground-store.steps[j])<.009)
   }
 }
})
