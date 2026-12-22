import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {segment} from '../src/geo.js'
import {suspended} from '../src/civic.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosDCentro} from '../src/parcelasD/centro/alzados.js'
import {limitesDCentro,cortesDCentro} from '../src/parcelasD/centro/cierres.js'
import {avenidaDCentro} from '../src/parcelasD/centro/avenida.js'
import locales from '../data/locales.json' with {type:'json'}
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesDCentro.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
// Dibujos de reja ya usados en otras zonas.
const known=new Set(lots.rows.filter(r=>!ids.has(r.id)).flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('D centro · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosDCentro){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosDCentro.map(a=>a[0])))
})
test('D centro · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,spec]of alzadosDCentro)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3]),...(spec.friezes||[]).map(p=>p[4])])if(name)names.add(name)
 for(const name of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('D centro · las piezas de rejas, hojas y barandas existen en la lámina',()=>{
 const surface={tri(){}},names=new Set(rows.flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
 for(const [,,,,spec]of alzadosDCentro)JSON.stringify(spec,(k,v)=>{if(['rail','kind'].includes(k))names.add(Array.isArray(v)?v[0]:v);return v})
 const propias=['calada','lisa','puntas']
 for(const name of names)if(typeof name==='string'&&!propias.includes(name)&&/^[a-zA-Z]+$/.test(name)&&!known.has(name))assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('D centro · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesDCentro.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>!suspended(b)&&b.p.some(([x,z])=>x>-1130&&x<40&&z>450&&z<900))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesDCentro.map(c=>c.slice(0,3).join())).size,cortesDCentro.length)
})
test('D centro · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows,{foot:false}),count)
 // Todas por geometría; andando de verdad, una finca de cada doce.
 checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%12===0))
})
test('D centro · Ferrandis no conserva la valla deducida junto a la medida y el albergue sigue abierto',()=>{
 const tramos=avenidaDCentro(map)
 for(const {a,b,k}of map.street.runs)assert.ok(!tramos[k].some(([l,r])=>(a+b)/2>l&&(a+b)/2<r),k+' '+a)
 const {walk}=locales.find(l=>l.id==='albergue-argentina')
 assert.ok(s.safe(walk,.42))
})
test('D centro · los muros dejan sitio a un coche y un metro a cada lado',()=>{
 for(const r of rows)for(const {walk,name,p}of data.roads)if(!walk)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(Math.min(...[a,b].map(q=>Math.hypot(q[0]-r.a[0],q[1]-r.a[1])))>r.length+l+5)continue
   for(let u=0;u<=r.length;u+=.5)assert.ok(segment(...r.point(u),a,b).d>1.96,r.id+' estrecha '+name)
 }
})
