// Complementa --pie, que solo compara vías con el mismo identificador
// perfilado a ambos lados. En B1/B2 quedan aceras del modelo de centro.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {linkAirport} from '../../src/airfield.js'
import {survey} from '../../src/survey.js'
import {simulation} from '../../src/sim.js'
import {move,yaw,dist} from '../../src/geo.js'
import {jump} from '../../src/trips.js'
import {edge,outer} from '../../src/viario/curbs.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario:{d1},pavement}=map.street=survey(map)
const s=simulation(map)
// Conservar las nueve parejas de aceras y el borde en Querol.
// El andén de Montemolino suma un lado en X = −1620. Un empalme
// repetido, un cambio de orilla o una pérdida deben fallar por separado.
const dobles=[23920893,24020081,24020082,40850412,170245643,
 563917378,586081323,586083763,705754432]
const pendientes=new Set([...dobles.flatMap(id=>[-1,1].map(k=>id+' / '+k)),
 '173660887 / -1','1150499669 / 1'])
let n=0,metros=0,salto=0
for(const r of d1.runs.values())for(const i of [0,r.length]){
 const q=r.at(i),[x,z]=q
 if(Math.min(Math.abs(x+1620),Math.abs(x+900),Math.abs(z-360),Math.abs(z-720))>.001)continue
 for(const k of [-1,1]){
   const fondo=outer(r,i,k)
   if(!fondo)continue
   const linea=(u,d)=>move(q,r.angle(i),i?-u:u,k*d)
   // Descartar las trazas que choquen con mobiliario en cualquiera
   // de los dos sectores. El avatar conserva su radio de 32 cm.
   const pasos=[]
   for(let d=edge(r,i,k)+.32;d<fondo-.31;d+=.05){
     let valido=true
     for(let j=-60;j<=60&&valido;j++)valido=s.walkable(linea(j/10,d))
     if(valido)pasos.push(d)
   }
   const id=r.id+' / '+k
   assert.ok(pendientes.delete(id),'Empalme imprevisto o duplicado en '+id)
   assert.ok(pasos.length,'Sin enlace transitable en '+id)
   const d=pasos[Math.floor(pasos.length/2)],a=linea(-6,d),b=linea(6,d)
   s.resetTrafficClock()
   jump(s,{point:[-272,938],walk:a,look:yaw(a,b),time:943})
   assert.ok(s.foot&&dist(s.foot,a)<.05,id)
   let pico=0,metrosAqui=0
   for(let j=0;dist(s.foot,b)>.056;j++){
     const p=s.foot.slice(),e=dist(p,b)
     s.angle=yaw(p,b)
     s.tick(.05,{up:true,pace:Math.min(2,e/.05)})
     assert.ok(s.foot&&s.walkable(s.foot)&&j<150,id+' bloqueo en '+p)
     const marcha=dist(p,s.foot)
     assert.ok(marcha<.101&&marcha>.001,id)
     pico=Math.max(pico,Math.abs(pavement(p)-pavement(s.foot)))
     metrosAqui+=marcha
   }
   assert.ok(pico<=.036,'Escalón de '+pico+' m en '+id)
   console.log(id,'desplazamiento',d.toFixed(2),'m · camino',metrosAqui.toFixed(2),'m · salto máx.',pico.toFixed(3),'m')
   n++
   metros+=metrosAqui
   salto=Math.max(pico,salto)
 }
}
assert.deepEqual([...pendientes],[],'Faltan empalmes de acera')
assert.equal(n,20)
console.log(n,'lados ·',metros.toFixed(2),'m · salto de acera máximo por paso de 10 cm',salto.toFixed(3),'m')
