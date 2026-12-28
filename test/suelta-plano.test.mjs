import {test} from 'node:test'
import assert from 'node:assert/strict'
import {buildingIndex,abrePozo,cierraPozo} from '../src/geo.js'

const cuadro=(x,z,a=3)=>[[x-a,z-a],[x+a,z-a],[x+a,z+a],[x-a,z+a]]
test('un índice contesta igual con la tabla de todos o la suya, y aunque se tiren los polígonos',()=>{
 const casas=()=>[{p:cuadro(0,0)},{p:cuadro(39,41)},{p:cuadro(-700,300,60),holes:[cuadro(-700,300,40)]}]
 const mira=f=>[[0,0],[3.5,0],[3.5,0,.2],[38,40,0],[-700,300],[-745,300],[-700,358,0],[-762,300,3],[500,500]].map(q=>f(...q))
 const esperado=[true,true,false,true,false,true,true,true,false]
 abrePozo()
 const lista=casas(),a=buildingIndex(lista),b=buildingIndex(lista.slice(1))
 cierraPozo()
 for(const {p} of lista)p.length=0
 assert.deepEqual(mira(a),esperado)
 assert.equal(b(0,0),false);assert.equal(b(39,41),true)
 assert.deepEqual(mira(buildingIndex(casas())),esperado)
 assert.equal(buildingIndex([])(0,0),false)
})
