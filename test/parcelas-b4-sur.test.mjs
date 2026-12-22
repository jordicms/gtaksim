import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosSur} from '../src/parcelasB4/sur/alzados.js'
import {limitesSur,cortesSur} from '../src/parcelasB4/sur/cierres.js'
import {limites47} from '../src/parcelasB4/sur/limites47.js'
import {limites48} from '../src/parcelasB4/sur/limites48.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {lineSafe} from '../scripts/parcelas-a/pie.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,checkWalls,lots,forms,buildings}=inspection(s,map)
const ids=new Set(limitesSur.map(r=>r.id))
const rows=lots.rows.filter(r=>ids.has(r.id))
// Every 7 cm along a route, both ways being the same for a still walker.
const clear=path=>path.slice(1).forEach((b,i)=>assert.ok(lineSafe(s,path[i],b),path[i]+' → '+b))
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('B4 sur · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosSur){
   assert.ok(!seen.has(id+'/'+i)&&/^4[378][a-z]+$/.test(source),id+'/'+i+' '+source)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosSur.map(a=>a[0])))
})
test('B4 sur · los acabados de las casas existen en la lámina de piezas',()=>{
 const surface={tri(){}},known=name=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0])
 assert.throws(()=>known('tosca'))
 for(const [id,i,,,spec]of alzadosSur)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])
     if(name)assert.doesNotThrow(()=>known(name),id+'/'+i+' '+name)
})

test('B4 sur · los cierres se construyen con acabados de la lámina de jardín',()=>checkWalls(rows))
test('B4 sur · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesSur.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const near=buildings.filter(b=>b.p.some(([x,z])=>x>-620&&x<-140&&z>130&&z<400))
 for(const r of rows){
  const [x0,z0]=r.point(r.length/2,0),reach=r.length/2+1
  const close=near.filter(({p})=>Math.min(...p.map(q=>q[0]))<x0+reach&&Math.max(...p.map(q=>q[0]))>x0-reach&&
    Math.min(...p.map(q=>q[1]))<z0+reach&&Math.max(...p.map(q=>q[1]))>z0-reach)
  for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
   const [x,z]=r.point(u,d)
   for(const b of close)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
  }
 }
 assert.equal(new Set(cortesSur.map(c=>c.slice(0,3).join())).size,cortesSur.length)
})
for(const [cell,own,doors]of [['B4.7',limites47,108],['B4.8',limites48,86]])test(cell+' · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const names=new Set(own.map(r=>r.id)),part=rows.filter(r=>names.has(r.id))
 assert.equal(part.reduce((n,r)=>n+(r.entries?.length??0),0),doors)
 assert.equal(checkDoors(part),doors)
})
test('B4.7 · las calles y el callejón quedan libres',()=>{
 clear([[-448.2,183],[-447.8,195.7],[-446.9,232.5],[-445.7,257.2],[-443.5,303.1],[-441.7,332.8],[-439.5,368.1]])
 clear([[-446.9,232.5],[-485.6,234.8],[-519.7,235],[-522.9,293.1],[-486.8,294.5]])
 clear([[-485.6,234.8],[-486.8,294.5],[-485.3,366]])
 clear([[-446.9,232.5],[-362,228.7]])
 clear([[-443.5,303.1],[-362,295.4]])
 clear([[-439.5,368.1],[-368.4,357]])
})
test('B4.8 · las calles, la senda de las adosadas y las aceras quedan libres',()=>{
 clear([[-446.9,232.5],[-308.8,226.2],[-285.9,225.4],[-224.1,222.7]])
 clear([[-362,295.4],[-238.5,283.8],[-228.6,283.3]])
 clear([[-368.4,357],[-325,350.2],[-290.8,345.9],[-211.7,336]])
 clear([[-221.3,192.9],[-223.2,205.5],[-224.1,222.7],[-228.8,273.6],[-228.6,283.3],[-211.7,336],[-209.2,343.7]])
 clear([[-185.1,341.5],[-147.4,279.8]])
 clear([[-285.9,225.4],[-285.3,235.6],[-284.6,256.2],[-301.4,257.2],[-323.1,259.1]])
 clear([[-304,226],[-305.1,204]])
 clear([[-219.7,204.9],[-220.6,222.6],[-225.6,274.1],[-224.8,284.1],[-208.1,335.7]])
})
