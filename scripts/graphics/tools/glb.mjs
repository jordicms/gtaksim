import {MeshoptEncoder} from './meshopt.mjs'

const ext='EXT_meshopt_compression'
const align=n=>Math.ceil(n/4)*4
function chunk(type,bytes,pad=0){
 const out=Buffer.alloc(8+align(bytes.length),pad)
 out.writeUInt32LE(out.length-8);out.writeUInt32LE(type,4)
 out.set(bytes,8)
 return out
}
function binary(json,buffer){
 const meta=chunk(0x4e4f534a,Buffer.from(JSON.stringify(json)),32)
 const data=chunk(0x004e4942,buffer)
 const header=Buffer.alloc(12)
 header.writeUInt32LE(0x46546c67);header.writeUInt32LE(2,4)
 header.writeUInt32LE(12+meta.length+data.length,8)
 return Buffer.concat([header,meta,data])
}

// Only for the inspected untextured, rigid v2 set. Keep a standard glTF
// fallback material, the hub nodes and two normalized vertex data streams.
export function encode(key,parts,compressed=true){
 const required=['KHR_mesh_quantization']
 if(compressed)required.push(ext)
 const used=[...required]
 const json={asset:{version:'2.0',generator:'Brisa · Benicàssim v2'},scene:0,scenes:[{nodes:[0]}],
   nodes:[{name:key,children:[]}],materials:[],meshes:[],accessors:[],bufferViews:[],buffers:[],
   extensionsUsed:used,extensionsRequired:required}
 const chunks=[]
 let offset=0,fallback=0
 function stream(array,stride,mode='ATTRIBUTES'){
   const raw=new Uint8Array(array.buffer,array.byteOffset,array.byteLength)
   const count=raw.byteLength/stride
   const payload=compressed?MeshoptEncoder.encodeGltfBuffer(raw,count,stride,mode):raw
   const desc={buffer:compressed?1:0,byteOffset:compressed?fallback:offset,byteLength:raw.length,
     target:mode==='TRIANGLES'?34963:34962}
   if(mode==='ATTRIBUTES')desc.byteStride=stride
   if(compressed)desc.extensions={[ext]:{buffer:0,byteOffset:offset,byteLength:payload.length,byteStride:stride,count,mode}}
   const padded=Buffer.alloc(align(payload.length))
   padded.set(payload)
   chunks.push(padded)
   offset+=padded.byteLength;fallback+=align(raw.length)
   return json.bufferViews.push(desc)-1
 }
 function accessor(bufferView,componentType,count,type,extra={}){
   return json.accessors.push({bufferView,componentType,count,type,...extra})-1
 }
 const materials=new Map()
 for(const part of parts){
   const {count,origin,scale,material}=part
   const p=stream(part.position,8),n=stream(part.normal,4),s=stream(part.surface,8)
   const i=stream(part.index,2,'TRIANGLES')
   const attrs={
     POSITION:accessor(p,5122,count,'VEC3',{normalized:true,min:part.min,max:part.max}),
     NORMAL:accessor(n,5120,count,'VEC3',{normalized:true}),
     COLOR_0:accessor(s,5121,count,'VEC3',{normalized:true}),
     _BRISA:accessor(s,5121,count,'VEC4',{normalized:true,byteOffset:4})
   }
   if(material.extensions&&!used.includes('KHR_materials_clearcoat'))used.push('KHR_materials_clearcoat')
   const m=JSON.stringify(material)
   if(!materials.has(m))materials.set(m,json.materials.push(material)-1)
   const mesh=json.meshes.push({primitives:[{attributes:attrs,indices:accessor(i,5123,part.index.length,'SCALAR'),
     material:materials.get(m)}]})-1
   const node=json.nodes.push({name:part.name,mesh,translation:origin,scale:[scale,scale,scale]})-1
   json.nodes[0].children.push(node)
 }
 json.buffers.push({byteLength:offset})
 if(compressed)json.buffers.push({byteLength:fallback,extensions:{[ext]:{fallback:true}}})
 return binary(json,Buffer.concat(chunks))
}
