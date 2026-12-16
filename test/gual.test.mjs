import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry,Color} from 'three'
import {Batch,Surface} from '../src/art.js'
import {survey} from '../src/survey.js'
import {gualPlan,alley,gate,house,bodega} from '../src/gual.js'
import {gualView} from '../src/gualView.js'
import {tileRoofs} from '../src/tileRoofs.js'
import {recipe,details,shell,skyline} from '../src/blocks.js'
import {brickwork} from '../src/brickwork.js'
import {offset,footprint} from '../src/ratlla.js'
import {seatedAt} from '../src/evening.js'
import {buildingIndex,collides,dist,move,segment,yaw} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {tripIndex,matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{gual}}=map.street
const solids=buildingIndex(map.buildings),fixtures=buildingIndex(map.street.obstacles)
const {buildings,fronts}=cityBlocks(map)
const of=type=>gual.items.filter(o=>o.type===type)
const at=(...args)=>offset(...args).slice(0,2)

test('Gual tiene dos calzadas y una única ficha, con cuatro puertas y la antigua búsqueda de Marabrasa',()=>{
 const rows=[['Snap School of Languages','snap',17433,63],['Clínica Dental Urko Tárrega','clinica-urko-tarrega',17433,64],
   ['Centro Educativo Mediterráneo','centro-educativo-mediterraneo',17433,70],['Mara Brasa','mara-brasa',18163,6],
   ['Carmelitano','carmelitano',16857,9]]
 for(const [name,id,bi,i] of rows){
   const rec=catalog.find(t=>t.id===id)
   assert.equal(matchingTrips(tripGroups.Todos,name)[0],'local-'+id)
   assert.deepEqual(rec.wall.slice(0,2),[bi,i])
   const [main]=fronts.get(buildings[bi])[i].stores.filter(f=>!f.corner)
   assert.equal(main.id,id)
   assert.ok(main.elevation>=0)
   assert.ok(gual.reserved(...rec.walk))
 }
 const lanes=map.roads.filter(t=>[24020175,24020118].includes(t.id))
 assert.equal(lanes.length,2)
 for(const road of lanes)assert.ok(road.one&&road.p[0][0]<road.p.at(-1)[0])
 const [only]=matchingTrips(tripGroups.Calles,'Jutge Manuel Gual')
 assert.equal(only,'calle-carrer-del-jutge-manuel-gual')
 assert.equal(trips[tripIndex('?vista=local-mara-brasa')].shop.address,'Av. Castelló, 45')
 const shops=[...fronts].flatMap(([,faces])=>Object.values(faces)
   .filter(f=>lanes.some(r=>r.id===f.way)).flatMap(f=>f.stores?.filter(t=>!t.corner).map(t=>t.id)||[]))
 assert.deepEqual(shops.sort(),['b-travel','centro-educativo-mediterraneo','clinica-urko-tarrega','snap'])
})

test('El cruce conserva los voladizos, los toldos y la verja sin cerrar los bajos',()=>{
 const b=buildings[16857]
 assert.equal(fronts.get(b)[9].way,192284281)
 const sides=[...fronts.get(b)[9].stores].sort((a,b)=>a.left-b.left)
 assert.equal(sides.length,3)
 assert.ok(sides.every(t=>t.gallery>=0))
 assert.ok(Math.abs((sides[1].left+sides[1].right)-dist(b.p[9],b.p[10]))<.01)
 const block=recipe([b],0,0,height,()=>0,fronts)
 assert.equal(block.group[0].levels,2)
 assert.ok(block.group[0].h>8&&details(block).every(Number.isFinite))
 for(const i of [17434,17436,17438,18160]){
   const {p}=buildings[i]
   assert.equal(recipe([buildings[i]],0,0,height,()=>0,fronts).group.length,0)
   const mid=p.reduce((q,a)=>q.map((v,k)=>v+a[k]/p.length),[0,0])
   assert.ok(!solids(...mid,.001),i)
 }
 assert.ok(fixtures(...at(gate,0,0),.09))
 for(const s of [-1,1])assert.ok(!fixtures(...at(gate,s*2.85,0),.46))
})

test('Los paneles rojos y amarillos de la otra acera siguen en la silueta lejana',()=>{
 const b=buildings[17429],group=recipe([b],0,0,height,()=>0,fronts)
 assert.equal(Object.keys(group.group[0].fronts).length,4)
 const near=shell(group).tops,far=skyline(group).tops
 for(const mesh of [near,far]){
   assert.ok(mesh.position.every(Number.isFinite))
   const colors=new Set()
   for(let j=0;j<mesh.color.length;j+=3)colors.add(new Color().fromArray(mesh.color,j).getHex())
   assert.ok(colors.has(0xeeab26)&&colors.has(0xb73335))
 }
})

test('El arbolado, los bancos, las mesas y la tapia dejan libres las calzadas y los edificios',()=>{
 assert.equal(gualPlan({roads:[]},[],[]),undefined)
 const roads=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-963&&x>-1110&&z<457&&z>390))
 const previous=[]
 for(const {p,type,w,d} of gual.items){
   const poly=footprint(p,w,d)
   const samples=poly.flatMap((v,k)=>[v,v.map((x,j)=>.5*(x+poly[(k+1)%4][j]))]).concat([p.slice(0,2)])
   for(const a of samples){
     assert.ok(!solids(...a,.001),type+' y edificio')
     for(const q of previous){
       assert.ok(!collides(q.poly,...a,.001),type+' y '+q.type)
     }
     for(const r of roads)for(let j=1;j<r.p.length;j++)
       assert.ok(segment(...a,r.p[j-1],r.p[j]).d>laneWidth(r)/2+.149,type+' y '+r.id)
   }
   previous.push({poly,type})
 }
})

test('El paseo queda libre de punta a punta y las dos cancelas dan paso a pie hasta la casa',()=>{
 const s=simulation(map)
 s.free()
 s.time=805;s.goldRun=true
 const trails=[
   [at(alley,-34,0),at(bodega,0,13.47),at(bodega,0,.866)],
   [at(alley,-36,0),at(alley,0,0),at(alley,28.5,0)],
   ...[-20.25,21].map(x=>[at(alley,x,-10.51),at(alley,x,10)]),
   [at(gate,-2.91,4),at(gate,-2.91,-.9),at(house,.14,4.668),at(house,0,.795)],
   [at(gate,2.911,4),at(gate,2.911,-1.041),at(house,9.79,.321)],
   [at(house,5.984,4.074),at(house,0,4.131),at(house,0,.74)]]
 for(const id of ['snap','clinica-urko-tarrega','centro-educativo-mediterraneo','mara-brasa']){
   const {p,walk}=catalog.find(t=>t.id===id)
   trails.push([walk,move(p,yaw(p,walk),.654)])
 }
 for(const trail of trails){
   s.foot=trail[0]
   for(const q of trail.slice(1)){
     s.angle=yaw(s.foot,q)
     for(let j=0;j<390&&dist(s.foot,q)>.09;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.1,'paso hasta '+q+' desde '+s.foot)
   }
 }
 assert.equal(of('table').length,8)
 assert.equal(of('palm').length,22)
 assert.equal(of('prohibited').length,2)
 assert.equal(s.patioGuests.length,27)
 for(const t of [14,21]){
   const guests=s.patioGuests.filter(q=>seatedAt(q,t))
   assert.ok(guests.length>=10)
   for(const q of guests){
     assert.equal(q.venue,'mara-brasa')
     assert.ok(of('table').some(t=>dist(t.p,q.table)<.001))
     assert.ok(Math.abs(dist(q.p,q.table)-.573)<.001)
   }
 }
 assert.equal(s.patioGuests.filter(q=>seatedAt(q,5)).length,0)
})

test('Se puede tomar cualquiera de los ocho coches y salir entre los dos de al lado con ambas físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 const stop=trips.find(t=>t.id==='local-centro-educativo-mediterraneo')
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(let i=0;i<8;i++){
     jump(s,stop)
     s.goldRun=true
     const cars=s.parked.filter(t=>t.gual)
     assert.equal(cars.length,8)
     const v=cars[i],k=i<4?1:-1,start=v.p
     s.foot=move(v.p,v.a,0,1.66*k)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42))
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.gual).length,7)
     // A longer car needs to reverse a little before turning into the lane.
     if(v.seed>=.43){
       for(let j=0;j<90&&dist(s.car,start)<.93;j++)s.tick(1/60,{down:s.speed>-1.6})
       for(let j=0;j<36&&s.speed<-.09;j++)s.tick(1/60,{up:true})
     }
     const target=move(start,v.a,9,3.41*k)
     for(let j=0;j<380&&dist(start,s.car)<9.26;j++){
       const angle=(s.angle-v.a)*k
       const lateral=dist(s.car,move(start,v.a,dist(start,s.car)))
       const aim=Math.min(.952,(3.41-lateral)*.438)
       const turn=Math.min(1,Math.max(-1,(aim-angle)*4.84))*k
       s.tick(1/60,{up:s.speed<3.51,right:turn})
     }
     assert.equal(s.damage,0,'daños en la plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,target)<1.07,'plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})

test('Las tejas y los ladrillos usan normales compartidas y mantienen coordenadas finitas',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[],palms=[]
 const stub=new BoxGeometry(),props={Banco:stub,Papelera:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={fillRect(){},beginPath(){},fillText(){},fill(){},arc(){},moveTo(){},bezierCurveTo(){},stroke(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const view={batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights,palm:(x,z,h,w)=>palms.push(w)}
 gualView(view,gual.items)
 assert.equal(palms.length,22)
 assert.ok(palms.every(w=>w>0&&w<.9))
 assert.ok(lights.length>=12)
 assert.equal(scene.children.length,3)
 const [roof,brick,signs]=scene.children
 assert.equal(signs.material.map.image.width,864)
 assert.equal(signs.material.map.image.height,512)
 assert.equal(brick.material.normalMap.colorSpace,'')
 for(const obj of [signs,brick]){
   const {position,uv}=obj.geometry.attributes
   assert.ok(position.array.every(Number.isFinite)&&uv.array.every(Number.isFinite))
 }
 assert.ok(signs.geometry.attributes.uv.array.every(x=>x>=0&&x<=1))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
 const white=brickwork(view,gate)
 white.at({p:gate,y0:height(...gate)})(0,0,1.4,6,2.8,.15)
 white.finish()
 const home=scene.children[3].material
 assert.equal(home.map,brick.material.map)
 assert.equal(home.normalMap,brick.material.normalMap)
 assert.notEqual(home.color.getHex(),brick.material.color.getHex())
 const tiles=tileRoofs(view)
 tiles.saddle(house,8,7,5,.79);tiles.finish()
 assert.equal(roof.material.normalMap.colorSpace,'')
 assert.equal(scene.children[4].material,roof.material)
})
