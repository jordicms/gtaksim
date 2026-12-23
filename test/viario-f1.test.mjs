import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,enF1,limites,pasos,jaumes,ribaltaSur,ferroAncho,ferroSale,estrechas} from '../src/viario/f1/secciones.js'

const c=comun.ciudad('f1',enF1),{run,lote}=c

test('F1 · todos los ejes del ámbito',()=>{for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('F1 · rasantes',()=>comun.rasantes(c,.16))
test('F1 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,1500*limites.length))
test('F1 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,2000*limites.length))
test('F1 · la Gran Avinguda y el Ferrocarril en dos sentidos',()=>comun.dosSentidos(c,[...jaumes,ribaltaSur,ferroAncho,ferroSale]))
test('F1 · las cebras se cruzan enteras',()=>comun.cebras(c,pasos.length))
test('F1 · la loseta no invade la calzada',()=>comun.losetas(c))
test('F1 · los locales del ámbito siguen abiertos',()=>comun.locales(c,1))
test('F1 · sin coches en los callejones',()=>assert.ok(!lote.slots.some(t=>estrechas.includes(t.id))))
