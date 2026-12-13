import {read,VK_FORMAT_BC1_RGB_UNORM_BLOCK} from 'three/addons/libs/ktx-parse.module.js'
import {CompressedTexture,RGB_S3TC_DXT1_Format,RepeatWrapping,LinearMipmapLinearFilter} from 'three'
export function compressedGrain(bytes){
 const file=read(bytes)
 if(file.vkFormat!==VK_FORMAT_BC1_RGB_UNORM_BLOCK||file.levels.length!==10||file.pixelWidth!==512||file.pixelHeight!==512)throw Error('KTX2 incompatible')
 const levels=file.levels.map(({levelData:data},i)=>{
   const width=512>>i
   if(data.length!==Math.ceil(width/4)**2*8)throw Error('Mip incompleto')
   return {data,width,height:width}
 })
 const map=new CompressedTexture(levels,512,512,RGB_S3TC_DXT1_Format)
 map.minFilter=LinearMipmapLinearFilter
 map.wrapS=map.wrapT=RepeatWrapping
 map.anisotropy=4;map.needsUpdate=true
 return map
}
export async function surfaceMap(gl,readBytes){
 if(!gl.getExtension('WEBGL_compressed_texture_s3tc'))return null
 try{return compressedGrain(await readBytes())}catch{return null}
}
