import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,deE3,enE4,senda,sagunt,jaume,jaumeNorte,columbretes,vicent,xivert,almenara,almenaraSur,roig,acceso} from '../src/viario/e4/secciones.js'

const c=comun.ciudad('e4',enE4),{viario,run,lote,height}=c

test('E4 · las casillas y todos los ejes del lote',()=>{
 comun.casillas(enE4,['-5,10','-4,10','-3,10','-2,10'],[-900,-180,1800,1980])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
})
test('E4 · las calles siguen desde E3 sin rebaje',()=>comun.empalmes(c,viario.e3,deE3))
test('E4 · rasantes, también en la senda y en Sagunt',()=>{
 comun.rasantes(c)
 for(const id of [senda,sagunt]){
   const p=lote.footpaths.get(id)
   for(let i=1;i<p.length;i++){
     const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
     assert.ok(Math.abs(height(...p[i])-height(...p[i-1]))<.02+.08*l,'Paso a pie en '+p[i])
   }
 }
})
test('E4 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,500))
test('E4 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,3000))
test('E4 · los dos sentidos de la avenida',()=>comun.dosSentidos(c,[jaumeNorte,jaume]))
test('E4 · las cebras se cruzan enteras',()=>comun.cebras(c,5))
test('E4 · la loseta no invade la calzada',()=>comun.losetas(c))
test('E4 · filas a la derecha y fondos de saco sin coches de paso',()=>{
 for(const id of [columbretes,vicent,xivert,almenara,almenaraSur]){
   const l=lote.slots.filter(t=>t.id===id)
   assert.ok(l.length&&l.every(t=>t.k===1),id)
 }
 assert.ok(!lote.slots.some(t=>t.id===roig)&&acceso.has(roig))
})
