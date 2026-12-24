import test from 'node:test'
import {strict as assert} from 'node:assert'
import {alzadosHBartola as alzados} from '../src/parcelasH/bartola/alzados.js'
import {limitesHBartola as limites,cortesHBartola as cortes} from '../src/parcelasH/bartola/cierres.js'
import {celdas} from '../scripts/parcelas-h/bartola.mjs'
import {zona} from './comun-parcelas-g.mjs'
import data from '../data/benicassim.json' with {type:'json'}
import {elevation} from '../src/geo.js'

// El restaurante del Desert (3477 y 3485) ya estaba hecho en src/miradores.js.
const dentro=(x,z)=>x>=-4860&&x<-4240&&z>=540&&z<1260
zona('La Bartola',{alzados,limites,cortes,dentro,celdas,ajenos:[3477,3485]})
test('La Bartola · el convento y el centro se asientan en llano',()=>{
 const alto=elevation(data)
 for(const [bu,tope]of [[3465,3.4],[3466,3.4],[3467,3.4],[3457,6.2],[3431,2]]){
   const y=data.buildings[bu].p.map(q=>alto(...q))
   assert.ok(Math.max(...y)-Math.min(...y)<tope,bu+' '+(Math.max(...y)-Math.min(...y)).toFixed(1))
 }
})
