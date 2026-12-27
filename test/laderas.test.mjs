import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {segment,collides,lineX} from '../src/geo.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {privatePools} from '../src/privatePools.js'
import {trips} from '../src/trips.js'
import {laderas} from '../src/laderas/plan.js'
import {bancal,senda} from '../src/laderas/vista.js'
import {piscinas} from '../src/laderas/piscinas.js'
import {arbolado,casillasMedidas} from '../src/flora/arbolado.js'
import {suspended,openCourt} from '../src/civic.js'
import heliopolis from '../src/flora/plantado/heliopolis.js'
import parreta from '../src/flora/plantado/parreta.js'
import montornes from '../src/flora/plantado/montornes.js'
import montemolino from '../src/flora/plantado/montemolino.js'
import {encaje} from '../scripts/laderas/encaje.mjs'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url)))
map.street=survey(map)
const L=24,llave=(x,z)=>Math.floor(x/L)*1e5+Math.floor(z/L)
// Rejilla de cosas con su caja, para mirar solo las de al lado.
function rejilla(lista,puntos,margen){
 const m=new Map()
 for(const q of lista){
   const p=puntos(q),xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   for(let x=Math.floor((Math.min(...xs)-margen)/L)*L;x<=Math.max(...xs)+margen;x+=L)for(let z=Math.floor((Math.min(...zs)-margen)/L)*L;z<=Math.max(...zs)+margen;z+=L){
     const k=llave(x,z);if(!m.has(k))m.set(k,[]);m.get(k).push(q)
   }
 }
 return (x,z)=>m.get(llave(x,z))||[]
}
const calles=rejilla(map.roads.filter(r=>r.kind!=='raceway').flatMap(r=>(r.p||[]).slice(1).map((b,i)=>({a:r.p[i],b,w:r.w/2}))),t=>[t.a,t.b],8)
const casas=rejilla(map.buildings.filter(b=>!suspended(b)&&!openCourt(b)),b=>b.p,3)
const llegadas=rejilla(trips.flatMap(t=>[t.walk,t.point].filter(Boolean)),p=>[p],3)
const coches=rejilla(map.street.parked.map(c=>c.p),p=>[p],4)
const puertas=rejilla(lotPlan(map).rows.flatMap(r=>(r.entries??[]).map(e=>({p:r.point(e.u),w:(e.w??1.1)/2}))),q=>[q.p],3)
const {muros,sendas}=laderas(map)
const arboles=casillasMedidas().flatMap(k=>{const [i,j]=k.split(',').map(Number);return arbolado(i*180,j*180)})
const urbanizaciones=new Set([heliopolis,parreta,montornes,montemolino].flatMap(Object.keys)),deUrbanizacion=(x,z)=>urbanizaciones.has(Math.floor(x/180)+','+Math.floor(z/180))
const cerca=(l,x,z,d)=>l(x,z).some(p=>Math.hypot(p[0]-x,p[1]-z)<d)

test('ningún bancal pisa una calle, una acera, una casa, una puerta o una llegada',()=>{
 assert.ok(muros.length>500)
 for(const t of muros)for(let u=0;u<=t.l;u+=.7)for(const d of [0,t.f/2,t.f]){
   const [x,z]=t.punto(u,d),donde=`${x.toFixed(1)}, ${z.toFixed(1)}`
   assert.ok(!calles(x,z).some(q=>segment(x,z,q.a,q.b).d<q.w+1),'calle en '+donde)
   assert.ok(!(map.street.pavement([x,z])>0),'acera en '+donde)
   assert.ok(!casas(x,z).some(b=>collides(b.p,x,z,.8)),'casa en '+donde)
   assert.ok(!cerca(llegadas,x,z,2),'llegada en '+donde)
   assert.ok(!cerca(coches,x,z,2.8),'coche en '+donde)
   assert.ok(!puertas(x,z).some(q=>Math.hypot(q.p[0]-x,q.p[1]-z)<Math.max(1,q.w)),'puerta en '+donde)
 }
})
test('las sendas van de la calle a la casa sin pisar la calzada ni cruzar un bancal',()=>{
 for(const s of sendas)for(let u=0;u<=s.l;u+=.5){
   const [x,z]=s.punto(u)
   assert.ok(!calles(x,z).some(q=>segment(x,z,q.a,q.b).d<q.w))
   assert.ok(!muros.some(t=>Math.abs(t.x-x)<60&&Math.abs(t.z-z)<60&&collides([t.punto(0),t.punto(t.l),t.punto(t.l,t.f),t.punto(0,t.f)],x,z,.3)),`bancal en ${x}, ${z}`)
 }
})
test('ningún árbol medido crece en el agua',()=>{
 for(const {x,z,kind} of arboles)assert.ok(x<lineX(map.shore,z)-2,`${kind} en el mar, ${x.toFixed(1)}, ${z.toFixed(1)}`)
})
test('las matas y los cipreses no cruzan un cierre ni salen a la acera',()=>{
 const cierres=rejilla(lotPlan(map).rows,r=>[r.a,r.b],3),encaja=encaje(map,(x,z)=>Math.min(3,...cierres(x,z).map(r=>segment(x,z,r.a,r.b).d)))
 for(const {x,z,r,kind} of arboles){
   const especie={scrub:'mata',cypress:'cipres'}[kind]
   if(!especie||!deUrbanizacion(x,z))continue
   const c=encaja(x,z,especie,r)
   assert.ok(c?.especie===especie&&c.r>r-.11,`${kind} en ${x.toFixed(1)}, ${z.toFixed(1)}`)
 }
})
test('los árboles medidos dejan libres calles, casas, llegadas y puertas',()=>{
 assert.ok(arboles.length>30000)
 for(const {x,z,r,kind} of arboles){
   const donde=`${kind} en ${x.toFixed(1)}, ${z.toFixed(1)}`
   assert.ok(!calles(x,z).some(q=>segment(x,z,q.a,q.b).d<q.w+Math.min(r,.7)),'calle: '+donde)
   assert.ok(!casas(x,z).some(b=>collides(b.p,x,z,.6)),'casa: '+donde)
   assert.ok(!cerca(llegadas,x,z,1.6),'llegada: '+donde)
   assert.ok(!puertas(x,z).some(q=>Math.hypot(q.p[0]-x,q.p[1]-z)<1),'puerta: '+donde)
 }
})
test('las piscinas corregidas no tocan casas ni calles y son las mismas para dibujar y chocar',()=>{
 const {aros,cambio,nuevas}=piscinas(map),{edges}=privatePools(map),puestas=[...[...cambio.values()].filter(Boolean).map(q=>q.p),...nuevas.map(q=>q[1])]
 assert.equal(aros.length,map.pools.length-[...cambio.values()].filter(q=>!q).length+nuevas.length)
 for(const p of puestas){
   assert.ok(aros.includes(p)&&edges.has(p))
   for(const [x,z] of p){
     assert.ok(!casas(x,z).some(b=>collides(b.p,x,z,.2)),`casa en ${x}, ${z}`)
     assert.ok(!calles(x,z).some(q=>segment(x,z,q.a,q.b).d<q.w+.5),`calle en ${x}, ${z}`)
   }
 }
 for(const [viejo] of cambio)assert.ok(!edges.has(viejo))
})
test('en Eco se plantan menos árboles',()=>{
 const [i,j]=casillasMedidas()[0].split(',').map(Number)
 assert.ok(arbolado(i*180,j*180,true).length<arbolado(i*180,j*180).length)
})
test('cada árbol y cada buganvilla sale con su casilla, no con la de al lado',()=>{
 for(const k of casillasMedidas()){
   const [i,j]=k.split(',').map(Number)
   for(const t of arbolado(i*180,j*180))assert.ok(t.x>=i*180&&t.x<i*180+180&&t.z>=j*180&&t.z<j*180+180,`${t.kind} ${t.x}, ${t.z} en ${k}`)
 }
})
test('ninguna cara de un bancal o de una senda sale con la normal a cero, y la tierra mira arriba',()=>{
 const caras=[],s={tri:(...q)=>caras.push(q.slice(0,3))},cruz=([a,b,c])=>{const u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
 for(const t of muros.slice(0,40))bancal(s,t,map.street.height,()=>{},(a,b,c)=>assert.ok(cruz([a,b,c])[1]>0))
 for(const t of sendas.slice(0,20))senda(s,t,map.street.height)
 for(const q of caras)assert.ok(Math.hypot(...cruz(q))>1e-6)
})
