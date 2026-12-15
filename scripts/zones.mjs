import {mkdir,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {indexBlocks,SIZE} from '../src/stream.js'
import {elevation,lineX} from '../src/geo.js'
import {recipe,details} from '../src/blocks.js'
import {cityBlocks} from '../src/cityBlocks.js'
export async function bake(map){
 await mkdir('web/zones',{recursive:true})
 const height=elevation(map),edge=z=>lineX(map.shore,z)
 const {fronts,buildings}=cityBlocks(map),{cells}=indexBlocks(buildings),manifest={}
 for(const [id,group] of cells){
   const [x,z]=id.split(',').map(Number)
   const data=details(recipe(group,x*SIZE,z*SIZE,height,edge,fronts))
   if(!data.length)continue
   const bytes=gzipSync(new Uint8Array(data.buffer),{level:9})
   const hash=createHash('sha256').update(bytes).digest('hex')
   await writeFile('web/zones/'+hash+'.gz',bytes)
   manifest[id]=hash
 }
 return manifest
}
