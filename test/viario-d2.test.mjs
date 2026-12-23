import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {edge,outer,opening,rise} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {priorities} from '../src/traffic.js'
import {fluye} from './comun-viario.mjs'
import {sinEspigon} from '../src/viario/d2/rasante.js'
import {lateral,aquarama,frares,urbana,mar,tren,salida,bici,albacete,pasqual,torres,sufera,
 vents,explanada,nacional,perfiles,enD2,glorietas} from '../src/viario/d2/secciones.js'
import {detenciones} from '../src/viario/d2/calle.js'
import {publicSurfaces} from '../src/viario/surfaces.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:{d1,d2},height}=map.street=survey(map)
const run=id=>d2.runs.get(id)
const game=simulation(map)
const cerca=(u,v,e=.001)=>assert.ok(Math.abs(u-v)<e,u+' y '+v+' difieren más de '+e)

test('D2 · las ocho casillas y nada más, con la N-340 en un solo tramo',()=>{
 const celdas=new Set()
 for(let x=-1259.5;x<180;x+=1)for(let z=540.5;z<1260;z+=1)
   if(enD2(x,z))celdas.add(Math.floor(x/180)+','+Math.floor(z/180))
 // La franja de 1,4 m junto a X = −1080 cae en −7,4 y no suma casilla.
 assert.deepEqual([...celdas].sort(),['-1,5','-2,5','-3,5','-4,5','-5,5','-6,4','-6,5','-7,4','-7,5'])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 const p=nacional.map(run)
 for(let i=1;i<p.length;i++)cerca(dist(p[i-1].p.at(-1),p[i].p[0]),0,.01)
})

test('D2 · el lateral continúa a D1 con el mismo ancho, las mismas aceras y la misma cota',()=>{
 const a=d1.runs.get(lateral),b=run(lateral)
 const s=Math.abs(a.p[0][1]-720)<.01?0:a.length,t=Math.abs(b.p[0][1]-720)<.01?0:b.length
 cerca(dist(a.at(s),b.at(t)),0)
 for(const k of [-1,1]){
   cerca(edge(a,s,k),edge(b,t,k),.01)
   cerca(outer(a,s,k),outer(b,t,k),.01)
   cerca(rise(a,s,k),rise(b,t,k))
 }
})

test('D2 · el espigón no levanta Frares y ningún eje supera el 10 % ni da un salto',()=>{
 assert.equal(sinEspigon(-190,900),0)
 assert.equal(sinEspigon(-700,860),0)
 assert.equal(sinEspigon(-700,936),0)
 assert.ok(sinEspigon(-700,918)>60)
 for(const r of d2.runs.values())for(let i=0;i<r.length-.5;i+=.5){
   const u=r.at(i),v=r.at(i+.5),g=2*Math.abs(height(...u)-height(...v))
   assert.ok(g<.1,r.id+' en '+u+' pendiente '+g)
 }
 const p=d2.footpaths.get(bici)
 for(let i=1;i<p.length;i++)for(let s=0,l=dist(p[i-1],p[i]);s<l-.5;s+=.5){
   const a=yaw(p[i-1],p[i]),g=2*Math.abs(height(...move(p[i-1],a,s))-height(...move(p[i-1],a,s+.5)))
   assert.ok(g<.1,'Pista ciclista en '+move(p[i-1],a,s)+' pendiente '+g)
 }
})

test('D2 · el bancal de la bolera, la sala y la avenida de Ferrandis no se mueven',()=>{
 cerca(height(-818.41,899.13),21.82,.02)
 cerca(height(-1065.66,1014.47),30.51,.02)
 // Ferrandis conserva su sección de levantamiento, su acera y su paso.
 assert.ok(!d2.runs.has(23995838)&&!d2.runs.has(95948733))
 for(let z=905;z<1078;z+=3)for(const d of [-10,-6,0,6,10])assert.equal(d2.pavement(-134+d*.1-(z-1030)*.06,z)>.03,false)
 assert.ok(map.street.marks.some(m=>Math.abs(m.z-1039.3)<.5))
})

test('D2 · las aceras y los cordones caben entre las vallas y los muros existentes',()=>{
 let libres=0,cortes=0
 for(const r of d2.runs.values())for(const k of [-1,1])for(let t=1;t<r.length-1;t+=1){
   const lo=edge(r,t,k),hi=outer(r,t,k)
   if(opening(r,t,k)||hi-lo<1.15)continue
   let ok=false
   for(let d=lo+.32;d<=hi-.32+1e-9&&!ok;d+=.05)ok=game.walkable(r.at(t,k*d),.32)
   ok?libres++:cortes++
   assert.ok(ok,'Acera cortada en '+r.id+' lado '+k+' '+r.at(t,k*(lo+hi)/2))
 }
 assert.ok(libres>1500,libres+' m')
 assert.equal(cortes,0)
})

test('D2 · un coche cabe por el centro de cada carril, junto a los aparcados',()=>{
 let n=0
 for(const e of game.net.edges){
   if(!d2.runs.has(e.r.id)||!e.r.via||!enD2(...e.from.p)||!enD2(...e.to.p))continue
   const l=dist(e.from.p,e.to.p)
   for(const [a,b] of e.r.one?[[e.from,e.to]]:[[e.from,e.to],[e.to,e.from]]){
     const d=runningLane(e,a,.4),g=yaw(a.p,b.p)
     for(let s=0;s<=l;s+=.5){
       const p=move(a.p,g,s,d)
       assert.ok(game.safe(p,.95),e.r.id+' ocupado en '+p)
       n++
     }
   }
 }
 assert.ok(n>4000,n)
})

test('D2 · detenciones propias en Tauro, Ferrocarril, Sufera y Ferrandis, y sin coches en la pista ciclista',()=>{
 assert.deepEqual(detenciones.map(([id])=>id),[frares,tren,sufera,mar])
 for(const [id] of detenciones){
   const r=run(id),e=game.net.edges.filter(e=>e.r.id===id)
   assert.ok(r.stop&&r.stopFromStart&&e.length)
   const s=r.project(...r.stop).s
   assert.ok(s>0&&r.length-s>1.5,'Línea sobre el nudo en '+id)
   assert.ok(d2.sites.some(t=>t.detail==='stop'&&dist(t.p,r.stop)<6),'Falta el STOP de '+id)
 }
 assert.ok(!game.net.edges.some(e=>e.r.id===bici))
 // El coche del ramal de Ferrocarril no pisa los 3 m de la pista.
 const pista=d2.footpaths.get(bici),u=run(tren)
 for(const e of game.net.edges.filter(e=>e.r.id===tren&&enD2(...e.from.p)&&enD2(...e.to.p))){
   const d=runningLane(e,e.from,.5)
   for(let i=0;i<=10;i++){
     const m=e.from.p.map((x,k)=>x+(e.to.p[k]-x)*i/10)
     if(m[1]<975)continue
     const p=move(m,yaw(e.from.p,e.to.p),0,d)
     let cercaPista=Infinity
     for(let j=1;j<pista.length;j++)for(let t=0;t<=1;t+=.05)
       cercaPista=Math.min(cercaPista,dist(p,pista[j-1].map((x,k)=>x+(pista[j][k]-x)*t)))
     assert.ok(cercaPista>1.5+.8,'Coche sobre la bici en '+p+' a '+cercaPista)
   }
 }
 assert.ok(u.w<3.8&&salida)
})

// La espera adelantada de un STOP no vale para los demás cruces de la calle.
// Si alcanza más de lo que se tarda en pedir turno, el coche no sale nunca.
test('D2 · un coche parado en cualquier punto antes de un cruce puede pedir turno o avanzar',()=>{
 for(const [id] of detenciones){
   const r=run(id)
   for(let s=1;s<r.length-1;s+=.5){
     const p=r.at(s),{e}=game.net.snap(p)
     if(e.r.id!==id)continue
     const [from,to]=Math.cos(yaw(e.from.p,e.to.p)-r.angle(s))>0?[e.from,e.to]:[e.to,e.from]
     const v={p,a:r.angle(s),v:0,e,from,to,seed:.5}
     priorities([v],0)
     assert.ok(!v.claim||v.claim.granted||v.stopAt>.01,r.name+' retiene al coche en '+p.map(n=>n.toFixed(1)))
   }
 }
})

test('D2 · las trece cebras se cruzan enteras y no se repite ninguna del mapa',()=>{
 assert.equal(d2.marks.length,13)
 for(const m of d2.marks){
   for(let d=m.enter-.5;d<=m.leave+.5;d+=.25)assert.ok(game.safe(move(m.p,m.a,0,d),.3),m.id+' '+move(m.p,m.a,0,d))
   assert.equal(d2.marks.filter(n=>dist(n.p,m.p)<4).length,1)
 }
 for(const [x,z] of map.crossings)if(enD2(x,z)&&d2.marks.some(m=>dist(m.p,[x,z])<3.1))assert.ok(d2.repainted.has(x+','+z))
})

test('D2 · un solo coche a la vez en Albacete, Sant Pasqual y el vial de la explanada',()=>{
 assert.deepEqual(d2.singleLane,[[586081277,albacete],[pasqual,torres],[explanada]])
 const [g]=glorietas
 for(let i=0;i<12;i++)assert.ok(!game.safe(move(g.c,i*Math.PI/6,g.isla-.3),.3))
 for(let i=0;i<48;i++)assert.ok(game.safe(move(g.c,i*Math.PI/24,13.45),1.05),'Anillo ocupado a '+i)
})

test('D2 · no se duplican los coches de Kristal y El Barko y las fincas conservan sus entradas',()=>{
 for(const t of d2.slots)assert.ok(!(t.id===frares),'Plaza añadida delante de los locales')
 const locales=JSON.parse(readFileSync('data/locales.json'))
 for(const id of ['caravanas-tauro','forn-garcia','repsol','kristal-bolera','buddha-benicassim','gorilla-box-benicassim','mas-dels-frares','el-barko','aquarama']){
   const l=locales.find(t=>t.id===id)
   assert.ok(l,id)
   assert.ok(game.walkable(l.walk,.4),id+' a pie')
   if(l.point)assert.ok(game.safe(l.point,1.5),id+' en coche')
 }
 assert.ok(run(aquarama)&&run(urbana)&&run(vents))
})

test('D2 · donde una acera termina, la loseta no cruza la calzada',()=>{
 const puntos=[],nada={tri(){},quad(){}}
 const paving={tri:(...v)=>puntos.push(...v.slice(0,3)),quad:(...v)=>puntos.push(...v.slice(0,4))}
 const runs=new Map([lateral,aquarama,frares].map(id=>[id,run(id)]))
 publicSurfaces({viario:{...d2,runs,corners:[]},asphalt:nada,paving,paint:nada,gravel:nada,height,strip(){}})
 assert.ok(puntos.length>500)
 for(const [id,n] of [[lateral,736],[aquarama,979.6],[aquarama,992.4],[frares,-849.4],[frares,-782.6],[frares,-706]]){
   const r=run(id),p=r.at(r.chain(n))
   for(const [x,,z] of puntos)if(dist(p,[x,z])<6)
     assert.ok(Math.abs(r.project(x,z).offset)>r.w/2-.02,id+' con loseta en el carril en '+[x,z])
 }
})

test('D2 · la pista de poniente y la glorieta de Jaume I no se bloquean',()=>{
 fluye({game},[-959.13,890.24],[-1121,925])
 fluye({game},[-330.02,1027.72],[-412,990],{segundos:75})
})
