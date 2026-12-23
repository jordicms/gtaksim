import test from 'node:test'
import assert from 'node:assert/strict'
import {keepPrograms} from '../src/programs.js'

test('un sombreador ya preparado no se suelta, con tope y también tras recuperar el contexto',()=>{
 const renderer={info:{programs:[{usedTimes:1},{usedTimes:2}]}},keep=keepPrograms(renderer,3)
 keep();keep()
 assert.deepEqual(renderer.info.programs.map(p=>p.usedTimes),[2,3])
 renderer.info.programs.push({usedTimes:1},{usedTimes:1});keep()
 assert.deepEqual(renderer.info.programs.map(p=>p.usedTimes),[2,3,2,1])
 renderer.info.programs=[{usedTimes:1}];keep()
 assert.equal(renderer.info.programs[0].usedTimes,2)
})
