import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DataTexture} from 'three'
import {unaSubida} from '../src/unaSubida.js'
import {shelfTexture} from '../src/groynes.js'
import {coast} from '../src/geo.js'

test('los números se sueltan al subir y se repiten si hay que subir otra vez',()=>{
 let veces=0
 const pinta=()=>{veces++;return new Uint8Array([1,2,3,4])},t=unaSubida(new DataTexture(pinta(),1,1),pinta)
 const primera=t.image.data;assert.equal(t.image.data,primera);assert.equal(veces,1)
 t.onUpdate(t);assert.equal(veces,1)
 assert.deepEqual([...t.image.data],[1,2,3,4]);assert.equal(veces,2);assert.equal(t.image.width,1)
})
test('la carta del fondo del mar sale igual la segunda vez',()=>{
 const t=shelfTexture(coast),antes=t.image.data;t.onUpdate(t)
 assert.notEqual(t.image.data,antes);assert.equal(Buffer.compare(t.image.data,antes),0)
})
