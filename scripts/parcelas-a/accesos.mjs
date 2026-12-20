// Desde la raíz, node scripts/parcelas-a/accesos.mjs
// Una tienda puede tener el alzado en B3 y el último paso en A o al revés.
import assert from 'node:assert/strict'
import data from '../../data/benicassim.json' with {type:'json'}
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {shopPin} from '../../src/shopRoutes.js'
import {trips} from '../../src/trips.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {eastDoor,shopLevel} from '../../src/parcelasA/compra.js'
import {walk,lineSafe} from './pie.mjs'

const map={...data,street:survey(data)}
const s=simulation(map)
function inside([x,z]){
 if(z>=-360&&z< -180)return x>=-1080&&x< -180
 if(z>=-180&&z<0)return x>=-1080&&x<0
 return z>=0&&z<180&&x>=-180&&x<180
}
const roundTrips=new Set([
 'hotel-canada','sapa-nails','azahar-1991','nou-casino','villa-angelita',
 'consum-torre-sant-vicent','pabellon-municipal','hotel-tramontana','torreon',
 'l-anden','la-manduca','solet','la-piccolina','meson-estafeta','rebost-dels-roures',
 'cristaleria-paolo-paterno','veintiseis','dos-puertas'
])
let count=0,ticks=0,metres=0
function visit(id,path){
 const trip=walk(s,[...path,...path.slice(0,-1).reverse()])
 metres+=trip.metres
 ticks+=trip.ticks
 console.log(id,trip.metres.toFixed(2),'m',trip.ticks,'pasos de simulación')
}
for(const t of trips){
 if(!t.shop||!t.walk||!(inside(t.walk)||t.shop.p&&inside(t.shop.p)))continue
 const id=t.id.slice('local-'.length),{trail}=shopPin(s,t)
 assert.ok(s.walkable(t.walk,.32)&&s.safe(t.walk,.3),id+' en '+t.walk)
 for(let i=1;i<trail.length;i++){
   assert.ok(lineSafe(s,trail[i-1],trail[i],.32),id+' desde '+trail[i-1]+' hasta '+trail[i])
 }
 count++
 if(roundTrips.delete(id))visit(id,trail)
}
assert.equal(roundTrips.size,0,[...roundTrips].join(', '))
console.log(count,'aproximaciones comprobadas, 18 recorridas de ida y vuelta,',metres.toFixed(2),'m en',ticks,'pasos')

// La entrada de aparcamiento de Consum y la puerta de servicio de la
// estación antigua no son dos comercios adicionales en el catálogo.
const [x,z,a]=eastDoor
const q=(u,d)=>[x+Math.cos(a)*u+Math.sin(a)*d,z-Math.sin(a)*u+Math.cos(a)*d]
visit('Consum por la rampa y los escalones',
 [q(-9,1.52),q(-1.28,1.52),q(0,1.52),q(0,.69),q(0,1.52),q(4.65,1.52)])
for(const u of [-8,-6,-3,-1,0,2.7,3,3.3,3.6]){
 const p=q(u,1.52)
 assert.equal(map.street.pavement(p),shopLevel(...p))
}
assert.ok(!s.walkable(q(-4,.65),.15)&&!s.walkable(q(-4,2.76),.15))
const row=lotPlan(map).rows.find(t=>t.id==='anden-puerta')
const {u,recess}=row.entries[0]
visit('Estació · puerta de servicio',[row.point(u,-1.15),row.point(u,recess-.44)])
assert.ok(!s.walkable(row.point(u,recess),.15))
