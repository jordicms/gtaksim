import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {jump} from '../src/trips.js'
import {dist} from '../src/geo.js'
import {perfiles,deE2,enE3,senda,jaumeNorte,jaumeSur,gimeno,gimenoHotel,gimenoMar,severo,almenara,losa,santRoc,ramales,glorietas} from '../src/viario/e3/secciones.js'

const c=comun.ciudad('e3',enE3),{viario,run,lote,height,sim}=c

test('E3 · las casillas y todos los ejes del lote',()=>{
 comun.casillas((x,z)=>z>=1620&&enE3(x,z),['-5,9','-4,9','-3,9','-2,9'],[-900,-180,1620,1800])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
})
test('E3 · la avenida y les Barraques siguen desde E2 sin rebaje',()=>{
 const previo=new Map(viario.e2.runs);previo.set(jaumeNorte,previo.get(467797010))
 comun.empalmes(c,{...viario.e2,runs:previo},deE2)
})
test('E3 · rasantes, también en la senda',()=>{
 comun.rasantes(c)
 const p=lote.footpaths.get(senda)
 for(let i=1;i<p.length;i++){
   const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
   assert.ok(Math.abs(height(...p[i])-height(...p[i-1]))<.02+.08*l,'Senda en '+p[i])
 }
})
test('E3 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,700))
test('E3 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,3000))
test('E3 · los dos sentidos de la avenida y de Gimeno Tomás',()=>comun.dosSentidos(c,[jaumeNorte,jaumeSur,gimeno,gimenoHotel]))
test('E3 · las cebras se cruzan enteras',()=>comun.cebras(c,5))
test('E3 · la loseta no invade la calzada ni el anillo',()=>{
 comun.losetas(c)
 const {c:[x,z],isla,fuera}=glorietas[0]
 for(const id of ramales)for(let s=0;s<run(id).length;s+=.5)for(const d of [-1.8,0,1.8]){
   const q=run(id).at(s,d),h=Math.hypot(q[0]-x,q[1]-z)
   if(h>isla+.3&&h<fuera-.6)assert.equal(lote.pavement(...q),0,'Loseta en el anillo '+q)
 }
})
test('E3 · cada fila de coches está en su lado',()=>{
 for(const [id,k] of [[severo,1],[gimeno,1],[gimenoHotel,1],[almenara,1],[gimenoMar,-1],[losa,-1]]){
   const l=lote.slots.filter(t=>t.id===id)
   assert.ok(l.length&&l.every(t=>t.k===k),id)
 }
 assert.ok(!lote.slots.some(t=>t.id===santRoc))
})
// Con la semilla 3, un coche entraba delante del que ya venía por el anillo
// a los 29 s y la glorieta no volvía a moverse.
test('E3 · la glorieta no se bloquea',()=>{
 const {game}=c,{c:centro}=glorietas[0]
 game.resetTrafficClock(3)
 jump(game,{point:[-1000,300],walk:[-424,1703],look:1,time:943})
 for(let i=0;i<1000;i++){
   game.tick(.05,{})
   for(const v of game.traffic)assert.ok(!(v.e&&v.held>15&&dist(v.p,centro)<45),`${v.e?.r.id} parado en ${v.p}`)
 }
})
test('E3 · el garaje del supermercado se entra y se sale por el patio, sin atravesar el edificio',()=>{
 const ids=new Set([971135160,1207121863,1207121864]),l=c.game.net.edges.filter(e=>ids.has(e.r.id))
 assert.equal(new Set(l.map(e=>e.r.id)).size,3)
 for(const e of l)for(let i=0;i<=10;i++){
   const q=[0,1].map(k=>e.from.p[k]+(e.to.p[k]-e.from.p[k])*i/10)
   assert.ok(c.game.walkable(q,.84),e.r.id+' cortada en '+q)
 }
})
test('E3 · el lote se dibuja entero, con las dos plazas azules del hotel',()=>{
 const azules=[],capa={quad(...v){assert.ok(v.slice(0,4).flat().every(Number.isFinite))},tri(){}}
 lote.draw({viario:lote,map:c.map,height,paint:capa,asphalt:capa,paving:capa,gravel:capa,strip:(l,p,q,w,o,y,color)=>{
   assert.ok([...p,...q,w,y].every(Number.isFinite));if(color==='#6ba6cb')azules.push(p)
 }})
 assert.equal(azules.length,2)
 for(const p of azules)assert.ok(run(gimenoHotel).project(...p).d<4)
})
