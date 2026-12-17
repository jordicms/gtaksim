import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {neutralSurfaces} from '../src/surfaceMaps.js'
import {materials} from '../src/surfaceTypes.js'
import {relief} from '../src/relief.js'
import {facadeControl,finish,surfaces,surfaceLibrary} from '../src/graphics/materials/surfaces.js'
import {derived,extend,inject} from '../src/graphics/materials/shader.js'

test('Las seis fotografías conservan anchos en metros y todas las superficies tienen respuesta física',()=>{
 assert.equal(Object.keys(surfaces).length,16)
 for(const f of Object.values(surfaces)){
   if(f.layer!=null)assert.equal(f.width,materials[f.layer][3])
   assert.ok(f.near<f.far&&f.width>0&&f.metalness>=0&&f.roughness<=1)
 }
 assert.throws(()=>finish('wood',{width:0}))
 assert.throws(()=>finish('metal',{roughness:1.04}))
 assert.throws(()=>finish('otro'))
})

test('Un acabado se comparte por receta y se libera sin destruir el atlas original',()=>{
 const maps=neutralSurfaces(),control=facadeControl(maps)
 const lib=surfaceLibrary(control.maps)
 const m=lib.material('wood')
 assert.equal(lib.material('wood'),m)
 assert.notEqual(lib.material('wood',{dirt:.33}),m)
 for(const id of Object.keys(surfaces)){
   const mat=lib.material(id)
   const shader={...T.ShaderLib.standard,uniforms:{}}
   mat.onBeforeCompile(shader)
   assert.ok(shader.uniforms.facadeMaps||shader.uniforms.brisaPattern)
 }
 assert.equal(lib.size,17)
 let released=0
 maps.value.addEventListener('dispose',()=>assert.fail())
 m.addEventListener('dispose',()=>released++)
 lib.dispose();assert.equal(released,1)
})

test('La modificación fotográfica respeta la máscara de letras y cristal y el cambio tardío del atlas',()=>{
 const original=neutralSurfaces(),control=facadeControl(original)
 const shader={...T.ShaderLib.standard,uniforms:{}}
 relief(shader,control.maps,'wall','0.','(1.-glazed)*(1.-lettering)*.36')
 assert.match(shader.fragmentShader,/brisaDetail && strength>0\./)
 assert.ok(shader.fragmentShader.includes('(1.-glazed)*(1.-lettering)*.36'))
 control.change('plaster',{width:1.52,normal:.9,dirt:.2})
 assert.equal(shader.uniforms.brisaPhoto.value[0].x,1.52)
 assert.equal(shader.uniforms.brisaAge.value[0].y,.2)
 assert.equal(shader.uniforms.brisaDetail.value,false)
 original.value=neutralSurfaces().value
 assert.equal(shader.uniforms.facadeMaps.value,original.value)
})

test('Los parches de shader se componen con clave propia sin alterar el original',()=>{
 const m=new T.MeshStandardMaterial(),order=[]
 m.onBeforeCompile=()=>order.push('base')
 const next=extend(derived(m),'otra',()=>order.push('extra'))
 next.onBeforeCompile({})
 assert.deepEqual(order,['base','extra'])
 assert.notEqual(next.customProgramCacheKey(),m.customProgramCacheKey())
 assert.throws(()=>inject('abc','zz','x'))
})
