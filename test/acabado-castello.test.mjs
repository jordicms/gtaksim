import test from 'node:test'
import assert from 'node:assert/strict'
import {calles} from '../src/acabado/calles/indice.js'
import {enTramo} from '../src/acabado/suelo/plano.js'
import {formasAvenida} from '../src/acabado/suelo/avenida.js'
import {bocas,aparcamiento} from '../src/acabado/calles/castello-nord/cruces.js'
import {generos,kits,modelo as retoques} from '../src/acabado/calles/castello-nord/locales.js'
import {medidas} from '../src/acabado/fachada/alzado.js'
import {modelo} from '../src/acabado/locales/bajo.js'
import {propias} from '../src/acabado/locales/fichas.js'

const tramos=['nord','mig','corts','sud'].map(n=>calles.find(c=>c.id==='castello-'+n))

test('los cuatro tramos siguen la avenida sin dejar huecos ni pisarse',()=>{
 assert.ok(tramos.every(Boolean))
 for(let i=1;i<4;i++)assert.equal(tramos[i].marco.z0,tramos[i-1].marco.z1)
 for(const [x,z] of [[-993,20],[-1000,150],[-1004,214],[-1015,345],[-1026,470]])
   assert.equal(tramos.filter(c=>enTramo(c,[x,z])).length,1,'z '+z)
})
test('los cruces limpian solo la franja de su boca',()=>{
 for(const [n,p] of Object.entries({...bocas,...aparcamiento})){
   const z=p.map(q=>q[1]),largo=Math.max(...z)-Math.min(...z)
   assert.ok(p.length===4&&largo>4&&largo<8,n)
 }
})
test('las piezas de la avenida tienen versión ligera y pisan el suelo',()=>{
 for(const [n,[cerca,lejos]] of Object.entries(formasAvenida())){
   const c=g=>(g.index?.count??g.attributes.position.count)/3
   assert.ok(c(lejos)<c(cerca)&&c(cerca)<4000,n+' '+c(cerca)+' '+c(lejos))
   cerca.computeBoundingBox();assert.ok(cerca.boundingBox.min.y<.05&&cerca.boundingBox.min.y>-.35,n)
 }
})
test('cada local de la avenida con interior propio lo encuentra y conserva su rótulo',()=>{
 const nada=()=>{},hay=Object.keys(generos({de:nada}))
 for(const id in kits)assert.equal(propias.kits[id],kits[id],id)
 for(const k of ['collares','zapatos','camas','electro','clima','telas'])assert.ok(hay.includes(k)&&Object.values(kits).includes(k),k)
 for(const id in retoques)assert.ok(modelo(id).textos.length||id==='mara-brasa',id+' sin rótulo')
 assert.match(modelo('aura').textos.map(t=>t.s).join(' '),/A ?U ?R ?A/)
})
test('un hueco de bajo que cae sobre un local no se levanta',()=>{
 const bloque=stores=>({p:[[0,0],[10,0],[10,8],[0,8]],h:6.4,levels:2,base:20,foot:19,fronts:{0:{side:-1,bottom:20,stores}},elevations:{0:{}}})
 const spec={ground:[[.2,1,'media',1,2.2],[.8,1,'media',1,2.2]],upper:[]},cuenta=s=>medidas(bloque(s),0,spec).huecos.filter(h=>!h.n).length
 assert.equal(cuenta([]),2);assert.equal(cuenta([{left:0,right:5}]),1);assert.equal(cuenta([{left:0,right:10}]),0)
})
