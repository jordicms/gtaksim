import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,dist,nearRoad} from '../src/geo.js'
import {matchingTrips,tripGroups,tripIndex,trips} from '../src/trips.js'
import {tripSearch} from '../src/tripSearch.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {Surface} from '../src/art.js'
import {storefront} from '../src/shopPanes.js'
import {artwork,elevations,gallerySize,elevationTile} from '../src/shopStyle.js'
import {desertPanels} from '../src/desertShops.js'
import {cubellsPanels} from '../src/cubellsShops.js'
import {tarregaPanels} from '../src/tarregaShops.js'
import {barrel,desertPots,llauradors,streetCycles,workshopFence} from '../src/town.js'
import {suspended} from '../src/civic.js'
import {recipe,shell,skyline} from '../src/blocks.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map),{fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
const panels={...desertPanels,...cubellsPanels,...tarregaPanels}
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))
const shop=id=>rows.find(t=>t.id===id)
const block=i=>recipe([buildings[i]],-1080,180,map.street.height,()=>40,fronts)

test('Del Desert a Querol los bajos se reparten la finca sin tapar la entrada de viviendas',()=>{
 assert.equal(rows.length,16)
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
 for(const row of catalog.filter(t=>/^(Mestre Cubells|Guitarrista Tárrega|Desert),/.test(t.address)))assert.ok(elevations.includes(row.id),row.id)
 const run=(i,j)=>{
   const b=buildings[i],list=fronts.get(b)[j].stores.slice().sort((a,b)=>a.left-b.left)
   assert.ok(list[0].left<.003)
   assert.ok(Math.abs(list.at(-1).right-dist(b.p[j],b.p[(j+1)%b.p.length]))<.003)
   for(let k=1;k<list.length;k++)assert.ok(Math.abs(list[k].left-list[k-1].right)<.002)
   return list.map(o=>o.panel||o.id)
 }
 assert.deepEqual(run(18311,3),['tarrega-portal','fruteria-tarrega','acm-nails','colchon-side'])
 assert.deepEqual(run(18377,0),['kinesis','cristaleria-benicasim'])
 assert.deepEqual(run(18278,10),['tarrega-white','karlos-torres','tarrega-twenty'])
 assert.deepEqual(run(18278,11),['tattoo-entry'])
 assert.equal(shop('el-rincon-creativo').wall[1],12)
 assert.equal(shop('karlos-torres').address,shop('el-rincon-creativo').address)
 assert.equal(buildings[18377].levels,buildings[18372].levels)
 assert.equal(block(16861).group[0].h,6.48)
})
test('El nombre antiguo del 2B conduce al mismo escaparate, incluso al pulsar Intro',()=>{
 const found=q=>matchingTrips(tripGroups.Todos,q)
 for(const q of ['Peluquería Cris','El Tocador de Eva','ACM Nails'])assert.equal(found(q)[0],'local-acm-nails')
 assert.equal(found('Peluquería Cris-Ela')[0],'local-cris-ela')
 const guide=tripSearch(trips.map(({id,name,detail,alias,street})=>({id,name,detail,alias,street})))
 assert.deepEqual(guide(tripGroups.Todos,'Peluqueria Cris'),found('Peluquería Cris'))
 assert.equal(trips[tripIndex('?vista=local-peluqueria-cris')].id,'local-acm-nails')
 assert.equal(shop('fruteria-tarrega').note,'Aspecto de 2018')
 for(const [id,n] of [['hs-fincas',10],['inter-disseny',28],['tarrega',32],['els-llauradors',35],['origen',37]])
   assert.equal(shop(id).address,'Mestre Cubells, '+n)
 assert.equal(shop('automecanica-jj').address,'Polígon del Desert, 15')
 assert.ok(dist(shop('els-llauradors').p,shop('els-llauradors').walk)>8)
})
test('La lona y la banderola redonda no toman píxeles de los escaparates vecinos',()=>{
 for(const [id,quads] of [['acm-nails',41],['fruteria-tarrega',3],['inter-disseny',4],['hs-fincas',4],
     ['peluqueria-xaro',3],['barbacoa-cafe',3],['els-llauradors',7]]){
   const [bi,i]=shop(id).wall,p=buildings[bi].p
   const f=fronts.get(buildings[bi])[i],store=f.stores.find(t=>t.id===id&&!t.corner)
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
test('Dos ventanas recorren el mirador curvo tanto de cerca como en la silueta lejana',()=>{
 for(const n of [17802,17836,17837,17838,17839,17840,17841,17893,17894,17896,18371,18373,18376,18381])
   assert.ok(suspended(buildings[n])&&!fronts.has(buildings[n]))
 const spec=block(17802),near=shell(spec).skin.uv,far=skyline(spec).tops.uv
 let start=0
 for(let i=1;i<14;i++){
   const j=i*12
   assert.equal(near[j],start)
   assert.equal(far[j],2*start)
   assert.ok(near[j+4]>start&&near[j+4]-start<.2)
   start=near[j+4]
   assert.equal(far[j+4],start*2)
 }
 assert.equal(start,1)
})
test('El barril, las mamparas, la bici y la valla del taller conservan paso por la acera',()=>{
 const {x,z,span,yaw,depth}=llauradors
 const point=(u,d)=>[x+u*Math.cos(yaw)+d*Math.sin(yaw),z-u*Math.sin(yaw)+d*Math.cos(yaw)]
 for(let u=.1;u<span;u+=.39){
   assert.ok(s.blocked(...point(u,depth-.08),.09))
   const p=point(u,depth+.56),road=nearRoad(map.roads,...p)
   assert.ok(s.safe(p,.38)&&road.d>road.r.w*.5+.43)
 }
 for(const [x,z] of [barrel,...desertPots,streetCycles.find(t=>t[0]===-1071.36)]){
   assert.ok(s.blocked(x,z,.1))
   const r=nearRoad(map.roads,x,z)
   assert.ok(r.d>r.r.w*.5+.42)
 }
 const {x:a,z:b,span:w}=workshopFence
 assert.ok(s.blocked(a,b,.12)&&s.safe([a,b-w/2-2],.37))
 assert.deepEqual(shop('barbacoa-cafe').tables,[-1.28,1.28])
})
