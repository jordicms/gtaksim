import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {buildingIndex} from '../src/geo.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {survey} from '../src/survey.js'
import {edgeId} from '../src/parcelasA/alzados.js'
import {species} from '../src/forest.js'
import {carasCosturas} from '../src/costuras/caras.js'
import {lidl} from '../src/costuras/lidl.js'
import {tonoDeCasa} from '../src/costuras/tonos.js'
import {besideWalls} from '../src/costuras/copas.js'

const data=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url)))
// El juego limpia algunos contornos al cargar: las caras se numeran después.
const {buildings}=cityBlocks({...data,street:survey(data)})

test('cada cara añadida cae en la pared de su edificio, una sola vez',()=>{
 const seen=new Set()
 for(const [bu,face,place,source] of [...carasCosturas,...lidl]){
  assert.equal(edgeId(buildings[bu],face),place,`${bu}/${face}`)
  assert.match(source,/^(F\d+|deducida)$/)
  assert.ok(!seen.has(bu+'/'+face),`${bu}/${face} repetida`)
  seen.add(bu+'/'+face)
 }
})
test('las cajas de escalera y los áticos toman el color de su casa',()=>{
 const toned=buildings.filter(b=>tonoDeCasa(b))
 assert.equal(toned.length,240)
 for(const b of toned)assert.match(tonoDeCasa(b).tint,/^#[0-9a-f]{6}$/)
})
test('una copa medida no atraviesa la pared ni nace dentro de una casa',()=>{
 const solid=buildingIndex([{p:[[0,0],[10,0],[10,10],[0,10]],levels:2}]),planted=[]
 const forest=besideWalls({add:(...tree)=>planted.push(tree)},solid)
 forest.add(5,0,5,6,'orchard',1)
 assert.equal(planted.length,0)
 forest.add(-3,0,5,9,'pine',1.4)
 forest.add(-30,0,5,9,'pine',1.4)
 const radius=([,,,h,kind,w])=>species[kind].radius*h*w
 assert.equal(planted[0][0],-3)
 assert.ok(radius(planted[0])<3.2)
 assert.equal(planted[1][5],1.4)
})
