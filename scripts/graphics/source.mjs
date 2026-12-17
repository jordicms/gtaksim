import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {unzipSync} from 'three/addons/libs/fflate.module.js'
import {collection,styles} from '../../src/graphics/assets/collection.js'

export const sha256=bytes=>createHash('sha256').update(bytes).digest('hex')
export function glbJSON(bytes){
 const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
 const read=i=>data.getUint32(i,true)
 if(read(0)!==0x46546c67||read(4)!==2||read(8)!==bytes.byteLength||read(16)!==0x4e4f534a)throw Error('GLB 2.0 no válido')
 const json=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+read(12))))
 if(json.buffers?.some(b=>b.uri)||json.images?.some(b=>b.uri))throw Error('El lote debe ser autocontenido')
 return json
}

// Select by exact key. No filesystem extraction, Blender macros or Python
// generators are needed to audit or reproduce the game-ready derivatives.
export async function archive(path=process.env.BRISA_ASSETS){
 if(!path)throw Error('Indica la ruta de Benicassim_assets_3D_v2.zip o BRISA_ASSETS')
 const bytes=await readFile(path)
 const expected=new Set(Object.keys(styles).flatMap(style=>Object.keys(collection).map(k=>'glb/'+style+'/'+k+'.glb')))
 let total=0
 const files=unzipSync(bytes,{filter:entry=>{
   if(!expected.delete(entry.name))return false
   total+=entry.originalSize
   if(entry.originalSize>4*1024**2||total>64*1024**2)throw Error('Tamaño inesperado en el lote v2')
   return true
 }})
 if(expected.size)throw Error('Falta '+[...expected][0])
 const models=[]
 for(const key of Object.keys(collection))for(const style of Object.keys(styles)){
   const raw=files['glb/'+style+'/'+key+'.glb']
   models.push({key,style,raw,json:glbJSON(raw),hash:sha256(raw)})
 }
 return {sha256:sha256(bytes),bytes:bytes.length,models}
}
