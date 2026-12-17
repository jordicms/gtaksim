import * as T from 'three'
import {catalog} from '../assets/catalog.js'
import {collectionId} from '../assets/collection.js'
import {rigidParts} from '../assets/rigid.js'
import {vehicleRig} from '../assets/vehicle.js'
import {collectionFinish} from '../materials/collection.js'
import {focalLength,detailMix,reach} from './selection.js'
import {instancePool} from './batch.js'

const white=new T.Color(0xffffff)
export function placement(key,x=0,y=0,z=0,yaw=0,size=1,extras={}){
 const asset=catalog.get(collectionId(key))
 const transform=new T.Matrix4().makeRotationY(yaw).scale(new T.Vector3().setScalar(size)).setPosition(x,y,z)
 const box=new T.Box3(new T.Vector3(...asset.bounds.min),new T.Vector3(...asset.bounds.max))
 box.expandByScalar(asset.group==='vehicle'?.16:asset.vegetation?.06:.01).applyMatrix4(transform)
 const bounds=box.getBoundingSphere(new T.Sphere())
 return {asset,transform,bounds,box,span:size*asset.span,tint:white,retained:false,...extras}
}

// The expensive budget is shared by the exhibition, in addition to the
// normal low-detail scene. Prefer the largest objects on screen, with a
// small retention bonus to avoid oscillating on equal projected sizes.
export function planDetail(list,camera,height,quality,options={}){
 const {force,transitions=true,culling=true,enabled=true,disabled,featured,now}=options
 const focal=focalLength(camera,height)
 const frustum=new T.Frustum()
 camera.updateMatrixWorld()
 frustum.setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const visible=[]
 let limit=quality.detailTriangles
 for(const item of list){
   const {asset,bounds,span:size}=item
   const d=camera.position.distanceTo(bounds.center)
   const inView=force||!culling||frustum.intersectsBox(item.box)
   if(!force){
     // Keep a low-cost band of off-camera casters for nearby shadows.
     if(!inView&&bounds.distanceToPoint(camera.position)>10)continue
     if(d>reach(asset.lod[1],size,focal,1))continue
     if(!enabled||disabled?.has(asset.group)){
       if(item.fallback)item.fallback.visible=true
       continue
     }
   }
   const range=reach(asset.lod[0],size,focal,asset.vegetation?quality.vegetation:quality.models)
   // Weight coverage by the cost of the silhouette. Otherwise a handful
   // of large background crowns consume the whole budget before any chairs.
   const expense=1+Math.sqrt(asset.lod[0].budget.triangles/1800)
   const subject=featured===asset.group?2.45:1
   item.priority=size/Math.max(1,d)/expense*(item.retained?1.12:1)*subject
   const temporal=transitions&&Number.isFinite(now)
   item.mix=force?Number(force==='real'):!inView?0:temporal?Number(d<range*(item.retained?.98:.89)):
     transitions?detailMix(d,range):Number(d<range)
   visible.push(item)
 }
 if(!force){
   visible.sort((a,b)=>b.priority-a.priority)
   for(const item of visible){
     const price=item.asset.lod[0].budget.triangles
     if(item.mix&&price<=limit)limit-=price
     else item.mix=0
     if(!options.baseOnly)item.retained=item.mix>0
   }
   if(transitions&&Number.isFinite(now)&&quality.detailTriangles>0&&!options.baseOnly){
     // Keep the entire outgoing mesh charged until its last pixel is
     // gone. Stage promotions if two fades would exceed the hard limit.
     let budget=quality.detailTriangles
     for(const item of visible)item.target=item.mix
     for(const target of [0,1])for(const item of visible)if(item.target===target){
       const price=item.asset.lod[0].budget.triangles
       item.mix=coverage(item,target,now)
       if(!item.mix)continue
       if(price<=budget)budget-=price
       else item.amount=item.mix=0
     }
   }
 }
 return visible
}

// Travel through the dither band in time. When the camera stops, both
// the fringe and the second draw disappear. A cut resets the transition.
export function coverage(item,target,now){
 const dt=now-item.lastSeen
 item.lastSeen=now
 if(!Number.isFinite(dt)||dt<0||dt>.45)return item.amount=target
 const step=T.MathUtils.clamp(dt/.21,0,1)
 const value=item.amount??target
 return item.amount=value+T.MathUtils.clamp(target-value,-step,step)
}

export function collectionView(parent,store,{crown,flowers}={}){
 const root=new T.Group(),finish=collectionFinish()
 root.name='Benicàssim v2';root.visible=false;parent.add(root)
 const resources=new Map(),paint=new T.Color(),local=new T.Matrix4(),world=new T.Matrix4()
 let items=[],frame=0,last={}
 function release(slot){
   for(const part of slot.parts??[]){part.batch?.dispose();part.dispose?.()}
   slot.controller.abort()
   resources.delete(slot.lod.url)
 }
 function suspend(){
   for(const slot of resources.values())release(slot)
   root.visible=false;last={frame:++frame}
 }
 function clear(){suspend();items=[]}
 function set(next){clear();items=next}
 function request(asset,index){
   const lod=asset.lod[index]
   let slot=resources.get(lod.url)
   if(!slot){
     const controller=new AbortController()
     slot={asset,lod,controller}
     resources.set(lod.url,slot)
     slot.promise=store.acquire(lod.url,{signal:controller.signal,budget:lod.budget}).then(handle=>{
       if(controller.signal.aborted){handle.release();return}
       const parts=rigidParts(handle.model,asset,asset.node)
       if(asset.group==='vehicle')slot.rig=vehicleRig(parts)
       const alternative=asset.node==='palmera'&&index===1?crown:
         asset.node==='adelfa'&&index===0?flowers:null
       if(alternative){
         const foliage=parts.find(p=>p.material.name==='foliage')
         const replacement=foliage&&alternative(foliage)
         if(replacement){
           foliage.cover='source'
           parts.push({...replacement,cover:'adapted'})
         }
       }
       slot.parts=parts
     }).catch(err=>{
       if(controller.signal.aborted)return
       controller.abort()
       slot.error=asset.label+' · '+String(err)
     })
   }
   slot.used=frame
   return slot
 }
 function submit(slot,item,mix,options){
   if(!slot?.parts)return
   const high=slot.lod.style==='real'
   const adapted=slot.asset.node==='palmera'?options.canopy:options.flowers
   for(const part of slot.parts){
     if(part.cover&&part.cover!==(adapted?'adapted':'source'))continue
     const m=part.material
     if(!part.batch){
       part.batch=instancePool(root,part,{near:high,shadows:!m.transparent&&item.asset.instancing.shadows,
         name:item.asset.label+' · '+slot.lod.style+' · '+part.name,decorate:(surface,depth)=>{
           if(m.name==='paint')surface.color.copy(white)
           finish.decorate(surface,depth,slot.asset.node,part.local.getMaxScaleOnAxis(),!!options.hardware)
         }})
     }
     const color=m.name==='paint'?paint.set(options.vehicle?.paint??item.paint??m.color):
       item.asset.vegetation||m.name==='teak'?item.tint:white
     const pose=slot.rig?slot.rig.pose(part,options.vehicle,local):part.local
     part.batch.write(world.multiplyMatrices(item.transform,pose),color,mix)
     last.triangles+=(part.geometry.index??part.geometry.attributes.position).count/3
   }
   if(high)last.high++
   else last.low++
 }
 function before(camera,height,quality,options={}){
   frame++
   last={frame,instances:{},transitions:0,high:0,low:0,triangles:0}
   finish.update(options)
   for(const p of items)if(p.fallback)p.fallback.visible=false
   const visible=planDetail(items,camera,height,quality,options)
   for(const p of visible){
     const {asset,mix}=p
     if(p.fallback)p.fallback.visible=true
     if(options.enabled===false||options.disabled?.has(asset.group))continue
     const high=mix>0?request(asset,0):null
     const low=mix<1||high?.error?request(asset,1):resources.get(asset.lod[1].url)
     if(!high?.parts&&!low?.parts)continue
     const value=high?.parts?(low?.parts?mix:1):0
     if(value>0)submit(high,p,value,options)
     if(value<1)submit(low,p,value,options)
     if(value>0&&value<1)last.transitions++
     last.instances[asset.id]=(last.instances[asset.id]??0)+1
     if(p.fallback)p.fallback.visible=false
   }
   for(const slot of resources.values()){
     if(slot.used<frame-45){release(slot);continue}
     for(const part of slot.parts??[])part.batch?.finish()
   }
   root.visible=!!(last.low+last.high)
   return last
 }
 function after(){root.visible=false}
 function cut(){
   for(const p of items){p.retained=false;p.amount=p.lastSeen=undefined}
 }
 return {root,set,clear,suspend,before,after,cut,dispose(){clear();root.removeFromParent()},
   ready:()=>Promise.all([...resources.values()].map(s=>s.promise)),
   retry(){for(const slot of resources.values())if(slot.error)release(slot)},
   stats:()=>({...last,sources:items.length,errors:[...resources.values()].filter(s=>s.error).map(s=>s.error),...store.stats()})}
}
