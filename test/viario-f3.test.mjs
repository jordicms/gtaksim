import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,enF3,limites,pasos} from '../src/viario/f3/secciones.js'
import {dobles} from '../src/viario/f3/calle.js'

const c=comun.ciudad('f3',enF3),{run}=c

test('F3 · todos los ejes del ámbito',()=>{for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('F3 · rasantes',()=>comun.rasantes(c,.16))
test('F3 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,300*limites.length))
test('F3 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,2000*limites.length))
test('F3 · Fleming, el Bassot, Tasio y Balaguer en dos sentidos',()=>comun.dosSentidos(c,dobles))
test('F3 · las cebras se cruzan enteras',()=>comun.cebras(c,pasos.length))
test('F3 · la loseta no invade la calzada',()=>comun.losetas(c))
test('F3 · los locales del ámbito siguen abiertos',()=>comun.locales(c,1))
