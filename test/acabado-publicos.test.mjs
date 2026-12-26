import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {recipe} from '../src/blocks.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {alzado} from '../src/acabado/fachada/alzado.js'
import {LAMAS} from '../src/acabado/fachada/piezas.js'
import {fachadasDe} from '../src/acabado/fachada/tramo.js'

const map={...data,street:survey(data)},{height,fronts}=inspection(simulation(map),map)
const caraDe=(bu,i)=>fachadasDe(recipe([data.buildings[bu]],0,0,height,()=>40,fronts).group).find(f=>f.i===i)

test('Edificios públicos · la chapa ondulada de las naves se dibuja con nervios de lado a lado',()=>{
 const f=caraDe(16876,0)
 assert.ok(f,'la nave de Fobesa no tiene fachada')
 const chapa=f.spec.patches.filter(p=>p[5]==='chapaVertical')
 assert.equal(chapa.length,2)
 const {uv}=alzado(f.block,0,f.spec,{hoja:{u:0,v:0,du:1,dv:1}},true).geometrias.vario.attributes
 // Con las vueltas a lo ancho y no a lo alto: la persiana del portón va al revés.
 let nervios=0
 for(let i=0;i<uv.count;i+=4)if(uv.getX(i)===LAMAS&&uv.getY(i)!==uv.getY(i+1))nervios+=Math.abs(uv.getY(i+1)-uv.getY(i))
 assert.ok(nervios>60,'nervios: '+nervios)
})
test('Ocio · los bajos de las torres de Vila-real son un porche abierto, sin puertas ni ventanas',()=>{
 const caras=Object.values(fronts.elevations.get(data.buildings[17535]))
 const porches=caras.flatMap(c=>c.loggias??[])
 assert.ok(porches.length>8,'porches: '+porches.length)
 for(const p of porches){assert.ok(p.walkIn);assert.deepEqual(p.slots,[])}
})
