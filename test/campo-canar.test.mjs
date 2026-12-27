import test from 'node:test'
import assert from 'node:assert/strict'
import {canar,enCanar,manchas} from '../src/campo/canar.js'
import {cana} from '../src/flora/cana.js'
import {silhouettes} from '../src/forest.js'

const casillas=[-2,-1,0].flatMap(i=>[20,21,22,23].map(j=>[i*180,j*180]))
test('las cañas van dentro de su mancha y cada casilla lleva solo las suyas',()=>{
 let n=0,eco=0
 for(const [x,z] of casillas){
   const a=canar(x,z),b=canar(x,z,true)
   for(const q of a?.plantas??[]){
     assert.ok(q.x>=x&&q.x<x+180&&q.z>=z&&q.z<z+180&&enCanar(q.x,q.z),`${q.x}, ${q.z}`)
     assert.ok(q.h>2&&q.h<4.3)
   }
   n+=a?.plantas.length??0;eco+=b?.plantas.length??0
   assert.ok((a?.plantas.length??0)<2000)
 }
 assert.ok(n>3000&&n<9000,n);assert.ok(eco<n*.6)
 assert.equal(canar(1800,1800),null);assert.equal(manchas.length,6)
})
test('la mata mide un metro de alto y pesa poco',()=>{
 const g=cana(),p=g.attributes.position
 g.computeBoundingBox()
 assert.ok(p.count/3<=16&&g.boundingBox.max.y>.85&&g.boundingBox.max.y<1.15&&g.boundingBox.min.y> -.1)
})
test('de lejos son dos planos cruzados con el dibujo entero',()=>{
 const g=silhouettes('cana'),uv=[...g.attributes.uv.array]
 assert.equal(g.attributes.position.count,12)
 assert.ok(g.attributes.position.array.every(Number.isFinite)&&Math.min(...uv)===0&&Math.max(...uv)===1)
})
