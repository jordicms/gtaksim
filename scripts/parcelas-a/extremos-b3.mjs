// node scripts/parcelas-a/extremos-b3.mjs
// Complement the tests that try to cross the middle of a wall. A short
// U around a free end can also give access to a private garden.
import data from '../../data/benicassim.json' with {type:'json'}
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {limitesB3} from '../../src/parcelasB3/cierres.js'
import {dist} from '../../src/geo.js'
import {lineSafe} from './pie.mjs'

const map={...data,street:survey(data)}
const s=simulation(map)
const {rows}=lotPlan(map)
const ids=new Set(limitesB3.map(r=>r.id))
const open=new Map([
 ['vegas-jardin-hilera','jardín interior'],
 ['vegas-mediana','jardín entre las dos torres'],
 ['vegas-jardin','jardín entre las dos torres'],
 ['pista-red','red de tenis'],
 ['marti-paso1-piedra','entrada al primer grupo de garajes'],
 ['marti-paso1-seto','entrada al primer grupo de garajes'],
 ['marti-paso2-seto','entrada al segundo grupo de garajes'],
 ['marti-paso2-lamas','entrada al segundo grupo de garajes']
])
let tried=0,passed=0,unknown=0
for(const row of rows){
 if(!ids.has(row.id))continue
 for(const sign of [-1,1]){
   const u=sign===1?row.length:0
   const dest=row.point(u)
   if(rows.some(r=>r!==row&&(dist(r.a,dest)<.24||dist(r.b,dest)<.24)))continue
   if(row.entries?.some(e=>!e.leaf&&Math.abs(u-e.u)<=e.w/2+.24))continue
   if(dest[0]<=-900||dest[0]>=-180||dest[1]<=-360||dest[1]>=-180)continue
   tried++
   const point=(d,v)=>row.point(u+d*sign,v)
   const depth=Math.max(1.411,row.wall[1]+.5)
   for(const beyond of [.42,.722,1.08,1.469]){
     const p=[point(-.5,-.611),point(beyond,-.611),point(beyond,depth),point(-.51,depth),point(-1.22,depth)]
     if(!p.every((v,i)=>!i||lineSafe(s,v,p[i-1])))continue
     passed++
     if(!open.has(row.id))unknown++
     console.log(row.id,row.source,dest.map(v=>v.toFixed(2)).join(),open.get(row.id)||'revisar')
     break
   }
 }
}
console.log(tried,'extremos sueltos',passed,'rodeables',unknown,'sin justificar')
if(unknown)process.exitCode=1
