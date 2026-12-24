import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {dist} from '../src/geo.js'
import * as v from '../src/viario/h1/secciones.js'
import {eje,cotaParreta,paso,cotaPuente} from '../src/viario/h1/nivel.js'
import {eje as ejeAP,cota as cotaAP,haciaNorte} from '../src/viario/ap7/trazas.js'
import {pasos} from '../src/viario/ap7/nivel.js'

const c=comun.ciudad('h1',v.enH1),{run,lote,game,height}=c

test('H1 · todos los ejes del ámbito',()=>{for(const id of v.perfiles.keys())assert.ok(run(id),'Falta '+id)})
test('H1 · las 42 casillas de la Parreta este',()=>comun.casillas(v.enH1,[-15,-14,-13,-12,-11,-10].flatMap(x=>[13,14,15,16,17,18,19].map(z=>x+','+z)),[-2700,-1620,2340,3600]))
test('H1 · rasantes',()=>comun.rasantes(c,.36))
test('H1 · un coche cabe por cada calle, junto a los aparcados',()=>comun.carriles(c,5000))
test('H1 · en las avenidas caben los dos sentidos',()=>comun.dosSentidos(c,[v.parreta,v.palmes,v.rampa,v.carrerassa]))
test('H1 · los pasos de peatones quedan libres',()=>comun.cebras(c,v.pasos.length))
test('H1 · se puede andar por las aceras anchas',()=>comun.aceras(c,300))
test('H1 · la loseta no invade la calzada',()=>comun.losetas(c))
test('H1 · la Carrerassa pasa seis metros por encima de la autopista',()=>{
 for(const s of [-12,0,12]){const p=paso.at(s,0);assert.ok(cotaPuente(s)-height(...p)>5,'Gálibo en '+p)}
 // El terraplén llega al tablero sin escalón, por los dos lados.
 for(let s=1;s<eje.length;s++){
   const [a,b]=[eje.at(s-1),eje.at(s)],y=p=>Math.abs(paso.s(...p))<paso.l/2?cotaPuente(paso.s(...p)):height(...p)
   assert.ok(Math.abs(y(a)-y(b))<.16,'Escalón en '+b)
 }
 assert.ok(Math.abs(cotaParreta(-2171)-57.2)<.01)
})
test('H1 · la autopista es llana de lado a lado',()=>{
 for(let z=2420;z<3540;z+=40){
   const s=ejeAP.project(-2110,z).s,y=cotaAP(s)
   // En los dos pasos de la Parreta el terreno es el del camino de abajo.
   if(pasos.some(p=>Math.abs(p.s-s)<p.ancho))continue
   for(const d of [-14.5,-11,-7,0,7,11,14.5])assert.ok(Math.abs(height(...ejeAP.at(s,d))-y)<.05,z+' a '+d)
 }
})
test('H1 · arriba y abajo no se estorban',()=>{
 const p=paso.at(0,1.5)
 const r=c.viario.ap7.runs.get(haciaNorte.find(id=>c.viario.ap7.runs.get(id).project(...p).d<20))
 assert.ok(game.safe(r.at(r.project(...p).s,1),1))
 assert.ok(lote.slots.length>20&&dist(run(v.puente).p[0],[-2096.9,3236.7])<.1)
})
