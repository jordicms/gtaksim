import assert from 'node:assert/strict'
import test from 'node:test'
import {revisa,tapadas,cajas,ficha} from '../scripts/puertas/tapadas.mjs'
import {conocidas} from '../scripts/puertas/conocidas.mjs'
import {coches,piezas} from '../src/viario/corridos.js'
import {footprint} from '../src/ratlla.js'

const {V,parked,todas,cosas,malas}=revisa(),sabidas=new Set(Object.values(conocidas).flat())

test('Ninguna pieza nueva tapa un portal, una puerta de finca, un garaje o un local',()=>{
 const nuevas=malas.filter(q=>!sabidas.has(ficha(q))).map(q=>ficha(q)+' en '+q.c.map(n=>n.toFixed(1)))
 assert.deepEqual(nuevas,[],'Corre la pieza a lo largo de su acera: node scripts/puertas/corre.mjs dice cuánto')
})

test('Lo que se corrió ante una puerta sigue en la calle',()=>{
 for(const [kind,x,z,a,b]of piezas)assert(cosas.some(o=>o.kind===kind&&Math.hypot(o.c[0]-x-a,o.c[1]-z-b)<.1),[kind,x,z]+' ya no sale')
 // En una curva, la línea recta es algo más corta que lo recorrido.
 for(const [x,z,t]of coches)assert(parked.some(q=>{const d=Math.hypot(q.p[0]-x,q.p[1]-z),m=Math.abs(t);return d>m*.8-.3&&d<m+.3}),[x,z]+': el coche ya no sale')
})

test('La comprobación ve una farola ante un portal y un coche ante un garaje',()=>{
 const vias=cajas(V),mal=new Set(malas.map(q=>q.puerta))
 for(const [coche,kind,v,m]of [[false,'lamp',.7,[.25,.25]],[true,'coche',2,[1.8,4.3]]]){
   const d=todas.find(d=>d.coche===coche&&d.clase==='finca'&&!mal.has(d)&&tapadas([d],cosas,vias).length===0),c=[0,1].map(i=>d.p[i]+d.v[i]*v)
   const p=footprint([...c,0],...m)
   assert.equal(tapadas([d],[{kind,c,p}],vias).length,1)
   // Al otro lado de la calle, o dentro de la finca, no estorba.
   const lejos=[0,1].map(i=>d.p[i]-d.v[i]*6)
   assert.equal(tapadas([d],[{kind,c:lejos,p:footprint([...lejos,0],...m)}],vias).length,0)
 }
 assert(todas.length>15000)
})
