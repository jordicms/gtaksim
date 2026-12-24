import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import * as v from '../src/viario/g2/secciones.js'

const c=comun.ciudad('g2',v.enG2),{run,game}=c

test('G2 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('G2 · rasantes',()=>comun.rasantes(c,.3))
test('G2 · un coche cabe por cada camino',()=>comun.carriles(c,1000))
test('G2 · en el límite sur Vila-roig tiene el ancho del mapa',()=>{
 const lados=v.ensanches.filter(e=>e[2]===0)
 assert.equal(lados.length,2)
 for(const [id,,,,e]of lados)assert.ok(Math.abs(e+v.calles.get(id)[0]/2-3.5)<.01)
})
test('G2 · se llega andando a las dos casas del pinar',()=>{
 for(const [,p]of v.firme)for(const q of p)assert.ok(game.walkable(q,.3),String(q))
})
