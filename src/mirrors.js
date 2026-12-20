import * as T from 'three'

// One rear-facing pass. The centre and wing mirrors use overlapping,
// horizontally reversed portions of the same view. No new WebGL context.
function lenses(car,map){
 const glass=new T.MeshBasicMaterial({map})
 const group=new T.Group(),spec=car.spec,gt=spec.id==='gt'
 group.name='Espejos'
 car.body.add(group)
 function plate(x,y,z,w,h,angle,centre,span){
   const geo=new T.PlaneGeometry(w,h),uv=geo.attributes.uv
   const vertical=Math.min(1,span*3.2*h/w)
   for(let i=0;i<uv.count;i++){
     uv.setXY(i,centre-(uv.getX(i)-.5)*span,.486+(uv.getY(i)-.5)*vertical)
   }
   const lens=new T.Mesh(geo,glass)
   lens.position.set(x,y,z);lens.rotation.y=angle
   group.add(lens);return lens
 }
 if(gt){
   const rubber=new T.MeshLambertMaterial({color:'#162132'})
   function frame(y,z,w,h,d){
     const m=new T.Mesh(new T.BoxGeometry(w,h,d),rubber)
     m.position.set(0,y,z);group.add(m)
   }
   frame(1.295,-.284,.034,.105,.029)
   frame(1.244,-.278,.259,.082,.038)
 }
 const y=gt?1.244:spec.eye+.127,z=gt?-.257:spec.seat-.498
 plate(0,y,z,.233,.062,0,.5,.75)
 const wings=[-1,1].map(k=>{
   const centre=.5-k*.297
   if(gt)return plate(k*1.035,.962,-.477,.178,.064,-k*.131,centre,.396)
   return plate(k*.94,spec.eye-.16,spec.seat-.712,.179,.096,0,centre,.39)
 })
 return {group,wings}
}

export function rearView(renderer,scene,root,sky){
 const cache=new Map()
 const eye=new T.PerspectiveCamera(33,3.2,.25,138),focus=new T.Vector3(),prior=new T.Vector3()
 let selected,last=-1,target
 function draw(s,car,inside,high){
   if(!inside){
     if(selected)selected.group.visible=false
     selected=null;last=-1;return
   }
   if(!target)target=new T.WebGLRenderTarget(512,160,{generateMipmaps:false})
   if(!cache.has(car))cache.set(car,lenses(car,target.texture))
   const next=cache.get(car)
   if(selected!==next){
     if(selected)selected.group.visible=false
     selected=next;selected.group.visible=true;last=-1
   }
   selected.wings.forEach((m,i)=>{m.visible=(s.detached&(1<<(i+2)))===0})
   // No need to redraw static mirrors at driving frequency. A moving car
   // behind the player brings the rate back up immediately.
   const moving=v=>Math.abs(v.v)>.4&&Math.hypot(v.p[0]-s.car[0],v.p[1]-s.car[1])<52&&
     (v.p[0]-s.car[0])*Math.sin(s.angle)-(v.p[1]-s.car[1])*Math.cos(s.angle)<1
   const stopped=Math.abs(s.speed)<.08&&!s.traffic.some(moving)
   const interval=stopped?.24:high?1/16:1/9
   if(last>=0&&s.t-last<interval&&prior.distanceTo(root.position)<4.2)return
   prior.copy(root.position);last=s.t
   const y=car.spec.roof-.065,z=car.spec.size[0]-.28
   root.localToWorld(eye.position.set(0,y,z))
   root.localToWorld(focus.set(0,y-1.6,z+15))
   eye.up.set(0,1,0).applyQuaternion(root.quaternion)
   eye.lookAt(focus)
   const prev=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate
   const before=sky.position.clone(),scale=sky.scale.clone(),visible=root.visible
   try{
     root.visible=false;sky.position.copy(eye.position);sky.scale.setScalar(.028)
     // Use just nearby street geometry (layer 1) and active actors (2).
     // Eco has no reflection probe, so use its ordinary short-range view.
     if(high){eye.layers.set(1);eye.layers.enable(2)}
     else eye.layers.set(0)
     renderer.shadowMap.autoUpdate=false
     renderer.setRenderTarget(target);renderer.render(scene,eye)
   }finally{
     renderer.setRenderTarget(prev)
     renderer.shadowMap.autoUpdate=auto
     root.visible=visible;sky.position.copy(before);sky.scale.copy(scale)
   }
   return true
 }
 draw.reset=()=>{last=-1;target?.dispose()}
 return draw
}
