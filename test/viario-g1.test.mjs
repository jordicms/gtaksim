import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {dist} from '../src/geo.js'
import * as v from '../src/viario/g1/secciones.js'

const c=comun.ciudad('g1',v.enG1),{run,lote,game}=c

test('G1 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('G1 · las casillas de Montemolino',()=>comun.casillas(v.enG1,[-11,-10].flatMap(x=>[0,1,2,3].map(z=>x+','+z)),[-1980,-1620,0,720]))
test('G1 · rasantes',()=>comun.rasantes(c,.3))
test('G1 · un coche cabe por cada calle, junto a los aparcados',()=>comun.carriles(c,2500))
test('G1 · la avenida es una sola calle aunque dé la vuelta',()=>{
 const r=run(v.avenida)
 assert.ok(r.length>880&&r.length<910,r.length)
 for(let s=2;s<r.length;s+=7)assert.ok(Math.abs(r.chain(s)-s)<1e-9)
})
test('G1 · empalmes con D1',()=>comun.empalmes(c,c.viario.d1,[v.avenida,v.subida,v.desert]))
test('G1 · los resaltos no son pasos de peatones y dejan pasar al coche',()=>{
 comun.cebras(c,0)
 for(const [id,s]of v.resaltos)for(const d of [-1.2,0,1.2])assert.ok(game.safe(run(id).at(s,d),.9),id+' '+d)
})
test('G1 · la loseta no invade la calzada',()=>comun.losetas(c))
test('G1 · la rotonda y la mediana son sólidas, y el anillo queda libre',()=>{
 const [{c:o,isla}]=v.glorietas
 assert.ok(!game.safe(o,1))
 for(let a=0;a<6.28;a+=.2)assert.ok(game.safe([o[0]+(isla+3.2)*Math.cos(a),o[1]+(isla+3.2)*Math.sin(a)],1.2),'Anillo '+a)
 assert.ok(!game.safe([-1636,645],.5))
 assert.ok(lote.slots.every(s=>s.id!==v.lateral&&dist(s.p??o,o)>=0))
})
