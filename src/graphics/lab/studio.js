import * as T from 'three'
import {avenue} from '../../avenue.js'
import {random} from '../../geo.js'
import {atmosphere,updateSky,sunlight} from '../../sky.js'
import {presentation} from '../assets/presentation.js'
import {surfaces} from '../materials/surfaces.js'
import {catalog} from '../assets/catalog.js'
import {cityCatalog} from '../assets/city.js'
import {blades} from '../vegetation/grove.js'
import {vegetation} from '../../botany.js'
import {prototype} from '../assets/collection.js'
import {collectionView,placement} from '../lod/collection.js'
import {coastalEnvironment} from '../lighting/coastal.js'
import {reference} from '../showcase/reference.js'
import {releaseShadow} from './standby.js'

// A separate scene, sharing the renderer and the model cache. Furniture
// here never goes through bindProp and cannot be hit in the street.
export function studio(models,store,materials,decorate,city){
 const {props}=models
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.04,180)
 const sky=atmosphere(),sun=new T.DirectionalLight(),fill=new T.HemisphereLight()
 const group=new T.Group(),reserve=new T.Group()
 reserve.visible=false;scene.add(reserve)
 scene.background=new T.Color('#bccfcd')
 scene.fog=new T.FogExp2('#bccfcd',.018)
 sun.castShadow=true
 sun.shadow.mapSize.set(1536,1536)
 Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:240})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.012;sun.shadow.bias=-.00015
 const floor=new T.Mesh(new T.PlaneGeometry(170,170),
   new T.MeshStandardMaterial({color:'#dbcbb2',roughness:.92}))
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true
 scene.add(floor,sun,sun.target,fill)
 const light=new T.PointLight(0xffe6c6,0,18,1.8)
 light.position.set(-2.2,3.8,-1.7)
 scene.add(light)
 const pedestal=new T.Mesh(new T.CylinderGeometry(1,1.035,.13,80),
   new T.MeshStandardMaterial({color:'#e4ddc9',roughness:.78}))
 pedestal.position.y=-.065;floor.position.y=-.134
 pedestal.castShadow=pedestal.receiveShadow=true
 scene.add(pedestal)
 const own=new Set()
 let bush
 city.traverse(o=>{if(o.geometry?.name==='Seto.Copa')bush=o.geometry})
 function planted(id){
   function place(geometry,matrix,managed=false,material=geometry.userData.finishMaterial){
     const mesh=new T.InstancedMesh(geometry,material,matrix.length)
     if(managed)mesh.userData.vegetation='managed'
     for(const [i,m] of matrix.entries()){
       mesh.setMatrixAt(i,m)
       mesh.setColorAt(i,new T.Color(0xffffff))
     }
     mesh.castShadow=mesh.receiveShadow=true
     group.add(mesh)
   }
   if(id==='plant.grass'){
     width=1.38;height=.13;distance=1.43
     const low=blades(true)
     own.add(low.geometry);own.add(low.material)
     place(low.geometry,[new T.Matrix4()],false,low.material)
   }else if(id==='plant.shrub'||id==='plant.hedge'){
     const single=id==='plant.shrub'
     width=single?2.16:4.85;height=.54;distance=single?3.42:4.62
     bush??=vegetation().Seto
     const poses=[]
     const n=single?0:3
     for(let i=-n;i<=n;i++)poses.push(new T.Matrix4().makeRotationY(i*2.35).setPosition(i*.53,.5,0))
     place(bush,poses,single)
   }else{
     const pine=id==='tree.pine',olive=id==='tree.olive'
     const shape=props[pine?'Pino':olive?'Olivo':'Cipres']
     const scale=pine?7.25:1
     width=pine?7.61:olive?4.7:3.98
     height=pine?4.28:olive?1.83:3.05
     distance=pine?18.62:olive?8.82:13.05
     const pose=[new T.Matrix4().makeScale(scale,scale,scale)]
     place(shape,pose);place(shape.userData.crown,pose)
   }
 }
 let width=1,height=1,distance=2,finish,selector,source,item,standIn
 let library=catalog,view=presentation(scene,store,{decorate,library})
 const collection=collectionView(scene,store)
 const environment=coastalEnvironment()
 const inspector={
   retry(){view.retry();collection.retry()},
   suspend(){
     collection.suspend()
     view.before(camera,1,{enabled:false});view.after()
   },
   stats(){
     const a=collection.stats(),b=view.stats()
     const primary=reserve.visible||!group.visible?a:b
     return {...primary,errors:[...a.errors,...b.errors],standIn:reserve.visible}
   }
 }
 function clear(){
   collection.clear()
   standIn?.dispose();standIn=null;item=null;reserve.visible=false
   view.retry()
   view.before(camera,1,{enabled:false});view.after()
   scene.remove(group)
   group.visible=true
   group.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
   group.clear()
   for(const resource of own)resource.dispose()
   own.clear()
   source=finish=selector=null
 }
 function mount(id){
   clear()
   if(!id){releaseShadow(sun);return}
   if(id.startsWith('collection.')){
     const asset=catalog.get(id),key=asset.node
     if(prototype[key])mount(prototype[key])
     const sizes={
       palmera:[8,4.62,20.2],pino:[10,5.1,21.8],olivo:[5,1.9,8.85],naranjo:[3.5,1.61,7.44],
       adelfa:[2.7,1.27,5.5],banco_paseo:[2.16,.47,3.55],papelera:[1.05,.48,2.1],farola:[2.8,2.19,9.43],
       banco_hormigon:[2.41,.29,3.58],mesa_terraza:[1.28,.39,1.88],silla_terraza:[1.15,.42,2],
       sombrilla_terraza:[4.1,1.5,7.3],tumbona:[2.39,.45,3.46],sombrilla_playa:[3.2,1.38,6.43],
       mesa_picnic:[2.85,.41,4.33]
     }
     source=asset;selector=id
     ;[width,height,distance]=sizes[key]??[5.6,.89,key==='todoterreno'?9.4:7.94]
     const reverse=asset.front.startsWith('+Z')
     item=placement(key,0,0,0,reverse?Math.PI:0,1,{fallback:{visible:true},
       original:key==='furgoneta'?'Pinar':'Cala'})
     collection.set([item])
     pedestal.scale.set(width*.68,1,width*.68)
     return
   }
   if(id.startsWith('surface.')){
     const key=id.split('.')[1],spec=surfaces[key]
     height=.82;width=2.86;distance=4.05
     const radius=.553
     const panel=new T.Mesh(new T.BoxGeometry(1.7,1.65,.21),materials.material(key))
     const ball=new T.Mesh(new T.SphereGeometry(radius,72,48),materials.material(key,{},spec.layer!=null))
     const uv=ball.geometry.getAttribute('uv')
     for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.PI*2*radius,uv.getY(i)*Math.PI*radius)
     panel.position.set(.24,.825,.18);ball.position.set(-.831,radius,-.39)
     group.add(panel,ball)
     own.add(panel.geometry);own.add(ball.geometry)
     for(const m of [panel,ball])m.castShadow=m.receiveShadow=true
     const baseline=new T.MeshStandardMaterial({color:spec.color,roughness:.87})
     own.add(baseline)
     finish={meshes:[panel,ball].map(mesh=>({mesh,enhanced:mesh.material,
       baseline:spec.layer==null?baseline:mesh.material}))}
   }else if(id==='tree.palm'){
     height=4.18;width=6.9;distance=17.9
     const b=avenue(group,()=>0,{Seto:props.Banco})
     b.palm(0,0,6.45,.91,random(881));b.flush()
     for(const m of group.children){
       if(m.geometry.name.startsWith('Palmera.'))own.add(m.geometry)
       own.add(m.material)
     }
   }else if(catalog.get(id).vegetation)planted(id)
   else{
     const d=catalog.get(id),geometry=props[Object.keys(d.bindings)[0]]
     const bench=id==='street.bench'
     width=bench?2.16:1.04;height=.47;distance=bench?3.29:2.08
     const mesh=new T.InstancedMesh(geometry,geometry.userData.finishMaterial,1)
     mesh.setMatrixAt(0,new T.Matrix4());mesh.setColorAt(0,new T.Color(0xffffff))
     mesh.castShadow=mesh.receiveShadow=true
     group.add(mesh)
   }
   scene.add(group)
   pedestal.scale.set(width*.68,1,width*.68)
   selector=id
 }
 function render(renderer,state,s,enhanced,options){
   const {orbit,lift,zoom}=state
   camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
   const radius=distance*zoom*Math.max(1,1.12/camera.aspect)
   const vehicle=source?.group==='vehicle'
   const theta=(finish ? -.12 : vehicle ? .82 : .51)+orbit,angle=T.MathUtils.clamp(.205+lift*.48,.02,1.42)
   camera.position.set(Math.sin(theta)*radius*Math.cos(angle),height+Math.sin(angle)*radius,-Math.cos(theta)*radius*Math.cos(angle))
   camera.lookAt(0,height,0)
   updateSky(sky,s.rhythm.h,s.rhythm.light,s.t)
   sun.castShadow=renderer.shadowMap.enabled
   sunlight(sky,sun,fill,0,height,0)
   fill.intensity+=.19
   light.intensity=28*(1-s.rhythm.light)
   scene.environment=state.flags.reflections?environment:null
   scene.environmentIntensity=.12+.4*s.rhythm.light
   scene.background.copy(sky.skyEdge.value)
   scene.fog.color.copy(scene.background)
   for(const m of group.children)if(m.material?.userData.breeze)m.material.userData.breeze.value=s.t
   if(finish)for(const m of finish.meshes)m.mesh.material=enhanced&&state.flags.materials?m.enhanced:m.baseline
   const useCollection=source&&(enhanced||state.reference==='low')
   group.visible=!useCollection
   reserve.visible=false
   if(useCollection){
     const q=state.flags
     collection.before(camera,renderer.domElement.height,state.profile,{
       force:enhanced?'real':'low',night:1-s.rhythm.light,clock:s.t,lights:q.lamps,
       brake:q.brake,blink:q.blink,reverse:q.reverse,breeze:q.wind,trim:q.materials,
       vehicle:{...state.vehicle,travel:s.t*2.85}
     })
     if(!collection.root.visible){
       if(prototype[source.node])group.visible=true
       else if(collection.stats().errors.length){
         // Draw the same local stand-in as the promenade when both levels
         // are missing. Build it lazily, never request another remote file.
         standIn??=reference(reserve,models,[item])
         reserve.visible=true
         standIn.update()
       }
     }
   }else if(enhanced||source&&state.reference==='prototype'){
     const next=source?catalog:cityCatalog(state.choice,state.profile.id==='eco')
     if(next!==library){
       view.dispose()
       library=next
       view=presentation(scene,store,{decorate,library})
     }
     materials.active.value=state.flags.materials
     view.before(camera,renderer.domElement.height,options)
   }
   try{renderer.render(scene,camera)}finally{view.after();collection.after()}
   return camera
 }
 return {mount,render,environment,get view(){return source?inspector:view},get id(){return selector},clear}
}
