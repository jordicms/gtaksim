import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Raycaster,Mesh,MeshBasicMaterial,Vector3,DoubleSide} from 'three'
import {alzado} from '../src/acabado/fachada/alzado.js'
import {axes} from '../src/parcelasA/relieve.js'
import {escalones} from '../src/parcelasA/escalones.js'

const [indice,lado,,fuente,spec]=escalones.find(e=>e[3]==='1ca')
const block={...JSON.parse(readFileSync(new URL('../data/benicassim.json',import.meta.url))).buildings[indice],base:20}
const vida={cables:.43,contador:.405,buzon:.36,macetas:true,clima:[.235,1],antena:.8,encendidas:[2]}
const casa=alzado(block,lado,spec,vida),{punto,mitad,height}=casa.marco

test('La muestra sale del registro medido y conserva sus huecos y balcones',()=>{
 assert.equal(fuente,'1ca')
 assert.equal(casa.huecos.length,spec.ground.length+spec.upper.length*(axes(block,lado).levels-1))
 assert.equal(casa.balcones.length,spec.rails.length*(axes(block,lado).levels-1))
})
test('Los huecos son huecos: el muro se abre en cada uno y es macizo entre ellos',()=>{
 const muro=new Mesh(casa.geometrias.revoco,new MeshBasicMaterial({side:DoubleSide}))
 const toca=(u,y)=>{
   const a=new Vector3(...punto(u,y,1)),b=new Vector3(...punto(u,y,-1))
   return new Raycaster(a,b.sub(a).normalize(),0,2).intersectObject(muro).length
 }
 for(const h of casa.huecos)for(const [i,j] of [[.05,.05],[.5,.5],[.95,.95]])assert.equal(toca(h.l+h.w*i,h.b+h.h*j),0,h.name)
 for(const y of [1,4.6,8])assert.ok(toca(mitad-.2,y)>0)
})
test('La geometría es válida, cabe en su parcela y no se dispara',()=>{
 let total=0
 const o=new Vector3(...punto(0,0,0)),u=new Vector3(...punto(1,0,0)).sub(o),p=new Vector3()
 for(const [nombre,g] of Object.entries(casa.geometrias)){
   total+=g.attributes.position.count/3
   for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite),nombre)
   for(let i=0;i<g.attributes.position.count;i++){
     p.fromBufferAttribute(g.attributes.position,i).sub(o)
     assert.ok(Math.abs(p.dot(u))<mitad+.12&&p.y<height+2.4,nombre)
   }
 }
 assert.ok(total<20000,'triángulos: '+total)
})
