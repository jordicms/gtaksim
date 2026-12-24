import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Group} from 'three'
import {buildingIndex,collides,dist,segment,nearRoad,move} from '../src/geo.js'
import {Surface} from '../src/art.js'
import {laneWidth} from '../src/streets.js'
import {porchCatalog,porchRows} from '../src/porchRows.js'
import {setbackView} from '../src/setbackView.js'
import {portalNumber} from '../src/enamel.js'
import {gardenScreen} from '../src/patioView.js'
import {limestone,limestonePixels} from '../src/limestone.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe,details,STRIDE,shell,skyline} from '../src/blocks.js'
import {survey,inlandPlan} from '../src/survey.js'
import {poolIndex} from '../src/pools.js'
import {simulation} from '../src/sim.js'
import {jump,trips,tripGroups} from '../src/trips.js'
import map from '../data/benicassim.json' with {type:'json'}

const street=survey(map)
const {height,setbacks,obstacles}=street
const {buildings,fronts}=cityBlocks(map)
const homes=porchCatalog(map),walls=buildingIndex(buildings),pool=poolIndex(map)
const gardens=setbacks.plots.filter(t=>t.home)
const count=(rows,field)=>Object.fromEntries(porchRows.map(({site})=>[site,rows.filter(t=>field(t)===site).length]))

test('Los cuatro conjuntos se retiran por separado si cambia un porche, un mirador o su calle',()=>{
 assert.equal(homes.size,43)
 assert.deepEqual(count(gardens,t=>t.home.site),{turina:16,machado:12,cajal:9,ferro:6})
 assert.deepEqual(count([...fronts.verandas.values()],t=>t.site),{turina:33,machado:34,cajal:18,ferro:24})
 for(const {road,homes:group} of porchRows){
   const b=map.buildings.slice(),j=group[0][2]
   const p=b[j].p.slice()
   p[p.length-1]=[p.at(-1)[0]+.4,p.at(-1)[1]]
   b[j]={...b[j],p}
   const missing=porchCatalog({...map,buildings:b})
   assert.equal(missing.size,homes.size-group.length)
   assert.ok(group.every(([id])=>!missing.has(id)))
   assert.equal(porchCatalog({...map,roads:map.roads.filter(t=>t.id!==road)}).size,missing.size)
 }
})

test('El mismo contorno produce el tejado, los porches y los seis miradores al cambiar de distancia',()=>{
 const roles={}
 let roofs=0
 for(const [b,v] of fronts.verandas){
   const spec=recipe([b],0,0,height,()=>0,fronts)
   const [block]=spec.group
   assert.equal(block.p,b.p)
   assert.equal(block.base,height(...b.p[0]))
   assert.equal(block.veranda,v)
   for(const role of Object.values(v.links))roles[role]=(roles[role]||0)+1
   const near=shell(spec).tops,far=skyline(spec).tops
   for(const layer of [near,far]){
     assert.ok(layer.position.length%9===0&&layer.position.every(Number.isFinite))
     assert.ok(layer.uv.every(Number.isFinite)&&layer.normal.every(Number.isFinite))
     if(Object.values(v.links).includes('bay')){
       for(const y of [1.069,3.695,5.854])
         assert.ok(layer.position.some((a,k)=>k%3===1&&Math.abs(a-block.base-y)<.001))
     }
   }
   for(const [a,d,c,e,h] of v.cover.ridges||[]){
     assert.equal(new Set([a,d,c,e]).size,4)
     const top=block.base+b.h+h
     for(const m of [near,far])assert.ok(m.position.some((y,k)=>k%3===1&&Math.abs(y-top)<.001))
     roofs++
   }
   const trim=details(spec)
   assert.ok(trim.every(Number.isFinite))
   for(let j=0;j<trim.length;j+=STRIDE)assert.ok(trim[j+5]>0&&trim[j+6]>0&&trim[j+7]>0)
 }
 assert.equal(roofs,28)
 assert.equal(roles.bay,6)
 assert.equal(roles.door,6)
 assert.equal(roles.ramp,9)
 assert.equal(roles.steps,9)
 assert.equal(roles.arches,16)
})

test('Las rampas tienen fondo bajo rasante y conservan la acera y la separación de las escaleras',()=>{
 const ramps=gardens.filter(t=>t.ramp)
 assert.equal(ramps.length,9)
 const sides=buildingIndex(obstacles.filter(t=>t.party&&!t.ramp))
 const hit=buildingIndex(obstacles),land=setbacks.land
 for(const t of ramps){
   const {head,foot,garage,entry}=t.ramp
   const start=head(0,-.325),end=foot(0,0)
   assert.ok(dist(end,entry.frame)>1.95)
   assert.ok(height(...garage.datum)-1.12<height(...start)-.83)
   assert.ok(!hit(...t.point(t.gate,.923),.44))
   for(let j=1;j<30;j++)for(const u of [-.964,-.68,0,.68,.964]){
     const a=head(u,-.251),b=foot(u,.18),p=a.map((v,k)=>v+(b[k]-v)*j/30)
     assert.ok(!sides(...p,.011)&&!walls(...p,.039)&&!pool(...p,.16),t.index)
     assert.ok(hit(...p,.1)&&land.near(...p),t.index)
   }
   // Cut the actual two ground triangles covering the middle of the
   // descent. A flat patch left there would hide the lower garage door.
   for(const f of [.15,.51,.84]){
     const [x,z]=start.map((v,k)=>v+f*(end[k]-v))
     const p=6*Math.floor(x/6),q=6*Math.floor(z/6)
     const patch=new Surface(),at=(u,v)=>[u,height(u,v)-.23,v]
     land.cut(patch,at(p,q),at(p,q+6),at(p+6,q+6),at(p+6,q),'#bbbbbb')
     for(let i=0;i<patch.p.length;i+=9){
       const face=[i,i+3,i+6].map(k=>[patch.p[k],patch.p[k+2]])
       assert.ok(!collides(face,x,z,0),t.index)
     }
   }
 }
})

test('La esquina de Machado conserva la tapia y el paso por Sant Joan de Moró',()=>{
 const [{corner}]=gardens.filter(t=>t.corner)
 const road=map.roads.find(t=>t.id===corner.road)
 const hit=buildingIndex(obstacles)
 assert.match(road.name,/Sant Joan de Moró/)
 for(let i=0;i<=36;i++){
   const x=(i/36-.5)*corner.w,p=corner.point(x,0),walk=corner.point(x,.981)
   assert.ok(hit(...p,.09)&&!hit(...walk,.449))
   assert.ok(!walls(...p,.189)&&!pool(...p,.272))
   assert.ok(nearRoad([road],...p).d>laneWidth(road)/2+1.36)
 }
})


test('Los muros comparten la textura de piedra y el relieve, las dos celosías se perforan de verdad',()=>{
 for(const [kind,n] of [['cruz',4],['roseta',5]]){
   const tile=gardenScreen(kind)
   assert.equal(gardenScreen(kind),tile)
   assert.equal(tile.parameters.shapes.holes.length,n)
 }
 const pixels=limestonePixels(64)
 assert.deepEqual(pixels,limestonePixels(64))
 assert.equal(pixels.normal.length,64*64*4)
 assert.equal(pixels.diffuse.length,pixels.normal.length)
 const shades=new Set(),directions=new Set()
 for(let i=0;i<pixels.normal.length;i+=4){
   shades.add(pixels.diffuse[i])
   directions.add(pixels.normal[i+1])
   assert.ok(pixels.normal[i+2]>127)
   assert.equal(pixels.normal[i+3],255)
   assert.equal(pixels.diffuse[i+3],255)
 }
 assert.ok(shades.size>64&&directions.size>64)
 const props={Seto:new BoxGeometry(),palmeral:{suelta(){}}},instances={add(){}}
 const finishes={surface:new Surface(),stonework:new Surface(),tiles:new Surface()}
 for(const t of gardens)setbackView(t,instances,instances,props,height,pool,walls,{add(){}},null,finishes)
 for(const skin of Object.values(finishes)){
   assert.ok(skin.p.length>0&&skin.p.every(Number.isFinite))
   assert.ok(skin.uv.length*3===skin.p.length*2&&skin.uv.every(Number.isFinite))
 }
 assert.equal(finishes.tiles.p.length,34*18)
 const ids=site=>gardens.filter(t=>t.home.site===site).sort((a,b)=>a.home.order-b.home.order)
   .map(t=>portalNumber(t.home)).filter(Boolean)
 assert.deepEqual(ids('turina'),[32,30,28,26,24,22,20,18,16,14,12,10,8,6,4,2])
 assert.deepEqual(ids('machado'),[24,22,20,18,16,14,12,10,8,6,4,2])
 assert.deepEqual(ids('ferro'),[125,127,129,131,133,135])
 assert.deepEqual(ids('cajal'),[])
 const a=new Group(),b=new Group()
 limestone(finishes.stonework,a)
 limestone(finishes.stonework,b)
 const material=a.children[0].material
 assert.equal(material,b.children[0].material)
 assert.equal(material.map.image.width,256)
 assert.equal(material.normalMap.image.data.length,256*256*4)
 assert.equal(material.userData.sharedBlock,true)
})

test('Las veinte paradas, incluidas las cinco con cámara elevada, dejan libres los dos tipos de acceso',()=>{
 const group=tripGroups.Casas
 const ids=group.slice(group.indexOf('los-arcos-de-turina'),group.indexOf('hacia-el-135')+1)
 assert.equal(ids.length,20)
 const views=ids.map(id=>trips.find(v=>v.id===id))
 assert.equal(views.filter(t=>t.overlook).length,5)
 for(const world of [{...map,street},{...map,inland:inlandPlan(map)}]){
   const s=simulation(world)
   for(const t of views){
     jump(s,t)
     assert.ok(dist(t.point,s.car)<.016&&s.safe(s.car,1.59),t.id)
     assert.ok(s.walkable(s.foot,.46)&&s.walkable(move(s.foot,s.angle,.16),.32),t.id)
     assert.ok(gardens.some(g=>segment(...s.foot,g.left,g.right).d<14),t.id)
   }
 }
})
