// Comprobaciones de las zonas de G: fachadas, cierres y llegadas. Cada archivo de
// prueba carga la ciudad una vez, con su propia zona.
import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {segment} from '../src/geo.js'
import locales from '../data/locales.json' with {type:'json'}
import {matches} from '../src/parcelasA/alzados.js'
import {tile} from '../src/parcelasA/piezas.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'

const dentroDe=(p,x,z)=>{
 let c=false
 for(let i=0,j=p.length-1;i<p.length;j=i++){
   const [a,b]=p[i],[e,f]=p[j]
   if((b>z)!==(f>z)&&x<(e-a)*(z-b)/(f-b)+a)c=!c
 }
 return c
}
// `abiertos`: volúmenes del mapa que no son edificios. `celdas`: finca a casilla.
// `ejes`: calles cuyo eje medido no es el del mapa.
export function zona(nombre,{alzados,limites,cortes,dentro,celdas,abiertos=[],ajenos=[],ejes=new Map()}){
 const map={...data,street:survey(data)},s=simulation(map)
 const {checkDoors,lots,forms,buildings}=inspection(s,map)
 const ids=new Set(limites.map(r=>r.id)),rows=lots.rows.filter(r=>ids.has(r.id))
 const known=new Set(lots.rows.filter(r=>!ids.has(r.id)).flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
 test(nombre+' · cada fachada corresponde a su BU y se puede construir',()=>{
   const seen=new Set()
   for(const [id,i,key,source,spec]of alzados){
     assert.ok(!seen.has(id+'/'+i)&&source,id+'/'+i)
     seen.add(id+'/'+i)
     assert.ok(matches(buildings[id],i,key,spec),id+'/'+i)
   }
   forms(...new Set(alzados.map(a=>a[0])))
 })
 test(nombre+' · no queda ningún edificio del ámbito sin su fachada',()=>{
   const hechos=new Set(alzados.map(a=>a[0])),faltan=[]
   data.buildings.forEach((b,i)=>{
     const [x,z]=[0,1].map(k=>b.p.reduce((t,q)=>t+q[k],0)/b.p.length)
     if(dentro(x,z)&&!hechos.has(i)&&!ajenos.includes(i))faltan.push(i)
   })
   assert.deepEqual(faltan,[])
   assert.ok(celdas.size)
 })
 test(nombre+' · acabados, rejas, hojas y barandas existen en la lámina',()=>{
   const surface={tri(){}},names=new Set(rows.flatMap(r=>[r.top?.[1],...(r.entries??[]).map(e=>e.leaf)]))
   for(const [,,,,spec]of alzados){
     for(const name of [spec.finish,spec.hip?.[8],spec.dado?.[2],...(spec.patches||[]).map(p=>p[5]),...(spec.strips||[]).map(p=>p[3])])if(name)names.add(name)
     JSON.stringify(spec,(k,v)=>{if(['rail','kind'].includes(k))names.add(Array.isArray(v)?v[0]:v);if(k==='rails')for(const r of v)names.add(r[3]);return v})
   }
   const propias=['calada','lisa','puntas']
   for(const name of names)if(typeof name==='string'&&!propias.includes(name)&&/^[a-zA-Z]+$/.test(name)&&!known.has(name))assert.doesNotThrow(()=>tile(surface,name,[0,0,0],[1,0,0],[1,1,0],[0,1,0]),name)
 })
 test(nombre+' · los cierres no atraviesan las casas ni otros muros hechos a mano',()=>{
   assert.equal(rows.length,limites.length)
   const casas=buildings.filter((b,i)=>!abiertos.includes(i)),mal=new Set()
   for(const r of rows){
     const near=casas.filter(b=>b.p.some(p=>[0,1].every(k=>Math.abs(p[k]-r.a[k])<r.length+30)))
     for(let u=.05;u<r.length;u+=.31)for(const d of [.02,r.wall[1]]){
       const [x,z]=r.point(u,d)
       if(near.some(b=>dentroDe(b.p,x,z)))mal.add(r.id+' dentro de una casa')
     }
     for(const o of lots.rows)if(!ids.has(o.id)&&Math.hypot(o.a[0]-r.a[0],o.a[1]-r.a[1])<r.length+o.length){
       for(let u=.6;u<r.length-.6;u+=.5)if(segment(...r.point(u),o.a,o.b).d<.35){mal.add(r.id+' sobre '+o.id);break}
     }
   }
   assert.deepEqual([...mal],[])
   assert.equal(new Set(cortes.map(c=>c.slice(0,3).join())).size,cortes.length)
 })
 test(nombre+' · las puertas y portones se alcanzan a pie desde su acera',()=>{
   const count=rows.reduce((n,r)=>n+(r.entries?.length??0),0)
   assert.equal(checkDoors(rows,{foot:false}),count)
   checkDoors(rows.filter(r=>r.entries).filter((r,i)=>i%9===0))
 })
 test(nombre+' · los muros dejan sitio a un coche y un metro a cada lado',()=>{
   const mal=new Set()
   for(const r of rows)for(const {id,walk,name,p:mapa}of data.roads)if(!walk)for(let p=ejes.get(id)??mapa,i=1;i<p.length;i++){
     const [a,b]=[p[i-1],p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])
     if(Math.min(...[a,b].map(q=>Math.hypot(q[0]-r.a[0],q[1]-r.a[1])))>r.length+l+5)continue
     for(let u=0;u<=r.length;u+=.5)if(!(segment(...r.point(u),a,b).d>1.96))mal.add(r.id+' estrecha '+name+' '+id+' en '+r.point(u).map(v=>v.toFixed(1)))
   }
   assert.deepEqual([...mal],[])
 })
 test(nombre+' · los comercios del ámbito conservan su llegada',()=>{
   const cerca=locales.filter(l=>l.walk&&dentro(...l.walk)),lado=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
   for(const {id,walk}of cerca)assert.ok(s.safe(walk,.32),id)
   // Un muro nuevo no se cruza entre el punto de llegada y la puerta del local.
   for(const {id,walk:a,p:b}of cerca.filter(l=>l.p))for(const r of limites)
     assert.ok(lado(a,b,r.a)*lado(a,b,r.b)>=0||lado(r.a,r.b,a)*lado(r.a,r.b,b)>=0,id+' detrás de '+r.id)
 })
 return {s,rows,buildings,lots}
}
