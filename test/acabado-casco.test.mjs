import test from 'node:test'
import assert from 'node:assert/strict'
import {alzado} from '../src/acabado/fachada/alzado.js'
import {disponer} from '../src/acabado/locales/trazo.js'
import {calles} from '../src/acabado/calles/indice.js'

// Una pared suelta de 8 m con dos plantas.
const casa={p:[[0,0],[8,0],[8,-8],[0,-8]],base:10,h:6.5,levels:2,fronts:{}}
const base={tone:'#eeeeee',trim:'#ffffff',ground:[[.3,1.1,'carbon',.8,2.3],[.7,1.2,'portal',.05,2.4]],upper:[[.3,1.1,'sol']]}
const piezas={
 tiles:'#303d73',hoods:[[.7,2,2.6,.5]],units:[.5,.3],pergola:[.5,6,.8,12],paves:[[.5,1.1,3.2,2]],
 gate:[.5,2.4,1.8,'#464246'],crown:[4,.8],disks:[[.6,3,.07,'#504a43']],wheel:[.5,2.8,.45],
 glassReturn:[2,.654,true],
 boxes:[[.5,5.6,.43,'#6a4029',1,1,'solana']]
}
const puntos=c=>Object.values(c.geometrias).reduce((n,g)=>n+g.attributes.position.count,0)

test('Las piezas sueltas del registro se levantan, de cerca y de lejos',()=>{
 for(const fino of [true,false]){
   const sin=puntos(alzado(casa,0,base,{},fino))
   for(const [nombre,valor] of Object.entries(piezas)){
     const c=alzado(casa,0,{...base,[nombre]:valor},{},fino)
     if(nombre!=='wheel'||fino)assert.ok(puntos(c)>sin,nombre)
     for(const g of Object.values(c.geometrias))assert.ok(g.attributes.position.array.every(Number.isFinite),nombre)
   }
 }
})
test('Un bajo dibujado piedra a piedra se resuelve con el aparejo de laja',()=>{
 const m=disponer('piropo')
 assert.ok(m.laja&&m.figuras.length<20&&m.huecos.length===2)
 assert.ok(!disponer('la-lluna').laja)
})
test('Las calles del casco están registradas y sus alzados a mano tienen cara',()=>{
 for(const id of ['bayer-sur','bayer-nord','dolors','segarra']){
   const c=calles.find(c=>c.id===id)
   assert.ok(c,id)
   for(const k of Object.keys(c.fachadas.alzados??{}))assert.ok(k in c.fachadas.caras,k)
   for(const {p} of c.suelo.explanadas??[])assert.ok(p.length>2)
 }
})
