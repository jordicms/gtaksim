import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {survey} from '../src/survey.js'
import {buildingIndex,collides,segment} from '../src/geo.js'
import {escaleras,escalera,solidos} from '../src/calleviva/escaleras.js'
import {TABICA,sueloVisto} from '../src/calleviva/peldanos.js'
import {arbolado,casillasMedidas} from '../src/flora/arbolado.js'

const map={...data,street:survey(data)},{height,parked,pavement}=map.street,filas=escaleras(map),suelo=sueloVisto(height)
const rejilla=(t,f)=>{const [a,b,,d]=t.p;for(let i=0;i<=6;i++)for(let j=0;j<=6;j++)f(...[0,1].map(k=>a[k]+(b[k]-a[k])*i/6+(d[k]-a[k])*j/6))}

test('cada escalera llega al suelo con un último peldaño que se puede subir',()=>{
 assert.ok(filas.length>400)
 for(const t of filas){
   if(t.rampa)continue
   const d=t.modo?.525:1.05+t.largo+.12,u=t.modo?t.modo*(t.m+t.largo+.12):0
   assert.ok(t.y-t.n*TABICA-suelo(...t.punto(u,d))<TABICA+.05,`${t.x}, ${t.z}`)
 }
})
test('ninguna escalera pisa una acera, una calzada o un coche aparcado',()=>{
 const vias=data.roads.filter(r=>r.p?.length>1&&!r.walk&&r.kind!=='raceway')
 for(const t of filas){
   const cerca=vias.filter(r=>r.p.some((q,i)=>i&&segment(t.x,t.z,r.p[i-1],q).d<20)),coches=parked.filter(c=>Math.abs(c.p[0]-t.x)<15&&Math.abs(c.p[1]-t.z)<15)
   rejilla(t,(x,z)=>{
     const donde=`${x.toFixed(1)}, ${z.toFixed(1)}`
     assert.ok(!(pavement([x,z])>0),'acera en '+donde)
     assert.ok(!cerca.some(r=>r.p.some((q,i)=>i&&segment(x,z,r.p[i-1],q).d<r.w/2)),'calzada en '+donde)
     assert.ok(!coches.some(c=>Math.hypot(c.p[0]-x,c.p[1]-z)<2.4),'coche en '+donde)
   })
 }
})
test('se choca con las altas, y ningún árbol medido crece encima',()=>{
 const altas=buildingIndex(solidos(map)),hit=buildingIndex(filas)
 assert.ok(solidos(map).length>0&&solidos(map).length<40)
 for(const t of filas)if(t.n>2)assert.ok(altas(...t.medio,.1))
 for(const c of casillasMedidas()){
   const [i,j]=c.split(',').map(Number)
   for(const {x,z} of arbolado(i*180,j*180))assert.ok(!hit(x,z,.1),`árbol en ${x}, ${z}`)
 }
 assert.ok(map.street.obstacles.some(o=>o.escalera&&collides(o.p,...filas.find(t=>t.n>2).medio,.1)))
})
test('ninguna cara sale con la normal a cero',()=>{
 const cruz=(a,b,c)=>{const u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]);return Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])}
 let n=0
 const s={tri(a,b,c){n++;assert.ok(cruz(a,b,c)>1e-6)}},hierro={block(...q){assert.ok(q.slice(1).every(Number.isFinite))}}
 for(const t of filas)escalera(s,t,suelo,hierro)
 assert.ok(n>5000)
})
test('el terreno dibujado no tapa las calzadas metidas en la ladera',()=>{
 for(const id of [24266576,24266609,24450541]){
   const r=data.roads.find(r=>r.id===id)
   r.p.slice(1).forEach((b,i)=>{
     const a=r.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])
     for(let s=1;s<l;s+=3){const x=a[0]+(b[0]-a[0])*s/l,z=a[1]+(b[1]-a[1])*s/l;assert.ok(suelo(x,z)<height(x,z),`${id}: ${x.toFixed(1)}, ${z.toFixed(1)}`)}
   })
 }
})
