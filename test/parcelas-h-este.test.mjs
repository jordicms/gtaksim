import test from 'node:test'
import {strict as assert} from 'node:assert'
import {alzadosHEste as alzados} from '../src/parcelasH/este/alzados.js'
import {limitesHEste as limites,cortesHEste as cortes} from '../src/parcelasH/este/cierres.js'
import {celdas,hechas} from '../scripts/parcelas-h-este/este.mjs'
import {zona} from './comun-parcelas-g.mjs'

const casilla=(x,z)=>Math.floor(x/180)+','+Math.floor(z/180)
// 5751 es una piscina.
const {s}=zona('La Parreta este',{alzados,limites,cortes,dentro:(x,z)=>hechas.has(casilla(x,z)),celdas,abiertos:[5751],ajenos:[5751]})
test('La Parreta este · la piscina de la avenida no es un edificio',()=>{
 for(const p of [[-2678,3010],[-2677,3013]])assert.ok(s.safe(p,.6),p.join())
})
