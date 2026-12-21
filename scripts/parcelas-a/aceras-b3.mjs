// node scripts/parcelas-a/aceras-b3.mjs. Complementa «recorridos b3 --pie»
// con las aceras estrechas. No dicta cambios en el viario. Una sección
// puede tener paso lateral y no permitir avanzar en línea recta.
import data from '../../data/benicassim.json' with {type:'json'}
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {linkAirport} from '../../src/airfield.js'
import {edge,outer,opening} from '../../src/viario/curbs.js'

linkAirport(data)
const map={...data,street:survey(data)}
const s=simulation(map)
const point=p=>p.map(x=>x.toFixed(2)).join(',')
let total=0,middle=0,closed=0
for(const r of map.street.viario.b3.runs.values())for(const k of [-1,1]){
 const groups=[]
 let n=0,off=0,stops=0
 for(let t=0;t<=r.length;t+=.125){
   const begin=edge(r,t,k),end=outer(r,t,k)
   if(opening(r,t,k)||end<=begin)continue
   n++
   const p=r.at(t,k*(begin+end)/2)
   if(s.walkable(p))continue
   off++
   // On a 60 cm strip there is only one possible centreline. The
   // player's full collision radius is also used in this case.
   const low=begin+.332,high=end-.332
   const free=d=>s.walkable(r.at(t,k*d))
   if(low<=high){
     if(free(low)||free(high))continue
     let found=false
     for(let d=low+.08;d<high;d+=.08)if(free(d)){found=true;break}
     if(found)continue
   }
   stops++
   const last=groups.at(-1)
   if(last&&t===last.t+.125){last.t=t;last.to=p}
   else groups.push({from:p,to:p,t})
 }
 if(!n)continue
 console.log(r.id,k,n,off,stops,...groups.map(g=>point(g.from)+' → '+point(g.to)))
 total+=n
 middle+=off
 closed+=stops
}
console.log(total,'secciones',middle,'centros ocupados',closed,'sin paso dentro de la franja')
