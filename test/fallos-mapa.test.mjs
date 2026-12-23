// Arreglos sueltos del mapa: maniobras de B4, cierres, puerta del Lidl y costuras.
import test from 'node:test'
import assert from 'node:assert/strict'
import map from '../data/benicassim.json' with {type:'json'}
import locales from '../data/locales.json' with {type:'json'}
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {edge,outer} from '../src/viario/curbs.js'
import {maniobra} from '../src/viario/maniobras.js'
import {alzadosCCasco} from '../src/parcelasC/casco/alzados.js'

map.street=survey(map)
const game=simulation(map),{street}=map
const recta=(a,b,r)=>Array.from({length:41},(_,i)=>[0,1].map(k=>a[k]+(b[k]-a[k])*i/40)).every(p=>game.safe(p,r))

test('una ruta sin maniobra especial queda como estaba',()=>{
 const p=[[0,0],[10,0],[20,5]]
 assert.deepEqual(maniobra(p),p)
})

test('la CP 4810 queda cerrada a Jaume I y a la calle del norte',()=>{
 for(const [a,b] of [[[-415.5,1190],[-424,1190]],[[-415.5,1240],[-424,1240]],[[-435,1162],[-435,1169]]])
   assert.equal(recta(a,b,.3),false,String(a))
})

test('la entrada de la CP 4812 y el camino del camping quedan libres',()=>{
 assert.ok(recta([-698,1289.5],[-698.4,1286.2],.9))
 assert.ok(recta([-1396,1420],[-1403,1441],.8))
})

test('el Lidl abre en la esquina sureste y se llega a su puerta',()=>{
 const p=[-770.51,-738.04]
 assert.ok(JSON.stringify(locales).includes(p.join()))
 assert.ok(game.safe(p,.3))
})

test('el asfalto no cambia de ancho al cruzar de D5 a D2',()=>{
 for(const id of [586081278,24844159]){
   const [a,b]=['d5','d2'].map(l=>street.viario[l].runs.get(id))
   for(const k of [-1,1])assert.ok(Math.abs(edge(a,a.length,k)-edge(b,0,k))<.1,id+'/'+k)
 }
 const r=street.viario.d2.runs.get(586081278)
 assert.ok(outer(r,15,1)-edge(r,15,1)>1)
})

test('la franja amarilla de la CP 6145 no se repite en su cuerpo volado',()=>{
 const con=alzadosCCasco.filter(r=>r[4]?.patches?.some(p=>p[4]==='#e6c22e'))
 assert.ok(con.length>5)
 assert.ok(con.every(r=>r[0]!==21964))
})
