import test from 'node:test'
import {strict as assert} from 'node:assert'
import {alzadosGMontemolino as alzados} from '../src/parcelasG/montemolino/alzados.js'
import {limitesGMontemolino as limites,cortesGMontemolino as cortes} from '../src/parcelasG/montemolino/cierres.js'
import {celdas} from '../scripts/parcelas-g/montemolino.mjs'
import {enG1} from '../src/viario/g1/secciones.js'
import {zona} from './comun-parcelas-g.mjs'

// 15830-32 es la villa de la esquina del Molinàs, que ya hizo B1.
const {s}=zona('Montemolino',{alzados,limites,cortes,dentro:enG1,celdas,abiertos:[7,9],ajenos:[7,9,15830,15831,15832,16596,16597,16598,16599]})
test('Montemolino · la era y el jardín de los depósitos no son edificios',()=>{
 for(const p of [[-1628,592],[-1636,604],[-1676,54],[-1698,54]])assert.ok(s.safe(p,.6),p.join())
})
