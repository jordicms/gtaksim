import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {creditos} from '../src/ciudad.js'
import {planta} from '../src/viario/e5/pasarela.js'

// Lo que usa src/ciudad.js para mover a varios personajes sobre la partida parada.
// Abrirla de verdad, andar y pintar: node scripts/entrada.mjs
const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url),'utf8'))
map.street=survey(map)
const s=simulation(map,()=>{},{},{},p=>p.free())
s.car=[2600,2000];s.foot=[-977.53,-169.89];s.bridge.update()
const anda=(q,[x,z],n=400)=>s.como(q,()=>{
 for(let i=0;i<n;i++){
   const [a,b]=s.foot,d=Math.hypot(x-a,z-b)
   if(d<.2)return true
   if(!s.anda([a+(x-a)/d*Math.min(d,.2),b+(z-b)/d*Math.min(d,.2)]))return false
   s.bridge.update()
 }
 return false
})
const alto=q=>s.como(q,()=>s.bridge.heightFor(s.foot)(...s.foot))

test('mover a un personaje no mueve ni cambia de piso a los demás',()=>{
 const yo=s.foot.slice(),piso=s.bridge.aPie()
 // Uno sube por la escalera de la pasarela de la N-340 y otro se queda debajo.
 const arriba={p:planta[0].slice()},medio=[-1158,1479.3],abajo={p:medio.slice()}
 assert.ok(anda(arriba,[planta[1][0]+.1,planta[1][1]+.3]),'no sube la escalera')
 assert.ok(anda(arriba,medio),'no cruza el tablero')
 assert.ok(alto(arriba)>alto(abajo)+4,'los dos están a la misma altura: '+alto(arriba)+' y '+alto(abajo))
 assert.ok(alto(arriba)>alto(abajo)+4,'el de abajo ha cambiado al preguntar')
 assert.deepEqual(s.foot,yo);assert.deepEqual(s.bridge.aPie(),piso)
})
test('las paredes y los obstáculos del otro juego paran al personaje, y se resbala por ellos',()=>{
 const p=s.foot.slice(),q={p:p.slice()}
 for(let i=0;i<200;i++)s.como(q,()=>s.anda([s.foot[0]+.2,s.foot[1]]))
 assert.ok(q.p[0]-p[0]<20,'atraviesa las casas de Sant Tomàs')
 assert.ok(s.como(q,()=>s.walkable(s.foot)),'acaba dentro de una pared')
 const en={x:p[0],z:p[1]-6,r:.8}
 assert.ok(s.como({p:p.slice()},()=>s.walkable([en.x,en.z])))
 s.ciudad={choca:(x,z,r)=>Math.hypot(x-en.x,z-en.z)<en.r+r}
 try{
   assert.ok(!s.como({p:p.slice()},()=>s.walkable([en.x,en.z])))
   assert.ok(!anda({p:p.slice()},[en.x,en.z]))
 }finally{delete s.ciudad}
})
test('los créditos nombran las fuentes que hay que citar',()=>{
 for(const n of ['OpenStreetMap contributors · ODbL','Catastro','PNOA MA 2024 · CC BY 4.0','Mapzen','Comrade1280','MaG80'])assert.ok(creditos.some(c=>c.includes(n)),n)
})
