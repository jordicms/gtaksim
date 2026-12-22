import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosCVoramar} from '../src/parcelasC/voramar/alzados.js'
import {limitesCVoramar,cortesCVoramar} from '../src/parcelasC/voramar/cierres.js'
import {paseoVillas} from '../src/parcelasC/villas/tapiasFrente.js'
import {paseoVoramar} from '../src/parcelasC/voramar/tramo.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,around,forms,buildings}=inspection(s,map)
const ids=new Set(limitesCVoramar.map(r=>r.id))
const rows=lots.rows.filter(r=>ids.has(r.id))

test('C Voramar · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosCVoramar){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 forms(...new Set(alzadosCVoramar.map(a=>a[0])))
})
test('C Voramar · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Map()
 const add=(n,at)=>{if(n&&!names.has(n))names.set(n,at)}
 for(const [id,i,,,spec]of alzadosCVoramar){
   const at=id+'/'+i
   add(spec.finish,at);add(spec.dado?.[2],at)
   for(const p of spec.patches||[])add(p[5],at)
   for(const p of spec.strips||[])add(p[3],at)
   for(const p of [...spec.ground||[],...spec.upper||[],...(spec.rows||[]).flat()])add(p[2],at)
   for(const l of spec.loggias||[]){add(l.kind,at);add(l.blind,at);for(const p of l.slots||[])add(p[4],at)}
   for(const r of spec.rails||[])if(r[3]!=='peto')add(r[3],at)
 }
 for(const [name,at]of names)assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),at+' '+name)
})
const inside=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}
test('C Voramar · los cierres no atraviesan las casas ni se repiten',()=>{
 assert.equal(rows.length,limitesCVoramar.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>b.p.some(([x,z])=>x>-760&&x<220&&z<-1200))
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.15;u<r.length-.1;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d)
     for(const b of near)assert.ok(!inside(b.p,x,z),r.id+' dentro de la casa en '+u.toFixed(1))
   }
 }
 assert.equal(new Set(cortesCVoramar.map(c=>c.slice(0,3).join())).size,cortesCVoramar.length)
})
test('C Voramar · puertas y portones se alcanzan a pie desde su acera',()=>{
 const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
 // Todas por geometría; una de cada quince, además, andando con el juego.
 assert.equal(checkDoors(rows,{foot:false}),count)
 assert.ok(checkDoors(rows.filter(r=>r.entries?.length).filter((_,i)=>i%15===0))>9)
})
test('C Voramar · una sola línea privada en el paseo de Pilar Coloma',()=>{
 const mine=paseoVoramar(map),walls=map.street.villas.walls
 assert.ok(!paseoVoramar({})(-1400))
 assert.ok(!walls.some(t=>t.kind!=='sea'&&mine(t.p[1])))
 assert.ok(walls.some(t=>t.kind==='sea'&&mine(t.p[1])))
 // Al sur sigue, sin hueco, el cierre medido de les Vil·les.
 const villas=paseoVillas(map)
 for(let z=-1260;z<-1100;z+=.5)assert.ok(mine(z)||villas(z),z)
 assert.ok(!walls.some(t=>t.kind!=='sea'&&t.p[1]>-1250&&t.p[1]<-1100))
})
test('C Voramar · los pasos públicos siguen abiertos',()=>{
 // Paso peatonal entre las CP 1668 y 1669, y calle Baladres junto al paseo.
 around([[-41,-1495.6],[-47,-1495.6],[-53,-1495.6]])
 around([[-41,-1392],[-50,-1392.8],[-70,-1394]])
})
