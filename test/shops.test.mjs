import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {move,yaw,dist,buildingIndex} from '../src/geo.js'
import {shopWalks} from '../scripts/comercios.mjs'
import {guide,source} from '../scripts/directorio.mjs'
import {catalog,retailBlocks} from '../src/shops.js'
import {tables,terraceSigns} from '../src/shopStands.js'
import {commerce,trades,shopPin} from '../src/shopRoutes.js'
import {tripGroups,matchingTrips} from '../src/trips.js'
import {panels,paneTile,display,signTile,elevations,elevationTile,atlasSize} from '../src/shopStyle.js'
import {skinStyle,skins} from '../src/housing.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const refs=JSON.parse(readFileSync('data/comercio.json'))
map.street=survey(map)
const s=simulation(map)
const solid=buildingIndex(map.buildings)
const pools=buildingIndex(map.pools.map(p=>({p})))

test('El directorio se reproduce a partir de las referencias y cada enlace conduce al negocio correspondiente',()=>{
 const {rows,unplaced,surveyed}=shopWalks(map,refs)
 assert.deepEqual(unplaced,[])
 assert.equal(rows.length,refs.length)
 assert.deepEqual(JSON.parse(JSON.stringify(rows)),catalog)
 assert.equal(guide(refs,rows),readFileSync('COMERCIOS.md','utf8'))
 assert.equal(new Set(refs.map(t=>t.id)).size,rows.length)
 assert.equal(surveyed.length,rows.length-Object.keys(terraceSigns).length)
 const all=new Set()
 for(const r of refs){
   assert.match(r.id,/^[a-z0-9-]+$/)
   assert.ok(r.name&&trades[r.trade]&&r.sources.length,r.id)
   for(const e of r.sources){
     assert.match(source(e),/^\[.+?\]\(https:\/\/[^\s]+\)$/)
     all.add(e)
   }
 }
 for(const [section,min] of [['c/',278],['r/',132],['h/',29],['o/',133]]){
   assert.ok([...all].filter(s=>s.startsWith(section)).length>=min,section)
 }
})
test('Escaparates, direcciones y nombres abreviados se encuentran sin tildes en los tres grupos',()=>{
 const ids=['Comer','Tiendas','Servicios'].flatMap(name=>tripGroups[name])
 assert.equal(ids.length,catalog.length)
 assert.equal(new Set(ids).size,catalog.length)
 for(const t of commerce){
   const list=tripGroups[t.group]
   assert.ok(matchingTrips(list,t.name).includes(t.id),t.id)
   if(t.alias)assert.ok(matchingTrips(list,t.alias).includes(t.id),t.id)
 }
 for(const [q,id] of [['vina','la-vina'],['mamma luisa','mamma-luisa'],['bayer 26','veintiseis'],['desierto de las palmas','desierto-de-las-palmas'],['bonaire','intelier-bonaire']]){
   assert.ok(matchingTrips(tripGroups.Todos,q).includes('local-'+id),q)
 }
})
test('Cada local ocupa un tramo exterior propio con la entrada en el centro y las letras orientadas al peatón',()=>{
 const {fronts,buildings}=retailBlocks(map,solid)
 const found=[],corners=[]
 for(const [b,faces] of fronts.entries())for(const [i,t] of Object.entries(faces)){
   let end=0
   for(const store of [...(t.stores||[])].sort((a,b)=>a.left-b.left)){
     const {id,left,right}=store
     assert.ok(left>=end-.001&&right>left,id)
     end=right
     const a=b.p[i],v=b.p[(Number(i)+1)%b.p.length],len=dist(a,v)
     assert.ok(right<=len&&Math.abs(t.side)===1,id)
     const mid=(left+right)*.5
     const p=move(a,yaw(a,v),t.side>0?mid:len-mid)
     assert.ok(!solid(...move(p,yaw(a,v),0,t.side*.23),.034),id)
     if(store.corner){corners.push(id);continue}
     found.push(id)
     assert.ok(right-left>=2.34&&store.palette.length===4,id)
     const row=catalog[store.number]
     assert.ok(dist(p,row.p)<.009&&buildings[row.wall[0]]===b,id)
     assert.equal(row.id,id)
     for(let j=0;j<10;j++)assert.ok(panels[display(store,j,3)],id)
   }
 }
 assert.deepEqual(corners,['mamma-luisa','mamma-luisa'])
 assert.deepEqual(found.sort(),catalog.filter(r=>r.wall).map(r=>r.id).sort())
})
test('Las doce familias de vivienda aparecen en el mapa y las celdas del atlas comercial no se solapan',()=>{
 const styles=new Set(map.buildings.map(({p:[p],h})=>skinStyle(p,h,p[0]>s.edge(p[1])-250)))
 assert.deepEqual([...styles].sort((a,b)=>a-b),skins.map((_,i)=>i))
 const [width,height]=atlasSize(catalog.length)
 assert.ok(Math.max(width,height)<=4096)
 const rects=[...panels.map((_,i)=>paneTile(i)),...elevations.map((_,i)=>elevationTile(i)),...catalog.map((_,i)=>signTile(i))]
 for(const [i,[x,y,w,h]] of rects.entries()){
   assert.ok(x>=0&&y>=0&&x+w<=width&&y+h<=height)
   for(let j=0;j<i;j++){
     const [a,b,c,d]=rects[j]
     assert.ok(x>=a+c||a>=x+w||y>=b+d||b>=y+h)
   }
 }
})
test('Los conjuntos de sillas y mesa tienen colisión y dejan paso hacia las entradas',()=>{
 const items=tables(map,catalog)
 assert.ok(items.length>=140)
 // Outside of the turn from Les Oliveres at Nou Café.
 assert.ok(!buildingIndex(items)(-1116.7,-122.83,1.08))
 const open=buildingIndex([...map.buildings,...map.street.obstacles])
 for(const {p:[a,,b]} of items){
   const p=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   assert.ok(!open(...p,.08)&&s.blocked(...p,.08))
   assert.ok(!s.safe(a,.1)&&!s.safe(b,.1))
 }
})
test('Cada GPS enlaza una calle de la red principal con una llegada a pie sin atravesar cerramientos, terrazas ni piscinas',()=>{
 let samples=0
 for(const t of commerce){
   const goal=shopPin(s,t)
   assert.ok(goal.e.from.main&&goal.e.to.main&&s.safe(goal.p,1.35),t.id)
   assert.deepEqual(goal.trail.at(-1),t.walk)
   assert.ok(goal.metres>=goal.d-1e-5||t.shop.entry,t.id)
   for(let i=1;i<goal.trail.length;i++){
     const a=goal.trail[i-1],b=goal.trail[i]
     const count=Math.max(1,Math.ceil(dist(a,b)/.19))
     for(let j=0;j<=count;j++){
       const p=a.map((v,k)=>v+(b[k]-v)*j/count)
       assert.ok(s.safe(p,.338)&&!pools(...p,.338),t.id+' a '+p)
       samples++
     }
   }
 }
 assert.ok(samples>20000)
})
test('El GPS mantiene el destino al aparcar, guía a pie y se apaga al llegar al comercio',()=>{
 const player=simulation(map)
 for(const id of ['local-mamma-luisa','local-kiosco-pizarro-playa','local-intelier-bonaire']){
   const t=commerce.find(t=>t.id===id),pin=shopPin(player,t)
   player.travel(pin);player.free(pin)
   player.tick(.033)
   assert.equal(player.hint,'Baja del coche · E')
   assert.equal(player.goal,pin)
   player.toggle()
   assert.ok(player.foot)
   player.tick(.033)
   if(dist(player.foot,t.walk)>=1.86){
     assert.deepEqual(player.route.at(-1),t.walk)
     for(const turn of pin.trail.slice(1,-1))assert.deepEqual(player.guide(turn).at(-1),t.walk)
     player.foot=t.walk.slice()
     player.tick(.033)
   }else assert.equal(id,'local-intelier-bonaire','Llegada directa al bajar en la acera')
   assert.equal(player.goal,null)
   assert.equal(player.route.length,0)
 }
})
