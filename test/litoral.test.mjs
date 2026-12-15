import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Scene,Matrix4} from 'three'
import {litoral,crowd,vehicles} from '../src/litoral.js'

const raw=readFileSync('assets/Litoral.glb')
const models=await litoral(Uint8Array.from(raw).buffer)
test('Los comensales dejan la mochila al sentarse y cada postura mantiene la misma articulación',()=>{
 const walking=models.part('AlexTorso'),seated=models.part('AlexSentado')
 assert.ok(seated.offset.equals(walking.offset))
 for(const m of [walking,seated])m.geometry.computeBoundingBox()
 assert.ok(walking.geometry.boundingBox.max.z>.29)
 assert.ok(seated.geometry.boundingBox.max.z<.15)
 assert.ok(seated.geometry.boundingBox.max.y>.6)
 assert.equal(seated.geometry.attributes.position.count,196)
 const {state,draw,mesh,matrix}=fixture()
 const actor={p:[1,0],origin:[1,0],type:'diner',a:0,seed:.3,v:0,sitting:.85}
 state.people=[actor]
 draw()
 assert.equal(mesh('AlexTorso').count,0)
 const hip=matrix('AlexSentado').elements[13]
 assert.ok(hip>.85&&hip<.9)
 state.people=[{...actor,type:'local'}]
 draw()
 assert.equal(mesh('AlexSentado').count,0)
 matrix('AlexTorso')
})

function fixture(height=()=>0){
 const scene=new Scene(), render=crowd(scene,height,models)
 const car={p:[0,-4],seed:.14,v:6,a:0,travelled:0}
 const state={player:()=>[0,0],traffic:[car],people:[],extras:[],rhythm:{light:1,party:false},event:'',t:0,foot:null}
 const mesh=k=>scene.getObjectByName(k)
 function matrix(k){
   const m=new Matrix4()
   assert.ok(mesh(k).count>0,k)
   mesh(k).getMatrixAt(0,m)
   assert.ok(m.elements.every(Number.isFinite))
   return m
 }
 return {car,state,mesh,matrix,draw:(high=true)=>render(state,.016,high)}
}

test('Los dos HTML incluyen el GLB completo sin depender de un servidor',()=>{
 for(const file of ['Brisa.html','Litoral.html']){
   const payload=readFileSync(file,'utf8').match(/window\.litoral="([^"]+)"/)[1]
   assert.ok(raw.equals(gunzipSync(Buffer.from(payload,'base64'))),file)
 }
})

test('Modelos completos y versiones ligeras de los tres vehículos',()=>{
 function triangles(g){
   assert.ok(g.index.count>0 && g.index.count%3===0)
   for(const a of ['position','normal','color','finish'])assert.ok(g.attributes[a].array.every(Number.isFinite))
   assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
   return g.index.count/3
 }
 for(const v of vehicles){
   const detail=['Chasis','IF','DF','IT','DT'].reduce((n,k)=>n+triangles(models.part(v+k).geometry),0)
   assert.ok(detail>7*triangles(models.part(v+'Lejos').geometry))
 }
 for(const k of ['Boreal','Banco','Papelera'])triangles(models.props[k])
})

test('Ruedas, frenos y transición de detalle sin saltos de origen',()=>{
 const {car,mesh,matrix,draw}=fixture()
 draw()
 const wheel=matrix('CalaIF'), lamps=mesh('CalaChasis').geometry.attributes.lamps
 assert.ok(lamps.getY(0)<1)
 car.travelled=1;car.braking=true;draw()
 assert.equal(lamps.getY(0),3)
 assert.ok(!matrix('CalaIF').equals(wheel))
 car.p[1]=-58;draw()
 assert.equal(mesh('CalaChasis').count,1)
 car.p[1]=-70;draw()
 assert.equal(mesh('CalaChasis').count,0)
 assert.equal(mesh('CalaIF').visible,false)
 const m=matrix('CalaLejos')
 assert.equal(m.elements[12],0)
 assert.equal(m.elements[14],-70)
 car.p[1]=-58;draw()
 assert.equal(mesh('CalaLejos').count,1)
 car.p[1]=-54;draw()
 assert.equal(mesh('CalaLejos').count,0)
 draw(false)
 assert.equal(mesh('CalaLejos').count,1)
})

test('Álex y Ona mueven sus articulaciones y se ocultan al salir de escena',()=>{
 const {state,mesh,matrix,draw}=fixture()
 const ona={seed:.65,p:[1,-2],v:1,a:0,travelled:0}
 Object.assign(state,{people:[ona],foot:{},angle:0,speed:2})
 draw()
 const arm=matrix('AlexBrazoI'),leg=matrix('OnaPiernaD')
 ona.travelled=.3;draw()
 assert.ok(!matrix('AlexBrazoI').equals(arm))
 assert.ok(!matrix('OnaPiernaD').equals(leg))
 state.foot=null;ona.p[0]=120;draw()
 for(const k of ['AlexTorso','OnaTorso','AlexBrazoI','OnaPiernaD'])assert.equal(mesh(k).visible,false)
})

test('Los dos niveles de cabeza conservan el pivote y los gestos se animan en reposo',()=>{
 const {state,draw,matrix,mesh}=fixture()
 for(const [name,seed] of [['Alex',.21],['Ona',.73]]){
   const key=name+'Cabeza',far=key+'Lejos'
   const detail=models.part(key),simple=models.part(far)
   assert.ok(detail.offset.equals(simple.offset))
   assert.ok(detail.geometry.index.count>5*simple.geometry.index.count)
   const local={p:[0,1],type:'local',a:0,seed,v:0}
   state.extras=[local];state.t=0;draw()
   const a=matrix(key)
   state.t=1;draw()
   assert.ok(!a.equals(matrix(key)))
   assert.equal(mesh(far).count,0)
   local.p=[0,25];draw()
   assert.equal(mesh(key).count,0)
   assert.ok(matrix(far).elements[13]>1.28)
   assert.equal(mesh('Contacto').count,1)
 }
})

test('Los tres turismos siguen la rampa y el peralte con las cuatro ruedas, también al cambiar de detalle',()=>{
 const height=(x,z)=>15+x*.053-z*.19
 const {car,matrix,draw}=fixture(height)
 for(const [name,seed] of [['Cala',.3],['Serra',.65],['Pinar',.85]]){
   car.seed=seed;car.a=.35;car.p=[-7,5];draw()
   const body=matrix(name+'Chasis')
   const [e,f,g]=[body.elements[1],body.elements[5],body.elements[9]]
   assert.ok(f<1&&Math.abs(g)>.1)
   for(const w of ['IF','DF','IT','DT']){
     const m=matrix(name+w).elements
     const r=models.part(name+w).offset.y
     const [x,y,z]=[12,13,14].map(i=>m[i]-r*m[i-8])
     assert.ok(Math.abs(y-height(x,z))<.005)
   }
   car.p=[-75,5];draw()
   const far=matrix(name+'Lejos').elements
   assert.deepEqual([far[1],far[5],far[9]],[e,f,g])
 }
})
