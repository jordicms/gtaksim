import {readFileSync} from 'node:fs'
import {writeFile} from 'node:fs/promises'
import {cpus,loadavg} from 'node:os'
import {createRequire} from 'node:module'
import {dirname} from 'node:path'
import {compileFunction} from 'node:vm'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {REVISION} from 'three'

import {glbJSON,sha256} from '../source.mjs'
import {compressedGrain} from '../../../src/texture.js'
import {distribution} from '../../../src/graphics/diagnostics/metrics.js'

const require=createRequire(import.meta.url)
const pathOf=name=>require.resolve('three/addons/libs/'+name)
const bytes=name=>readFileSync(pathOf(name))
// The unmodified Three Draco bindings use CommonJS globals even inside an
// ESM package. Only load these two pinned dependencies, never an asset.
function draco(name){
 const path=pathOf('draco/gltf/draco_'+name+'.js')
 const wrap=compileFunction(readFileSync(path,'utf8'),['require','module','exports','__filename','__dirname'],{filename:path})
 const module={exports:{}}
 wrap(require,module,module.exports,path,dirname(path))
 return module.exports
}
const E=draco('encoder')()
const D=await draco('wasm_wrapper')({wasmBinary:bytes('draco/gltf/draco_decoder.wasm')})
await MeshoptDecoder.ready

// Benchmark binary payloads of exactly the same primitives. Exclude JSON
// in both cases. Unpack only padding and interleaving, without quantizing
// positions, channels or normals again.
function unpack(streams){
 const [p,n,s,i]=streams
 function pack(bytes,Type,stride,width,start=0){
   const src=new Type(bytes.buffer,bytes.byteOffset,bytes.byteLength/Type.BYTES_PER_ELEMENT)
   const result=new Type(src.length/stride*width)
   for(let j=0;j<result.length;j++){
     result[j]=src[Math.floor(j/width)*stride+start+j%width]
   }
   return result
 }
 return [pack(p,Int16Array,4,3),pack(n,Int8Array,4,3),pack(s,Uint8Array,8,3),
   pack(s,Uint8Array,8,4,4),pack(i,Uint16Array,1,1)]
}
function meshopt(views,payload){
 return views.map(view=>{
   const e=view.extensions.EXT_meshopt_compression
   const dest=new Uint8Array(view.byteLength)
   const input=payload.subarray(e.byteOffset,e.byteOffset+e.byteLength)
   MeshoptDecoder.decodeGltfBuffer(dest,e.count,e.byteStride,input,e.mode,e.filter)
   return dest
 })
}
function encodeDraco([positions,normals,colors,params,indices]){
 const count=positions.length/3,mesh=new E.Mesh(),builder=new E.MeshBuilder()
 const encoder=new E.Encoder(),out=new E.DracoInt8Array()
 try{
   builder.AddFacesToMesh(mesh,indices.length/3,Uint32Array.from(indices))
   assert.equal(builder.AddInt16Attribute(mesh,E.POSITION,count,3,positions),0)
   assert.equal(builder.AddInt8Attribute(mesh,E.NORMAL,count,3,normals),1)
   assert.equal(builder.AddUInt8Attribute(mesh,E.COLOR,count,3,colors),2)
   assert.equal(builder.AddUInt8Attribute(mesh,E.GENERIC,count,4,params),3)
   encoder.SetSpeedOptions(5,5)
   encoder.SetEncodingMethod(E.MESH_EDGEBREAKER_ENCODING)
   const length=encoder.EncodeMeshToDracoBuffer(mesh,out)
   assert.ok(length>0)
   const data=Buffer.alloc(length)
   for(let i=0;i<length;i++)data[i]=out.GetValue(i)
   return data
 }finally{for(const obj of [out,encoder,builder,mesh])E.destroy(obj)}
}
function decodeDraco(data){
 const mesh=new D.Mesh(),decoder=new D.Decoder()
 try{
   const status=decoder.DecodeArrayToMesh(data,data.byteLength,mesh)
   if(!status.ok())throw Error(status.error_msg())
   const count=mesh.num_points()
   const values=[[Int16Array,D.DT_INT16,3],[Int8Array,D.DT_INT8,3],[Uint8Array,D.DT_UINT8,3],[Uint8Array,D.DT_UINT8,4]]
   function take(Type,size,copy){
     const length=size*Type.BYTES_PER_ELEMENT,ptr=D._malloc(length)
     try{
       assert.ok(copy(length,ptr))
       return new Type(D.HEAPU8.buffer,ptr,size).slice()
     }finally{D._free(ptr)}
   }
   const result=values.map(([Type,type,width],id)=>{
     const attr=decoder.GetAttributeByUniqueId(mesh,id)
     return take(Type,count*width,(length,ptr)=>decoder.GetAttributeDataArrayForAllPoints(mesh,attr,type,length,ptr))
   })
   result.push(take(Uint32Array,mesh.num_faces()*3,(length,ptr)=>decoder.GetTrianglesUInt32Array(mesh,length,ptr)))
   return result
 }finally{D.destroy(decoder);D.destroy(mesh)}
}
// Reordering and cyclic shifts are legal. Reversed faces, collapsed
// triangles, lost attributes and swapped colour channels are not.
function triangles([p,n,s,k,index]){
 const keys=[]
 for(let i=0;i<p.length/3;i++){
   const j=i*3,h=i*4
   keys.push(String.fromCharCode(p[j],p[j+1],p[j+2],n[j],n[j+1],n[j+2],
     s[j],s[j+1],s[j+2],k[h],k[h+1],k[h+2],k[h+3]))
 }
 const result=[]
 for(let i=0;i<index.length;i+=3){
   const a=keys[index[i]],b=keys[index[i+1]],c=keys[index[i+2]]
   result.push(a<b&&a<c?a+b+c:b<c?b+c+a:c+a+b)
 }
 return result.sort()
}
function cost(data){return {bytes:data.byteLength,gzip:gzipSync(data,{level:9}).byteLength}}
const folder='assets/graphics/collection/'
const manifest=JSON.parse(readFileSync(folder+'index.json'))
const audit=JSON.parse(readFileSync('docs/graphics/import.json'))
const records=[],inputs=[]
for(const {key,style,hash} of audit.models){
 const data=readFileSync(folder+manifest[key][style].file)
 assert.equal(hash,sha256(data))
 const json=glbJSON(data)
 const payload=data.subarray(data.length-json.buffers[0].byteLength)
 const drc=[]
 let count=0
 for(let i=0;i<json.bufferViews.length;i+=4){
   const streams=meshopt(json.bufferViews.slice(i,i+4),payload)
   const attrs=unpack(streams)
   const compressed=encodeDraco(attrs)
   const faces=triangles(attrs),other=triangles(decodeDraco(compressed))
   assert.ok(faces.length===other.length&&faces.every((t,j)=>t===other[j]),key+' '+style+' '+i+' caras distintas')
   count+=faces.length
   drc.push(compressed)
   inputs.push({views:json.bufferViews.slice(i,i+4),payload,compressed})
 }
 records.push({key,style,count,primitives:drc.length,meshopt:cost(payload),draco:cost(Buffer.concat(drc))})
}
// Time reconstruction to typed arrays in the layouts used by the Three
// loaders. No JSON, I/O, worker startup, validation or GPU submissions.
// Each run decodes all primitives once. Retain the output until it ends.
function trial(kind){
 const result=[]
 const start=performance.now()
 for(const {views,payload,compressed} of inputs){
   result.push(kind==='meshopt'?meshopt(views,payload):decodeDraco(compressed))
 }
 const ms=+(performance.now()-start).toFixed(3)
 const bytes=result.flat().reduce((n,a)=>n+a.byteLength,0)
 return {kind,ms,bytes}
}
const order=['meshopt','draco','draco','meshopt']
const timing={cpu:cpus()[0].model,start:new Date(),load:loadavg(),warm:2,rows:[]}
for(const name of order)trial(name)
for(let i=0;i<10;i++)for(const name of order)timing.rows.push(trial(name))
timing.end=new Date()
for(const name of ['meshopt','draco']){
 timing[name]=distribution(timing.rows.filter(r=>r.kind===name).map(r=>r.ms))
 console.log(name,timing[name])
}
const loaders={}
for(const file of ['meshopt_decoder.module.js','draco/gltf/draco_wasm_wrapper.js','draco/gltf/draco_decoder.wasm',
 'basis/basis_transcoder.js','basis/basis_transcoder.wasm']){
 loaders[file]=cost(bytes(file))
}
const ktx=readFileSync('web/detalle.ktx2'),grain=compressedGrain(ktx)
const texture={sourceLayers:JSON.parse(readFileSync('docs/graphics/collection.json')).rows.reduce((n,r)=>n+r.textures,0),
 ktx:cost(ktx),mips:grain.mipmaps.length,bc1:0,rgba8:0,relief:cost(readFileSync('web/relieve.webp'))}
for(const {width,height,data} of grain.mipmaps){
 texture.bc1+=data.byteLength
 texture.rgba8+=width*height*4
}
grain.dispose()
const report={node:process.version+' '+process.arch,zlib:process.versions.zlib,three:REVISION,
 draco:{method:'MESH_EDGEBREAKER_ENCODING',speed:[5,5]},loaders,texture,timing,records}
const result=process.argv[2]??'docs/graphics/codecs.json'
await writeFile(result,JSON.stringify(report,null,2)+'\n')
console.log('Three r'+REVISION,loaders,texture)
for(const name of ['meshopt','draco']){
 const sum=k=>records.reduce((n,r)=>n+r[name][k],0)
 console.log(name,{bytes:sum('bytes'),gzip:sum('gzip'),faces:records.reduce((n,r)=>n+r.count,0)})
}
