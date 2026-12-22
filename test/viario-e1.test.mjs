import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,deD6,enE1,ferro,cid,matilde,xarq,jordi,eivissaMar,felip,jaumeNorte,jaumeGiro,jaumeSur} from '../src/viario/e1/secciones.js'

const c=comun.ciudad('e1',enE1),{viario,run,lote,height}=c

test('E1 · las cuatro casillas y todos los ejes del lote',()=>{
 comun.casillas((x,z)=>x>=-720&&z<1440&&enE1(x,z),['-4,7','-3,7','-2,7','-1,7'],[-720,0,1260,1440])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 // Eivissa cruza Z = 1440 y se dibuja entera.
 assert.ok(run(eivissaMar).length>239)
})
test('E1 · la avenida y Ferrocarril siguen desde D6 sin rebaje',()=>comun.empalmes(c,viario.d6,deD6))
test('E1 · rasantes, también en la senda',()=>{
 comun.rasantes(c)
 const r=run(ferro)
 for(let s=20;s<r.length;s++){
   const [u,v]=[r.at(s-1,-3.6),r.at(s,-3.6)]
   assert.ok(Math.abs(height(...u)-height(...v))<.08,'Senda en '+v)
 }
})
test('E1 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,700))
test('E1 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,3000))
test('E1 · los dos sentidos de la avenida dejan sitio al carril de giro',()=>{
 comun.dosSentidos(c,[jaumeNorte,jaumeGiro,jaumeSur])
 assert.ok(run(jaumeGiro).w>10)
})
test('E1 · las cebras se cruzan enteras',()=>comun.cebras(c,3))
test('E1 · la loseta no invade la calzada',()=>comun.losetas(c))
test('E1 · cada fila de coches está en su lado y El Cid no tiene',()=>{
 for(const [id,k] of [[matilde,-1],[xarq,1],[jordi,-1],[felip,1]]){
   const l=lote.slots.filter(t=>t.id===id)
   assert.ok(l.length&&l.every(t=>t.k===k),id)
 }
 assert.ok(new Set(lote.slots.filter(t=>t.id===eivissaMar).map(t=>t.k)).size===2)
 assert.ok(!lote.slots.some(t=>t.id===cid))
 assert.ok(lote.sites.filter(t=>t.kind==='pine').length>=16)
})
