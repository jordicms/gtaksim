import {decodeBase64} from '../../base64.js'
import {LoadingManager,AnimationMixer} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {geometryBytes,mipBytes} from '../diagnostics/metrics.js'

const cancelled=()=>new DOMException('Recurso cancelado','AbortError')
function check(signal){if(signal?.aborted)throw cancelled()}

// A self-contained GLB can come from the offline pack or HTTP. Text glTF
// resolves .bin and images relative to the original directory.
export function modelSource({base=globalThis.document?.baseURI,pack,request=fetch}={}){
 return async(url,signal)=>{
   check(signal)
   if(pack){
     if(!Object.hasOwn(pack,url))throw Error('Modelo fuera del paquete '+url)
     const compressed=decodeBase64(pack[url])
     const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
     return {bytes:await new Response(stream).arrayBuffer(),path:'',offline:true}
   }
   const address=new URL(url,base)
   const result=await request(address,{signal})
   if(!result.ok)throw Error('Modelo '+result.status+' · '+url)
   return {bytes:await result.arrayBuffer(),path:new URL('.',result.url||address).href}
 }
}

export async function decodeModel({bytes,path='',offline=false},signal,codecs={}){
 check(signal)
 const manager=new LoadingManager()
 if(offline)manager.setURLModifier(url=>{
   if(!/^(blob|data):/.test(url))throw Error('Dependencia externa en el GLB autónomo')
   return url
 })
 const loader=new GLTFLoader(manager)
 if(codecs.meshopt)loader.setMeshoptDecoder(codecs.meshopt)
 if(codecs.draco)loader.setDRACOLoader(codecs.draco)
 if(codecs.ktx2)loader.setKTX2Loader(codecs.ktx2)
 const abort=()=>manager.abort()
 signal?.addEventListener('abort',abort,{once:true})
 try{
   const gltf=await loader.parseAsync(bytes,path)
   if(signal?.aborted){disposeModel(gltf);throw cancelled()}
   // Do not retain the parser, JSON, compressed buffers or its dependency cache.
   return {scene:gltf.scene,scenes:gltf.scenes,animations:gltf.animations,cameras:gltf.cameras}
 }finally{signal?.removeEventListener('abort',abort)}
}

function inventory({scene,scenes=[scene]}){
 const geometries=new Set(),materials=new Set(),textures=new Set(),skeletons=new Set(),instances=new Set()
 let triangles=0,draws=0
 for(const root of new Set(scenes))root.traverse(o=>{
   if(o.skeleton)skeletons.add(o.skeleton)
   if(o.isInstancedMesh)instances.add(o)
   if(!o.geometry)return
   geometries.add(o.geometry)
   if(o.isMesh)triangles+=(o.geometry.index??o.geometry.attributes.position).count/3*(o.isInstancedMesh?o.count:1)
   const list=Array.isArray(o.material)?o.material:[o.material]
   draws+=list.length
   for(const mat of list)if(mat&&!materials.has(mat)){
     materials.add(mat)
     for(const v of Object.values(mat))if(v?.isTexture)textures.add(v)
   }
 })
 return {geometries,materials,textures,skeletons,instances,triangles,draws}
}

export function modelCost(model){
 const {textures,triangles,draws}=inventory(model)
 let bytes=geometryBytes({traverse:visit=>{
   for(const scene of model.scenes??[model.scene])scene.traverse(visit)
 }})
 for(const texture of textures){
   if(texture.isCompressedTexture){
     for(const mip of texture.mipmaps)bytes+=mip.data.byteLength
   }else{
     const {width=1,height=1,depth=1}=texture.image??{}
     const levels=texture.generateMipmaps?1+Math.floor(Math.log2(Math.max(width,height))):1
     bytes+=mipBytes(width,height,depth,levels,4)
   }
 }
 return {bytes,triangles,draws}
}

export function disposeModel(model){
 const {geometries,materials,textures,skeletons,instances}=inventory(model)
 const images=new Set()
 for(const texture of textures)images.add(texture.image)
 for(const set of [instances,skeletons,geometries,materials,textures])for(const v of set)v.dispose()
 for(const image of images)image?.close?.()
}

function instance(model){
 // Bones, pivot transforms, morph weights and playback are local. Vertex
 // buffers, textures, materials and animation clips belong to the cache.
 const scene=clone(model.scene),mixer=model.animations?.length?new AnimationMixer(scene):null
 return {scene,mixer,clips:model.animations??[],dispose(){
   scene.removeFromParent()
   mixer?.stopAllAction();mixer?.uncacheRoot(scene)
   const {instances,skeletons}=inventory({scene})
   for(const o of instances)o.dispose()
   for(const s of skeletons)s.dispose()
 }}
}

// Share a single request per URL. Only the last subscriber can abort it.
// A decoded response that arrives after eviction can never re-enter the cache.
export function modelStore({source=modelSource(),decode=decodeModel,generate,codecs={},limit=8*1024*1024}={}){
 const entries=new Map()
 let bytes=0,clock=0,closed=false
 const totals={loads:0,hits:0,aborts:0,dropped:0,failures:0}
 function evict(e){
   if(entries.get(e.url)!==e)return
   entries.delete(e.url)
   if(e.model){
     bytes-=e.cost.bytes
     disposeModel(e.model)
     totals.dropped++
   }else{
     totals.aborts++
     e.controller.abort()
   }
 }
 function trim(){
   if(bytes<=limit)return
   const idle=[...entries.values()].filter(e=>e.model&&!e.refs).sort((a,b)=>a.touched-b.touched)
   for(const e of idle){
     if(bytes<=limit)break
     evict(e)
   }
 }
 function start(url){
   const e={url,controller:new AbortController(),refs:0,touched:++clock}
   const signal=e.controller.signal
   entries.set(url,e)
   totals.loads++
   e.ready=(async()=>{
     const local=url.startsWith('procedural:')
     if(local&&!generate)throw Error('Generador no disponible '+url)
     const data=local?null:await source(url,signal)
     check(signal)
     e.transfer=data?.bytes.byteLength??0
     const model=local?await generate(url.slice(11),signal):await decode(data,signal,codecs)
     try{
       check(signal)
       e.cost=modelCost(model)
       if(!Number.isFinite(e.cost.bytes))throw Error('Coste de modelo no válido')
     }catch(err){disposeModel(model);throw err}
     e.model=model;bytes+=e.cost.bytes
     trim()
     return model
   })().catch(err=>{
     if(entries.get(url)===e)entries.delete(url)
     if(!signal.aborted)totals.failures++
     throw err
   })
   return e
 }
 function acquire(url,{signal,budget}={}){
   if(closed||signal?.aborted)return Promise.reject(cancelled())
   let e=entries.get(url)
   if(e)totals.hits++
   else e=start(url)
   e.refs++;e.touched=++clock
   return new Promise((resolve,reject)=>{
     let released=false
     const copies=new Set()
     function release(){
       if(released)return
       released=true
       signal?.removeEventListener('abort',abort)
       e.controller.signal.removeEventListener('abort',abort)
       for(const copy of copies)copy.dispose()
       copies.clear()
       e.touched=++clock
       if(!--e.refs&&(!e.model||closed))evict(e)
       trim()
     }
     function abort(){release();reject(cancelled())}
     signal?.addEventListener('abort',abort,{once:true})
     e.controller.signal.addEventListener('abort',abort,{once:true})
     e.ready.then(model=>{
       if(released)return
       const {bytes,triangles,draws}=e.cost
       if(budget&&(bytes>budget.residentBytes||e.transfer>budget.downloadBytes||
          triangles>budget.triangles||draws>budget.draws)){
         release()
         if(!e.refs)evict(e)
         reject(Error('Presupuesto excedido '+url))
         return
       }
       resolve({model,cost:e.cost,release,instantiate(){
         if(released)throw Error('Modelo liberado')
         const copy=instance(model)
         copies.add(copy)
         return {...copy,dispose(){if(copies.delete(copy))copy.dispose()}}
       }})
     },err=>{release();reject(err)})
   })
 }
 return {
   acquire,
   setLimit(value){
     if(!Number.isFinite(value)||value<0)throw Error('Presupuesto inválido')
     limit=value;trim()
   },
   stats:()=>({...totals,bytes,limit,entries:entries.size,
     active:[...entries.values()].filter(e=>e.refs>0).length,
     pending:[...entries.values()].filter(e=>!e.model).length}),
   dispose(){
     closed=true
     for(const e of [...entries.values()]){
       if(e.model)e.controller.abort()
       evict(e)
     }
   }
 }
}
