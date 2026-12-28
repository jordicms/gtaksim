import test from 'node:test'
import assert from 'node:assert/strict'
import {turnos,ritmo} from '../src/acabado/piloto/obra.js'
import {reloj} from '../src/reloj.js'

test('una pared y un programa urgentes se descuentan del turno de las calles',t=>{
 let ahora=0
 t.mock.method(performance,'now',()=>ahora)
 const marcas=[]
 reloj.turno=(...datos)=>marcas.push(datos)
 t.after(()=>{reloj.turno=null})
 turnos.cuadro()
 turnos.trabaja('sectores',5,ms=>{assert.equal(ms,5);ahora+=4},true)
 turnos.trabaja('calles',15,ms=>{assert.equal(ms,10.5);ahora+=10},false)
 turnos.trabaja('programas',1,ms=>{assert.equal(ms,.5);ahora+=1},true)
 assert.ok(!turnos.trabaja('calles',6,()=>assert.fail('se agotó el turno')))
 assert.deepEqual(marcas,[['sectores',4,5,true],['calles',10,10.5,false],['programas',1,.5,true]])
 turnos.mide(19)
 ritmo.prisa=20
 try{
   turnos.cuadro()
   for(const k of ['sectores','calles'])turnos.trabaja(k,5,ms=>assert.equal(ms,20))
   turnos.mide(50)
 }finally{ritmo.prisa=0}
})
test('varios frentes visibles comparten la preferencia y dejan sitio al suelo y las calles',t=>{
 t.mock.method(performance,'now',()=>0)
 const hechas={sectores:0,fachadas:0,tiendas:0,calles:0,suelo:0,programas:0}
 for(let i=0;i<122;i++){
   turnos.cuadro()
   let n=0
   for(const k of Object.keys(hechas)){
     turnos.trabaja(k,2,()=>{hechas[k]++;n++},false,['sectores','fachadas','tiendas'].includes(k))
   }
   assert.ok(n<=1)
   turnos.mide(5)
 }
 for(const [k,n] of Object.entries(hechas))assert.ok(n>=18,k+' solo tuvo '+n+' turnos')
})
