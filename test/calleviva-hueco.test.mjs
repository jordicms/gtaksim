import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {huecos,cierra} from '../scripts/calleviva/hueco.mjs'

test('Junto a cada coche visto en la ortofoto puede pasar otro coche',()=>{
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 map.street=survey(map)
 const filas=huecos(map)
 assert.ok(filas.length>1400,filas.length)
 assert.deepEqual(filas.filter(cierra).map(t=>[t.id,...t.p.map(Math.round),t.hueco.toFixed(2)]),[])
})
