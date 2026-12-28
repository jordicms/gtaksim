import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {lawn,shoreWall} from '../src/villas.js'
import {PASOS,VERDES,fachadaEn,fajas,firme,fondos} from '../src/acabado/calles/maritim/firme.js'
import {NOMBRES} from '../src/acabado/calles/maritim/rotulos.js'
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
 // El jardín público 1529 tiene murete y puerta abierta: la losa llega a él.
 const j=saca(fondos({plan},-1000,-980))
 assert.ok(j(-990)>6&&j(-990)<9,`jardín: ${j(-990)}`)
 const g=saca(fondos({plan},-1060,-1040))
 assert.ok(Math.abs(g(-1051)-5.27)<.01,'en la bocacalle de Bisbe Serra se queda en el borde del paseo')
})

test('las fajas no se pisan y las de un paso caen fuera del césped',()=>{
 const l=fajas(plan.points,-718,-430,0)
 assert.ok(l.length>3)
 for(let i=1;i<l.length;i++)assert.ok(l[i]-l[i-1]>2.4)
 // Sin fajas intermedias, cada una acompaña al final de un césped.
 for(const z of l)assert.ok([-1.5,-1,-.5,.5,1,1.5].some(k=>lawn(z+k)!==lawn(z)),`faja suelta en ${z}`)
})

test('los jardines salen del suelo que se pisa y no entran en las casas',()=>{
 const casas=map.buildings.map(b=>b.p),q=[]
 const g=saca(firme({plan,height:pueblo.height,small:false,edificios:map.buildings},[-1530,-1440],0)),p=g.attributes.position,d=g.attributes.dato??Object.values(g.attributes).find(a=>a.itemSize===2&&[...a.array].includes(99))
 for(let i=0;i<p.count;i++)if(d.getY(i)>98)q.push([p.getX(i),p.getY(i),p.getZ(i),d.getX(i)])
 assert.ok(q.some(v=>v[3]===3)&&q.some(v=>v[3]===8),'césped y camino de laja')
 for(const [x,y,z] of q){
   assert.ok(Math.abs(y-pueblo.height(x,z)-.045)<.01,`despegado en ${x},${z}`)
   assert.ok(VERDES.some(([a,b])=>z>=a-.01&&z<=b+.01))
 }
 // Cuatro vértices por paño: se mira su centro.
 for(let i=0;i<q.length;i+=4)if(q[i][3]===3){const [x,z]=[0,2].map(k=>q.slice(i,i+4).reduce((s,v)=>s+v[k]/4,0)),f=fachadaEn(casas,z,plan.road(z)-4);if(f!==undefined&&plan.road(z)-f<30)assert.ok(x>f-.8,`dentro de la casa en ${x},${z}`)}
 g.dispose()
})

test('cada nombre de villa cae sobre una fachada medida',()=>{
 for(const [texto,a,b] of NOMBRES)assert.ok(map.buildings.some(({p})=>[a,b].every(q=>p.some(c=>Math.hypot(c[0]-q[0],c[1]-q[1])<.25))),texto)
})

test('los pasos a pie llevan la losa del paseo hasta cuarenta metros adentro',()=>{
 const mios=plan.paths.filter(p=>PASOS.includes(p.id))
 assert.equal(mios.length,PASOS.length)
 const g=saca(firme({plan,height:pueblo.height,small:false},[-560,-540],0)),p=g.attributes.position,ix=g.index
 let hondo=0
 for(let i=0;i<p.count;i++)hondo=Math.max(hondo,plan.road(p.getZ(i))-p.getX(i))
 assert.ok(hondo>40&&hondo<56,`${hondo}`)
 // Todos los triángulos miran arriba: si no, el suelo no se ve.
 for(let i=0;i<ix.count;i+=3){
   const [a,b,c]=[0,1,2].map(k=>[p.getX(ix.getX(i+k)),p.getZ(ix.getX(i+k))])
   assert.ok((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<1e-4,`del revés en ${a}`)
 }
 g.dispose()
})
