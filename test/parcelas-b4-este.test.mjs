import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosEste} from '../src/parcelasB4/este/alzados.js'
import {limitesEste,cortesEste} from '../src/parcelasB4/este/cierres.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {lineSafe} from '../scripts/parcelas-a/pie.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,around,forms,buildings}=inspection(s,map)
const ids=new Set(limitesEste.map(r=>r.id))
const rows=lots.rows.filter(r=>ids.has(r.id)),row=id=>rows.find(r=>r.id===id)
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('B4 este · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosEste){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosEste.map(a=>a[0])))
})
test('B4 este · los acabados de las casas existen en la lámina de piezas',()=>{
 const surface={tri(){}},known=name=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0])
 assert.throws(()=>known('tosca'))
 for(const [id,i,,,spec]of alzadosEste)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])
     if(name)assert.doesNotThrow(()=>known(name),id+'/'+i+' '+name)
})

test('B4 este · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesEste.length)
 const near=buildings.filter(b=>b.p.some(([x,z])=>x>-545&&x<-175&&z>-10&&z<195))
 for(const r of rows)for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
   const [x,z]=r.point(u,d)
   for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
 }
 assert.equal(new Set(cortesEste.map(c=>c.slice(0,3).join())).size,cortesEste.length)
})
// Gregal 14 (dos), 12 y 8 tienen hoy un coche aparcado justo delante. Está anotado
// para viario; aquí se comprueba el acceso sin ese coche.
const tapados=[['gregal-14-1',0],['gregal-14-1',1],['gregal-12-1',0],['gregal-8-0',0]]
test('B4 este · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(count,80)
 const aparte=tapados.map(([id,k])=>{const r=row(id);return {...r,point:r.point,entries:[r.entries[k]]}})
 const libres=rows.map(r=>{
   const fuera=tapados.filter(([id])=>id===r.id).map(t=>t[1])
   return fuera.length?{...r,point:r.point,entries:r.entries.filter((_,i)=>!fuera.includes(i))}:r
 })
 assert.equal(checkDoors(libres),count-tapados.length)
 const coches=[...s.parked]
 for(const r of aparte){
   const [x,z]=r.point(r.entries[0].u,-1)
   const quedan=coches.filter(v=>Math.hypot(v.p[0]-x,v.p[1]-z)>3.2)
   assert.ok(coches.length-quedan.length<=1,r.id)
   s.parked.splice(0,s.parked.length,...quedan)
   try{assert.equal(checkDoors([r]),1)}finally{s.parked.splice(0,s.parked.length,...coches)}
 }
})
test('B4.3 · los dos pasos peatonales y los ramales de Tramuntana quedan libres',()=>{
 around([[-542.4,34.95],[-538.8,34.9],[-511.6,34.2],[-486,33.3],[-460.6,32.55],[-456.5,32.6]])
 around([[-541.4,70.9],[-512,69.9],[-508,70.4],[-485.4,69.7],[-459.4,68.9],[-458.3,68.9]])
 around([[-511.4,69.5],[-511.2,54]])
 around([[-510.9,72],[-510.6,88]])
 around([[-512.2,1],[-511.4,16],[-509.7,20],[-509.6,34]])
})
test('B4.3 · la calle interior de la hilera se recorre entre sus dos portones rojos',()=>{
 around([[-448,52.5],[-441,52.7],[-389.5,56.6],[-390.8,82],[-391.4,87]])
 assert.ok(!s.safe(row('jaume-paso-hoja').point(1.8,.04),.069))
 assert.ok(lineSafe(s,[-391.7,88.5],[-392.3,112],.335))
})
test('B4.4 · las aceras de Remolins, Gregal y la Corte siguen siendo transitables',()=>{
 around([[-194.6,45],[-195,54]])
 around([[-201,41.5],[-228,40.5]])
 assert.ok(row('corte-68-1').entries.every(e=>!e.leaf))
})
