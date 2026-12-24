import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import plots from '../data/plots.json' with {type:'json'}
import {alzadosHSueltas as alzados} from '../src/parcelasH/sueltas/alzados.js'
import {limitesHSueltas as limites,cortesHSueltas as cortes} from '../src/parcelasH/sueltas/cierres.js'
import {sendas} from '../src/parcelasH/sueltas/lindes.js'
import {openCourt} from '../src/civic.js'
import {celdas} from '../scripts/parcelas-h-este/sueltas.mjs'
import {zona} from './comun-parcelas-g.mjs'

const dentroDe=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if(b>z!==f>z&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
const fincas=[...celdas.keys()].map(cp=>plots[cp]),caja=fincas.map(p=>[0,1].map(k=>[Math.min(...p.map(q=>q[k])),Math.max(...p.map(q=>q[k]))]))
const dentro=(x,z)=>fincas.some((p,i)=>x>caja[i][0][0]&&x<caja[i][0][1]&&z>caja[i][1][0]&&z<caja[i][1][1]&&dentroDe(p,x,z))
const abiertos=data.buildings.flatMap((b,i)=>openCourt(b)?[i]:[])
const {s,rows}=zona('Casas sueltas',{alzados,limites,cortes,dentro,celdas,abiertos,ajenos:abiertos})
test('Casas sueltas · el camino de entrada se recorre a pie de la vía a la casa',()=>{
 const mal=[],puertas=rows.flatMap(r=>(r.entries??[]).filter(e=>e.leaf).map(e=>r.point(e.u,0)))
 for(const [cp,,p] of sendas)for(let i=1;i<p.length;i++)for(let t=0;t<=1;t+=.1){
   const q=[0,1].map(k=>p[i-1][k]+(p[i][k]-p[i-1][k])*t)
   // Las puertas del cierre están echadas: se llega a pie por los dos lados.
   if(!s.safe(q,.4)&&!puertas.some(g=>Math.hypot(g[0]-q[0],g[1]-q[1])<1.3))mal.push([cp,...q.map(v=>v.toFixed(1))].join())
 }
 assert.deepEqual(mal,[])
})
test('Casas sueltas · huertos, jardines y ruinas no se levantan como edificios',()=>{
 for(const p of [[-2371,4330],[-3700,-560],[-1872,-61],[-2775,548],[-2734.5,505],[-3741,3656]])assert.ok(s.safe(p,.5),p.join())
})
