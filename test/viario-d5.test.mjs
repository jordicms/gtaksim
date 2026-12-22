import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {outer,edge} from '../src/viario/curbs.js'
import {perfiles,deD2,deD4,enD5,limites,cervantesPlaza,cervantesMar,cervantes,vila,jaume,ferro,
 ametlers} from '../src/viario/d5/secciones.js'

const c=comun.ciudad('d5',enD5),{map,viario,run,lote,height,game}=c

test('D5 · las seis casillas y todos los ejes del lote',()=>{
 comun.casillas(enD5,['-5,4','-4,4','-3,4','-2,4','-1,4','0,4'],limites[0])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 // Ferrandis ya tenía sección y el acceso de la bolera es suyo.
 for(const id of [23995838,95948733,26181776])assert.ok(!lote.runs.has(id),id)
 assert.ok(!map.roads.some(r=>!r.walk&&r.p.some(([x,z])=>x>=0&&x<180&&z>=720&&z<900)))
})
test('D5 · D2 y D4 cruzan el límite con la misma sección',()=>{
 comun.empalmes(c,viario.d4,deD4)
 comun.empalmes(c,viario.d2,deD2)
})
test('D5 · rasantes suaves, también en la senda',()=>{
 comun.rasantes(c)
 const r=run(ferro)
 for(let s=1;s<r.length;s++){
   const [u,v]=[r.at(s-1,-5.4),r.at(s,-5.4)]
   assert.ok(Math.abs(height(...u)-height(...v))<.09,'Senda en '+v)
 }
})
test('D5 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,500))
test('D5 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,3000))
test('D5 · los dos sentidos no se pisan',()=>comun.dosSentidos(c,[jaume,cervantes,cervantesPlaza]))
test('D5 · la cebra de la plaza se cruza entera',()=>comun.cebras(c,1))
test('D5 · los locales conservan su llegada',()=>comun.locales(c,5))
test('D5 · la loseta no invade la calzada',()=>comun.losetas(c))
test('D5 · batería en la plaza y filas junto a las tapias',()=>{
 assert.ok(lote.slots.filter(t=>t.id===cervantesPlaza&&t.k<0).length>=18)
 for(const id of [cervantesMar,vila])assert.ok(lote.slots.filter(t=>t.id===id).every(t=>t.k>0),id)
 assert.ok(!lote.slots.some(t=>[ferro,cervantes,ametlers].includes(t.id)))
 // Rogesmar: la valla ya no ocupa la avenida.
 const r=run(jaume)
 for(let z=880;z<898;z++){const s=r.chain(z);assert.ok(game.safe(r.at(s,edge(r,s,1)-.5),.3),z);assert.ok(outer(r,s,1)>5.5)}
})
