import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,deE1,enE2,senda,pista,jaume,jaumeSur,gimeno,azahar,astoria,callejon,barraques,barraquesMar} from '../src/viario/e2/secciones.js'

const c=comun.ciudad('e2',enE2),{viario,run,lote,height}=c

test('E2 · las casillas y todos los ejes del lote',()=>{
 comun.casillas((x,z)=>x>=-720&&z>=1440&&z<1606&&enE2(x,z),['-4,8','-3,8','-2,8'],[-720,-180,1440,1606])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
})
test('E2 · cinco calles siguen desde E1 sin rebaje',()=>comun.empalmes(c,viario.e1,deE1))
test('E2 · rasantes, también en la senda',()=>{
 comun.rasantes(c)
 for(const id of [senda,pista]){
   const p=lote.footpaths.get(id)
   for(let i=1;i<p.length;i++){
     const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
     assert.ok(Math.abs(height(...p[i])-height(...p[i-1]))<.02+.08*l,'Senda en '+p[i])
   }
 }
})
test('E2 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,700))
test('E2 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,3000))
test('E2 · los dos sentidos de Jaume I y Gimeno Tomás',()=>comun.dosSentidos(c,[jaume,jaumeSur,gimeno]))
test('E2 · las cebras se cruzan enteras',()=>comun.cebras(c,4))
test('E2 · la loseta no invade la calzada',()=>comun.losetas(c))
test('E2 · cada fila de coches está en su lado',()=>{
 for(const id of [astoria,callejon,barraques,barraquesMar]){
   const l=lote.slots.filter(t=>t.id===id)
   assert.ok(l.length&&l.every(t=>t.k===1),id)
 }
 assert.ok(!lote.slots.some(t=>t.id===azahar))
})
