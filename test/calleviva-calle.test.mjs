import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {map,height,aCalle} from '../scripts/laderas/ciudad.mjs'
import {mobiliario} from '../src/calleviva/mobiliarioDatos.js'
import {luces,mallaDeLuces,anochece} from '../src/calleviva/noche.js'
import {piscinas} from '../src/laderas/piscinas.js'
import {edge} from '../src/viario/curbs.js'
import {correPieza} from '../src/viario/corridos.js'
import {dist} from '../src/geo.js'
import {calles} from '../src/acabado/calles/indice.js'
import {nocturnas,lleva,sin} from '../scripts/acabado/nocturnas.mjs'

const V=map.street.viario
test('cada mueble de la lista se monta en su lote y choca',()=>{
 for(const [l,filas]of Object.entries(mobiliario)){
   const faltan=filas.filter(([k,x,z])=>!V[l].sites.some(s=>s.kind===k&&dist(s.p,correPieza(k,[x,z]))<.02))
   // El reparto del lote manda: descarta el que ya no quepa, pero han de ser pocos.
   assert.ok(faltan.length<=filas.length*.05,l+' pierde '+faltan.length+' de '+filas.length+': '+faltan.slice(0,3).map(q=>q.slice(0,3).join(' ')).join('; '))
 }
})
test('señales, espejos, bancos y postes quedan fuera de la calzada',()=>{
 for(const [l,filas]of Object.entries(mobiliario))for(const [k,x,z]of filas){
   if(k==='container')continue
   for(const r of V[l].runs.values()){
     const t=r.project(x,z);if(t.s<=.5||t.s>=r.length-.5||t.d>9)continue
     assert.ok(t.d>edge(r,t.s,Math.sign(t.offset)||1)-.02,k+' en la calzada de '+r.id+' en '+[x,z])
   }
 }
})
test('la luz de las casas se apaga de día y no gasta nada',()=>{
 const filas=luces(map);assert.ok(filas.length>4000)
 const m=mallaDeLuces(filas.slice(0,200),height,false),eco=mallaDeLuces(filas.slice(0,200),height,true)
 assert.ok(m.geometry.index.count>eco.geometry.index.count)
 for(const v of m.geometry.attributes.position.array)assert.ok(Number.isFinite(v))
 anochece(0);assert.equal(m.material.visible,false)
 anochece(1);assert.equal(m.material.visible,true);assert.equal(m.material.opacity,1)
 assert.equal(m.material.blending,T.AdditiveBlending);assert.equal(m.material.userData.sharedBlock,true)
})
test('ninguna lista de lo visible esconde las luces de las casas',()=>{
 // Las listas se hacen de día, con ellas apagadas: si una las lleva, de noche faltan.
 const noche=nocturnas(map);assert.ok(noche.size>200)
 const [una]=noche,l={nombres:`a ${una} b`,casillas:{'0,0':btoa(String.fromCharCode(0b110))}}
 assert.deepEqual(lleva(l,noche),[una]);assert.deepEqual(sin(l,noche),{nombres:'a b',casillas:{'0,0':btoa(String.fromCharCode(0b10))}})
 assert.deepEqual(calles.filter(c=>c.vista&&lleva(c.vista,noche).length).map(c=>c.id),[],'sácalas con node scripts/acabado/nocturnas.mjs quitar')
})
test('ninguna piscina puesta se monta sobre otra ni sobre una calle',()=>{
 const {aros,nuevas}=piscinas(map),centro=p=>[0,1].map(i=>p.reduce((t,a)=>t+a[i],0)/p.length)
 const c=aros.map(centro)
 for(const [,p]of nuevas){
   const q=centro(p);assert.equal(c.filter(a=>dist(a,q)<3).length,1,'repetida en '+q)
   for(const a of p)assert.ok(aCalle(...a)>.5,'piscina en la calle en '+a)
 }
})
