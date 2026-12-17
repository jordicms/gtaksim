import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {writeFile,mkdir} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {bench,bin} from '../../src/graphics/assets/furniture.js'
import {palm} from '../../src/graphics/vegetation/palm.js'

// Binary mode of Three's exporter needs only this async FileReader operation.
globalThis.FileReader=class {
 async readAsArrayBuffer(blob){
   this.result=await blob.arrayBuffer()
   this.onloadend()
 }
}
const folder='assets/graphics/models'
await mkdir(folder,{recursive:true})
for(const factory of [bench,bin,palm]){
 const model=factory()
 let triangles=0
 model.traverse(m=>{if(m.isMesh)triangles+=m.geometry.index.count/3})
 const glb=Buffer.from(await new GLTFExporter().parseAsync(model,{binary:true,trs:true}))
 await writeFile(folder+'/'+factory.name+'.glb',glb)
 console.log(factory.name,{triangles,bytes:glb.length,gzip:gzipSync(glb,{level:9}).length})
}
