import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {edge} from '../src/viario/curbs.js'
import {perfiles,sustituidas,deD2,enD8,nacional,aquarama,tossalet,parque,puente,seixa} from '../src/viario/d8/secciones.js'

const c=comun.ciudad('d8',enD8),{map,viario,height,run,lote}=c

test('D8 · las cinco casillas y todos los ejes del lote',()=>{
 comun.casillas(enD8,['-9,6','-8,6','-7,6','-6,6','-5,6'],[-1620,-720,1080,1260])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 for(const r of map.roads)if(!r.walk&&r.p.some(p=>enD8(...p)))
   assert.ok(perfiles.has(r.id)||sustituidas.has(r.id),'Sin sección '+r.id)
})
test('D8 · D2 y D7 cruzan el límite con la misma sección',()=>{
 comun.empalmes(c,viario.d2,deD2)
 comun.empalmes(c,viario.d7,[tossalet])
})
test('D8 · sin escalón al sur de Aquarama',()=>{
 comun.rasantes(c)
 const r=run(parque)
 for(let s=4;s<r.length;s++)assert.ok(Math.abs(height(...r.at(s-4))-height(...r.at(s)))<.16,r.at(s)+'')
 // El parque conserva la cota de sus plataformas.
 assert.ok(Math.abs(height(-1000,1210)-28.49)<.02&&Math.abs(height(-1060,1200)-29.97)<.02)
})
test('D8 · un coche cabe por cada carril',()=>comun.carriles(c,3500))
test('D8 · los dos sentidos no se pisan',()=>comun.dosSentidos(c,[nacional,aquarama]))
test('D8 · los caminos van sin acera y el parque tiene explanada',()=>{
 for(const id of [seixa,puente,tossalet])assert.ok(!run(id).left&&!run(id).right,id)
 const r=run(parque),s=r.chain(-1000)
 assert.ok(edge(r,s,-1)+edge(r,s,1)>8.5)
 assert.ok(!lote.slots.length)
})
test('D8 · en el encuentro del Tossalet con Seixa nadie se queda de frente',()=>comun.fluye(c,[-1440.48,1339.37],[-1463,1224]))
