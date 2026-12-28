import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {recipe,details} from '../src/blocks.js'
import {tonoDePatio} from '../src/costuras/patios.js'

const {buildings}=JSON.parse(readFileSync('data/benicassim.json'))
const casa=b=>recipe([{...b,p:b.p.map(q=>[...q])}],0,0,()=>0,()=>1e4).group[0]
const con=buildings.filter(tonoDePatio)
test('los cuerpos interiores sin medir llevan el color de su casa',()=>{
 assert.ok(con.length>370,`${con.length}`)
 for(const b of con){
  const t=tonoDePatio(b);assert.match(t.tint,/^#[0-9a-f]{6}$/i)
 }
})
test('un trastero de patio es de pared lisa y ninguno estrena portal ni cornisa',()=>{
 let lisos=0
 for(const b of con){
  const g=casa(b);if(!g||!g.family?.patio)continue
  assert.equal(g.home,g.family)
  if(g.family.liso){lisos++;assert.equal(g.civic,g.family.tint)}
  if(!g.elevations&&!g.fronts&&!g.hotel)assert.equal(details({group:[g],seed:1}).length,0)
 }
 assert.ok(lisos>250,`${lisos}`)
})
