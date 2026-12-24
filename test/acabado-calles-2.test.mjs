import test from 'node:test'
import assert from 'node:assert/strict'
import {calles} from '../src/acabado/calles/indice.js'
import {enTramo} from '../src/acabado/suelo/plano.js'
import {templo} from '../src/acabado/calles/esglesia/temple.js'
import {edifici} from '../src/acabado/calles/ajuntament/edifici.js'
import {lateral,avenida} from '../src/acabado/calles/castello-sud/farolas.js'
import {sitios} from '../src/acabado/calles/sant-antoni/aplique.js'

const calle=id=>calles.find(c=>c.id===id)
const acabar=g=>{let r;do r=g.next();while(!r.done);return r.value}

test('Sant Antoni, la iglesia y el Ajuntament están dadas de alta y sus caras existen',()=>{
 for(const id of ['sant-antoni','esglesia','ajuntament'])assert.ok(calle(id),id)
 assert.ok(Object.keys(calle('sant-antoni').fachadas.caras).length>200)
})
test('el templo mide lo que debe y la versión del móvil pesa menos',()=>{
 const [fino,ligero]=[false,true].map(small=>{
   const o=acabar(templo(small)),g=o.malla({},'x').geometry
   assert.ok(g.attributes.position.array.every(Number.isFinite))
   g.computeBoundingBox();return {n:(g.index?.count??g.attributes.position.count)/3,caja:g.boundingBox}
 })
 assert.ok(ligero.n<fino.n*.7&&fino.n<20000,fino.n+' '+ligero.n)
 const alto=fino.caja.max.y-fino.caja.min.y;assert.ok(alto>18&&alto<32,'alto '+alto)
})
// Una sola normal a cero ennegrece en el móvil las fachadas de toda la calle.
test('ninguna cara de la iglesia ni del Ajuntament se queda sin normal',()=>{
 for(const small of [true,false])for(const o of [acabar(templo(small)),acabar(edifici(()=>23,small))]){
   const n=o.malla({},'x').geometry.attributes.normal
   for(let i=0;i<n.count;i++)assert.ok(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))>.5,'vértice '+i)
 }
})
test('las farolas nuevas caen dentro de su calle y las luces las siguen',()=>{
 for(const [id,puntos] of [['castello-sud',[...lateral,...avenida]],['sant-antoni',sitios]]){
   const c=calle(id)
   for(const p of puntos)assert.ok(enTramo(c,p),id+' '+p)
   for(const l of c.luces())assert.ok(puntos.some(p=>Math.hypot(p[0]-l[0],p[1]-l[2])<1.6),id)
 }
})
