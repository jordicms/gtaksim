import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry,Color} from 'three'
import {Batch,Surface} from '../src/art.js'
import {landColour,green} from '../src/region.js'
import {survey} from '../src/survey.js'
import {torresPlan,evian,promenade,waterEdge} from '../src/torres.js'
import {torresView} from '../src/torresView.js'
import {recipe,details,shell,skyline} from '../src/blocks.js'
import {offset,footprint} from '../src/ratlla.js'
import {buildingIndex,collides,dist,move,segment,yaw} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {tripIndex,matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{torres}}=map.street
const solids=buildingIndex(map.buildings)
const {buildings,fronts}=cityBlocks(map)
const of=type=>torres.items.filter(o=>o.type===type)
const at=(...args)=>offset(...args).slice(0,2)

test('La tienda de bicicletas pasa a Évian, los cuatro bajos de Castelló se suceden sin duplicar la tienda',()=>{
 const get=id=>catalog.find(t=>t.id===id)
 const corners=[
   ['enredados',18183,11,374568960],['33studio',18183,28,23946286],
   ['mitacci',18212,2,374568960],['ujibike',18244,13,374568960],
   ['tintoreria-les-torres',18219,16,23945682],['aigua-sens',18219,19,23946286]
 ]
 for(const [id,index,i,way] of corners){
   const t=get(id),b=buildings[index]
   assert.deepEqual(t.wall.slice(0,2),[index,i],id)
   assert.equal(fronts.get(b)[i].way,way,id)
   assert.equal(fronts.get(b)[i].stores.filter(t=>!t.corner).length,1)
 }
 assert.equal(get('ujibike').address,'Évian-les-Bains, 19')
 const as=fronts.get(buildings[17832])
 const shops=as[5].stores.slice().sort((a,b)=>a.left-b.left)
 assert.deepEqual(shops.map(s=>s.id),['sedano-interiorismo','kushala','aura','istanbul'])
 // Directory widths are rounded to the centimetre.
 assert.ok(shops[0].left<.005)
 for(let i=1;i<shops.length;i++)assert.equal(shops[i-1].right,shops[i].left)
 assert.equal(as[6].stores[0].panel,'sedano-puerta')
 assert.equal(as[7].stores[0].panel,'sedano-lateral')
 assert.ok(!get('portal-castello-62').alias.includes('Sedano'))
 assert.equal(tripIndex('?vista=local-sedano'),tripIndex('?vista=local-sedano-interiorismo'))
 for(const [name,id] of [
   ['Uji Bike','ujibike'],['Pressing','tintoreria-les-torres'],['33 Studio','33studio'],
   ['La Masia Carles Salvador','33studio'],['Estambul','istanbul'],['Aura','aura'],
   ['Kushala','kushala'],['Muebles Sedano','sedano-interiorismo'],['Zapatería Sara','portal-castello-62']
 ])assert.equal(matchingTrips(tripGroups.Todos,name)[0],'local-'+id,name)
})

test('La Masia conserva ocho miradores y el mismo perfil al alejar la cámara',()=>{
 const b=buildings[18183]
 assert.equal(b.p.length,30)
 assert.equal(map.buildings[18183].p.length,38)
 for(const i of [18182,18185,18187,18189,18192,18193,18194,18195]){
   const g=recipe([buildings[i]],0,0,height,()=>0,fronts)
   const part=g.group[0]
   assert.ok(part.overhang&&part.hotel.oriel)
   assert.ok(part.p.every(v=>part.base>=height(...v)+3.08))
   assert.ok(details(g).every(Number.isFinite))
   const near=shell(g).tops,far=skyline(g).tops
   assert.ok(far.position.length<near.position.length)
   for(const mesh of [near,far]){
     const colors=new Set()
     assert.ok(mesh.position.every(Number.isFinite))
     for(let j=0;j<mesh.color.length;j+=3)colors.add(new Color().fromArray(mesh.color,j).getHex())
     assert.ok(colors.has(0xf2d89d)&&colors.has(0x505458))
   }
 }
 const row=fronts.get(buildings[18222])[3].stores
 assert.equal(row.length,3)
 assert.ok(row.every(s=>s.corner&&s.panel==='evian-zocalo'))
 for(const i of [18183,18222,18244,18219,17832]){
   const g=recipe([buildings[i]],0,0,height,()=>0,fronts)
   assert.ok(details(g).every(Number.isFinite))
   for(const m of Object.values(shell(g)))assert.ok(m.position.every(Number.isFinite))
 }
})

test('El arbolado, las bicis y los pasamanos dejan libres las calzadas y los edificios',()=>{
 assert.equal(torresPlan({roads:[]},[],[]),undefined)
 const roads=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-778&&x>-925&&z<425&&z>298))
 const previous=[]
 for(const {p,type,w,d} of torres.items){
   const poly=footprint(p,w,d)
   const samples=poly.flatMap((v,k)=>[v,v.map((x,j)=>.5*(x+poly[(k+1)%4][j]))]).concat([p.slice(0,2)])
   for(const a of samples){
     assert.ok(!solids(...a,.001),type+' y edificio')
     for(const q of previous){
       if(type!=='rail'||q.type!=='rail')assert.ok(!collides(q.poly,...a,.001),type+' y '+q.type)
     }
     for(const r of roads)for(let j=1;j<r.p.length;j++)
       assert.ok(segment(...a,r.p[j-1],r.p[j]).d>laneWidth(r)/2+.149,type+' y '+r.id)
   }
   previous.push({poly,type})
 }
})

test('El paseo queda abierto al doblar el canal y las dos aceras permiten acceder a las tiendas',()=>{
 const s=simulation(map)
 s.free()
 s.time=805;s.goldRun=true
 const trails=[promenade,[...promenade].reverse(),[at(evian,-22,5.975),at(evian,22,5.975)],
   [at(evian,-22,-5.868),at(evian,9,-5.868)],[at(evian,10,-3.93),at(evian,23,-3.93)]]
 for(const id of ['ujibike','tintoreria-les-torres','enredados','mitacci','aigua-sens','33studio','aura','kushala','istanbul','sedano-interiorismo']){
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
 assert.equal(of('rental').length,3)
 assert.equal(of('container').length,3)
 assert.equal(of('bench').length,6)
 // Cinco junto a la baranda y cinco en el bordillo, como en la foto de 2024.
 assert.equal(of('sapling').length,10)
 assert.equal(of('globe').length,6)
 const length=waterEdge.slice(1).reduce((sum,p,i)=>sum+dist(p,waterEdge[i]),0)
 assert.ok(Math.abs(of('rail').reduce((n,t)=>n+t.w,0)-length)<.001)
})

test('Se puede tomar cualquiera de los trece coches de Évian y Carles Salvador y salir entre los dos de al lado con ambas físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 const stop=trips.find(t=>t.id==='local-33studio')
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(let i=0;i<13;i++){
     jump(s,stop)
     s.goldRun=true
     const cars=s.parked.filter(t=>t.torres)
     assert.equal(cars.length,13)
     const v=cars[i],k=i<4||i>=7?-1:1,start=v.p
     s.foot=move(v.p,v.a,0,1.66*k)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42))
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.torres).length,12)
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

test('El Farcha y el cauce de Isaac Peral, hasta la playa, quedan secos en verano. Los otros cursos conservan su color',()=>{
 const water=map.surfaces.filter(([k])=>k==='water')
 const dry=water.filter(([k,p])=>landColour(k,p)!==green.water)
 assert.equal(dry.length,3)
 const byBank=(x,z)=>dry.find(([,p])=>p.some(([u,v])=>x===u&&z===v))
 assert.equal(landColour(...byBank(-804.6,322.7)),'#d5c9b0')
 assert.equal(landColour(...byBank(-1213.3,436.2)),'#c7ac8e')
 // De Romerets a la playa: seco en la ortofoto.
 assert.equal(landColour(...byBank(-741.6,142.1)),'#c7ac8e')
})

test('Farolas, bancos y portabicicletas se comparten sin añadir texturas al tramo',()=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[]
 const stub=new BoxGeometry(),props={Banco:stub,Papelera:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 torresView({batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,paint,strip,lights},torres.items)
 assert.equal(lights.length,of('lamp').length+of('globe').length)
 assert.equal(scene.children.length,0)
 assert.ok(paving.p.length>0&&paving.p.every(Number.isFinite))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
 }
})
