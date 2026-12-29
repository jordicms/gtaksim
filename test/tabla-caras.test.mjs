import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {isDeepStrictEqual} from 'node:util'
import {surveyedFaces,edgeId,elevations} from '../src/parcelasA/alzados.js'
import {setFlagsFromString} from 'node:v8'
import {runInNewContext} from 'node:vm'
import {abre,escribe,lee} from '../src/parcelasA/tabla.js'
import {surveyedFaces as registro} from '../src/parcelasA/registro.js'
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
test('la tabla abierta no se queda con los bytes de los que ha salido',async()=>{
 setFlagsFromString('--expose_gc');const recoge=runInNewContext('gc')
 let bytes=escribe([[1,'a',[2.5]]]);const queda=new WeakRef(bytes.buffer),t=abre(bytes);bytes=null
 await new Promise(r=>setTimeout(r));recoge()
 assert.equal(queda.deref(),undefined);assert.deepEqual(t.valor(0,2),[2.5])
})
test('las caras que lee el juego son las que fabrica el código, en el mismo orden',()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json')),filas=lee(caras(map))
 for(const f of filas)f[2]??=edgeId(map.buildings[f[0]],f[1])
 assert.equal(filas.length,surveyedFaces.length)
 const mal=filas.findIndex((f,n)=>!isDeepStrictEqual(f,surveyedFaces[n])||JSON.stringify(f)!==JSON.stringify(surveyedFaces[n]))
 assert.equal(mal,-1,'fila '+mal)
})
test('sacar las caras de un edificio de la tabla da lo mismo que tenerlas todas hechas',()=>{
 const {buildings}=JSON.parse(readFileSync('data/benicassim.json')),una=new Map(),otra=new Map()
 registro.pon(caras({buildings}),(id,i)=>edgeId(buildings[id],i))
 const hechas=elevations(buildings,una),tabla=elevations(buildings,otra,registro)
 assert.ok(hechas.size>5000);assert.deepEqual([...tabla.keys()].map(b=>buildings.indexOf(b)).slice(0,300),[...hechas.keys()].map(b=>buildings.indexOf(b)).slice(0,300))
 assert.equal(tabla.size,hechas.size)
 for(const [b,faces] of hechas){const mias=tabla.get(b);if(!isDeepStrictEqual(mias,faces)||JSON.stringify(mias)!==JSON.stringify(faces))assert.fail('edificio '+buildings.indexOf(b))}
 assert.deepEqual([...otra.values()],[...una.values()])
 // Lo que se pone a mano manda, y soltar las marcas no quita las caras.
 const b=buildings[0],propia={0:{}};tabla.set(b,propia);registro.length=0;assert.equal(tabla.get(b),propia)
 assert.equal([...registro].length,0);const [c,faces]=[...hechas].at(-1);assert.ok(isDeepStrictEqual(tabla.get(c),faces))
})
