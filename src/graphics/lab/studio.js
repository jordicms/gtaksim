import * as T from 'three'
import {avenue} from '../../avenue.js'
import {random} from '../../geo.js'
import {atmosphere,updateSky,sunlight} from '../../sky.js'
import {presentation} from '../assets/presentation.js'
import {surfaces} from '../materials/surfaces.js'
import {catalog} from '../assets/catalog.js'

// A separate scene, sharing the renderer and the model cache. Furniture
// here never goes through bindProp and cannot be hit in the street.
export function studio(props,store,materials,decorate){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.04,180)
 const sky=atmosphere(),sun=new T.DirectionalLight(),fill=new T.HemisphereLight()
 const group=new T.Group()
 scene.background=new T.Color('#bccfcd')
 scene.fog=new T.FogExp2('#bccfcd',.039)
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
 let width=1,height=1,distance=2,finish,selector
 const view=presentation(scene,store,{decorate})
 function clear(){
   scene.remove(group)
   group.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
   group.clear()
   for(const resource of own)resource.dispose()
   own.clear()
   finish=selector=null
 }
 function mount(id){
   clear()
   if(!id)return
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
   }else{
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
   const theta=(finish?-.12:.51)+orbit,angle=T.MathUtils.clamp(.205+lift*.48,.02,1.42)
   camera.position.set(Math.sin(theta)*radius*Math.cos(angle),height+Math.sin(angle)*radius,-Math.cos(theta)*radius*Math.cos(angle))
   camera.lookAt(0,height,0)
   updateSky(sky,s.rhythm.h,s.rhythm.light,s.t)
   sunlight(sky,sun,fill,0,height,0)
   fill.intensity+=.19
   light.intensity=28*(1-s.rhythm.light)
   scene.background.copy(sky.skyEdge.value)
   scene.fog.color.copy(scene.background)
   for(const m of group.children)if(m.material?.userData.breeze)m.material.userData.breeze.value=s.t
   if(finish)for(const m of finish.meshes)m.mesh.material=enhanced&&state.flags.materials?m.enhanced:m.baseline
   if(enhanced)view.before(camera,renderer.domElement.height,options)
   try{renderer.render(scene,camera)}finally{view.after()}
   return camera
 }
 return {mount,render,view,get id(){return selector},clear}
}
