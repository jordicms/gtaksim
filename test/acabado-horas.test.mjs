import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {plano,hornear,escaparates,rasante,momento,farolas,prepararFarolas} from '../src/acabado/piloto/horas.js'
import {prepararSombras} from '../src/acabado/piloto/luz.js'

const texel=(x,z)=>4*(Math.floor((x-plano.x)/plano.paso)+plano.w*Math.floor((z-plano.z)/plano.paso))
test('una farola alumbra a su alrededor, dice dónde está y no pasa de su alcance',()=>{
 const d=new Uint8Array(plano.w*plano.h*4)
 hornear(d,[[-977,27,-200,'tomas'],[5000,27,0]])
 const pie=texel(-977,-200),lado=texel(-971,-200),lejos=texel(-955,-200)
 assert.ok(d[pie]>110&&d[lado]>20&&d[lado]<d[pie])
 assert.equal(d[lejos],0)
 assert.ok(d[lado+1]<100,'la luz queda hacia el oeste')
 assert.ok(Math.abs(d[lado+2]-127.5)<8)
})
test('el escaparate abierto alumbra su acera, cerrado apenas, y nunca por detrás',()=>{
 const l={o:[-977,22,-200],u:[1,0,0],v:[0,0,1],W:5,horas:[9,21]},pinta=h=>{const d=new Uint8Array(plano.w*plano.h*4);escaparates(d,[l],h);return d}
 const abre=pinta(20),cierra=pinta(23),acera=texel(-977,-198.4)+3
 assert.ok(abre[acera]>60&&cierra[acera]<abre[acera]/4)
 assert.equal(abre[texel(-977,-202)+3],0)
})
test('la rasante sigue la pendiente y las horas pasan de día a tarde y a noche',()=>{
 const r=rasante([[-1000,20,-300],[-900,20,-300],[-1000,26,0],[-900,26,0]])
 assert.ok(Math.abs(r.z-.02)<1e-6&&Math.abs(r.y)<1e-6)
 const dia=momento(.8,1),tarde=momento(.12,.67),noche=momento(-.6,0)
 assert.deepEqual([dia.noche,dia.dorado,dia.crepusculo],[0,0,0])
 assert.ok(tarde.dorado>.9)
 assert.deepEqual([noche.noche,noche.dorado,noche.crepusculo],[1,0,0])
})
test('todos los materiales comparten la misma luz de farolas',()=>{
 prepararSombras();prepararFarolas();prepararFarolas()
 assert.equal(T.ShaderChunk.lights_fragment_begin.split('texture2D(farolasMapa').length,2)
 const copia=T.UniformsUtils.clone(T.ShaderLib.standard.uniforms)
 for(const n in farolas)assert.equal(copia[n].value,farolas[n].value)
})
