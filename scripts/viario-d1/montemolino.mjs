// Desde la raíz. Encuentros reproducibles en la curva de la escalera.
// Se aíslan los actores de cada caso. Lógica normal de giro, frenada,
// proximidad, colisión y cruce de peatones, con el reloj de simulación.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {body,overlap} from '../../src/contact.js'
import {dist,move,yaw} from '../../src/geo.js'
import {survey} from '../../src/survey.js'
import {linkAirport} from '../../src/airfield.js'
import {simulation} from '../../src/sim.js'
import {jump} from '../../src/trips.js'
import {runningLane} from '../../src/viario/traffic.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
linkAirport(map)
const {viario:{d1}}=map.street=survey(map)
const s=simulation(map),curva=d1.runs.get(1150499669),norte=d1.runs.get(33181252)
s.free()
s.goldRun=true
s.foot=[-1599,580]
s.car=[-865,388]
s.net.nearby=()=>[]
const e0=s.net.edges.find(e=>e.r.via===curva&&e.from.p[0]===-1620)
const e1=s.net.edges.find(e=>e.r.via===norte&&e.to.p[1]===596.7)
const w=s.crossers.find(t=>t.mark.id===norte.id),m=w.mark
assert.ok(e0&&e1&&!e0.narrow&&!e1.narrow)
s.people=[]
s.crossers=[]
s.parked=[]

function coche(inverso,metros,v,seed=.4){
 const e=inverso?e1:e0
 const [from,to]=inverso?[e.to,e.from]:[e.from,e.to]
 assert.ok(metros<e.l)
 const a=yaw(from.p,to.p),offset=runningLane(e,from,seed)
 return {e,a,from,to,offset,seed,p:move(to.p,a,-metros,offset),v,pace:v}
}
const sale=(c,inv)=>inv?c.p[0]<-1617&&c.p[1]>612:c.p[1]<600
let cerca=Infinity,espera=0,pares=0
for(const d of [1,3.8])for(const u of [1.5,4.7])for(const k of [-3,-1,0,1.3,3]){
 const x=coche(false,d,9+k),y=coche(true,u,9-k,.68)
 s.traffic=[x,y]
 const caso=[d,u,k].join('/')
 for(let i=0;i<360;i++){
   s.tick(1/60,{})
   assert.ok(!overlap(x.p,x.a,y,body(x)),'Carrocerías en '+caso)
   for(const v of s.traffic){
     if(v.p[0]< -1590&&v.p[0]> -1635&&v.p[1]>580&&v.p[1]<642)
       assert.ok(s.safe(v.p,.96),'Límite lateral en '+caso+' '+v.p)
   }
   espera=Math.max(espera,x.held||0,y.held||0)
   cerca=Math.min(cerca,dist(x.p,y.p))
   if(sale(x,false)&&sale(y,true))break
 }
 assert.ok(sale(x,false)&&sale(y,true),'No salen de la curva en '+caso)
 pares++
}
console.log(pares,'encuentros sin solape, distancia mínima entre centros',cerca.toFixed(2),'m, máxima espera',espera.toFixed(2),'s')
assert.ok(espera<1.5&&cerca>2.48)

s.crossers=[w]
function peatón(dir,delay){
 const p=move(m.p,m.a,0,dir>0?-m.from:m.far)
 Object.assign(w,{p,dir,until:s.t+delay,v:0,crossing:false,reaction:null,untilSafe:0})
 return p.slice()
}

// El peatón que espera al pie de la escalera no tiene que saltar
// a la calzada ante la prolongación imaginaria del tramo recto.
let quieto=0
for(const dt of [.05,1/60])for(const vel of [7,9,10.85,13]){
 const x=coche(false,3.8,vel),p=peatón(-1,10)
 s.traffic=[x]
 for(let i=0;i<4/dt;i++){
   s.tick(dt,{})
   assert.ok(!w.reaction&&dist(w.p,p)<.01,'Esquiva fuera de la acera con '+vel+' m/s')
   assert.ok(!x.held,'Frenada ante la zona de espera')
 }
 assert.ok(sale(x,false))
 quieto++
}
console.log(quieto,'aproximaciones sin sobresalto en la acera ni detención indebida')

// Repetir ambos sentidos y fases de llegada. No basta con que el
// conductor se detenga. El último metro del paso debe quedar libre.
let cruces=0,retencion=0,separacion=Infinity
for(const dt of [.05,1/60])for(const inv of [false,true])for(const dir of [-1,1]){
 for(const delay of [-4.3,-1.7,-.74,0,1.3,3.8]){
   const x=coche(inv,inv?5.4:4.7,inv?7:11)
   s.traffic=[]
   peatón(dir,Math.max(0,delay))
   let fin=false
   const caso=[dt,inv,dir,delay].join('/')
   for(let i=0;i<16/dt;i++){
     if(i===Math.round(Math.max(0,-delay)/dt))s.traffic=[x]
     s.tick(dt,{})
     if(s.traffic.includes(x)){
       separacion=Math.min(separacion,dist(x.p,w.p))
       retencion=Math.max(retencion,x.held||0)
       assert.ok(!w.reaction?.contact,'Contacto con peatón en '+caso)
     }
     if(sale(x,inv)){fin=true;s.traffic=[]}
     if(w.dir!==dir&&fin)break
   }
   assert.ok(w.dir!==dir&&fin,'Cruce sin terminar en '+caso+' '+x.p+' '+w.p)
   cruces++
 }
}
console.log(cruces,'cruces completados, distancia mínima al centro del coche',separacion.toFixed(2),'m, máxima espera',retencion.toFixed(2),'s')
assert.ok(separacion>1.38&&retencion<9)

// Los dos primeros puestos del guion, con el tráfico de partida.
// Mantener el segundo veinte segundos más. Una cola observada al
// final de sus 95 s siguió atascada después de terminar la muestra.
const calle=simulation(map)
const {visitas}=JSON.parse(readFileSync('scripts/viario-d1/recorridos.json','utf8'))
const boca=[-1612.1,596.7]
for(const [i,[id,n,d]] of visitas.slice(0,2).entries()){
 const tramo=d1.runs.get(id),pos=tramo.at(tramo.chain(n),d)
 calle.resetTrafficClock()
 jump(calle,{point:[-272,938],walk:pos,look:1,time:943})
 const entran=new Set(),salen=new Set()
 let max=0,anterior=0
 for(let j=0;j<(i?2300:1900);j++){
   calle.tick(.05,{})
   const cerca=calle.traffic.filter(v=>v.e&&dist(v.p,boca)<18)
   for(const [k,v] of cerca.entries()){
     max=Math.max(max,v.held||0)
     if(dist(v.p,boca)<3)entran.add(v)
     if(entran.has(v)&&dist(v.p,boca)>9)salen.add(v)
     for(let l=k+1;l<cerca.length;l++)
       assert.ok(!overlap(v.p,v.a,cerca[l],body(v)),'Solape en la Y de Montemolino, puesto '+(i+1))
   }
   if(j===1899)anterior=max
 }
 console.log('Horquilla, puesto',i+1,'a los 95 s',anterior.toFixed(2),'s de espera máxima, al terminar',max.toFixed(2),'s y',salen.size,'salidas')
 assert.ok(max<10&&salen.size>=2,'Cola o falta de circulación en el puesto '+(i+1))
}
