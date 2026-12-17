import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {promenade,views,cameraRig,seaSide,sandHeight,shore,walk} from '../src/graphics/showcase/layout.js'
import {planDetail,coverage} from '../src/graphics/lod/collection.js'
import {profile,profileIds} from '../src/graphics/quality/profiles.js'
import {batches} from '../src/graphics/showcase/batches.js'

const viewport={width:1280,height:720}
const cam=()=>new T.PerspectiveCamera(54,16/9,.072,11500)
const at=(c,rig,id)=>{
 rig.set(id)
 rig.update(c,{zoom:1,lift:0,orbit:0},16/9)
}

test('El paseo de pruebas comparte anclajes y usa una sola disposición reproducible',()=>{
 const a=promenade(),b=promenade()
 assert.deepEqual(a.items.map(i=>i.transform.elements),b.items.map(i=>i.transform.elements))
 assert.equal(a.cars.length,6)
 assert.equal(a.tables.length,8)
 assert.equal(a.items.length,205)
 assert.equal(new Set(a.items.map(i=>i.asset.node)).size,21)
 for(const i of a.items){
   const [x,y,z]=i.transform.elements.slice(12)
   assert.ok(i.transform.determinant()>0)
   if(i.asset.group==='vehicle')assert.ok(x<0&&y===0)
   if(i.asset.group==='beach')assert.ok(x>walk&&x<shore&&y===sandHeight(x))
   if(i.asset.node==='banco_paseo'){
     const dir=new T.Vector3(0,0,1).transformDirection(i.transform)
     assert.ok(dir.x>.99)
   }
   if(i.asset.node==='mesa_terraza'){
     const nearest=Math.min(...a.items.filter(p=>p.asset.node==='sombrilla_terraza')
       .map(p=>Math.hypot(p.transform.elements[12]-x,p.transform.elements[14]-z)))
     assert.ok(nearest>.75&&nearest<1.6)
   }
 }
})

test('El encuadre da prioridad a cada familia en su vista y reserva sombras fuera de cámara',()=>{
 const rig=cameraRig(),camera=cam()
 const goals={
   'paseo-lab':['palmera','farola','banco_paseo','papelera'],
   'bancos-lab':['banco_paseo','papelera'],
   'terraza-lab':['sombrilla_terraza','silla_terraza','mesa_terraza'],
   'coches-lab':['roadster','superdeportivo'],
   'jardin-lab':['olivo','naranjo'],
   'orilla-lab':['sombrilla_playa','tumbona']
 }
 for(const [id] of views){
   at(camera,rig,id)
   const {items}=promenade()
   for(const name of profileIds){
     const quality=profile(name,viewport)
     const ready=planDetail(items,camera,720,quality)
     const high=ready.filter(i=>i.mix)
     const count=high.reduce((n,i)=>n+i.asset.lod[0].budget.triangles,0)
     assert.ok(count<=quality.detailTriangles)
     assert.ok(ready.length<items.length)
     if(name==='eco')assert.equal(high.length,0)
     if(name==='alto')for(const key of goals[id]??[]){
       assert.ok(high.some(i=>i.asset.node===key),id+' no muestra '+key)
     }
     const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4()
       .multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
     assert.ok(high.every(item=>frustum.intersectsBox(item.box)))
   }
 }
})

test('La cámara del paseo se mueve y vuelve exactamente al encuadre elegido',()=>{
 const rig=cameraRig(),camera=cam()
 at(camera,rig,'terraza-lab')
 const start=camera.matrixWorld.clone()
 rig.move({keys:{up:true,right:true},orbit:seaSide},1)
 rig.update(camera,{zoom:1,lift:0,orbit:0},16/9)
 assert.ok(!camera.matrixWorld.equals(start))
 at(camera,rig,'terraza-lab')
 assert.ok(camera.matrixWorld.equals(start))
})

test('La trama desaparece en reposo y las cuatro carrocerías ocupan el primer plano en Alto',()=>{
 const sample={}
 assert.equal(coverage(sample,0,0),0)
 assert.equal(coverage(sample,1,.105),.5)
 assert.equal(coverage(sample,1,.21),1)
 assert.equal(coverage(sample,1,.32),1)
 assert.equal(coverage(sample,0,1),0)
 const rig=cameraRig(),camera=cam()
 at(camera,rig,'coches-lab')
 const list=planDetail(promenade().items,camera,720,profile('alto',viewport),{featured:'vehicle',now:1})
 const cars=list.filter(i=>i.mix===1&&i.asset.group==='vehicle')
 assert.equal(cars.length,4)
 const {items}=promenade(),quality=profile('medio',viewport)
 for(let frame=0;frame<100;frame++){
   rig.update(camera,{zoom:1,lift:0,orbit:.025*frame},16/9)
   const next=planDetail(items,camera,720,quality,{now:frame/60})
   const price=next.reduce((n,i)=>n+(i.mix?i.asset.lod[0].budget.triangles:0),0)
   assert.ok(price<=quality.detailTriangles)
 }
})

test('El banco de referencia nunca registra impactos sobre el mobiliario del mapa',()=>{
 const scene=new T.Scene(),writer=batches(scene),shape=new T.BoxGeometry()
 const owner={visible:true}
 shape.userData.furniture={get engine(){throw Error('Registro indebido')}}
 writer.place(new T.Matrix4().makeTranslation(3,0,2),owner,()=>writer.add(shape,0xffffff,0,0,1,1,1,1))
 writer.flush()
 const mesh=scene.children[0],value=new T.Matrix4()
 mesh.getMatrixAt(0,value)
 assert.deepEqual(value.elements.slice(12),[3,0,3,1])
 owner.visible=false;writer.update()
 assert.equal(mesh.count,0)
 owner.visible=true;writer.update()
 assert.equal(mesh.count,1)
})
