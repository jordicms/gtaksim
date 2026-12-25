import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import * as v from '../src/viario/g2/secciones.js'
import * as puntas from '../src/viario/puntas/secciones.js'

const c=comun.ciudad('g2',v.enG2),{run,game}=c

test('G2 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('G2 · rasantes',()=>comun.rasantes(c,.3))
test('G2 · un coche cabe por cada camino',()=>comun.carriles(c,1000))
test('G2 · en el límite sur Vila-roig sigue con el ancho del lote de las puntas',()=>{
 for(const lado of puntas.bordes.get(v.vilaroigSur))assert.equal(lado.at(-1)[1]*2,v.calles.get(v.vilaroigSur)[0])
})
test('G2 · se llega andando a las dos casas del pinar',()=>{
 for(const [,p]of v.firme)for(const q of p)assert.ok(game.walkable(q,.3),String(q))
})
