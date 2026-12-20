import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {boundary} from '../src/parcelasA/tapias.js'
import {seafront,surveyedPromenade} from '../src/parcelasA/tapiasArtola.js'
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
