import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,deD2,enD6,limites,terrers,vallet,faro,jaume,jaumeSur,ferro,vives} from '../src/viario/d6/secciones.js'

const c=comun.ciudad('d6',enD6),{map,viario,run,lote,height,game}=c

test('D6 · las seis casillas y todos los ejes del lote',()=>{
 const [a,b,z0,z1]=limites[0]
 comun.casillas((x,z)=>z<1260&&enD6(x,z),['-4,6','-3,6','-2,6','-1,6','0,6','0,5'],[a,b,900,z1])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 // Ferrandis ya tenía sección propia. En la casilla 0,5 solo hay playa.
 for(const id of [23995838,95948733])assert.ok(!lote.runs.has(id),id)
 assert.ok(!map.roads.some(r=>!r.walk&&r.p.some(([x,z])=>x>=0&&x<180&&z>=900&&z<z0+180)))
 // El Faro cruza Z = 1260 y se dibuja entero.
 assert.ok(run(faro).length>250)
})
test('D6 · D2 cruza el límite con la misma sección',()=>comun.empalmes(c,viario.d2,deD2))
test('D6 · sin la loma del espigón, también en la senda',()=>{
 comun.rasantes(c)
 const r=run(ferro)
 for(let s=1;s<r.length;s++){
   const [u,v]=[r.at(s-1,-3.4),r.at(s,-3.4)]
   assert.ok(Math.abs(height(...u)-height(...v))<.06,'Senda en '+v)
 }
 // La playa y el paseo conservan su cota.
 assert.ok(Math.abs(height(-160,1220)-.87)<.03)
})
test('D6 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,500))
test('D6 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,3000))
test('D6 · los dos sentidos no se pisan',()=>comun.dosSentidos(c,[jaume,jaumeSur]))
test('D6 · la cebra se cruza entera',()=>comun.cebras(c,1))
test('D6 · la loseta no invade la calzada',()=>comun.losetas(c))
test('D6 · filas a la derecha y palmeras en Vallet Chornet',()=>{
 for(const id of [terrers,vives,ferro])assert.ok(lote.slots.filter(t=>t.id===id).every(t=>t.k>0),id)
 assert.ok(lote.slots.filter(t=>t.id===terrers).length>=18)
 assert.ok(!lote.slots.some(t=>[vallet,faro].includes(t.id)))
 const palmas=lote.sites.filter(t=>t.kind==='palm')
 assert.ok(palmas.length>=40,palmas.length)
 // Los pinos del Faro llegan también al tramo que pasa de Z = 1260.
 assert.ok(lote.sites.filter(t=>t.kind==='pine'&&t.p[1]>1260).length>=8)
 for(const {p} of palmas)assert.ok(!game.safe(p,.1))
})
