import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {dist,move,yaw} from '../src/geo.js'
import {runningLane} from '../src/viario/traffic.js'
import {sueloN340} from '../src/viario/n340/terreno.js'
import {eje,cota,autopista,seccion} from '../src/viario/ap7/trazas.js'
import {pasos,superiores,cotaAP,obraAP,niveles} from '../src/viario/ap7/nivel.js'
import {enPaso as enCajon} from '../src/viario/carretera/marco.js'

const c=comun.ciudad('ap7',()=>true),{run,game,height,map}=c,puente=game.bridge
const arista=id=>game.net.edges.find(e=>e.r.id===id)
const enPaso=s=>pasos.some(p=>Math.abs(p.s-s)<p.paso.l/2+2)

test('AP-7 · las 24 vías y los dos puentes son del lote, y el eje va entre las calzadas',()=>{
 for(const id of [...autopista,...superiores.map(p=>p.id)])assert.ok(run(id),'Falta '+id)
 for(const id of autopista)for(const p of run(id).p){
   // Los extremos del término quedan un par de metros más allá del eje.
   const h=eje.project(...p);if(h.s>0&&h.s<eje.length)assert.ok(Math.abs(h.d-7.45)<.6,id+' en '+p)
 }
})
test('AP-7 · la plataforma es llana de arcén a arcén y no hace escalones',()=>{
 for(let s=2;s<eje.length;s+=20){
   if(enPaso(s))continue
   for(const d of [-14,-9,0,9,14])assert.ok(Math.abs(height(...eje.at(s,d))-cota(s))<.05,s+' a '+d)
   assert.ok(Math.abs(cota(s+1)-cota(s))<.045,'Pendiente en '+s)
 }
})
test('AP-7 · se conduce de punta a punta por las dos calzadas, también sobre los pasos',()=>{
 let n=0;const mal=[]
 for(const e of game.net.edges.filter(e=>autopista.includes(e.r.id))){
   const g=yaw(e.from.p,e.to.p),d=runningLane(e,e.from,.6),y=[]
   for(let i=0;i<=e.l;i+=1){
     const p=move(e.from.p,g,i,d);n++
     if(!game.safe(p,1.1)&&!niveles.some(q=>puente.passage(p)===q.nombre&&puente.allows(p,1.1,{e,p})))mal.push(p.map(Math.round))
     y.push(puente.heightFor({e,p})(...p))
   }
   for(let i=1;i<y.length;i++)if(Math.abs(y[i]-y[i-1])>.09)mal.push(`${e.r.id} salta ${(y[i]-y[i-1]).toFixed(2)} en ${move(e.from.p,g,i,d).map(Math.round)}`)
 }
 assert.deepEqual(mal,[]);assert.ok(n>17000,n)
})
test('AP-7 · por debajo se pasa a pie, en bici y en coche con gálibo',()=>{
 for(const p of pasos){
   const alto=p.luz?4.5:2.4,r=p.ancho>4?1.05:.9,mal=[]
   const ancho=p.via&&arista(p.via)
   let antes
   for(let s=1;s<p.bajo.length-1;s+=.5){
     const q=p.bajo.at(s);game.free();game.car=q;game.foot=null
     const u={p:q,e:ancho||{r:{id:-1}}},dentro=Math.abs(p.paso.d(...q))<p.fondo-.3
     if(dentro){
       if(!puente.allows(q,r,u))mal.push('cerrado en '+q.map(v=>v.toFixed(1)))
       if(cotaAP(...q)&&Math.abs(p.paso.d(...q))<14&&cotaAP(...q)-height(...q)<alto)mal.push('gálibo en '+q.map(Math.round))
       if(Math.abs(height(...q)-p.piso(s))>.2)mal.push('piso en '+q.map(Math.round))
     }
     const y=height(...q);if(antes!==undefined&&Math.abs(y-antes)>.12)mal.push(`salto ${(y-antes).toFixed(2)} en ${q.map(Math.round)}`)
     antes=y
     if(!game.safe(q,r))mal.push('choca en '+q.map(v=>v.toFixed(1)))
   }
   assert.deepEqual(mal,[],p.nombre)
 }
})
test('AP-7 · arriba y abajo no se estorban y cada uno pisa su cota',()=>{
 for(const p of [...pasos.filter(p=>p.via),...superiores]){
   const n=niveles.find(q=>q.nombre===p.nombre),q=p.cota?p.paso.at(0,0):enCajon(p.paso,0,7.45),alta=arista([...n.ids].find(id=>run(id).project(...q).d<2)),baja=arista([...n.inferiores].find(id=>map.roads.find(r=>r.id===id).p.length))
   const u={e:alta,p:q},v={e:baja,p:q}
   assert.ok(puente.different(u,v)&&puente.different(v,u),p.nombre)
   assert.ok(puente.heightFor(u)(...q)-puente.heightFor(v)(...q)>(p.alto?p.alto:5),p.nombre)
   assert.ok(!puente.under(u)&&puente.under(v),p.nombre)
 }
})
test('AP-7 · los puentes de arriba enlazan con sus rampas',()=>{
 for(const p of superiores)for(let s=1;s<p.eje.length-1;s++){
   const y=s=>{const q=p.eje.at(s);return Math.abs(p.paso.s(...q))<=p.paso.l/2&&Math.abs(p.paso.d(...q))<p.semi?p.cota(p.paso.s(...q)):height(...q)}
   assert.ok(Math.abs(y(s)-y(s-1))<.17,`${p.nombre} salta ${(y(s)-y(s-1)).toFixed(2)} a ${s}`)
 }
})
test('AP-7 · el terreno a doble paso cierra con el fino y con el de seis metros',()=>{
 const dentro=([a,b,c],x,z)=>{const s=(p,q)=>(q[0]-p[0])*(z-p[2])-(q[2]-p[2])*(x-p[0]),[u,v,w]=[s(a,b),s(b,c),s(c,a)];return u>=-1e-6&&v>=-1e-6&&w>=-1e-6||u<=1e-6&&v<=1e-6&&w<=1e-6}
 // Un trozo con paso (Barranc de l’Arrufada), otro de trinchera y otro corriente.
 for(const s of [4609,2450,7600]){
   const [cx,cz]=eje.at(s).map(v=>Math.round(v/6)*6),celdas=new Map(),capa={tri:(...q)=>pon(q.slice(0,3)),quad(){}}
   const pon=t=>{const [x,z]=[0,2].map(k=>(t[0][k]+t[1][k]+t[2][k])/3);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=Math.floor(x/6)+i+','+(Math.floor(z/6)+j);if(!celdas.has(k))celdas.set(k,[]);celdas.get(k).push(t)}}
   for(let x=cx-60;x<cx+60;x+=6)for(let z=cz-60;z<cz+60;z+=6)if(!sueloN340(capa,x,z,'#fff',height)){
     const p=(u,v)=>[u,height.lecho(u,v)-.23,v];pon([p(x,z),p(x,z+6),p(x+6,z+6)]);pon([p(x,z),p(x+6,z+6),p(x+6,z)])
   }
   for(let x=cx-50.3;x<cx+50;x+=1.7)for(let z=cz-50.4;z<cz+50;z+=1.7){
     if(obraAP.cerca(x,z)?.some(h=>h.e<.1)||pasos.some(p=>p.paso.enVano(x,z)))continue
     assert.ok(celdas.get(Math.floor(x/6)+','+Math.floor(z/6))?.some(t=>dentro(t,x,z)),`Hueco en ${x.toFixed(1)},${z.toFixed(1)}`)
   }
 }
})
test('AP-7 · ninguna casa cambia de suelo ni toca una valla',()=>{
 const mal=[]
 for(const b of map.buildings)for(const q of b.p){
   const h=eje.project(...q);if(h.d>260)continue
   if(h.d<seccion.semi+1)mal.push('en la calzada '+q.map(Math.round))
 }
 assert.deepEqual(mal,[])
})
test('AP-7 · nadie sale a andar por la autopista, y en la calle de al lado sí',()=>{
 const pon=(x,z)=>{game.free();game.time=708;game.travel(game.net.snap([x,z],true,true));game.car=[x,z];game.near=game.net.snap(game.car);for(let i=0;i<120;i++)game.tick(1/30,{})}
 const enAutopista=v=>v.e?.r.kind.startsWith('motorway')
 for(const [x,z] of [[-2402.4,600],[-2301.8,1000],[-2046.2,-200]]){
   pon(x,z);assert.ok(game.near.e.r.kind==='motorway','En '+[x,z])
   assert.deepEqual(game.people.filter(enAutopista).map(v=>v.p.map(Math.round)),[])
 }
 // Sigue habiendo coches en ella, y gente donde hay aceras.
 assert.ok(game.traffic.some(enAutopista))
 pon(-966,-420);assert.ok(game.people.length>3,game.people.length)
})
