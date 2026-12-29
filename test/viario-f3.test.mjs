import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,enF3,pasos} from '../src/viario/f3/secciones.js'
import {edge} from '../src/viario/curbs.js'
import {dobles} from '../src/viario/f3/calle.js'

const c=comun.ciudad('f3',enF3),{run}=c

test('F3 · todos los ejes del ámbito',()=>{for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('F3 · rasantes',()=>comun.rasantes(c,.16))
test('F3 · las aceras caben entre vallas y mobiliario',()=>comun.aceras(c,1500))
test('F3 · un coche cabe por cada carril, junto a los aparcados',()=>comun.carriles(c,14000))
test('F3 · Fleming, el Bassot, Tasio y Balaguer en dos sentidos',()=>comun.dosSentidos(c,dobles))
test('F3 · en Fleming se gira a Balaguer por su carril y nadie se queda de morro',()=>{
 const giro=run(468909339)
 assert.ok(giro.lane(false,.1)<0&&giro.lane(false,.9)>1.5&&giro.lane(true,.5)>2.45)
 comun.fluye(c,[470,3790],[505,3775],{segundos:120,radio:90})
})
test('F3 · las cebras se cruzan enteras',()=>comun.cebras(c,pasos.length))
test('F3 · la loseta no invade la calzada',()=>comun.losetas(c))
test('F3 · los locales del ámbito siguen abiertos',()=>comun.locales(c,1))
test('F3 · el arcén del Serradal sigue donde no hay tapia medida',()=>{
 const r=run(55378194);let n=0
 for(let s=40;s<r.length-60;s+=20){assert.ok(edge(r,s,1)>5,'sin arcén a '+s);n++}
 assert.ok(n>40)
})
