import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {galleryPlan} from '../src/parcelasA/terrazasAbiertas.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {seafront,surveyedPromenade} from '../src/parcelasA/tapiasArtola.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe,shell,skyline,details} from '../src/blocks.js'
import {dist,yaw} from '../src/geo.js'
import {trips,jump} from '../src/trips.js'
import {shopPin} from '../src/shopRoutes.js'
import {torreWalks} from '../src/parcelasA/pasosTorre.js'
import {Surface} from '../src/art.js'
import {walk,lineSafe} from '../scripts/parcelas-a/pie.mjs'

const map={...data,street:survey(data)},s=simulation(map),lots=lotPlan(map)
const h=map.street.height
const coast=lots.rows.filter(r=>seafront.some(t=>t.id===r.id))
const west=lots.rows.filter(r=>['tamarindos-61','corte-63','corte-65','corte-67','corte-69'].includes(r.id))
const around=(path)=>{
 walk(s,[...path,...path.slice(0,-1).reverse()])
}
const checkGates=rows=>{
 let n=0
 for(const r of rows)for(const e of r.entries||[]){
   const u=e.u,door=e.recess??0
   const target=r.point(u,door-.425)
   // At the busier entrances start on the pavement, parallel to the
   // kerb. A perpendicular ray from a parking bay is not a footpath.
   const approaches=[r.point(u,-1.682),r.point(u+1.5,-.731),r.point(u-1.5,-.731)]
   const from=approaches.find(p=>lineSafe(s,p,target))
   assert.ok(from,r.id+' '+u)
   around([from,target])
   if(e.leaf)assert.ok(!s.walkable(r.point(u,door)),r.id)
   n++
 }
 return n
}
const geometry=rows=>{
 const check=(...args)=>{for(const n of args)if(typeof n==='number')assert.ok(Number.isFinite(n))}
 const batch={add:check,block:check}
 for(const row of rows){
   const tiles=new Surface(),stone=new Surface(),garden=new Surface()
   boundary(row,{b:batch,trim:batch,forest:batch,foliage:batch,props:batch,height:h,tiles,stone,garden})
   for(const g of [stone,tiles,garden]){
     assert.ok(g.p.every(Number.isFinite)&&g.uv.every(Number.isFinite),row.id)
   }
 }
}

test('Artola · una sola línea privada entre Tamarindos y la puerta de madera',()=>{
 const measured=surveyedPromenade(map)
 assert.ok(!surveyedPromenade({})(-127))
 assert.equal(coast.length,5)
 for(let i=1;i<coast.length;i++)assert.deepEqual(coast[i-1].a,coast[i].b)
 assert.ok(map.street.villas.walls.some(t=>t.kind==='sea'&&measured(t.p[1])))
 assert.ok(!map.street.villas.walls.some(t=>t.kind!=='sea'&&measured(t.p[1])))
 assert.ok(map.street.villas.walls.some(t=>t.kind!=='sea'&&t.p[1]<-196))
 assert.equal(checkGates(coast),5)
 geometry(coast)
})

test('La Corte · el portón y la peatonal del 67 sustituyen al jardín de lamas genérico',()=>{
 assert.ok(!map.street.setbacks.plots.some(p=>p.index===912))
 assert.equal(map.street.setbacks.measured.filter(p=>p.index===912).length,2)
 assert.equal(checkGates(west),10)
 geometry(west)
})

test('En las casas bajas se puede pisar el retranqueo hasta la carpintería',()=>{
 for(const path of [
   [[-48.831,-156.31],[-51.926,-156.31]],
   [[-50.71,-138.773],[-53.071,-138.773]],
   [[-48.692,-124.643],[-51.014,-124.643]]
 ])around(path)
})

test('Torre 4, 6 y 71 · huecos transversales, cancela y umbral con cuatro peldaños',()=>{
 const rows=lots.rows.filter(r=>r.plot===1278||r.plot===1279)
 assert.equal(checkGates(rows),4)
 geometry(rows)
 const south=rows.find(t=>t.steps)
 const [x,w,start,tread,n,rise]=south.steps
 const a=south.point(x,start-.618),b=south.point(x,start+tread*n+.918)
 assert.ok(lineSafe(s,a,b,.445))
 assert.ok(h(...b)+map.street.pavement(b)-h(...a)>rise*(n-1))
 around([a,b])
 for(const row of rows.filter(t=>/^torre-4-/.test(t.id))){
   const {u}=row.entries[0]
   const path=[row.point(u,-.76),row.point(u,4.126)]
   assert.ok(lineSafe(s,...path,.41))
   around(path)
 }
})

test('El coche cruza el 71, pasa detrás de la caseta y retrocede por el mismo vano',()=>{
 const s=simulation(map)
 const entry=lots.rows.find(t=>t.id==='torre-71'),{u}=entry.entries[0]
 const at=d=>entry.point(u,d)
 s.foot=null
 s.speed=s.steer=0
 s.car=at(-3.64)
 s.angle=yaw(s.car,at(15))
 s.near=s.net.snap(s.car)
 const origin=s.car.slice()
 for(let i=0;i<60;i++)assert.ok(s.safe(at(i*.287-1.11),1.115))
 for(const direction of [1,-1]){
   let frames=0
   while(direction===1?dist(s.car,origin)<16:dist(s.car,origin)>1.24){
     assert.ok(++frames<620)
     s.tick(1/60,direction===1?{up:.15}:{down:.58})
     assert.ok(dist(s.car,at(dist(s.car,origin)-3.64))<.025)
   }
   s.speed=0
 }
})

test('Los tramos a pie del GPS usan las entradas medidas del Torreón',()=>{
 for(const [id,[entry,...bends]]of Object.entries(torreWalks)){
   const t=trips.find(v=>v.id==='local-'+id),pin=shopPin(s,t)
   assert.deepEqual(t.shop.entry,entry)
   assert.deepEqual(t.shop.bends,bends)
   for(let j=1;j<pin.trail.length;j++)assert.ok(lineSafe(s,pin.trail[j-1],pin.trail[j],.359),id)
   const [a,b]=pin.trail.slice(-2),f=Math.min(1,4.2/dist(a,b))
   around([b.map((p,j)=>p+f*(a[j]-p)),b])
 }
})

test('El calado de los bloques del paseo y la ventilación de la nave tienen cotas finitas en ambos niveles',()=>{
 const {buildings,fronts}=cityBlocks(map)
 for(const i of [73,...Array.from({length:28},(_,j)=>j+378),920,921,922,928,929,930,931,932,933,934,935,939]){
   const job=recipe([buildings[i]],0,0,h,()=>40,fronts)
   if(i===929){
     assert.equal(job.group[0].p.length,4)
     assert.equal(buildings[i].p.length,12)
     assert.equal(buildings[i].holes.length,1)
   }
   for(const set of [shell(job),skyline(job)])for(const part of Object.values(set)){
     if(part)for(const vector of Object.values(part))assert.ok(vector.every(Number.isFinite),i+'')
   }
   assert.ok(details(job).every(Number.isFinite))
 }
})

test('Bon Repòs y 3A–3D · puertas, barrera de piedra y pasos bajo las dos pérgolas',()=>{
 const rows=lots.rows.filter(r=>r.plot===1139||r.plot===1140)
 geometry(rows)
 assert.equal(checkGates(rows),8)
 for(const r of rows)for(const e of r.entries||[]){
   const D=e.recess??0,p=d=>r.point(e.u,d)
   assert.ok(lineSafe(s,p(-1.682),p(D-.425),.335),r.id)
   if(e.w<3)continue
   assert.equal(s.safe(p(D),1.126),false)
   for(const d of [-1.34,1.3,1.577,2.1,3.8,5.1,7.44])assert.ok(s.safe(p(D+d),1.126),r.id)
 }
 around([[-77.6,-46.5],[-78.261,-41.2],[-86.59,-41.72],[-86.58,-44.491],[-87.449,-48.196]])
 around([[-94.074,-48.697],[-94.351,-42.306],[-104.21,-43.04],[-107.362,-43.47],[-107.913,-49.318]])
 around([[-132.28,-33.95],[-122.278,-34.15]])
 around([[-151.769,-51.912],[-152.996,-43.893],[-154.54,-40.756],[-154.632,-39.572]])
})

test('El Pouet · vuelta por el soportal y las fachadas de la torre',()=>{
 const path=[[-168.22,-44.12],[-163.16,-42.497],[-157.003,-42.046],[-154.38,-41.83],[-150.523,-41.634],
   [-138.515,-40.58],[-138.595,-32.346],[-139.108,-25.415],[-152.388,-26.878],[-165.12,-28.069],
   [-170.684,-28.667],[-174.42,-24.273]]
 for(let j=1;j<path.length;j++)assert.ok(lineSafe(s,path[j-1],path[j],.356))
 // Each actual support has a foot at ground level. The glass front
 // above the middle of the three west shutters casts a shadow only.
 const {buildings,fronts}=cityBlocks(map)
 for(const i of [379,381,382,384]){
   const job=recipe([buildings[i]],0,0,h,()=>40,fronts)
   const part=job.group[0],tops=shell(job).tops.position
   const y=Array.from(tops).filter((_,j)=>j%3===1)
   if(i===379)assert.ok(Math.min(...y)>h(-166.2,-37.4)+2.82)
   else{
     assert.ok(Math.min(...y)<h(...part.p[0]))
     assert.ok(Math.max(...y)>31)
   }
 }
})

test('El Pouet · dos peldaños dentro de la propiedad y casa blanca del garaje',()=>{
 const rows=lots.rows.filter(r=>r.plot===1142)
 geometry(rows)
 assert.equal(checkGates(rows),1)
 const row=rows.find(t=>t.id==='domingo-arco'),g=row.entries[0],p=d=>row.point(g.u,d)
 around([p(-1.32),p(g.recess-.389)])
 const level=d=>h(...p(d))+map.street.pavement(p(d))
 assert.ok(level(.432)-level(.108)>.1)
 assert.equal(s.walkable(p(g.recess)),false)
 around([[-106.42,-11.163],[-106.45,-13.036]])
 assert.equal(s.walkable([-106.43,-13.66]),false)
})

test('Del número 1 a la torre del restaurante · soportal, setos y vuelta por la explanada',()=>{
 const rows=lots.rows.filter(r=>r.plot===1141)
 assert.equal(rows.length,5)
 geometry(rows)
 for(const r of rows){
   const d=r.id==='torreon-terraza'||r.id==='torreon-paso'?-2.36:-.69
   assert.ok(lineSafe(s,r.point(.32,d),r.point(r.length-.327,d),.363),r.id)
   assert.ok(!s.safe(r.point(.519*r.length,.121),.34),r.id)
 }
 around([[-70.36,-45.14],[-69.522,-41.216],[-67.831,-40.12],[-63.077,-40.337],[-56.173,-39.723],[-52.113,-39.353]])
 for(const id of ['angelo-torre-sant-vicent','torreon','giulianis-beach','heladeria-lolin']){
   const {trail}=shopPin(s,trips.find(t=>t.shop?.id===id))
   for(let j=1;j<trail.length;j++)assert.ok(lineSafe(s,trail[j-1],trail[j],.38),id)
 }
})

test('Torreón · las dos vistas y la terraza conectan con el coche por el paseo',()=>{
 const game=simulation(map)
 const [parking,...bends]=torreWalks.torreon
 for(const id of ['local-torreon','paseo-del-torreon','sombrillas-torreon']){
   const stop=trips.find(t=>t.id===id)
   assert.deepEqual(stop.point,parking)
   jump(game,stop)
   assert.ok(dist(game.foot,stop.walk)<.01)
   const end=bends[0].map((v,j)=>parking[j]+(v-parking[j])*2.78/dist(bends[0],parking))
   const detour=id==='sombrillas-torreon'?[[-18.5,-24]]:[]
   const path=[stop.walk,...detour,...bends.slice().reverse(),end]
   for(let j=1;j<path.length;j++)assert.ok(lineSafe(game,path[j-1],path[j],.386),id)
   // Each route shares the same last stretch. Check boarding once
   // along it and run the two shorter approaches up to the join.
   const full=id==='local-torreon'
   walk(game,full?path:path.slice(0,detour.length+2),false)
   if(full)assert.ok(game.rides().some(v=>v.target===game))
 }
})

test('Tamarindos · bajo las diez terrazas solo cierran los fustes y el núcleo',()=>{
 const {forms,fronts,buildings}=inspection(s,map)
 forms(407,431,894)
 const b=buildings[894],f=fronts.elevations.get(b)
 assert.equal(b.levels,11)
 const profile=f[2].galleryProfile
 assert.equal(profile.posts.length,3)
 const {point}=galleryPlan(b.p,2,profile)
 for(const [t,d] of profile.posts){
   assert.ok(!s.walkable(point(t,d),.076))
   assert.ok(s.walkable(point(t,d+1.12),.338))
 }
 assert.ok(!s.walkable(point(.491,profile.foot+.58),.297))
 const path=[point(-.123,2.047),point(.492,2.047),point(.492,profile.foot-.537),
   point(.492,2.047),point(1.11,2.047)]
 around(path)
 assert.ok(s.safe(point(.48,2.721),1.122))
})

test('Tamarindos · dos testeros distintos, sin atajo de finca a finca ni muro entre torres',()=>{
 const {edges,forms,buildings,fronts}=inspection(s,map)
 forms(938,937)
 const west=fronts.elevations.get(buildings[938])
 assert.equal(west[11].finish,'ladrillo')
 assert.deepEqual(west[11].upper,[])
 assert.ok(west[9].loggias[0].wall>1)
 const side=edges('tamarindos-pinos','tamarindos-camino','tamarindos-piscina','tamarindos-villa')
 assert.equal(side.length,4)
 geometry(side)
 const [a,b,c,d]=side
 const [beach,drive]=edges('artola-tamarindos','tamarindos-61')
 assert.deepEqual([a.a,a.b,b.b,c.a,c.b,d.b],[beach.b,b.a,drive.a,drive.b,d.a,beach.a])
 for(const row of side){
   for(let u=.07;u<row.length;u+=.412){
     const q=row.point(u,row.wall[1]*.5)
     assert.ok(!s.walkable(q,.089)&&!s.safe(q,1.04),row.id+' '+u)
   }
 }
 // The CP seam between 1280 and 1273 belongs to one shared garden.
 around([[-128,-184.8],[-102,-186.5],[-84,-187.7],[-84,-168.7],[-94,-168.7]])
 for(const t of [beach,drive])for(const gate of t.entries){
   assert.ok(!s.walkable(t.point(gate.u,gate.recess??0),.146))
 }
})
