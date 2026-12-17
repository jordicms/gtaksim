import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Color} from 'three'
import {Surface} from '../src/art.js'
import {survey} from '../src/survey.js'
import {desert,peral,navesPlan} from '../src/naves.js'
import {serviceRoof} from '../src/shedRoofs.js'
import {recipe,details,shell,skyline} from '../src/blocks.js'
import {offset,footprint} from '../src/ratlla.js'
import {buildingIndex,collides,dist,move,segment,yaw} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {simulation} from '../src/sim.js'
import {initialize} from '../src/rapier.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {catalog} from '../src/shops.js'
import {matchingTrips,tripGroups,trips,jump} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {height,town:{naves}}=map.street
const solids=buildingIndex(map.buildings)
const {buildings,fronts}=cityBlocks(map)
const of=type=>naves.items.filter(o=>o.type===type)
const at=(...args)=>offset(...args).slice(0,2)

const frontsById={
 'morales-air-cooled':[16862,1],'almacen-municipal':[16863,3],reformamos:[16868,2],fobesa:[16871,0],
 'aluminios-soliva':[16874,0],'benimat-gamma':[16878,3],'hielos-la-polar':[16885,4],
 'eventos-molimar':[16883,5],'motorcasim-s-l':[16888,3]
}
test('El callejero distingue las tres entradas de servicio y cada nave de Isaac Peral',()=>{
 for(const [id,edge] of Object.entries(frontsById)){
   const t=catalog.find(t=>t.id===id)
   assert.deepEqual(t.wall.slice(0,2),edge,id)
   const f=fronts.get(buildings[edge[0]])[edge[1]]
   assert.equal(f.curb,0)
   assert.ok(f.way)
   assert.equal(f.stores.filter(t=>!t.corner&&t.id===id).length,1)
 }
 assert.equal(catalog.filter(t=>t.id==='fobesa').length,1)
 for(const [name,id] of [
   ['Chapa y pintura Morales','morales-air-cooled'],['Brigada de obras','almacen-municipal'],
   ['Reformamos','reformamos'],['Miguel Asin','reformamos'],['Fobesa','fobesa'],
   ['Soliva','aluminios-soliva'],['Benimat','benimat-gamma'],['La Polar','hielos-la-polar'],
   ['Catering Molimar','eventos-molimar'],['Motorcasim Isaac Peral','motorcasim-s-l'],
   ['Motorcasim Albéniz','motorcasim-albeniz']
 ])assert.equal(matchingTrips(tripGroups.Todos,name)[0],'local-'+id,name)
})
test('Los solares conservan su planta original. El cobertizo es transitable y las naves tienen puertas altas',()=>{
 const original=map.buildings[16867].p
 assert.equal(original.length,5)
 assert.deepEqual(buildings[16867].p,[original[0],original[1],original[4]])
 assert.equal(map.buildings[16871].levels,1)
 assert.equal(buildings[16871].levels,2)
 assert.equal(of('post').length,18)
 assert.equal(of('lorry').length,2)
 assert.equal(of('van').length,7)
 for(let x=98;x<118;x+=1.3)assert.ok(!solids(...at(desert,x,13),.42))
 for(const i of [16861,16862,16863,16864,16867,16868,16869,16870,16871,16872,16874,16876,16878,16879,16883,16885,16888,16889]){
   const g=recipe([buildings[i]],0,0,height,()=>0,fronts)
   const part=g.group[0]
   assert.ok(part.hotel&&part.civic,i)
   assert.ok(part.h>=5.8,i)
   assert.ok(details(g).every(Number.isFinite),i)
   const layers=shell(g)
   assert.ok(layers.shops.position.length>0)
   for(const m of Object.values(layers))if(m)assert.ok(m.position.every(Number.isFinite),i)
   assert.ok(skyline(g).tops.position.every(Number.isFinite))
 }
})
test('Las hileras de paneles y las franjas de luz se quedan dentro del contorno a ambos niveles de detalle',()=>{
 for(const i of [16861,16869,16870,16878,16879,16885]){
   const g=recipe([buildings[i]],0,0,height,()=>0,fronts)
   const b=g.group[0],kind=b.hotel.serviceRoof
   assert.ok(kind)
   const near=new Surface(),far=new Surface()
   serviceRoof(near,kind,0,false)
   serviceRoof(far,kind,0,true)
   assert.ok(far.p.length>0&&(kind==='red'||far.p.length<near.p.length))
   for(const {p} of [near,far])for(let j=0;j<p.length;j+=3){
     assert.ok(collides(b.p,p[j],p[j+2],0),kind)
     assert.ok(p[j+1]>0&&p[j+1]<.5)
   }
   for(const [index,mesh] of [shell(g).tops,skyline(g).tops].entries()){
     const colors=new Set()
     for(let j=0;j<mesh.color.length;j+=3)colors.add(new Color().fromArray(mesh.color,j).getHex())
     assert.ok(colors.has(kind==='red'?0xe1d3be:index?0x3a526a:0x344b63))
   }
 }
})
test('Los cierres, camiones y patios dejan libres las calzadas y los edificios',()=>{
 assert.equal(navesPlan({roads:[]},[],[]),undefined)
 const roads=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>x<-1210&&x>-1422&&z<468&&z>249))
 const previous=[]
 for(const {p,type,w,d} of naves.items){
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

test('Se llega corriendo desde la calle hasta las nueve fachadas, incluso entre los dos cobertizos',()=>{
 const s=simulation(map)
 s.free()
 s.time=805;s.goldRun=true
 const trails=[[at(peral,10,-7.65),at(peral,152,-7.65)]]
 const gates={'morales-air-cooled':38.37,'almacen-municipal':63.21,reformamos:106.87,fobesa:142.18}
 for(const id of Object.keys(frontsById)){
   const {p,walk}=catalog.find(t=>t.id===id)
   const end=move(p,yaw(p,walk),.712)
   const path=gates[id]?[at(desert,gates[id],3.665),walk]:[walk]
   trails.push([...path,end])
 }
 for(const trail of trails){
   s.foot=trail[0]
   for(const q of trail.slice(1)){
     s.angle=yaw(s.foot,q)
     for(let j=0;j<1015&&dist(s.foot,q)>.09;j++)s.tick(1/60,{up:true,run:true})
     assert.ok(dist(s.foot,q)<.1,'paso hasta '+q+' desde '+s.foot)
   }
 }
})

test('Los veinte coches del polígono se pueden coger y sacar a la calzada con las dos físicas',async()=>{
 const api=await initialize()
 const s=simulation(map)
 const stop=trips.find(t=>t.id==='local-morales-air-cooled')
 for(const rapier of [false,true]){
   if(rapier)await s.physics.select(async()=>api)
   for(let i=0;i<20;i++){
     jump(s,stop)
     s.goldRun=true
     const cars=s.parked.filter(t=>t.naves)
     assert.equal(cars.length,20)
     const v=cars[i],k=i>=14?-1:1,start=v.p
     s.foot=move(v.p,v.a,0,1.59*k)
     s.angle=yaw(s.foot,v.p)
     assert.ok(s.walkable(s.foot,.42))
     assert.ok(s.rides().some(t=>t.target===v))
     s.toggle(v)
     assert.equal(s.parked.filter(t=>t.naves).length,19)
     // Leave the forecourt and angled bays straight ahead. Merge
     // from the parallel bays with a turn towards the traffic lane.
     const along=i<4?[16.89,10.07,15.92,15.92][i]:i<11?6.24:9.1
     const shift=i<11?0:i<14?3.11:3.64
     const target=move(start,v.a,along,shift*k)
     for(let j=0;j<485&&dist(start,s.car)<Math.hypot(along,shift);j++){
       const angle=(s.angle-v.a)*k
       const lateral=dist(s.car,move(start,v.a,dist(start,s.car)))
       const aim=Math.min(.952,(shift-lateral)*.438)
       const turn=shift?Math.min(1,Math.max(-1,(aim-angle)*4.84))*k:0
       s.tick(1/60,{up:s.speed<3.51,right:turn})
     }
     assert.equal(s.damage,0,'daños en la plaza '+i+' con Rapier '+rapier)
     assert.ok(dist(s.car,target)<1.07,'plaza '+i+' en '+s.car)
   }
   assert.equal(s.physics.selected,rapier)
 }
})
