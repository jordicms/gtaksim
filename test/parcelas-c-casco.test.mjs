import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {suspended} from '../src/civic.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosCCasco} from '../src/parcelasC/casco/alzados.js'
import {limitesCCasco,cortesCCasco} from '../src/parcelasC/casco/cierres.js'
import {vuelosCCasco} from '../src/parcelasC/casco/vuelos.js'
import {lotes} from '../src/parcelasC/casco/fachada.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesCCasco.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('C casco · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosCCasco){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosCCasco.map(a=>a[0])))
})
test('C casco · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,spec]of alzadosCCasco)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])if(name)names.add(name)
 for(const name of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('C casco · los cuerpos volados dejan libre la acera',()=>{
 const flying=[...lotes.values()].flat().filter(v=>v.volado)
 assert.equal(flying.length,vuelosCCasco.size)
 for(const {bu}of flying)assert.ok(suspended(buildings[bu]),String(bu))
})
test('C casco · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesCCasco.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>!suspended(b)&&b.p.some(([x,z])=>x>-1130&&x<40&&z>-780&&z<-300))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesCCasco.map(c=>c.slice(0,3).join())).size,cortesCCasco.length)
})
test('C casco · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows,{foot:false}),count)
 // Todas por geometría; andando de verdad, una finca de cada doce.
 checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%12===0))
})
