import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {graba,lee,responde} from '../src/trazado/cinta.js'
import {abre,junta,separa} from '../src/trazado/abre.js'
import {trazado} from '../scripts/trazado.mjs'
import {linkAirport} from '../src/airfield.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {paseoLibre} from '../src/trips.js'

const prueba=(desvio=0)=>{
 let buscadas=0
 const dentro=responde(()=>(x,z)=>x<z),libre=responde(()=>(x,z)=>{buscadas++;return dentro(x,z)||x%3===0})
 const si=[]
 for(let i=0;i<4000;i++)if(libre(i+desvio,2000))si.push(i)
 return {si,buscadas}
}
test('La cinta repite las respuestas sin buscarlas, y si no cuadra se calcula todo',()=>{
 const {valor,cinta,preguntas}=graba(()=>prueba())
 assert.equal(preguntas,4000)
 assert.equal(valor.buscadas,4000)
 const avisos=[],avisa=e=>avisos.push(e.message),leida=lee(cinta,()=>prueba(),avisa)
 assert.deepEqual(leida.si,valor.si);assert.equal(leida.buscadas,0);assert.equal(avisos.length,0)
 // Otro sitio, una cinta cortada o ninguna: sale lo mismo que sin cinta.
 assert.deepEqual(lee(cinta,()=>prueba(.1),avisa),prueba(.1))
 assert.deepEqual(lee(cinta.subarray(0,90),()=>prueba(),avisa),valor)
 assert.deepEqual(lee(undefined,()=>prueba(),avisa),valor)
 assert.equal(avisos.length,2)
 assert.deepEqual(separa(junta([cinta,new Uint8Array(0)])),[cinta,new Uint8Array(0)])
})
test('Con el interruptor o sin paquete, el trazado se calcula',async()=>{
 const {cinta}=graba(()=>prueba()),baja=async()=>new Response(junta([cinta,cinta]))
 const leido=await abre(baja,undefined,''),calculado=await abre(baja,undefined,'?trazado=calcula')
 assert.equal(leido.calles(()=>prueba()).buscadas,0);assert.equal(leido.estado.modo,'leído')
 assert.equal(calculado.calles(()=>prueba()).buscadas,4000);assert.equal(calculado.estado.modo,'calculado')
 // El archivo que no llega no deja el juego esperando.
 const perdido=await abre(()=>new Promise(()=>{}),Promise.resolve(),'')
 assert.equal(perdido.calles(()=>prueba()).buscadas,4000)
})
test('La ciudad leída es la calculada: coches, obstáculos, aceras y carriles',()=>{
 const data=JSON.parse(readFileSync('data/benicassim.json')),hecho=trazado(data)
 const map=structuredClone(data),[calles,juego]=separa(hecho.bytes),mal=e=>assert.fail(e.message)
 linkAirport(map)
 map.street=lee(calles,()=>survey(map),mal)
 const s=lee(juego,()=>simulation(map),mal)
 const de=(map,s)=>{
   const v=map.street.viario,nudos=new Set([s.near.e.from]),carriles=[]
   for(const n of nudos)for(const {next,e} of n.links){nudos.add(next);carriles.push(e.bias??0)}
   return {coches:map.street.parked,obstaculos:map.street.obstacles,carriles,
     lotes:[v,...v.lots].map(l=>({aceras:l.walks,plazas:l.slots,sitios:l.sites,paradas:l.stops}))}
 }
 const a=de(hecho.map,hecho.s),b=de(map,s)
 assert.ok(a.coches.length>1000&&a.carriles.some(Boolean))
 for(const k of Object.keys(a))assert.deepEqual(b[k],a[k],k)
 // El paseo usa la misma cinta aunque no se calcule la ruta de la maleta.
 assert.equal(s.job,0)
 paseoLibre(s)
 const directo=lee(juego,()=>simulation(map,undefined,{},{},partida=>{
   assert.equal(partida.job,-1)
   assert.equal(partida.near,null)
   paseoLibre(partida)
 }),mal)
 const salida=p=>[p.job,p.goal,p.route,p.vehicle.id,p.player(),p.angle,p.time,p.near.p,p.parkAngle]
 assert.deepEqual(salida(directo),salida(s))
 assert.equal(directo.vehicle.id,'bici')
 assert.equal(directo.job,-1)
 assert.deepEqual(directo.route,[])
 for(const p of [s,directo])p.tick(.01)
 assert.deepEqual(salida(directo),salida(s))
 directo.start(0)
 assert.ok(directo.job===0&&directo.route.length)
})
