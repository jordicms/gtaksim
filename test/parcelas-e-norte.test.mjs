import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {suspended,openCourt} from '../src/civic.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosENorte} from '../src/parcelasE/norte/alzados.js'
import {limitesENorte,cortesENorte} from '../src/parcelasE/norte/cierres.js'
import {medidoDSur} from '../src/parcelasD/sur/ferrandis.js'
import {segment} from '../src/geo.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesENorte.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('E norte · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosENorte){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosENorte.map(a=>a[0])))
})
test('E norte · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,spec]of alzadosENorte)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])if(name)names.add(name)
 for(const name of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('E norte · por los tres pasajes de Matilde Salvador cabe un coche',()=>{
 // Huellas que el inventario da como casa y son la entrada pavimentada a los garajes.
 for(const x of [-662.7,-620.1,-568.8]){
   const b=buildings.find(b=>b.p[0][0]===x&&openCourt(b));assert.ok(b,String(x))
   const c=[0,1].map(k=>b.p.reduce((t,q)=>t+q[k],0)/b.p.length)
   assert.ok(s.safe(c,.95),String(x))
 }
})
test('E norte · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesENorte.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>!suspended(b)&&b.p.some(([x,z])=>x>-1640&&x<0&&z>1230&&z<1470))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesENorte.map(c=>c.slice(0,3).join())).size,cortesENorte.length)
})
test('E norte · los muros dejan sitio a un coche y un metro a cada lado',()=>{
 for(const r of rows)for(const {walk,name,p}of data.roads)if(!walk)for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
   if(Math.min(...[a,b].map(q=>Math.hypot(q[0]-r.a[0],q[1]-r.a[1])))>r.length+l+5)continue
   for(let u=0;u<=r.length;u+=.5)assert.ok(segment(...r.point(u),a,b).d>1.96,r.id+' estrecha '+name)
 }
})
test('E norte · en Ferrandis no queda tapia supuesta delante de un cierre medido',()=>{
 const {runs,terrers}=map.street
 for(const {a,b,k}of runs)assert.ok(!medidoDSur(k,(a+b)/2),k+' '+a)
 for(const {z,side}of terrers.fences)assert.ok(!medidoDSur(side,z),side+' '+z)
})
test('E norte · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows,{foot:false}),count)
 // Todas por geometría; andando de verdad, una finca de cada ocho.
 checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%8===0))
})

test('La Òpera queda cerrada por Jaume I y abre a los coches al norte',()=>{
 const [sur,jaume]=['o0','o1'].map(j=>limitesENorte.find(r=>r.id==='enorte-4811-'+j))
 assert.deepEqual(sur.b,jaume.a)
 assert.equal(jaume.entries.length,1)
 for(const z of [1290,1305,1320])assert.ok(s.blocked(-420,z,.4),'abierto en Z '+z)
 for(const z of [1283,1290,1305,1320])assert.ok(!s.blocked(-418.6,z,.32),'acera cortada en Z '+z)
})
