import test from 'node:test'
import assert from 'node:assert/strict'
import {plan,crece,parte} from '../scripts/acabado/huellas.mjs'

const calle=(n,h=()=>'a')=>new Map(Array.from({length:n},(_,i)=>[i+',0',h(i)]))
test('solo se rehacen la casilla que cambia y sus vecinas, y se miran las siguientes',()=>{
 const {cambian,rehacer,mirar}=plan(calle(20),calle(20,i=>i===10?'b':'a'))
 assert.deepEqual(cambian,['10,0'])
 assert.deepEqual([...rehacer].sort(),['10,0','11,0','9,0'])
 assert.deepEqual([...mirar].sort(),['10,0','11,0','12,0','8,0','9,0'])
})
test('sin cambios no se rehace nada, y una casilla sin huella siempre',()=>{
 assert.equal(plan(calle(5),calle(5)).rehacer.size,0)
 assert.ok(plan(calle(4),calle(5)).rehacer.has('4,0'))
 assert.equal(crece(['0,0'],new Set(['0,0','5,5']),2).size,1)
})
test('cada perfil lleva su huella',()=>{
 const h={'0,0':'x.y'}
 assert.equal(parte(h,0).get('0,0'),'x');assert.equal(parte(h,1).get('0,0'),'y')
})
