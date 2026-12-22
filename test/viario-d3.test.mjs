import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dist,move,yaw} from '../src/geo.js'
import {overlap} from '../src/contact.js'
import {fleet} from '../src/vehicles.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {edge,outer,opening,rise} from '../src/viario/curbs.js'
import {runningLane} from '../src/viario/traffic.js'
import {publicSurfaces} from '../src/viario/surfaces.js'
import {boniche,mar,romerets,norte,nou,tren,servicio,bateria,martos,anna,
 ensanche,avenida,sur,perfiles,deB4,deD1,enD3} from '../src/viario/d3/secciones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const {viario:{d1,d3,b4},height}=map.street=survey(map)
const run=id=>d3.runs.get(id)
const game=simulation(map)
const cerca=(u,v,e=.001)=>assert.ok(Math.abs(u-v)<e,u+' y '+v+' difieren más de '+e)
const propias=game.net.edges.filter(e=>d3.runs.has(e.r.id)&&e.r.via&&enD3(...e.from.p)&&enD3(...e.to.p))
const sentidos=e=>e.r.one?[[e.from,e.to]]:[[e.from,e.to],[e.to,e.from]]

test('D3 · las seis casillas y nada más, con todos los ejes del lote',()=>{
 const celdas=new Set()
 for(let x=-1079.5;x<360;x+=1)for(let z=180.5;z<720;z+=1)
   if(enD3(x,z))celdas.add(Math.floor(x/180)+','+Math.floor(z/180))
 assert.deepEqual([...celdas].sort(),['-1,2','-2,2','-3,2','-4,2','-5,2','0,2'])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 // En 0,2 no hay ninguna vía rodada: solo arena y madera.
 assert.ok(!map.roads.some(r=>!r.walk&&r.p.some(([x,z])=>x>=0&&x<180&&z>=360&&z<540)))
})

test('D3 · las vías de D1 y B4 cruzan el límite con el mismo eje, ancho, acera y cota',()=>{
 let n=0
 for(const [lote,ids] of [[b4,deB4],[d1,deD1]])for(const id of ids){
   const a=lote.runs.get(id),b=run(id)
   assert.ok(a&&b,'Falta un lado de '+id)
   const par=[0,a.length].flatMap(s=>[0,b.length].map(t=>[s,t])).find(([s,t])=>dist(a.at(s),b.at(t))<.01)
   assert.ok(par,'Sin empalme en '+id)
   for(const k of [-1,1]){
     cerca(edge(a,par[0],k),edge(b,par[1],k),.01)
     cerca(outer(a,par[0],k),outer(b,par[1],k),.02)
     cerca(rise(a,par[0],k),rise(b,par[1],k),.012)
   }
   n++
 }
 assert.equal(n,10)
})

test('D3 · no se vuelve a dibujar ninguna vía que ya tenía sección',()=>{
 // Carles Salvador (torres.js), la Corte y Ferrandis (survey.js y corte.js).
 for(const id of [23946286,664892729,441628273,23995838,95948733])assert.ok(!d3.runs.has(id),id)
})

test('D3 · ningún eje supera el 10 % de pendiente ni da un salto',()=>{
 for(const r of d3.runs.values())for(let i=0;i<r.length-.5;i+=.5){
   const u=r.at(i),v=r.at(i+.5),g=2*Math.abs(height(...u)-height(...v))
   assert.ok(g<.1,r.id+' en '+u+' pendiente '+g)
 }
})

test('D3 · las aceras y los cordones caben entre las vallas y los muros existentes',()=>{
 let libres=0
 for(const r of d3.runs.values())for(const k of [-1,1])for(let t=1;t<r.length-1;t+=1){
   const lo=edge(r,t,k),hi=outer(r,t,k)
   if(opening(r,t,k)||hi-lo<1.15)continue
   let ok=false
   for(let d=lo+.32;d<=hi-.32+1e-9&&!ok;d+=.05)ok=game.walkable(r.at(t,k*d),.32)
   assert.ok(ok,'Acera cortada en '+r.id+' lado '+k+' '+r.at(t,k*(lo+hi)/2))
   libres++
 }
 assert.ok(libres>1500,libres+' m')
})

test('D3 · un coche cabe por el centro de cada carril, junto a los aparcados',()=>{
 let n=0
 for(const e of propias){
   const l=dist(e.from.p,e.to.p)
   for(const [a,b] of sentidos(e)){
     const d=runningLane(e,a,.4),g=yaw(a.p,b.p)
     for(let s=0;s<=l;s+=.5){
       const p=move(a.p,g,s,d)
       assert.ok(game.safe(p,.95),e.r.id+' ocupado en '+p)
       n++
     }
   }
 }
 assert.ok(n>3500,n)
})

test('D3 · el tráfico no invade el sentido contrario en las vías de dos sentidos',()=>{
 for(const e of propias){
   if(e.r.one||![tren,nou,sur,ensanche].includes(e.r.id))continue
   const [u,v]=[runningLane(e,e.from,.5),runningLane(e,e.to,.5)]
   // Cada carril se mide a la derecha de su propia marcha.
   assert.ok(u+v>2.6,e.r.id+' separa los carriles '+(u+v))
 }
})

test('D3 · las ocho cebras se cruzan enteras y no se repite ninguna del mapa',()=>{
 assert.equal(d3.marks.length,8)
 for(const m of d3.marks){
   for(let d=m.enter-.5;d<=m.leave+.5;d+=.25)assert.ok(game.safe(move(m.p,m.a,0,d),.3),m.id+' '+move(m.p,m.a,0,d))
   assert.equal(d3.marks.filter(n=>dist(n.p,m.p)<4).length,1)
 }
 for(const [x,z] of map.crossings)if(enD3(x,z)&&d3.marks.some(m=>dist(m.p,[x,z])<3.1))assert.ok(d3.repainted.has(x+','+z))
})

test('D3 · la batería queda a poniente del Ferrocarril y ningún coche tapa un garaje de Boniche',()=>{
 assert.ok(d3.slots.filter(t=>t.id===bateria).length>=8)
 const r=run(mar)
 for(const [lo,hi] of [[-420,-406],[-391,-383],[-296.6,-292.4]])
   for(const c of map.street.parked)if(c.lote==='d3'){
     const q=r.project(...c.p)
     if(q.d>9||q.offset>0)continue
     const x=r.at(q.s)[0]
     assert.ok(x<lo-1||x>hi+1,'Coche ante un garaje en '+c.p)
   }
 assert.ok(run(servicio)&&run(anna)&&run(martos)&&run(avenida)&&run(norte))
})

test('D3 · los locales y los viajes de la zona conservan su llegada',()=>{
 const locales=JSON.parse(readFileSync('data/locales.json')).filter(l=>enD3(...l.p))
 assert.ok(locales.length>=3,locales.length)
 for(const l of locales){
   if(l.walk)assert.ok(game.walkable(l.walk,.3),l.id+' a pie')
   if(l.point)assert.ok(game.safe(l.point,1.35),l.id+' en coche')
 }
})

test('D3 · donde una acera termina, la loseta no cruza la calzada',()=>{
 const puntos=[],nada={tri(){},quad(){}}
 const paving={tri:(...v)=>puntos.push(...v.slice(0,3)),quad:(...v)=>puntos.push(...v.slice(0,4))}
 const runs=new Map([boniche,mar,romerets,norte].map(id=>[id,run(id)]))
 publicSurfaces({viario:{...d3,runs,corners:[]},asphalt:nada,paving,paint:nada,gravel:nada,height,strip(){}})
 assert.ok(puntos.length>500)
 // Bajo cada bocacalle hay una base hundida que no asoma por el firme.
 for(const r of runs.values())for(const [x,y,z] of puntos){
   if(y<height(x,z))continue
   const q=r.project(x,z)
   if(q.d>1||q.s<12||q.s>r.length-12)continue
   // En los cruces interiores la acera de la otra calle queda fuera de esta.
   if(opening(r,q.s,1)&&opening(r,q.s,-1))continue
   assert.ok(Math.abs(q.offset)>r.w/2-.02,r.id+' con loseta en el carril en '+[x,z])
 }
})

test('D3 · el giro a la derecha hacia Boniche sale del carril y no del centro del cruce',()=>{
 for(const [via,x,entra] of [[sur,-432.6,530],[nou,-642.9,530]]){
   const u=run(via),fin=run(via===sur?mar:boniche)
   const meta=fin.at(fin.chain(via===sur?-300:-600))
   const guia=game.net.gps(game.net.snap(meta,true))(u.at(u.chain(entra)))
   const nudo=[u.p[0],u.p.at(-1)].sort((p,q)=>p[1]-q[1])[0]
   const i=guia.findIndex(p=>dist(p,nudo)<.01)
   assert.ok(i>0,via)
   const s=u.project(...nudo).s,ida=s>u.length/2
   const p=fin.guide(true,guia,i,fin.project(...nudo).s)
   assert.ok(Array.isArray(p)&&Math.abs(p[0]-x)<.6,via+' gira en '+p)
   assert.ok(Math.abs(dist(p,nudo)-Math.abs(u.lane(ida)))<.01)
 }
})

test('D3 · la avenida y la vía de servicio esperan donde aún caben dos coches',()=>{
 const u=run(tren),v=run(servicio),node={p:u.p.at(-1)}
 assert.deepEqual(v.p.at(-1),u.p.at(-1))
 assert.equal(v.yieldTo,tren)
 const coche=(r,s)=>({p:r.at(s,r.lane(true)),a:r.angle(s)})
 const espera=r=>{for(let s=r.length-20;s<r.length;s+=.05)if(!r.queue(coche(r,s),node).distance)return coche(r,s)}
 const [a,b]=[espera(u),espera(v)]
 for(const {size} of fleet)assert.ok(!overlap(a.p,a.a,b,[size[0]+.3,size[1]+.3]),'Se tocan al esperar')
 assert.equal(u.queue(a,{p:u.p[0]}),undefined)
})
