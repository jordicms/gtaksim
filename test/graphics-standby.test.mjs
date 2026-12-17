import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {releaseAtlases,releaseShadow} from '../src/graphics/lab/standby.js'

test('El reposo del laboratorio conserva el lienzo y libera solo atlas grandes una vez',()=>{
 const scene=new T.Scene()
 const large=new T.CanvasTexture({width:1024,height:2048})
 const small=new T.CanvasTexture({width:512,height:512})
 const target=new T.WebGLRenderTarget(2048,2048)
 const image=large.image
 const disposed=[]
 for(const value of [large,small,target.texture])value.addEventListener('dispose',()=>disposed.push(value))
 function put(...maps){
   const materials=maps.map(map=>new T.MeshStandardMaterial({map}))
   scene.add(new T.Mesh(new T.BoxGeometry(),maps.length===1?materials[0]:materials))
 }
 put(large);put(small,large,target.texture)
 const roofs=new T.CanvasTexture({width:2048,height:2048})
 const properties=new Map([[scene.children[0].material,{uniforms:{
   roofs:{value:roofs},wall:{value:large},grain:{value:small},weight:{value:1}
 }}]])
 assert.equal(releaseAtlases(scene,{properties}),2)
 assert.deepEqual(disposed,[large])
 assert.equal(large.image,image)
 assert.equal(scene.children.length,2)
 let n=0
 const sun=new T.DirectionalLight()
 sun.shadow.map={dispose:()=>n++}
 releaseShadow(sun);releaseShadow(sun)
 assert.equal(n,1)
 assert.equal(sun.shadow.map,null)
 assert.equal(sun.shadow.needsUpdate,true)
})
