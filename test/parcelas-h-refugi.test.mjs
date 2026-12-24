import test from 'node:test'
import {strict as assert} from 'node:assert'
import {alzadosHRefugi as alzados} from '../src/parcelasH/refugi/alzados.js'
import {limitesHRefugi as limites,cortesHRefugi as cortes} from '../src/parcelasH/refugi/cierres.js'
import {celdas} from '../scripts/parcelas-h/refugi.mjs'
import {enH3} from '../src/viario/h3/secciones.js'
import {zona} from './comun-parcelas-g.mjs'
import data from '../data/benicassim.json' with {type:'json'}
import {elevation} from '../src/geo.js'

const {rows}=zona('El Refugi',{alzados,limites,cortes,dentro:enH3,celdas})
test('El Refugi · los muros siguen la ladera, sin quedar en el aire ni enterrados',()=>{
 const mal=[],alto=elevation(data)
 for(const r of rows)for(let u=1;u<r.length;u+=2){
   // Entre un lado y otro del muro el suelo no puede caer más que su altura.
   const [a,b]=[-.6,.9].map(d=>alto(...r.point(u,d)))
   if(Math.abs(a-b)>2.2)mal.push([r.id,u,(a-b).toFixed(1)].join())
 }
 assert.ok(mal.length<rows.length*.05,mal.length+' '+mal.slice(0,12))
})
