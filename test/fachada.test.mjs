import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Mesh,MeshBasicMaterial,Vector3,DoubleSide} from 'three'
import data from '../data/benicassim.json' with {type:'json'}
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {recipe} from '../src/blocks.js'
import {inspection} from '../scripts/parcelas-a/fincas.mjs'
import {alzado} from '../src/acabado/fachada/alzado.js'
import {fachadasDe,calle} from '../src/acabado/fachada/tramo.js'

const map={...data,street:survey(data)},{height,buildings,fronts}=inspection(simulation(map),map)
const cerca=buildings.filter(b=>b?.p?.some(([x,z])=>Math.abs(x-calle.x)<30&&z>calle.z0-10&&z<calle.z1+10))
const casas=fachadasDe(recipe(cerca,0,0,height,()=>40,fronts).group).map(f=>({...f,cerca:alzado(f.block,f.i,f.spec),lejos:alzado(f.block,f.i,f.spec,{},false)}))

test('El tramo reúne las dos aceras y cada casa conserva lo medido',()=>{
 assert.ok(casas.length>=28,'casas: '+casas.length)
 for(const {spec,cerca:c} of casas){
   const n=c.marco.height/c.marco.level|0
   assert.ok(c.huecos.length>=(spec.ground?.length??0),spec.source)
   assert.equal(c.balcones.length>0,!!spec.rails?.length,spec.source)
   assert.equal(c.miradores.length>0,!!spec.boxes?.length,spec.source)
   assert.ok(n>=1)
 }
})
test('Los huecos se abren en el muro y los bajos comerciales no se tocan',()=>{
 for(const {spec,cerca:c} of casas){
   const muros=['revoco','ladrillo'].filter(k=>c.geometrias[k]).map(k=>new Mesh(c.geometrias[k],new MeshBasicMaterial({side:DoubleSide})))
   const {punto,mitad,level,tienda}=c.marco
   for(const h of c.huecos){
     // Un mirador o el peto de un balcón sí pueden pasar por delante.
     const u=h.l+h.w/2,y=h.b+h.h*.8,a=new Vector3(...punto(u,y,.02)),b=new Vector3(...punto(u,y,-1))
     assert.equal(new Raycaster(a,b.sub(a).normalize(),0,.9).intersectObjects(muros).length,0,spec.source+' '+h.name)
   }
   if(!tienda)continue
   const o=punto(0,0,0)[1],p=c.geometrias.revoco?.attributes.position??c.geometrias.ladrillo.attributes.position
   for(let i=0;i<p.count;i++)assert.ok(p.getY(i)-o>level-.35,spec.source)
   assert.ok(mitad>1)
 }
})
test('La geometría es válida, cabe en su parcela y la versión ligera lo es',()=>{
 let total=0,ligera=0
 const p=new Vector3()
 for(const {spec,cerca:c,lejos} of casas)for(const g of [c,lejos]){
   const {punto,mitad,height}=g.marco,o=new Vector3(...punto(0,0,0)),u=new Vector3(...punto(1,0,0)).sub(o)
   if(g===c)total+=g.triangulos;else ligera+=g.triangulos
   for(const [nombre,q] of Object.entries(g.geometrias)){
     for(const a of Object.values(q.attributes))assert.ok(a.array.every(Number.isFinite),nombre)
     const {position:v}=q.attributes
     for(let i=0;i<v.count;i++){
       p.fromBufferAttribute(v,i).sub(o)
       assert.ok(Math.abs(p.dot(u))<mitad+.2&&p.y<height+.6,spec.source+' '+nombre)
     }
   }
 }
 assert.ok(total<175000&&ligera<total*.3,`triángulos ${total} y ${ligera}`)
})
