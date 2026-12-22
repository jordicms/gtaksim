import test from 'node:test'
import assert from 'node:assert/strict'
import * as comun from './comun-viario.mjs'
import {perfiles,internas,enE5,deD8,deE2,nacional,nacionalSalida,nacionalTres,nacionalSur,gimeno,caserio,acceso} from '../src/viario/e5/secciones.js'
import {edge} from '../src/viario/curbs.js'

const c=comun.ciudad('e5',enE5),{viario,run,game}=c

test('E5 · las casillas y todos los ejes del lote',()=>{
 comun.casillas(enE5,['-9,7','-8,7','-7,7','-6,7','-9,8','-8,8','-7,8','-6,8'],[-1620,-900,1260,1620])
 for(const id of perfiles.keys())assert.ok(run(id),'Falta '+id)
})
test('E5 · la N-340, el recinto y Gimeno Tomás siguen a los dos lados',()=>{
 comun.empalmes(c,viario.d8,deD8)
 comun.empalmes(c,viario.e2,deE2)
})
test('E5 · rasantes',()=>comun.rasantes(c))
test('E5 · un coche cabe por cada carril',()=>comun.carriles(c,3000))
test('E5 · los dos sentidos de la N-340, Gimeno Tomás y la Pastora',()=>
 comun.dosSentidos(c,[nacional,nacionalSalida,nacionalTres,nacionalSur,gimeno]))
test('E5 · tercer carril de la N-340 a levante',()=>{
 for(const [id,z] of [[nacionalSalida,1430],[nacionalTres,1470]]){
   const r=run(id),s=r.chain(z)
   assert.ok(edge(r,s,-1)>8.5&&edge(r,s,1)<6.5,id)
 }
 const n=run(nacionalSur);assert.ok(edge(n,n.chain(1600),-1)<6.5)
})
test('E5 · el recinto de conciertos no lleva tráfico de paso',()=>{
 for(const e of game.net.edges)if(internas.includes(e.r.id)&&e.r.via)assert.ok(e.r.local,e.r.id)
 assert.ok(!acceso.has(caserio)&&!acceso.has(gimeno))
})
