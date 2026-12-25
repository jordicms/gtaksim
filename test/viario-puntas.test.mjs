import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import * as v from '../src/viario/puntas/secciones.js'

const c=comun.ciudad('puntas',v.dentro),{run,game}=c

test('Puntas · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('Puntas · rasantes',()=>comun.rasantes(c,.3))
test('Puntas · un coche cabe por cada tramo',()=>comun.carriles(c,150))
test('Puntas · se camina por el lado de las casas de Ferrandis hasta la rotonda',()=>{
 const r=run(v.avenida)
 for(let s=2;s<r.length-1;s+=2)assert.ok(game.walkable(r.at(s,-4.6),.3),String(r.at(s,-4.6)))
})
