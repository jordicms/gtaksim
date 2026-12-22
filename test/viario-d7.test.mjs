import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {edge} from '../src/viario/curbs.js'
import {perfiles,deD1,enD7,limites,norte,nacional,frares,pista,xiva,tossalet,anillo} from '../src/viario/d7/secciones.js'
import {kartBays} from '../src/kart.js'

const c=comun.ciudad('d7',enD7),{map,viario,run,lote,game}=c

test('D7 · las cinco casillas y todos los ejes del lote',()=>{
 comun.casillas(enD7,['-9,4','-8,4','-7,4','-9,5','-8,5'],[-1620,-1080,720,1080])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
 // No queda ninguna calzada del mapa sin sección. Al oeste solo pasa el tren.
 for(const r of map.roads)if(!r.walk&&!perfiles.has(r.id))
   assert.ok(!r.p.some(p=>enD7(...p)&&p[1]<899&&p[0]<-1082),'Sin sección '+r.id)
 assert.ok(!map.roads.some(r=>!r.walk&&r.p.some(([x,z])=>x<-1440&&x>=-1620&&z>=720&&z<1080)))
})
test('D7 · D1 y D2 cruzan el límite con la misma sección',()=>{
 comun.empalmes(c,viario.d1,deD1)
 comun.empalmes(c,viario.d2,[nacional])
})
test('D7 · rasantes suaves',()=>comun.rasantes(c))
test('D7 · un coche cabe por cada carril, junto al aparcamiento del kart',()=>comun.carriles(c,2500))
test('D7 · los dos sentidos de Frares y de la Nacional no se pisan',()=>
 comun.dosSentidos(c,[norte,nacional]))
test('D7 · Frares respeta la batería del kart y los caminos van sin acera',()=>{
 const r=run(frares)
 for(const [x,z] of kartBays)assert.ok(r.project(x,z).d>edge(r,r.project(x,z).s,1)+1.5,[x,z]+'')
 for(const id of [xiva,tossalet,pista,...anillo])assert.ok(!run(id).left&&!run(id).right,id)
 // La Nacional se abre hasta cuatro carriles y vuelve al ancho de D2.
 const n=run(nacional),s=n.chain(830)
 assert.ok(edge(n,s,1)>7.9&&edge(n,s,-1)>8.1)
 assert.ok(lote.sites.filter(t=>t.detail==='bionda').length>25)
 for(const {p} of lote.sites)assert.ok(!game.safe(p,.1))
})

test('D7 · Frares y el Tossalet se cruzan por turno en el codo',()=>comun.fluye(c,[-1393.78,778.78],[-1363,845]))
