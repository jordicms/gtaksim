import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,enF2,limites,ribaltaSur,mohinoA,mohinoE,mohinoF,jaumeB,ferroSur,pasos,ribaltaViva,servet,ibn,morella} from '../src/viario/f2/secciones.js'

const c=comun.ciudad('f2',enF2),{run,lote}=c

test('F2 · todos los ejes del ámbito',()=>{for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('F2 · rasantes',()=>comun.rasantes(c,.16))
test('F2 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,300*limites.length))
test('F2 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,2000*limites.length))
test('F2 · Ribalta y Mohíno en dos sentidos',()=>comun.dosSentidos(c,[ribaltaSur,mohinoA,mohinoE,mohinoF,jaumeB,ferroSur]))
test('F2 · las cebras se cruzan enteras',()=>comun.cebras(c,pasos.length))
test('F2 · la loseta no invade la calzada',()=>comun.losetas(c))
test('F2 · los locales del ámbito siguen abiertos',()=>comun.locales(c,1))
test('F2 · sin coches en los callejones',()=>assert.ok(!lote.slots.some(t=>[ribaltaViva,servet,ibn,morella].includes(t.id)&&t.k>0)))
