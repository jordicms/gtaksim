import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,Vector3} from 'three'
import {nearStone} from '../src/groynes.js'
import {recipe,details,STRIDE,shell,skyline} from '../src/blocks.js'
import {apartmentBand} from '../src/promenadeFlats.js'
import {skinStyle,courses} from '../src/housing.js'
import {seatedAt} from '../src/evening.js'
import {Batch,box} from '../src/art.js'
import {buildingIndex,collides,dist,lineX,segment,move} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {offset,footprint} from '../src/ratlla.js'
import {mainland,tideLine,tideSections} from '../src/strand.js'
import {summerView} from '../src/summerView.js'
import {shopMap,stalls,facadeBuilding} from '../src/shopStands.js'
import {catalog} from '../src/shops.js'
import {trips,walkingPlace,tripGroups} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {summer:p}=map.street,s=simulation(map)
const point=q=>q.slice(0,2)
const shop=id=>catalog.find(q=>q.id===id)

test('El brazo de arena y el agua alternan al norte de cada espigón',()=>{
 const line=tideLine(map.shore)
 assert.equal(line.length,map.shore.length+5)
 assert.deepEqual(mainland(line),map.shore)
 const tide=tideSections(map.shore)
 for(const z of [2960,2970,2985,3435,3452]){
   const {inner,outer}=tide.section(z),land=lineX(map.shore,z)
   assert.ok(land<inner(z)&&inner(z)<outer(z))
   for(const [x,ok] of [[land-2,true],[land+1,false],[inner(z)-.7,false],[inner(z)+2,true],[outer(z)-2,true],[outer(z)+.7,false]]){
     assert.equal(p.sand([x,z]),ok)
     assert.equal(s.safe([x,z],.41),ok,x+','+z)
   }
 }
 for(const z of [2993.3,3000,3458]){
   const {inner,outer}=tide.section(z)
   assert.equal(inner,null)
   assert.ok(s.safe([outer(z)-2,z],.38))
   assert.ok(!s.safe([outer(z)+1,z],.38))
 }
})
test('Las catorce pasarelas cruzan las aberturas sin invadir el agua ni los puestos',()=>{
 assert.equal(p.paths.length,14)
 assert.equal(p.paths.find(q=>q.t===3077.5).w,2.4)
 assert.ok(Math.abs(p.paths.reduce((a,b)=>a+b.length,0)-827.9)<.1)
 for(const {t,w,p:path,length} of p.paths){
   assert.equal(dist(...path),length)
   const position=(d,x)=>point(offset(p.at(t),d,x))
   for(let d=9.33;d<=length+11.86;d+=.18){
     for(const x of [0,.38-w*.5,w*.5-.38]){
       const q=position(d,x)
       assert.ok(s.safe(q,.38),t+' '+d+' '+x)
       if(d>=12.26)assert.equal(map.street.pavement(q),.099)
     }
   }
   for(const x of [-w*.5,w*.5])assert.ok(p.sand(position(11.86+length,x)))
   for(const f of p.items)for(const v of f.p)assert.ok(segment(...v,...path).d>w*.5+.52)
 }
})
test('Los dos lotes de hamacas, la Biblioteca del Mar y los servicios tienen espacio sobre arena seca',()=>{
 assert.equal(p.shade.length,2)
 assert.equal(p.items.filter(f=>f.summer==='shade').length,48)
 for(const {base,parasols} of p.shade){
   assert.equal(parasols.length,24)
   for(const q of footprint(base,12.5,32))assert.ok(p.sand(q))
   assert.ok(p.sand(offset(base,12.5,0)))
   assert.ok(!p.sand(offset(base,13,0)))
 }
 assert.equal(p.toilets.length,2)
 assert.equal(p.towers.length,2)
 assert.equal(p.showers.length,8)
 assert.equal(p.books.grove.length,30)
 assert.ok(dist(p.books.base,[242.6,3043])<.13)
 assert.ok(footprint(p.waterPark,25,40).every(q=>!p.sand(q)))
 const huts=buildingIndex(stalls)
 for(const f of p.items){
   for(const q of f.p){
     assert.ok(p.sand(q))
     assert.ok(!huts(...q,.015),f.summer+' '+q)
   }
 }
 for(const id of ['hawai','xert','biblioteca-porche','hamacas-hawai','rocas','vistamar','poseidon','futbol-playa','helio-tarde']){
   const t=trips.find(v=>v.id===id)
   assert.ok(t.first&&s.safe(t.walk,.46)&&tripGroups.Costa.includes(id))
   assert.equal(walkingPlace(t.walk),t.name)
 }
})
test('Bora Bora conserva el muro trasero con una terraza transitable entre los postes',()=>{
 const index=13073,b=map.buildings[index],clipped=shopMap(map).buildings[index]
 assert.equal(facadeBuilding(clipped,index),clipped)
 assert.notEqual(clipped,b)
 assert.ok(Math.abs(dist(b.p[0],clipped.p[0])-9.5)<.02)
 assert.deepEqual(clipped.p.slice(1,3),b.p.slice(1,3))
 assert.equal(shop('bora-bora').wall[0],index)
 assert.equal(shop('bora-bora').tables,undefined)
 assert.equal(shop('supermercado-kon-tiki').wall[0],13034)
 assert.ok(dist(shop('biblioteca-del-mar-heliopolis').p,p.books.base)<2.4)
 assert.ok(collides(b.p,...point(p.cafe.origin),0))
 assert.ok(!buildingIndex([b])(...point(p.cafe.origin),.38))
 assert.equal(p.cafe.tables.length,16)
 assert.ok(!s.safe(point(offset(p.cafe.origin,-5.76,0)),.38))
 for(let i=-4.04;i<18;i+=.14)assert.ok(s.safe(point(offset(p.cafe.origin,i,0)),.38))
 for(const q of [...p.cafe.posts,...p.cafe.tables,...p.books.seats])assert.ok(!s.safe(point(q),.38))
})
test('Ambas escaleras del 162 desembocan en el pasillo entre las mesas de la pizzería',()=>{
 const {dining,stairs}=p.stops
 assert.equal(stairs.length,10)
 const row=shop('2000')
 assert.equal(row.wall[0],13939)
 assert.ok(dist(dining,row.walk)>20)
 assert.equal(row.tables,undefined)
 for(const sign of [-1,1]){
   let previous
   for(let x=11.6;x>.61;x-=.05){
     const z=4.68*sign*Math.max(0,Math.min(1,(x-7.94)*2.3))
     const q=point(offset(dining,x,z))
     assert.ok(s.safe(q,.4),q.join(','))
     const y=map.street.height(...q)+map.street.pavement(q)
     if(previous!==undefined)assert.ok(Math.abs(y-previous)<.19,x+' '+y+' '+previous)
     previous=y
   }
 }
 assert.ok(!s.safe(point(offset(dining,9.023,0)),.38))
})
test('Las barandillas de Estoril, las verjas del 220 y los restaurantes dejan pasar a pie',()=>{
 const {orange,portal,columbretes,tartufo}=p.stops
 for(const [q,n] of [[orange,16],[tartufo,10],[columbretes,13]]){
   for(let i=.66;i<n;i+=.102)assert.ok(s.safe(point(offset(q,i,0)),.43),q+' a '+i)
 }
 for(const sign of [-1,1]){
   assert.ok(!s.safe(point(offset(orange,7.63,sign*1.748+.157)),.26))
   assert.ok(!s.safe(point(offset(tartufo,3.603,sign*2.36)),.26))
 }
 assert.ok(!s.safe(point(offset(portal,3.575,0)),.26))
 assert.ok(!s.safe(point(portal),.26))
 for(const [id,q] of [['il-tartufo',tartufo],['orange-costa-sl',orange]]){
   assert.ok(dist(q,shop(id).p)<.05)
   assert.equal(shop(id).tables,undefined)
 }
 const tide=p.stops.deck[12]
 assert.ok(dist(tide.q,columbretes)<5.1)
 assert.ok(tide.p.every(p.sand))
 for(const {top,q:[x,z]} of p.stops.deck){
   const y=map.street.height(x,z)+map.street.pavement([x,z])
   assert.ok(Math.abs(y-top)<.015,[x,z,y,top].join())
 }
})
test('Los comensales y lectores miran hacia una mesa real sin repetir asiento en la misma franja',()=>{
 const total=hour=>p.guests.filter(g=>seatedAt(g,hour))
 assert.equal(total(14).length,42)
 assert.equal(total(21.3).length,24)
 assert.equal(total(0).length,0)
 for(const g of p.guests){
   assert.ok(g.sitting>.63&&g.sitting<1.37)
   assert.ok(!s.safe(g.p,.19))
   assert.ok(dist(move(g.p,g.a,dist(g.p,g.table)),g.table)<1e-6)
 }
 for(let h=0;h<24;h+=.1){
   const active=total(h)
   assert.equal(new Set(active.map(q=>q.p.join())).size,active.length)
 }
})
test('Los jardines tienen un paso continuo y reservan el suelo de las cuatro entradas',()=>{
 const {courts}=p.gardens
 assert.deepEqual(courts.map(q=>q.number),[206,226,250,258])
 for(const {door,depth,shrubs,palms} of courts){
   for(let i=0;i<depth+1;i+=.14){
     const q=point(offset(door,-i+.56,0))
     assert.ok(s.safe(q,.44))
     if(i>1)assert.ok(p.reserved(...q))
   }
   for(const [q] of palms){
     assert.ok(!s.safe(point(q),.32))
     assert.ok(!shrubs.some(r=>dist(q,r)<.823))
   }
 }
 for(const id of ['torres-rocas','torres-vistamar','miradores-del-250','torres-del-258','estoril','comer-en-el-220','terraza-del-162']){
   const t=trips.find(v=>v.id===id)
   assert.ok(t.first&&s.safe(t.walk,.46)&&tripGroups.Costa.includes(id))
   assert.ok(t.lift>=-1.4&&t.lift<=6)
 }
})
test('Las cuatro familias de balcones conservan los mismos acabados entre sectores y al volar',()=>{
 const group=map.buildings.filter(b=>apartmentBand(...b.p[0])!==undefined&&b.h>34)
 assert.equal(group.length,26)
 const ids=group.map(b=>skinStyle(b.p[0],b.h,true))
 assert.deepEqual([12,13,14,15].map(b=>ids.filter(a=>a===b).length),[6,13,3,4])
 const packet=recipe(group,0,0,map.street.height,s.edge)
 const trim=details(packet)
 assert.ok(trim.length>3200*STRIDE&&trim.every(Number.isFinite))
 assert.equal(trim.length%STRIDE,0)
 for(let i=0;i<trim.length;i+=STRIDE)assert.ok(trim[i+5]>0&&trim[i+6]>0&&trim[i+7]>0)
 const close=shell(packet),far=skyline(packet)
 assert.ok(far.tops.position.every(Number.isFinite))
 assert.ok(close.skin.uv.every(Number.isFinite))
 assert.deepEqual(new Set(close.skin.uv.filter((_,i)=>i%2).map(y=>Math.floor(y/courses))),new Set(ids))
})
test('Las sombrillas particulares no ocupan la orilla ni las pasarelas ni las pistas',()=>{
 assert.equal(p.picnics.length,81)
 assert.equal(p.picnics.reduce((n,q)=>n+1+q.two,0),139)
 for(const {p:q} of p.picnics){
   assert.ok(footprint(q,9,10).every(p.sand))
   assert.ok(!nearStone(q[0],q[1],9)&&!p.near(q[0],q[1],3.8))
   assert.ok(!s.safe(point(q),.21))
   assert.ok(dist(q,p.ball)>=15&&dist(q,p.goal)>=18)
 }
})
test('La escena de verano reúne los rótulos, el pórtico y las tres galerías en lotes válidos',t=>{
 const scene=new Scene(),signs=[],palms=[],batch=new Batch(scene)
 const ctx={fillRect(){},fillText(value){signs.push(value)}}
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 summerView({scene,batch,plan:p,plants:{Seto:box},height:map.street.height,palm:(...v)=>palms.push(v)})
 let rentals=0,privateShades=0
 for(const {items,shape} of batch.list.values())if(shape.hasAttribute('color')){
   for(const [matrix,color] of items){
     const scale=new Vector3().setFromMatrixScale(matrix)
     const official=Math.abs(scale.x-1.53)<.001
     if(official)rentals++
     else privateShades++
     assert.equal(color.getHex(),0xffffff)
     assert.ok(scale.distanceTo(official?new Vector3(1.53,1.15,1.53):new Vector3(1.195,.786,1.195))<.001)
   }
 }
 assert.equal(rentals,48)
 assert.equal(privateShades,81)
 batch.flush()
 assert.equal(box.userData.finishMaterial,undefined,'La celosía no debe aplicarse al resto del mobiliario')
 for(const sign of ['HAWAI','KON-TIKI','BORA  ~  BORA','LECTURA','Hamacas','Platja accessible','Vigilància','PARC AQUÀTIC','LAS  ROCAS','VISTAMAR  I','VISTAMAR  II','ESTORIL','Tasca   EL POLLO','Il Tartufo','Sara Tiendas','Columbretes'])assert.ok(signs.includes(sign),sign)
 assert.equal(palms.length,54)
 assert.ok(palms.flat().every(Number.isFinite))
 for(const m of scene.children){
   assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 }
})
