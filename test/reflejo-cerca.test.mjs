import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {DESDE,HASTA,mapasDeLuz,reflejoVivo} from '../src/reflejoCerca.js'

test('de lejos los cristales solo reflejan la luz, y de cerca la calle de ahora',()=>{
 assert.ok(DESDE<HASTA&&HASTA<=20)
 assert.ok(mapasDeLuz.includes('max(material.roughness,')&&!mapasDeLuz.includes('geometryNormal, material.roughness )'))
 const viva={cube:{value:null},strength:{value:0}},s={uniforms:{},fragmentShader:T.ShaderLib.standard.fragmentShader}
 reflejoVivo(s,viva)
 assert.equal(s.uniforms.fuerzaViva,viva.strength);assert.equal(s.uniforms.calleViva,viva.cube)
 assert.ok(s.fragmentShader.indexOf('textureCube(calleViva')<s.fragmentShader.indexOf('#include <lights_fragment_end>'))
 // En el móvil no hay calle viva: el material se queda como estaba.
 const m={uniforms:{},fragmentShader:'x'};reflejoVivo(m,null);assert.equal(m.fragmentShader,'x')
})
