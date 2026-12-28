import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {surveyedFaces,edgeId} from '../src/parcelasA/alzados.js'
import {escribe,lee} from '../src/parcelasA/tabla.js'
import {caras} from '../scripts/caras.mjs'

test('la tabla vuelve igual, con huecos, ceros negativos y valores compartidos',()=>{
 const p={b:[1.5,,'ñ·€'],a:undefined},filas=[[1,-3,'x',null,p],[2,-0,'x',true,{z:[p,[]],y:2**40}],[3,.1,'',false,[p,p]]]
 const sale=lee(escribe(filas))
 assert.ok(isDeepStrictEqual(sale,filas))
 assert.ok(!(1 in sale[0][4].b));assert.ok(Object.is(sale[1][1],-0))
 assert.deepEqual(Object.keys(sale[0][4]),['b','a'])
 assert.equal(sale[0][4],sale[2][4][1]);assert.notEqual(sale[0],sale[1])
 assert.throws(()=>escribe([[()=>1]]));assert.throws(()=>escribe([[NaN]]))
})
test('las caras que lee el juego son las que fabrica el código, en el mismo orden',()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json')),filas=lee(caras(map))
 for(const f of filas)f[2]??=edgeId(map.buildings[f[0]],f[1])
 assert.equal(filas.length,surveyedFaces.length)
 const mal=filas.findIndex((f,n)=>!isDeepStrictEqual(f,surveyedFaces[n])||JSON.stringify(f)!==JSON.stringify(surveyedFaces[n]))
 assert.equal(mal,-1,'fila '+mal)
})
