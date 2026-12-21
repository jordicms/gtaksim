// node scripts/parcelas-a/margenes-b3.mjs > docs/fidelidad/parcelas/ab3/margenes.js
// Documentación sin conexión. Solo se exportan números, sin imágenes
// de calle ni una segunda copia del mapa. Unidades locales en metros.
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import map from '../../data/benicassim.json' with {type:'json'}
import {linkAirport} from '../../src/airfield.js'
import {simulation} from '../../src/sim.js'
import {survey} from '../../src/survey.js'
import {partyWalls} from '../../src/partyWalls.js'
import {lotPlan} from '../../src/parcelasA/parcelas.js'
import {edge,outer} from '../../src/viario/curbs.js'
import {dist,move,yaw} from '../../src/geo.js'

linkAirport(map)
map.street=survey(map)
const s=simulation(map),lots=lotPlan(map)
const fixtures=map.street.obstacles.filter(o=>o.p&&(o.parked||o.viario==='mast'))
const obstacles=[...lots.obstacles,...partyWalls(map).obstacles,...fixtures]
const mm=n=>+n.toFixed(3),round=p=>p.map(mm)
const plans=[]
// El eje del dibujo va de a a b. Se conserva la escala en las dos
// dimensiones y se facilita la transformación inversa para leer X y Z.
function frame(id,a,b,extra=2){
 const length=dist(a,b),angle=yaw(a,b)
 const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
 const local=([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(z-a[1])*dx-(x-a[0])*dz]
 const shapes={}
 for(const o of obstacles){
   const ring=o.p.map(local)
   if(ring.every(([x])=>x< -extra)||ring.every(([x])=>x>length+extra)||
      ring.every(([,y])=>y< -14)||ring.every(([,y])=>y>14))continue
   const k=o.parked?'car':o.viario==='mast'?'post':o.part==='gate'?'leaf':'wall'
   ;(shapes[k]??=[]).push(ring.map(round))
 }
 const plan={id,a,dx,dz,length,shapes}
 plans.push(plan)
 return {plan,at:(x,y)=>move(a,angle,x,y),local}
}

// Las franjas coloreadas solo representan el espacio en un punto.
// La visita dinámica y el barrido del coche se prueban por separado.
function sweep(frame,radius,tracks,free){
 const {plan,at}=frame,n=Math.ceil(plan.length/.05)
 Object.assign(plan,{radius,n,tracks:tracks.map(y=>{
   const blocked=[]
   let start
   for(let i=0;i<=n;i++){
     if(!free(at(plan.length*i/n,y),radius))start??=i
     else if(start!=null){blocked.push([start,i-1]);start=undefined}
   }
   if(start!=null)blocked.push([start,n])
   return {y,blocked}
 })})
}
for(const [id,index]of [[24883332,1],[24883320,2],[24883392,1]]){
 const road=map.roads.find(r=>r.id===id)
 assert.equal(road.w,4.4)
 const f=frame(String(id),road.p[index],road.p[index-1])
 const d=road.w*.235
 sweep(f,.84,[-d,0,d],(p,r)=>s.safe(p,r))
 for(const [x]of f.plan.tracks[1].blocked)assert.ok(f.plan.length*(1-x/f.plan.n)<2.6)
}

// En los portones, los dos primeros puntos son las jambas. Usar el
// mismo coche y la misma proyección que en el inventario de umbrales.
const csv=read(new URL('../../docs/fidelidad/parcelas/ab3/umbrales-b3.csv',import.meta.url),'utf8').trim().split('\n')
const headers=csv.shift().split(',')
for(const id of ['jaume-marco','jaume-pinos','jaume-mallorquinas']){
 const row=lots.rows.find(r=>r.id===id)
 const {u,w}=row.entries.find(e=>e.w>2.65)
 const raw=csv.map(l=>l.split(',')).find(c=>c[0]===id&&+c[headers.indexOf('luz')]===w)
 const get=k=>Number(raw[headers.indexOf(k)])
 const centre=[get('X_aparcado'),get('Z_aparcado')]
 const car=fixtures.find(o=>o.parked&&dist([0,1].map(i=>o.p.reduce((t,p)=>t+p[i]/o.p.length,0)),centre)<.002)
 assert.ok(car,id)
 const {plan,local}=frame(id,row.point(u-w/2),row.point(u+w/2),9)
 const p=car.p.map(local)
 const l=Math.max(0,Math.min(...p.map(a=>a[0]))),r=Math.min(w,Math.max(...p.map(a=>a[0])))
 assert.equal(mm(r-l),get('solape'))
 assert.equal(mm(Math.max(l,w-r)),get('paso_recto'))
 Object.assign(plan,{span:[l,r],parked:p.map(round),centre,cp:row.plot,radius:1.126})
}

// A5, acera de levante. Frente a la farola la última muestra de
// recorridos.mjs queda a 85 cm del bordillo. El paseo va por detrás.
const run=map.street.viario.runs.get(467794289)
function kerb(z){
 const t=run.chain(z)
 assert.ok(Math.abs(outer(run,t,1)-edge(run,t,1)-1.4)<.001)
 return run.at(t,edge(run,t,1))
}
const walk=frame('farola',kerb(-171.26),kerb(-177.26))
sweep(walk,.32,[.35,.85,1.05],(p,r)=>s.walkable(p,r))
assert.ok(walk.plan.tracks[1].blocked.length&&!walk.plan.tracks[2].blocked.length)
console.log('// Generado por scripts/parcelas-a/margenes-b3.mjs. Metros locales.\nconst margenes=['+
 plans.map(o=>JSON.stringify(o)).join(',\n')+']')
