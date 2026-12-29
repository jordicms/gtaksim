import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {survey} from '../src/survey.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {trips} from '../src/trips.js'
import {segment,collides,buildingIndex} from '../src/geo.js'
import {rocas,piezas,solidos,cortes,bordillos,ejeDesert} from '../src/campo/cunetas.js'
import * as ejes from '../src/campo/cunetasEjes.js'

const map={...data,street:survey(data)},rows=lotPlan(map).rows,todo=solidos()
const vias=data.roads.filter(r=>r.p?.length>1&&r.kind!=='raceway')
const aVia=(x,z)=>Math.min(...vias.map(r=>{let d=1e9;for(let i=1;i<r.p.length;i++)d=Math.min(d,segment(x,z,r.p[i-1],r.p[i]).d);return d-r.w/2}))

test('los ejes son los del plano',()=>{
 const id={desert:1546806267,monasterio:822687918,montemolino:33181252,cerves:24272884,acacies:24272328,norte:32815604,este:871703520,bajada:24280180,andromeda:24271364,roig:24279580,cirererSur:693718371,cirererAlto:693718372}
 for(const k in ejes)assert.deepEqual(ejes[k],data.roads.find(r=>r.id===id[k]).p,k)
})
test('ni la roca ni el quitamiedos pisan una calzada, una casa, una puerta o una visita',()=>{
 const casas=buildingIndex(data.buildings)
 for(const {p} of todo){
   const n=p.length,m=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/n)
   for(const [x,z] of [...p,m]){
     const donde=`${x.toFixed(1)}, ${z.toFixed(1)}`
     assert.ok(aVia(x,z)>.3,'calzada en '+donde)
     assert.ok(!casas(x,z,.2),'casa en '+donde)
   }
   for(const r of rows)for(const e of r.entries??[]){const [x,z]=r.point(e.u);assert.ok(Math.hypot(x-m[0],z-m[1])>3,`puerta ${r.id??r.plot}`)}
   for(const t of trips)for(const q of [t.walk,t.point])if(q)assert.ok(!collides(p,q[0],q[1],1.2),'visita en '+q)
 }
})
test('ningún poste, farola o coche queda dentro de la roca',()=>{
 const hit=buildingIndex(todo),sitios=map.street.viario.lots.flatMap(l=>l.sites??[])
 assert.ok(sitios.length>1000)
 for(const s of sitios)assert.ok(!hit(...s.p,.15),s.kind+' en '+s.p)
 for(const c of map.street.parked)assert.ok(!hit(...c.p,.5),'coche en '+c.p)
})
test('hay roca en cada corte y no pesa',()=>{
 const r=rocas(),b=piezas()
 assert.ok(r.length>300&&r.length<1000,r.length+' bloques')
 assert.ok(b.length>60&&b.length<200)
 assert.ok(cortes.length&&bordillos.length&&ejeDesert.length>1100)
 for(const q of r)assert.ok(q.h>.1&&q.h<2&&Number.isFinite(q.x+q.z+q.y+q.w+q.f+q.giro))
})
