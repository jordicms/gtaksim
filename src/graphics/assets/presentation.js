import * as T from 'three'
import {catalog} from './catalog.js'
import {rigidParts} from './rigid.js'
import {instancePool} from '../lod/batch.js'
import {sectorIndex,focalLength,reach,detailMix,ahead} from '../lod/selection.js'

// Adapt the batches already created by art.Batch and stream. The original
// mesh remains the sole owner of its registration and all collision poses.
export function presentation(scene,store,{library=catalog,decorate,onError=()=>{}}={}){
 const index=sectorIndex(),sources=new Map(),assets=new Map()
 const root=new T.Group()
 root.name='Gráficos · instancias próximas'
 root.visible=false
 scene.add(root)
 const hidden=[],wanted=new Set(),candidates=new Set(),activeLow=new Set()
 let frame=0,stats={}
 const world=new T.Matrix4(),local=new T.Matrix4(),node=new T.Matrix4()
 const frustum=new T.Frustum(),clip=new T.Matrix4(),sphere=new T.Sphere()
 const point=new T.Vector3(),lead=new T.Vector3(),direction=new T.Vector3(),color=new T.Color()
 const visible=o=>o.visible&&(!o.parent||visible(o.parent))

 function remove(mesh){
   const record=sources.get(mesh)
   if(!record)return
   mesh.removeEventListener('dispose',record.retire)
   assets.get(record.binding.asset.id).copies.delete(record)
   activeLow.delete(record.low);record.low?.dispose()
   sources.delete(mesh);index.remove(record)
 }
 function register(mesh){
   if(!mesh.isInstancedMesh||sources.has(mesh))return
   const managed=mesh.userData.vegetation==='managed'
   const name=mesh.geometry.name
   const binding=(managed&&library.match('Bosque.'+name))||library.match(name)
   if(!binding||!binding.asset.instancing.enabled)return
   const {asset}=binding
   if(!assets.has(asset.id))assets.set(asset.id,{asset,parts:new Map(),batches:new Map(),copies:new Set()})
   if(!mesh.boundingSphere)mesh.computeBoundingSphere()
   mesh.updateWorldMatrix(true,false)
   const bounds=mesh.boundingSphere.clone().applyMatrix4(mesh.matrixWorld)
   // A tipped bin can slide out of its cell. Include the maximum drift.
   if(asset.collision.owner==='furniture')bounds.radius+=12
   const record={mesh,bounds,binding,retire:()=>remove(mesh),mix:new Float32Array(mesh.instanceMatrix.count)}
   sources.set(mesh,record);index.insert(record,bounds)
   mesh.addEventListener('dispose',record.retire)
 }
 function addTree({child}){if(child!==root)child.traverse(register)}
 function removeTree({child}){if(child!==root)child.traverse(remove)}
 scene.traverse(register)
 scene.addEventListener('childadded',addTree)
 scene.addEventListener('childremoved',removeTree)

 function release(state){
   for(const pool of state.batches.values())pool.dispose()
   for(const record of state.copies){
     activeLow.delete(record.low);record.low.dispose();record.low=null
   }
   state.copies.clear()
   state.batches.clear();state.parts.clear()
   state.controller?.abort()
   state.controller=state.handle=state.promise=null
 }
 function request(state){
   if(state.controller||state.error)return
   const controller=state.controller=new AbortController()
   const {asset}=state
   const lod=asset.lod[0]
   const key=lod.kind==='procedural'?'procedural:'+lod.factory:lod.url
   state.promise=store.acquire(key,{signal:controller.signal,budget:asset.budget}).then(handle=>{
     if(controller.signal.aborted){handle.release();return}
     for(const name of new Set(Object.values(asset.bindings))){
       const parts=rigidParts(handle.model,asset,name)
       if(parts.some(p=>Array.isArray(p.material)))throw Error('Se requiere una primitiva por material')
       state.parts.set(name,parts)
     }
     state.handle=handle
   }).catch(err=>{
     if(controller.signal.aborted)return
     release(state)
     state.error=String(err)
     onError(asset,err)
   })
 }
 function pool(state,part){
   if(!state.batches.has(part)){
     const {asset}=state
     state.batches.set(part,instancePool(root,part,{near:true,shadows:asset.instancing.shadows,foliage:asset.vegetation,
       name:asset.id+' · '+part.material.name,decorate:(m,d)=>decorate?.(m,asset,d)}))
   }
   return state.batches.get(part)
 }
 function original(record){
   const {mesh}=record
   if(!record.low){
     record.low=instancePool(root,mesh,{near:false,shadows:mesh.castShadow,foliage:record.binding.asset.vegetation,
       name:mesh.geometry.name+' · original'})
     assets.get(record.binding.asset.id).copies.add(record)
   }
   record.lastCopy=frame
   activeLow.add(record.low)
   return record.low
 }
 function readPose(mesh,i){
   mesh.getMatrixAt(i,local)
   world.multiplyMatrices(mesh.matrixWorld,local)
   point.setFromMatrixPosition(world)
 }
 function draw(record,state,camera,focal,scale,options){
   const {mesh,binding,mix}=record
   const parts=state.parts.get(binding.node)
   if(!parts||!mesh.count||!visible(mesh)||!mesh.layers.test(camera.layers))return
   if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
   const {min,max}=mesh.geometry.boundingBox
   // A stationary tree should never retain two translucent silhouettes.
   // Do not carry a fade across a camera cut or a pairInstances swap.
   const timed=binding.asset.vegetation&&Number.isFinite(options.seconds)
   const dt=options.seconds-record.time
   const step=record.frame===frame-1&&record.version===mesh.instanceMatrix.version&&dt>0?Math.min(1,dt*8):1
   record.frame=frame;record.version=mesh.instanceMatrix.version;record.time=options.seconds
   let changed=false
   mesh.updateWorldMatrix(true,false)
   for(let i=0;i<mesh.count;i++){
     readPose(mesh,i)
     const {cluster}=binding.asset
     if(cluster)point.fromArray(cluster.pivot[binding.node]).applyMatrix4(world)
     const distance=camera.position.distanceTo(point)
     const a=world.elements
     const span=binding.asset.span
     const size=cluster?cluster.span:span?span*world.getMaxScaleOnAxis():Math.max((max.x-min.x)*Math.hypot(a[0],a[1],a[2]),
       (max.y-min.y)*Math.hypot(a[4],a[5],a[6]),(max.z-min.z)*Math.hypot(a[8],a[9],a[10]))
     sphere.set(point,size*1.25)
     const shadowMargin=binding.asset.id.startsWith('plant.')?8:40
     if(options.culling!==false&&distance>shadowMargin&&!frustum.intersectsSphere(sphere)){mix[i]=-1;continue}
     const limit=reach(binding.asset.lod[0],size,focal,scale)
     let amount=options.transitions===false?Number(distance<limit):detailMix(distance,limit)
     if(timed&&amount>0&&amount<1){
       const prior=mix[i]
       // Opposite thresholds prevent chatter. Complete the crossfade in
       // 125 ms even when the player stops inside the transition band.
       if(step===1||prior<0)amount=Number(amount>=.5)
       else amount=T.MathUtils.clamp(Number(amount>=(prior>=.5?.3:.7)),prior-step,prior+step)
     }
     mix[i]=amount
     if(amount>0)changed=true
   }
   if(!changed)return
   mesh.visible=false;hidden.push(mesh)
   for(let i=0;i<mesh.count;i++){
     const amount=mix[i]
     if(amount<0)continue
     readPose(mesh,i)
     if(mesh.instanceColor)mesh.getColorAt(i,color)
     else color.set(0xffffff)
     // On departure, prime the far colour and shadow programs before
     // the first moving transition. At mix=1 this single sample has
     // zero coverage in both passes. Skip it on foot and in flight.
     if(amount<1||(options.driving&&record.lastCopy===undefined&&Math.abs(options.speed)<3)){
       original(record).write(world,color,amount)
     }
     if(!amount)continue
     if(amount<1)stats.transitions++
     const id=binding.asset.id
     stats.instances[id]=(stats.instances[id]??0)+1
     const variant=options.variants?.[id]
     if(variant){
       const swatch=binding.asset.variants?.find(v=>v.id===variant)
       if(swatch)color.multiply(tint.set(swatch.tint))
     }
     for(const part of parts){
       if(options.hiddenParts?.has(part.material.name))continue
       pool(state,part).write(node.multiplyMatrices(world,part.local),color,amount)
     }
   }
 }
 const tint=new T.Color()
 function after(){
   for(const m of hidden)m.visible=true
   hidden.length=0
   root.visible=false
 }
 function before(camera,height,options={}){
   after()
   for(const pool of activeLow)pool.mesh.visible=false
   activeLow.clear()
   const {scale=1,speed=0,flight=false,enabled=true,prefetch=true}=options
   // Preserve the city's moving batches at speed. Keep the bounded set
   // of already-prepared parts warm for braking. Sector removal still
   // unregisters sources, and disabling the feature always releases it.
   const driving=enabled&&options.driving&&!flight
   const detail=driving?1-T.MathUtils.smoothstep(Math.abs(speed),9,17):1
   wanted.clear();candidates.clear()
   if(detail)frame++
   stats={instances:{},transitions:0,queries:0,frame}
   if(!detail){
     for(const state of assets.values())if(state.controller&&!state.handle)release(state)
     return stats
   }
   const focal=focalLength(camera,height)
   const motion=(flight?.4:detail)/(1+Math.min(1,Math.abs(speed)/55)*.32)
   camera.updateMatrixWorld()
   frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
   ahead(camera.position,options.direction??camera.getWorldDirection(direction),speed,flight,lead)
   let radius=0
   for(const state of assets.values()){
     const {asset}=state
     state.factor=(asset.vegetation?options.vegetation??scale:scale)*motion
     radius=Math.max(radius,asset.lod[0].distance*state.factor)
   }
   if(enabled&&radius>0){
     index.query(camera.position,radius,candidates)
     if(prefetch)index.query(lead,radius,candidates)
   }
   try{
     for(const record of candidates){
       const {asset}=record.binding
       if(options.disabled?.has(asset.id))continue
       const state=assets.get(asset.id),factor=state.factor,threshold=asset.lod[0].distance*factor
       if(!factor)continue
       const distance=record.bounds.distanceToPoint(camera.position)
       if(distance>threshold&&(!prefetch||record.bounds.distanceToPoint(lead)>threshold))continue
       stats.queries++
       wanted.add(state);state.touched=frame
       request(state)
       if(state.handle&&distance<=threshold)draw(record,state,camera,focal,factor,options)
     }
     for(const state of assets.values()){
       if(!wanted.has(state)&&(!enabled||!state.handle||frame-state.touched>90))release(state)
       for(const record of state.copies)if(frame-record.lastCopy>90){
         record.low.dispose();record.low=null;state.copies.delete(record)
       }
       for(const batch of state.batches.values())batch.finish()
     }
     for(const pool of activeLow)pool.finish()
     root.visible=hidden.length>0
   }catch(error){after();throw error}
   return stats
 }
 function dispose(){
   after()
   scene.removeEventListener('childadded',addTree)
   scene.removeEventListener('childremoved',removeTree)
   for(const mesh of sources.keys())remove(mesh)
   for(const state of assets.values())release(state)
   assets.clear();candidates.clear();wanted.clear()
   root.removeFromParent()
 }
 return {before,after,dispose,root,
   ready:()=>Promise.all([...wanted].map(state=>state.promise)),
   retry:()=>{for(const state of assets.values())state.error=null},
   stats:()=>({...stats,sources:index.size,errors:[...assets.values()].filter(s=>s.error).map(s=>s.error),...store.stats()})}
}
