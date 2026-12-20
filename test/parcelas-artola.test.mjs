import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {seafront,surveyedPromenade} from '../src/parcelasA/tapiasArtola.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe,shell,skyline,details} from '../src/blocks.js'
import {dist,yaw} from '../src/geo.js'
import {trips} from '../src/trips.js'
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

test('Los tres últimos tramos del GPS usan las entradas medidas del Torreón',()=>{
 for(const [id,[entry,...bends]]of Object.entries(torreWalks)){
   const t=trips.find(v=>v.id==='local-'+id),pin=shopPin(s,t)
   assert.deepEqual(t.shop.entry,entry)
   assert.deepEqual(t.shop.bends,bends)
   for(let j=1;j<pin.trail.length;j++)assert.ok(lineSafe(s,pin.trail[j-1],pin.trail[j],.359),id)
   around(pin.trail.slice(-2))
 }
})

test('El calado de los bloques del paseo y la ventilación de la nave tienen cotas finitas en ambos niveles',()=>{
 const {buildings,fronts}=cityBlocks(map)
 for(const i of [73,920,921,922,928,929,930,931,932,933,934,935,939]){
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
