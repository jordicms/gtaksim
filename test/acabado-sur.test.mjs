import test from 'node:test'
import {strict as assert} from 'node:assert'
import data from '../data/benicassim.json' with {type:'json'}
import plots from '../data/plots.json' with {type:'json'}
import {survey,returns} from '../src/survey.js'
import {collides} from '../src/geo.js'
import {openCourt} from '../src/civic.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {surveyedFaces,matches} from '../src/parcelasA/alzados.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {alzadosAcabadoSur,casasVistas} from '../src/acabado/sur.js'

const {buildings,fronts}=cityBlocks(data)

test('acabado sur · Ferrandis 52 es un solar y las casas de al lado siguen',()=>{
 const dentro=buildings.filter(b=>b.p.every(([x,z])=>collides(plots[5277],x,z,0)))
 assert.equal(dentro.length,5)
 for(const b of dentro)assert.ok(openCourt(b),b.p[0].join())
 for(const i of [18574,18576,18582,18583])assert.ok(!openCourt(buildings[i]),String(i))
})
test('acabado sur · las casas de la ortofoto tienen fachada, choque y su parcela',()=>{
 const obstacles=lotPlan(data).obstacles
 for(const c of casasVistas){
   const b=buildings.find(q=>q.p===c.p),faces=fronts.elevations.get(b)
   assert.ok(b&&obstacles.some(o=>o.p===c.p),String(c.plot))
   assert.ok(c.p.every(([x,z])=>collides(plots[c.plot],x,z,0)),String(c.plot))
   assert.equal(Object.keys(faces).length,c.p.length)
   assert.ok(Object.values(faces).filter(f=>f.ground?.length||f.loggias?.length).length>=2,String(c.plot))
   assert.ok(!data.buildings.some(q=>q.p.some(([x,z])=>collides(c.p,x,z,0))),String(c.plot))
 }
})
test('acabado sur · cada pared vestida es de su edificio y de nadie más',()=>{
 const mias=new Set(alzadosAcabadoSur),otras=new Set(surveyedFaces.filter(r=>!mias.has(r)).map(r=>r[0]))
 for(const [bu,i,key,source,spec]of alzadosAcabadoSur){
   assert.ok(matches(buildings[bu],i,key,spec)&&source,bu+'/'+i)
   assert.ok(!otras.has(bu),String(bu))
   assert.ok(!fronts.get(buildings[bu])?.[i]?.stores,bu+'/'+i)
 }
})
test('acabado sur · los setos de los lados no entran en las casas',()=>{
 const {pos}=survey(data),cerca=data.buildings.filter(b=>Math.abs(b.p[0][0]+140)<90&&b.p[0][1]>680&&b.p[0][1]<1080&&!openCourt(b))
 for(const [z,k,l=8.14]of returns)for(let d=7.4;d<7.34+l;d+=.4)
   assert.ok(!cerca.some(b=>collides(b.p,...pos(z,k*d),0)),z+' '+d.toFixed(1))
})
