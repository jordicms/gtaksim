import test from 'node:test'
import assert from 'node:assert/strict'
import shops from '../data/locales.json' with {type:'json'}
import {elevations} from '../src/shopStyle.js'
import {coverage,progress,districtOf} from '../scripts/cobertura.mjs'

test('Las direcciones históricas y las esquinas se agrupan por la entrada principal',()=>{
 for(const a of ['Av. Castelló 58','Av. de Castelló, esquina con Jutge Manuel Gual','Avinguda de Castelló','Castelló, 56'])
   assert.equal(districtOf(a),'Av. de Castelló')
 for(const a of ['Il·lustració, 7','Ilustración 4','Il·Lustració, 5','Ilustració, 8'])assert.equal(districtOf(a),'Il·lustració')
 assert.equal(districtOf('Av. Ferrandis Salvador, 143 · Grau de Castelló'),'Av. de Ferrandis Salvador')
 assert.equal(districtOf('Carrer de Sant Tomàs, 17'),'Sant Tomàs')
 assert.equal(districtOf('Santa Àgueda, 2 · esquina Sant Tomàs'),'Santa Àgueda')
 assert.equal(districtOf('CV-147, km 7'),'CV-147')
 assert.notEqual(districtOf('Bayer, 41'),districtOf('Passeig de Pérez Bayer, 41'))
 assert.notEqual(districtOf('Metge Segarra, 2'),districtOf('Mestre J. Segarra 2'))
})
test('El informe cuenta todos los destinos una vez y separa las terrazas sin pared',()=>{
 const groups=progress(shops)
 assert.deepEqual(groups,progress([...shops].reverse()))
 assert.ok(groups.every((r,i)=>r.name&&r.total===r.drawn+r.open+r.other&&(!i||r.open<=groups[i-1].open)))
 assert.equal(groups.reduce((n,r)=>n+r.total,0),shops.length)
 assert.equal(groups.reduce((n,r)=>n+r.drawn,0),elevations.length)
 assert.equal(groups.reduce((n,r)=>n+r.other,0),shops.filter(q=>!q.wall).length)
 assert.ok(coverage(shops).join('\n').includes('| **Total del mapa** | '+shops.length+' | '+elevations.length+' |'))
})
