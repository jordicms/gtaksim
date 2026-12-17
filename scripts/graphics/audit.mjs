import {writeFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import * as T from 'three'
import {archive} from './source.mjs'
import {decodeModel,modelCost,disposeModel} from '../../src/graphics/assets/models.js'
import {collection,wheelNames} from '../../src/graphics/assets/collection.js'

const round=v=>+v.toFixed(5)
const vector=v=>v.toArray().map(round)
const origin=new T.Vector3()
const stats=values=>[Math.min(...values),Math.max(...values)].map(round)
function geometry(scene){
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),face=new T.Vector3()
 let vertices=0,invalid=0,degenerate=0,reversed=0,normals=0,uv=0,tangents=0,badNormals=0,mirrored=0,unindexed=0
 const unique=new Set()
 scene.traverse(m=>{
   if(!m.isMesh)return
   if(m.matrixWorld.determinant()<0)mirrored++
   const {attributes,index}=m.geometry
   const {position,normal}=attributes
   vertices+=position.count
   normals+=normal?.count||0;uv+=attributes.uv?.count||0;tangents+=attributes.tangent?.count||0
   if(!index)unindexed++
   for(const attr of Object.values(attributes))for(const value of attr.array)if(!Number.isFinite(value))invalid++
   for(let i=0;i<position.count;i++){
     a.fromBufferAttribute(position,i).applyMatrix4(m.matrixWorld)
     unique.add(Math.round(a.x*1e5)+','+Math.round(a.y*1e5)+','+Math.round(a.z*1e5))
     if(normal&&Math.abs(n.fromBufferAttribute(normal,i).lengthSq()-1)>.02)badNormals++
   }
   for(let i=0;i<(index?.count??position.count);i+=3){
     const x=index?index.getX(i):i,y=index?index.getX(i+1):i+1,z=index?index.getX(i+2):i+2
     if(Math.max(x,y,z)>=position.count){invalid++;continue}
     a.fromBufferAttribute(position,x)
     b.fromBufferAttribute(position,y).sub(a)
     c.fromBufferAttribute(position,z).sub(a)
     face.crossVectors(b,c)
     if(face.lengthSq()<1e-20){degenerate++;continue}
     if(normal){
       n.fromBufferAttribute(normal,x).add(a.fromBufferAttribute(normal,y)).add(b.fromBufferAttribute(normal,z))
       if(face.normalize().dot(n.normalize())<-.25)reversed++
     }
   }
 })
 return {vertices,positions:unique.size,invalid,unindexed,degenerate,reversed,mirrored,normals,badNormals,uv,tangents}
}
export function axles(scene){
 const wheels=[]
 for(const name of wheelNames){
   const part=scene.getObjectByName(name)
   if(!part)continue
   const center=part.getWorldPosition(new T.Vector3())
   const bounds=new T.Box3().setFromObject(part,true)
   const size=bounds.getSize(new T.Vector3())
   const axis=new T.Vector3(0,0,1).transformDirection(part.matrixWorld)
   wheels.push({id:name.slice(-2),hub:vector(center),radius:round(size.y/2),width:round(size.x),
     floor:round(bounds.min.y),eccentricity:round(Math.hypot(center.y-(bounds.max.y+bounds.min.y)/2,
       center.z-(bounds.max.z+bounds.min.z)/2)),axis:vector(axis)})
 }
 if(wheels.length!==4)return {wheels}
 const [fl,fr,rl,rr]=wheels.map(w=>w.hub)
 return {wheels,forward:fl[2]>rl[2]&&fr[2]>rr[2]?'+Z':'-Z',
   wheelbase:round(fl[2]-rl[2]),track:[round(fl[0]-fr[0]),round(rl[0]-rr[0])]}
}
function materials(json){
 const list=json.materials
 return {names:list.map(m=>m.name),metal:stats(list.map(m=>m.pbrMetallicRoughness?.metallicFactor??1)),
   roughness:stats(list.map(m=>m.pbrMetallicRoughness?.roughnessFactor??1)),
   luminous:list.filter(m=>m.emissiveFactor?.some(v=>v>0)).length,
   blend:list.filter(m=>m.alphaMode==='BLEND').length,
   double:list.filter(m=>m.doubleSided).length,extensions:json.extensionsUsed??[]}
}
export async function inspect({key,style,raw,json,hash}){
 const ref=collection[key]
 const model=await decodeModel({bytes:raw.slice().buffer,offline:true})
 try{
   const {scene}=model
   scene.updateMatrixWorld(true)
   const bbox=new T.Box3().setFromObject(scene,true)
   const {triangles,bytes,draws}=modelCost(model)
   const root=scene.children[0]
   const counts=geometry(scene)
   const result={key,style,sha256:hash,bytes:raw.length,gzip:gzipSync(raw,{level:9}).length,
     geometryBytes:bytes,triangles,draws,nodes:json.nodes.length,meshes:json.meshes.length,
     dimensions:vector(bbox.getSize(origin)),min:vector(bbox.min),max:vector(bbox.max),
     center:vector(bbox.getCenter(origin)),pivot:vector(root.getWorldPosition(origin)),
     quaternion:vector(root.quaternion),front:ref.front,...counts,pbr:materials(json),
     textures:json.textures?.length??0,clips:model.animations.length,skins:json.skins?.length??0}
   if(ref.group==='vehicle')result.chassis=axles(scene)
   const issues=[]
   if(counts.invalid)issues.push('datos no finitos o índices fuera de rango')
   if(counts.degenerate)issues.push('triángulos sin área')
   if(counts.badNormals||counts.normals!==counts.vertices)issues.push('normales')
   if(counts.reversed)issues.push('revisar orden de vértices')
   if(Math.abs(bbox.min.y)>.005)issues.push('revisar apoyo')
   if(result.chassis&&result.chassis.wheels.length!==4)issues.push('faltan bujes separados')
   if(result.chassis?.wheels.some(w=>w.eccentricity>.005))issues.push('bujes descentrados')
   return {...result,issues}
 }finally{disposeModel(model)}
}

export async function audit(path){
 const input=await archive(path)
 const rows=[]
 for(const m of input.models)rows.push(await inspect(m))
 return {source:'Benicassim_assets_3D_v2.zip',sha256:input.sha256,bytes:input.bytes,
   exporter:input.models[0].json.asset.generator,rows}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const result=await audit(process.argv[2])
 const path=process.argv[3]??'docs/graphics/collection.json'
 await writeFile(path,JSON.stringify(result,null,2)+'\n')
 console.log(result.rows.length+' GLB en '+path)
 for(const style of ['real','low','toon']){
   const list=result.rows.filter(m=>m.style===style)
   const total=Object.fromEntries(['bytes','geometryBytes','draws','triangles','degenerate','reversed','invalid'].map(k=>
     [k,list.reduce((a,m)=>a+m[k],0)]))
   console.log(style,total)
 }
}
