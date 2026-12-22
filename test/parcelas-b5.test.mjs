import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {surveyedPromenade} from '../src/parcelasA/tapiasArtola.js'
import {alzadosB5} from '../src/parcelasB5/alzados.js'
import {limitesB5,cortesB5} from '../src/parcelasB5/cierres.js'
import {paseoMedido} from '../src/parcelasB5/norte/tapiasPaseo.js'
import {avenidaMedida} from '../src/parcelasB5/sur/avenida.js'
import {jardinesSur} from '../src/parcelasA/retornos.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,around,forms,buildings}=inspection(s,map)
const ids=new Set(limitesB5.map(r=>r.id))
const rows=lots.rows.filter(r=>ids.has(r.id)),row=id=>rows.find(r=>r.id===id)
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}

test('B5 · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosB5){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosB5.map(a=>a[0])))
})
test('B5 · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},known=name=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0])
 for(const [id,i,,,spec]of alzadosB5)
   for(const name of [spec.finish,spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])
     if(name)assert.doesNotThrow(()=>known(name),id+'/'+i+' '+name)
})
test('B5 · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesB5.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>b.p.some(([x,z])=>x>-215&&x<-20&&(z>-400&&z<-150||z>165&&z<400)))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesB5.map(c=>c.slice(0,3).join())).size,cortesB5.length)
})
test('B5 · todas las puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 assert.equal(count,40)
 assert.equal(checkDoors(rows),count)
})
test('B5 · una sola línea privada en el paseo de Bernat Artola',()=>{
 const mine=paseoMedido(map),south=surveyedPromenade(map),walls=map.street.villas.walls
 assert.ok(!paseoMedido({})(-300))
 assert.ok(!walls.some(t=>t.kind!=='sea'&&mine(t.p[1])))
 assert.ok(walls.some(t=>t.kind==='sea'&&mine(t.p[1])))
 assert.ok(walls.some(t=>t.kind!=='sea'&&t.p[1]<-378))
 // Tamarindos keeps its own stretch, with no gap or overlap to repair.
 for(let z=-376;z<-127;z+=1)assert.ok(mine(z)||south(z),String(z))
})
test('B5 · la avenida pierde la valla deducida solo donde hay cierre medido',()=>{
 const {fences,gardens}=map.street.corte
 assert.ok(!avenidaMedida({},1,[-120,250]))
 assert.ok(!fences.some(f=>avenidaMedida(map,f.side,f.p)))
 // Del 22 al 24 la acera de la montaña ya lleva los cierres medidos de B4.8.
 for(const {side,p,measured} of gardens){
   const b5=avenidaMedida(map,side,p),sur=jardinesSur(map,side,p)
   assert.ok(!(b5&&sur),'Tramo con dos dueños en '+p)
   assert.equal(Boolean(measured),b5||sur)
 }
 const sur=gardens.filter(f=>f.side<0&&f.p[1]>229.4&&f.p[1]<330)
 assert.ok(sur.length>40&&sur.every(f=>jardinesSur(map,f.side,f.p)))
 assert.ok(fences.some(f=>f.side>0&&f.p[1]>370.2))
})
test('B5 · los pasos públicos siguen abiertos',()=>{
 // Footpath between Ordesa and number 55, from La Corte to the promenade.
 around([[-154.6,-226],[-140,-227],[-116,-228.7],[-91,-230.4],[-60,-232.6],[-44,-234]])
 // Steps from the avenue to the sand, between numbers 21 and 25.
 around([[-141.6,283.9],[-132,290.6],[-121,297]])
 // The same way down as drawn: the wooden deck, on its own axis.
 around([[-138.8,284.2],[-122.9,285.9],[-114.3,286.9],[-106,287.8]])
 // Service road through number 18, open at the avenue and at the back.
 around([[-109.5,211.5],[-114.5,208.4],[-140,207.6],[-166,206.7],[-172,206.5]])
})
