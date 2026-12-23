import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {segment} from '../src/geo.js'
import {suspended} from '../src/civic.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosECentro} from '../src/parcelasE/centro/alzados.js'
import {avenidaECentro} from '../src/parcelasE/centro/avenida.js'
import {limitesECentro,cortesECentro} from '../src/parcelasE/centro/cierres.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesECentro.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
const known=new Set(lots.rows.filter(r=>!ids.has(r.id)).flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('E centro · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosECentro){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosECentro.map(a=>a[0])))
})
test('E centro · los acabados y las piezas existen en la lámina',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,spec]of alzadosECentro)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3]),...(spec.friezes||[]).map(p=>p[4])])if(name)names.add(name)
 const piezas=new Set(rows.flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
 for(const [,,,,spec]of alzadosECentro)JSON.stringify(spec,(k,v)=>{if(['rail','kind'].includes(k))piezas.add(Array.isArray(v)?v[0]:v);return v})
 for(const name of piezas)if(typeof name==='string'&&!['calada','lisa','puntas'].includes(name)&&/^[a-zA-Z]+$/.test(name)&&!known.has(name))names.add(name)
 for(const name of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('E centro · las calles interiores, piscinas y marquesinas quedan abiertas',()=>{
 // Calle de Jordi de Sant Jordi, pista de Astoria y piscina de Severo Ochoa.
 for(const id of [15574,15588,16080,16308]){
   const {p}=buildings[id],[x,z]=[0,1].map(k=>p.reduce((t,v)=>t+v[k],0)/p.length)
   if(inside(p,x,z))assert.ok(!s.blocked(x,z,.4),id+' sigue siendo un bloque')
 }
})
test('E centro · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesECentro.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>!suspended(b)&&b.p.some(([x,z])=>x>-1500&&x<-60&&z>1380&&z<1860))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesECentro.map(c=>c.slice(0,3).join())).size,cortesECentro.length)
})
test('E centro · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows,{foot:false}),count)
 checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%12===0))
})
test('E centro · los muros dejan sitio a un coche y un metro a cada lado',()=>{
 for(const r of rows)for(const {walk,name,p}of data.roads)if(!walk)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(Math.min(...[a,b].map(q=>Math.hypot(q[0]-r.a[0],q[1]-r.a[1])))>r.length+l+5)continue
   for(let u=0;u<=r.length;u+=.5)assert.ok(segment(...r.point(u),a,b).d>1.96,r.id+' estrecha '+name)
 }
})
test('E centro · los cierres dejan libres los caminos a pie y Ferrandis no repite valla',()=>{
 for(const r of rows)for(const {walk,id,p}of data.roads)if(walk)for(let i=1;i<p.length;i++){
   if(Math.hypot(p[i][0]-r.a[0],p[i][1]-r.a[1])>r.length+400)continue
   for(let u=0;u<=r.length;u+=.5)assert.ok(segment(...r.point(u),p[i-1],p[i]).d>.95,r.id+' corta el camino '+id)
 }
 for(const {side,z}of map.street.terrers.fences)assert.ok(!avenidaECentro(map,side,z),side+' '+z)
})
