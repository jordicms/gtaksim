import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {segment} from '../src/geo.js'
import locales from '../data/locales.json' with {type:'json'}
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosFSur} from '../src/parcelasF/sur/alzados.js'
import {limitesFSur,cortesFSur} from '../src/parcelasF/sur/cierres.js'
import {enF3} from '../src/viario/f3/secciones.js'
import {porchRows} from '../src/porchRows.js'
import {patioRows} from '../src/patioRows.js'
import {painterGates} from '../src/painterGates.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesFSur.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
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

test('F sur · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosFSur){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosFSur.map(a=>a[0])))
})
test('F sur · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,spec]of alzadosFSur)
   for(const name of [spec.finish,spec.hip?.[8],spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])if(name)names.add(name)
 for(const name of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('F sur · las piezas de rejas, hojas y barandas existen en la lámina',()=>{
 const surface={tri(){}},names=new Set(rows.flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
 for(const [,,,,spec]of alzadosFSur)JSON.stringify(spec,(k,v)=>{if(['rail','kind'].includes(k))names.add(Array.isArray(v)?v[0]:v);return v})
 const propias=['calada','lisa','puntas']
 for(const name of names)if(typeof name==='string'&&!propias.includes(name)&&/^[a-zA-Z]+$/.test(name)&&!known.has(name))assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('F sur · no se tapan los edificios ni las tapias con diseño propio',()=>{
 const casas=new Set([...porchRows,...patioRows].flatMap(t=>t.homes.flatMap(([b,,...partes])=>[b,...(porchRows.includes(t)?partes:[])])))
 for(const [bu]of alzadosFSur)assert.ok(!casas.has(bu),'Tapado '+bu)
 // Los patios de Sarasate, Delibes y los pintores ya traen su tapia.
 const tapias=[...map.street.obstacles.filter(o=>o.patio==='front'),...painterGates(map).obstacles].map(o=>o.p)
 assert.ok(tapias.length>40)
 // Las hileras de porches (Turina y Machado) tienen jardín, tapia y portón.
 const jardines=map.street.setbacks.plots.filter(t=>t.home&&enF3(...t.fence[0]))
 assert.ok(jardines.length>=28)
 for(const r of rows)for(let u=.15;u<r.length;u+=.3)for(const v of [0,.1,.2])for(const t of jardines)assert.ok(!inside(t.fence,...r.point(u,v)),'Tapia doble '+r.id)
 for(const r of rows)for(let u=.3;u<r.length;u+=.6)for(const p of tapias)assert.ok(!inside(p,...r.point(u,.1)),'Tapia doble '+r.id)
})
test('F sur · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesFSur.length)
 const zone=buildings.filter(b=>b.p.some(([x,z])=>x>-1360&&x<1000&&z>3130&&z<4620))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesFSur.map(c=>c.slice(0,3).join())).size,cortesFSur.length)
})
test('F sur · las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows,{foot:false}),count)
 checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%9===0))
})
test('F sur · los muros dejan sitio a un coche y un metro a cada lado',()=>{
 for(const r of rows)for(const {walk,name,p}of data.roads)if(!walk)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(Math.min(...[a,b].map(q=>Math.hypot(q[0]-r.a[0],q[1]-r.a[1])))>r.length+l+5)continue
   for(let u=0;u<=r.length;u+=.5)assert.ok(segment(...r.point(u),a,b).d>1.96,r.id+' estrecha '+name)
 }
})
test('F sur · los comercios del ámbito conservan su llegada',()=>{
 // En la base, el más justo es orange-costa-sl, con .40.
 for(const {id,walk}of locales.filter(l=>l.walk&&enF3(...l.walk)))assert.ok(s.safe(walk,.39),id)
})
