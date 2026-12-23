import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {openCourt} from '../src/civic.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosB1} from '../src/parcelasB1/alzados.js'
import {limitesB1,cortesB1} from '../src/parcelasB1/cierres.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,checkWalls,lots,around,forms,buildings}=inspection(s,map)
const ids=new Set(limitesB1.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('B1 · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosB1){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosB1.map(a=>a[0])))
})
test('B1 · los acabados de las casas existen en la lámina de piezas',()=>{
 const surface={tri(){}},known=name=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0])
 assert.throws(()=>known('tosca'))
 for(const [id,i,,,spec]of alzadosB1)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])
     if(name)assert.doesNotThrow(()=>known(name),id+'/'+i+' '+name)
})
test('B1 · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesB1.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 checkWalls(rows)
 const near=buildings.filter(b=>b.p.some(([x,z])=>x>-1660&&x<-1230&&z>-365&&z<365)&&!openCourt(b))
 for(const r of rows)for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
   const [x,z]=r.point(u,d)
   for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
 }
 assert.equal(new Set(cortesB1.map(c=>c.slice(0,3).join())).size,cortesB1.length)
})
test('B1 · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(count,48)
 assert.equal(checkDoors(rows),count)
})
