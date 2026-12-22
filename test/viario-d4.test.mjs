import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,deD3,enD4,limites,joanot,argentina,bateria,ferro,miravet,nou,jaume,jaumeNorte,
 jaumeCruce} from '../src/viario/d4/secciones.js'

const c=comun.ciudad('d4',enD4),{map,viario,run,lote}=c

test('D4 · las seis casillas y todos los ejes del lote',()=>{
 comun.casillas(enD4,['-5,3','-4,3','-3,3','-2,3','-1,3','0,3'],limites[0])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 // Ferrandis ya tenía sección y Querol es de D1. En 0,3 solo hay playa.
 for(const id of [23995838,95948733,40850411])assert.ok(!lote.runs.has(id),id)
 assert.ok(!map.roads.some(r=>!r.walk&&r.p.some(([x,z])=>x>=0&&x<180&&z>=540&&z<720)))
})
test('D4 · las vías de D3 cruzan el límite con la misma sección',()=>comun.empalmes(c,viario.d3,deD3))
test('D4 · rasantes suaves',()=>comun.rasantes(c))
test('D4 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,250))
test('D4 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,2500))
test('D4 · los dos sentidos no se pisan',()=>comun.dosSentidos(c,[nou,jaume,jaumeNorte,jaumeCruce]))
test('D4 · las dos cebras se cruzan enteras',()=>comun.cebras(c,2))
test('D4 · los locales conservan su llegada',()=>comun.locales(c,0))
test('D4 · la loseta no invade la calzada',()=>comun.losetas(c))
test('D4 · batería, filas de un solo lado y separadores de la senda',()=>{
 assert.ok(lote.slots.filter(t=>t.id===bateria).length>=10)
 assert.ok(lote.slots.filter(t=>t.id===joanot).every(t=>t.k<0))
 assert.ok(lote.slots.filter(t=>t.id===argentina).every(t=>t.k>0))
 assert.ok(run(ferro)&&!lote.slots.some(t=>t.id===ferro||t.id===miravet))
})
