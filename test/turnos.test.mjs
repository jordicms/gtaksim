import test from 'node:test'
import assert from 'node:assert/strict'
import {turnos,ritmo} from '../src/acabado/piloto/obra.js'

test('una pared y un programa urgentes se descuentan del turno de las calles',t=>{
 let ahora=0
 t.mock.method(performance,'now',()=>ahora)
 turnos.cuadro()
 turnos.trabaja('sectores',5,ms=>{assert.equal(ms,5);ahora+=4},true)
 turnos.trabaja('calles',15,ms=>{assert.equal(ms,10.5);ahora+=10},false)
 turnos.trabaja('programas',1,ms=>{assert.equal(ms,.5);ahora+=1},true)
 assert.ok(!turnos.trabaja('calles',6,()=>assert.fail('se agotó el turno')))
 turnos.mide(19)
 ritmo.prisa=20
 try{
   turnos.cuadro()
   for(const k of ['sectores','calles'])turnos.trabaja(k,5,ms=>assert.equal(ms,20))
   turnos.mide(50)
 }finally{ritmo.prisa=0}
})
