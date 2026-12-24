import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {lawn,shoreWall} from '../src/villas.js'
import {fajas,firme,fondos} from '../src/acabado/calles/maritim/firme.js'
import {calles} from '../src/acabado/calles/indice.js'

const map=JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url))),pueblo=survey(map),plan=pueblo.villas
const saca=g=>{let r;while(!(r=g.next()).done);return r.value}
const tramos=calles.filter(c=>c.id.startsWith('maritim-')&&/Artola|Coloma/.test(c.nombre)).map(c=>c.marco).sort((a,b)=>a.z0-b.z0)

test('los tramos del paseo se siguen sin hueco ni repetición',()=>{
 assert.ok(tramos.length>=2)
 for(let i=1;i<tramos.length;i++)assert.equal(tramos[i].z0,tramos[i-1].z1)
})

test('el pavimento sigue la cota que se pisa y no pasa del murete',()=>{
 const g=saca(firme({plan,height:pueblo.height,small:false},[-460,-430],0)),p=g.attributes.position,n=g.attributes.normal
 let arriba=0
 for(let i=0;i<p.count;i++){
   const [x,y,z]=[p.getX(i),p.getY(i),p.getZ(i)],d=x-plan.road(z)
   assert.ok(d<=shoreWall(z)+.05,`se sale del murete en ${z}`)
   assert.ok(Math.abs(y-pueblo.height(x,z))<.12,`despegado del suelo en ${x},${z}`)
   if(n.getY(i)>.9)arriba++
 }
 assert.equal(arriba,p.count,'todas las normales miran arriba')
 g.dispose()
})

test('la losa llega al pie de las tapias medidas y no se mete en las calles',()=>{
 const f=saca(fondos({plan},-560,-480))
 for(const z of [-550,-540,-510,-490])assert.ok(f(z)>6&&f(z)<7.5,`${z}: ${f(z)}`)
 const g=saca(fondos({plan},-1000,-980))
 assert.ok(Math.abs(g(-990)-5.27)<.01,'en la bocacalle se queda en el borde del paseo')
})

test('las fajas no se pisan y las de un paso caen fuera del césped',()=>{
 const l=fajas(plan.points,-718,-430,0)
 assert.ok(l.length>3)
 for(let i=1;i<l.length;i++)assert.ok(l[i]-l[i-1]>2.4)
 // Sin fajas intermedias, cada una acompaña al final de un césped.
 for(const z of l)assert.ok([-1.5,-1,-.5,.5,1,1.5].some(k=>lawn(z+k)!==lawn(z)),`faja suelta en ${z}`)
})
