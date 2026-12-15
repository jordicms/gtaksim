import {vegetation} from './botany.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'

const el=s=>document.querySelector(s)
const set=(key,v)=>el(key).setAttribute('aria-pressed',String(v))
async function start(){
 const street=!!window.paseo,plants=street?vegetation():{}
 const bytes=Uint8Array.from(atob(window.paseo||window.litoral),c=>c.charCodeAt(0))
 window.paseo=window.litoral=null
 const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const {scenes}=await new GLTFLoader().parseAsync(raw,'')
 const find=name=>scenes.map(s=>s.getObjectByName(name)).find(Boolean)
 const catalog=street?[
  ['Coral','Terraza'],['Marina','Terraza'],['Olivo','Arbolado'],['Agave','Jardinería'],
  ['Cipres','Arbolado'],['Semaforo','Movilidad'],['Fachada','Comercio'],['Balcon','Vivienda']
 ]:[
  ['Cala','Compacto'],['Serra','Todocamino'],['Pinar','Furgoneta'],['Boreal','Moto urbana'],
  ['Alex','Peatón'],['Ona','Peatón'],['Banco','Mobiliario'],['Papelera','Mobiliario']
 ]
 const names={Alex:'Álex',Cipres:'Ciprés',Semaforo:'Semáforo',Balcon:'Balcón'}
 if(street)el('#far').hidden=true
 const canvas=el('canvas'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 renderer.toneMapping=T.NeutralToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.025,90)
 const controls=new OrbitControls(camera,canvas)
 controls.enablePan=false;controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.493
 const env=new RoomEnvironment(),gen=new T.PMREMGenerator(renderer)
 scene.environment=gen.fromScene(env,.04).texture;scene.environmentIntensity=.68
 env.dispose();gen.dispose()
 const sun=new T.DirectionalLight('#fff4de',2.05)
 sun.position.set(4,8,-3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-4,right:4,bottom:-4,top:4,near:.1,far:22})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.007;sun.shadow.bias=-.00015;sun.shadow.radius=4
 const ground=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.18,color:'#122836'}))
 ground.rotation.x=-Math.PI/2;ground.receiveShadow=true
 const rim=new T.DirectionalLight('#fff3c9',1.7);rim.position.set(-4,3,5)
 scene.add(ground,sun,rim)
 const plane=document.createElement('canvas');plane.width=plane.height=128
 const ctx=plane.getContext('2d'),g=ctx.createRadialGradient(64,64,5,64,64,64)
 g.addColorStop(0,'#0f1d29a0');g.addColorStop(.58,'#11223350');g.addColorStop(1,'#00000000')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(plane),transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.003;scene.add(shadow)
 let index=0,model,far=false
 const buttons=catalog.map(([name],i)=>{
   const b=document.createElement('button');b.textContent=names[name]||name;b.onclick=()=>choose(i)
   el('#selector').append(b);return b
 })
 function fit(){
   const w=canvas.clientWidth,h=canvas.clientHeight
   camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)
   const size=new T.Box3().setFromObject(model).getSize(new T.Vector3())
   const tall=street?[4,5].includes(index):index===4||index===5||index===7
   const aim=new T.Vector3(0,size.y*.47,0)
   const depth=Math.max(size.z,size.x)
   const distance=Math.max((size.y+.31*depth)*2.46,depth*2.35/camera.aspect)
   controls.target.copy(aim)
   const vec=street?new T.Vector3(index>=6?-.63:-.88,index>3?.21:.58,-1.47).normalize():new T.Vector3(tall?-.49:-.96,tall?.21:.39,index===6?-1.65:-1).normalize()
   camera.position.copy(aim).addScaledVector(vec,distance)
   controls.minDistance=distance*.32;controls.maxDistance=distance*2.6
   shadow.scale.set(size.x*1.7,size.z*1.45,1)
   controls.update()
 }
 let dirty=true
 function choose(i,low=false){
   dirty=true
   if(model)scene.remove(model)
   index=i;far=!street&&low&&i<3
   const [key,category]=catalog[i]
   model=find(key+(far?'Lejos':'')).clone()
   model.position.set(0,0,0)
   if(plants[key])model.add(new T.Mesh(plants[key],plants[key].userData.finishMaterial))
   let triangles=0
   model.traverse(o=>{
     if(o.name.endsWith('Lejos')&&!far)o.visible=false
     if(o.isMesh)o.castShadow=o.receiveShadow=true
   })
   model.traverseVisible(o=>{if(o.isMesh)triangles+=(o.geometry.index||o.geometry.attributes.position).count/3})
   scene.add(model)
   el('#category').textContent='0'+(i+1)+' / 08   ·   '+category
   el('h1').textContent=names[key]||key
   el('#stats').textContent=triangles.toLocaleString('es-ES')+' triángulos' +(!street&&i<3?(far?' · Distancia':' · Primer plano'):'')
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
   el('#far').disabled=i>=3;set('#far',far)
   fit()
 }
 el('#reset').onclick=()=>{controls.autoRotate=false;set('#spin',false);fit()}
 el('#spin').onclick=()=>{controls.autoRotate=!controls.autoRotate;set('#spin',controls.autoRotate)}
 el('#far').onclick=()=>choose(index,!far)
 addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')choose((index+(e.key==='ArrowLeft'?7:1))%8)})
 addEventListener('resize',fit)
 choose(0)
 controls.addEventListener('change',()=>dirty=true)
 document.addEventListener('click',()=>dirty=true)
 addEventListener('keydown',()=>dirty=true)
 addEventListener('resize',()=>dirty=true)
 renderer.render(scene,camera);dirty=false
 brisaLoading.done()
 renderer.setAnimationLoop(()=>{controls.update();if(dirty){renderer.render(scene,camera);dirty=false}})
}
start().catch(e=>{console.error(e);brisaLoading.fail('No se pudo abrir la colección.')})
