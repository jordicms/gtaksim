import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {suspended} from '../src/civic.js'
import {outer} from '../src/viario/curbs.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosDNorte} from '../src/parcelasD/norte/alzados.js'
import {limitesDNorte,cortesDNorte} from '../src/parcelasD/norte/cierres.js'
import {vuelosDNorte} from '../src/parcelasD/norte/vuelos.js'
import {lotes} from '../src/parcelasD/norte/taller.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesDNorte.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('D norte · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosDNorte){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosDNorte.map(a=>a[0])))
})
test('D norte · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,spec]of alzadosDNorte)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])if(name)names.add(name)
 for(const name of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
})
test('D norte · los cuerpos volados dejan libre la acera',()=>{
 const flying=[...lotes.values()].flat().filter(v=>v.volado)
 assert.equal(flying.length,vuelosDNorte.size)
 for(const {bu}of flying)assert.ok(suspended(buildings[bu]),String(bu))
})
test('D norte · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesDNorte.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>!suspended(b)&&b.p.some(([x,z])=>x>-1640&&x<60&&z>280&&z<760))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesDNorte.map(c=>c.slice(0,3).join())).size,cortesDNorte.length)
})
test('D norte · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(checkDoors(rows,{foot:false}),count)
 checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%12===0))
})
test('D norte · ningún cierre pisa la acera de la calle a la que da',()=>{
 const runs=Object.values(map.street.viario).flatMap(b=>b?.runs?[...b.runs.values()]:[])
 for(const r of rows){
   const h=[r.b[0]-r.a[0],r.b[1]-r.a[1]].map(v=>v/r.length)
   for(let u=.5;u<r.length;u+=1){
     const [x,z]=r.point(u,0)
     for(const w of runs){
       if(!w.near){
         const p=Array.from({length:Math.ceil(w.length/3)+1},(_,i)=>w.at(Math.min(w.length,i*3),0))
         w.near=[0,1].map(k=>[Math.min(...p.map(v=>v[k]))-16,Math.max(...p.map(v=>v[k]))+16])
       }
       if(x<w.near[0][0]||x>w.near[0][1]||z<w.near[1][0]||z>w.near[1][1])continue
       const {s,d,offset}=w.project(x,z)
       if(s<=.05||s>=w.length-.05||d>14)continue
       const c=w.at(s,offset),p=w.at(s-.04,0),q=w.at(s+.04,0),m=Math.hypot(q[0]-p[0],q[1]-p[1])
       if(Math.hypot(c[0]-x,c[1]-z)>.35||Math.abs((q[0]-p[0])*h[0]+(q[1]-p[1])*h[1])/m<.75)continue
       assert.ok(d>outer(w,s,offset<0?-1:1)-.05,r.id+' sobre la acera de '+w.id+' en '+x.toFixed(1)+', '+z.toFixed(1))
     }
   }
 }
})
