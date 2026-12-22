import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {alzadosCVillas} from '../src/parcelasC/villas/alzados.js'
import {limitesCVillas,cortesCVillas} from '../src/parcelasC/villas/cierres.js'
import {paseoVillas} from '../src/parcelasC/villas/tapiasFrente.js'
import {lotsOf} from '../src/viario/lots.js'
import {outer,opening} from '../src/viario/curbs.js'
import {lineSafe} from '../scripts/parcelas-a/pie.mjs'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const map={...data,street:survey(data)},s=simulation(map)
const {checkDoors,lots,forms,buildings}=inspection(s,map)
const names=new Set(limitesCVillas.map(r=>r.id)),rows=lots.rows.filter(r=>names.has(r.id))
const inside=(p,x,z)=>{let on=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)on=!on}return on}

// Sendas peatonales que bajan de Conde Bau al paseo.
const pasosPublicos=[
 [[-139.3,-1183.9],[-90,-1179.35],[-40,-1174.7],[-30,-1173.8]],
 [[-105.1,-1060.5],[-70,-1054.8],[-40,-1050]],
 [[-152.5,-1006.6],[-100,-998],[-60,-991.5],[-46,-989.2]],
 [[-165.1,-896.2],[-110,-889.9],[-62,-884.4]],
 [[-103.2,-836.9],[-108.7,-837.5],[-109.5,-830.5],[-110.5,-821.5],[-91.5,-819.4],[-71.7,-817.2],[-66,-816.6]]
]
test('C villas · cada fachada corresponde a su BU y se puede construir',()=>{
 const seen=new Set()
 for(const [id,i,key,source,spec]of alzadosCVillas){
   assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
   seen.add(id+'/'+i)
   assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
 }
 // Los edificios con locales reparten su receta en dos y los cubre shops.test.
 const locales=new Set([1455,1527,1955,1966,2112,2193,2202,2284,2286,3312])
 forms(...new Set(alzadosCVillas.map(a=>a[0]).filter(i=>!locales.has(i))))
})
test('C villas · los acabados existen en la lámina de piezas',()=>{
 const surface={tri(){}},names=new Set()
 for(const [,,,,f]of alzadosCVillas){
   for(const n of [f.finish,f.dado?.[2],...(f.patches||[]).map(p=>p[5]),...(f.strips||[]).map(p=>p[3]),...(f.signs||[]).map(p=>p[4])])if(n)names.add(n)
   for(const row of [f.ground??[],...(f.rows??[])])for(const o of row)if(!['seccional','cuatro'].includes(o[2]))names.add(o[2])
   for(const l of f.loggias??[])for(const o of l.slots??[])names.add(o[4])
 }
 for(const n of names)assert.doesNotThrow(()=>tile(surface,n,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),n)
})
test('C villas · los cierres no atraviesan las casas ni repiten valla genérica',()=>{
 assert.equal(rows.length,limitesCVillas.length)
 assert.equal(new Set(lots.rows.map(r=>r.id)).size,lots.rows.length)
 const zone=buildings.filter(b=>b.p.some(([x,z])=>x>-960&&x<20&&z>-1290&&z<-680))
 const bad=[]
 for(const r of rows){
   const near=zone.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
   for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
     const [x,z]=r.point(u,d),b=near.find(b=>inside(b.p,x,z))
     if(b){bad.push(r.id+' en BU '+buildings.indexOf(b)+' u '+u.toFixed(1));u=r.length;break}
   }
 }
 assert.deepEqual(bad,[])
 assert.equal(new Set(cortesCVillas.map(c=>c.slice(0,3).join())).size,cortesCVillas.length)
})
test('C villas · los cierres quedan detrás de la acera medida',()=>{
 const bad=new Set()
 for(const lot of lotsOf(map.street.viario))for(const r of lot.runs.values())for(const k of [-1,1])for(let u=0;u<=r.length;u+=1){
   const [x,z]=r.at(u)
   if(x<-900||x>40||z<-1290||z>-700||opening(r,u,k))continue
   const [X,Z]=r.at(u,k*outer(r,u,k)),dx=X-x,dz=Z-z
   for(const f of rows){
     // Las lindes interiores no dan a ninguna calle.
     if(f.id.startsWith('linde')||Math.hypot(f.a[0]-x,f.a[1]-z)>f.length+12)continue
     const ex=f.b[0]-f.a[0],ez=f.b[1]-f.a[1],D=ex*dz-ez*dx
     if(!D)continue
     const at=((x-f.a[0])*dz-(z-f.a[1])*dx)/D,v=((x-f.a[0])*ez-(z-f.a[1])*ex)/D
     if(at<0||at>1||v<0||v>1||(f.entries||[]).some(g=>!g.leaf&&Math.abs(g.u-at*f.length)<g.w/2))continue
     bad.add(f.id+' · '+r.id)
   }
 }
 assert.deepEqual([...bad],[])
})
test('C villas · todas las puertas se alcanzan a pie desde su acera',()=>{
 const failed=[];let count=0
 for(const r of rows)if(r.entries?.length)try{count+=checkDoors([r],{foot:false})}catch(e){failed.push(r.id+': '+e.message.split('\n')[0])}
 assert.deepEqual(failed,[])
 assert.equal(count,rows.reduce((n,r)=>n+(r.entries?.length??0),0))
})
test('C villas · un solo muro entre el paseo y las villas',()=>{
 const mine=paseoVillas(map),walls=map.street.villas.walls
 assert.ok(!paseoVillas({})(-1100))
 assert.ok(!walls.some(t=>t.kind!=='sea'&&mine(t.p[1])))
 assert.ok(walls.some(t=>t.kind==='sea'&&mine(t.p[1])))
})
test('C villas · los pasos públicos siguen abiertos',()=>{
 for(const path of pasosPublicos)for(let j=1;j<path.length;j++)
   assert.ok(lineSafe(s,path[j-1],path[j],.335),'Paso cerrado entre '+path[j-1]+' y '+path[j])
})
