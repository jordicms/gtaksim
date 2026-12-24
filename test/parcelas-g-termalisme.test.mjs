import test from 'node:test'
import {strict as assert} from 'node:assert'
import {alzadosGTermalisme as alzados} from '../src/parcelasG/termalisme/alzados.js'
import {limitesGTermalisme as limites,cortesGTermalisme as cortes} from '../src/parcelasG/termalisme/cierres.js'
import {celdas} from '../scripts/parcelas-g/termalisme.mjs'
import {firme} from '../src/viario/g2/secciones.js'
import {zona} from './comun-parcelas-g.mjs'

const dentro=(x,z)=>x>=-1260&&x<-720&&z>=-1980&&z<-1620
const {s}=zona('Termalisme',{alzados,limites,cortes,dentro,celdas})
test('Termalisme · un coche llega a las dos casas del pinar',()=>{
 for(const [,p]of firme)for(let i=1;i<p.length-1;i++)for(let t=0;t<1;t+=.1)
   assert.ok(s.safe(p[i].map((v,k)=>v+(p[i+1][k]-v)*t),1),i+' '+p[i])
})
