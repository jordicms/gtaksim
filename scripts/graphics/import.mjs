import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {strict as assert} from 'node:assert'
import {Box3,Vector3} from 'three'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {archive,sha256} from './source.mjs'
import {axles} from './audit.mjs'
import {makeParts} from './tools/parts.mjs'
import {encode} from './tools/glb.mjs'
import {decodeModel,modelCost,disposeModel} from '../../src/graphics/assets/models.js'

const gzip=raw=>gzipSync(raw,{level:9}).length
const dest='assets/graphics/collection'
const source=await archive(process.argv[2])
const audit=JSON.parse(await readFile('docs/graphics/collection.json'))
assert.equal(audit.sha256,source.sha256,'Audita el ZIP actualizado antes de importar')
const costs=[],manifest={}
const derived=[]
for(const item of source.models){
 const {key,style,raw}=item
 if(style==='toon')continue
 const ref=audit.rows.find(r=>r.key===key&&r.style===style)
 assert.equal(item.hash,ref.sha256)
 const parts=await makeParts(item)
 const plain=encode(key,parts,false),file=encode(key,parts)
 const name='v2-'+key.replaceAll('_','-')+'-'+style+'.glb'
 const model=await decodeModel({bytes:Uint8Array.from(file).buffer,offline:true},null,{meshopt:MeshoptDecoder})
 try{
   const {bytes,triangles,draws}=modelCost(model)
   assert.equal(triangles,ref.triangles)
   assert.ok(draws<=ref.draws)
   const bbox=new Box3().setFromObject(model.scene,true)
   const size=bbox.getSize(new Vector3()).toArray()
   const error=Math.max(...size.map((v,i)=>Math.abs(v-ref.dimensions[i])))
   if(ref.chassis){
     const wheels=axles(model.scene)
     assert.equal(wheels.forward,'+Z')
     assert.ok(Math.abs(wheels.wheelbase-ref.chassis.wheelbase)<.0001)
     for(const w of wheels.wheels)assert.ok(Math.abs(w.floor)<.001,key+' '+w.id+' '+w.floor)
   }else if(key!=='mesa_picnic')assert.ok(error<.0005,key+' '+error)
   else assert.ok(Math.abs(bbox.min.y)<.0001)
   const metrics={key,style,source:raw.length,sourceGzip:gzip(raw),sourceDraws:ref.draws,
     plain:plain.length,plainGzip:gzip(plain),compressed:file.length,gzip:gzip(file),
     geometryBytes:bytes,triangles,draws,dimensions:size.map(n=>+n.toFixed(5)),
     bottom:+bbox.min.y.toFixed(5),hash:sha256(file)}
   costs.push(metrics)
   manifest[key]??={}
   // Bound actual vertices, including off-centre tree crowns, mirrors and
   // the buried umbrella mast. Round outwards to millimetres.
   const min=bbox.min.toArray().map(n=>Math.floor(1000*n)/1000)
   const max=bbox.max.toArray().map(n=>Math.ceil(1000*n)/1000)
   manifest[key][style]={file:name,bytes:file.length,memory:bytes,triangles,draws,min,max}
   derived.push({name,file})
 }finally{disposeModel(model)}
}
await mkdir(dest,{recursive:true})
for(const {name,file} of derived)await writeFile(dest+'/'+name,file)
await writeFile(dest+'/index.json',JSON.stringify(manifest,null,2)+'\n')
await writeFile('docs/graphics/import.json',JSON.stringify({input:source.sha256,models:costs},null,2)+'\n')
for(const style of ['real','low']){
 const rows=costs.filter(r=>r.style===style)
 console.log(style,Object.fromEntries(['source','sourceGzip','sourceDraws','plain','plainGzip',
   'compressed','gzip','draws','geometryBytes','triangles'].map(k=>[k,rows.reduce((s,r)=>s+r[k],0)])))
}
