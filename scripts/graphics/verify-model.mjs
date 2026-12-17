import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {fixture} from './fixture.mjs'

// The exercise scene, textures and inspection code are never in the release.
export async function verifyModelMaps(page,offline){
 const result=await build({stdin:{contents:`
   import {decodeModel,disposeModel} from './src/graphics/assets/models.js'
   window.verifyModel=async({raw,path,offline})=>{
     const model=await decodeModel({bytes:new Uint8Array(raw).buffer,path,offline})
     const meshes=[]
     model.scene.traverse(o=>{if(o.isMesh)meshes.push(o)})
     const m=meshes[0].material
     const maps=[m.map,m.normalMap,m.metalnessMap,m.roughnessMap,m.aoMap]
     const result={
       maps:maps.map(v=>[v.image.width,v.image.height,v.colorSpace]),
       pbr:m.isMeshStandardMaterial&&m.roughness===.48&&m.metalness===.31,
       alpha:meshes[1].material.transparent&&meshes[1].material.opacity===.4,
       attributes:Object.keys(meshes[0].geometry.attributes),
       meshes:meshes.length,bones:meshes[0].skeleton.bones.length,
       clips:model.animations.length,morphs:meshes[0].morphTargetInfluences.length,
       pivot:model.scene.getObjectByName('Pivote').position.toArray()
     }
     disposeModel(model)
     return result
   }`,resolveDir:process.cwd()},bundle:true,write:false,minify:true,target:'es2022'})
 await page.addScriptTag({content:result.outputFiles[0].text})
 const texture=await page.evaluate(()=>{
   const c=document.createElement('canvas')
   c.width=c.height=2
   const ctx=c.getContext('2d')
   ctx.fillStyle='#809fff';ctx.fillRect(0,0,2,2)
   return c.toDataURL()
 })
 const {bytes,binary}=fixture({texture,external:!offline})
 const path=offline?'':new URL('./test-model/',page.url()).href
 if(!offline)await page.route(path+'geometria.bin',route=>route.fulfill({
   contentType:'application/octet-stream',body:Buffer.from(binary)
 }),{times:1})
 const actual=await page.evaluate(args=>window.verifyModel(args),{raw:[...new Uint8Array(bytes)],path,offline})
 assert.deepEqual(actual.maps,[[2,2,'srgb'],...Array(4).fill([2,2,''])])
 for(const name of ['position','normal','tangent','uv','skinIndex','skinWeight'])assert.ok(actual.attributes.includes(name))
 assert.deepEqual(actual.pivot,[1,2,-3])
 assert.ok(actual.pbr&&actual.alpha)
 assert.deepEqual([actual.meshes,actual.bones,actual.clips,actual.morphs],[2,2,1,1])
}
