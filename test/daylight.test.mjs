import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import * as T from 'three'
import {atmosphere,updateSky,sunlight,anchorShadow} from '../src/sky.js'
import {reflections,streetGlow} from '../src/lighting.js'
import {shoreGeometry,wavePixels} from '../src/water.js'
import {poolGeometry,poolIndex} from '../src/pools.js'
import {lineX} from '../src/geo.js'
import {tideLine} from '../src/strand.js'
import {rhythm} from '../src/sim.js'

const {shore}=JSON.parse(read('data/benicassim.json'))
const edge=z=>lineX(shore,z)
test('Cielo, luz de relleno y dirección de las sombras durante las 24 horas',()=>{
 const sky=atmosphere(),sun=new T.DirectionalLight(),fill=new T.HemisphereLight()
 const previous=new T.Vector3()
 for(let minute=0;minute<=1440;minute++){
   const {h,light}=rhythm(minute)
   updateSky(sky,h,light,minute)
   sunlight(sky,sun,fill,-5330,728,-293)
   assert.equal(sky.time.value,minute)
   for(const v of [sky.sunDir.value,sky.moonDir.value])assert.ok(Math.abs(v.length()-1)<1e-6)
   for(const c of [sun.color,fill.color,fill.groundColor,sky.skyEdge.value,sky.skyTop.value]){
     assert.ok(c.toArray().every(n=>Number.isFinite(n)&&n>=0))
   }
   assert.ok(Number.isFinite(sun.intensity)&&sun.intensity>=0)
   const source=sun.position.clone().sub(sun.target.position).normalize()
   assert.ok(source.dot(sky.sunDir.value)>.99999||source.dot(sky.moonDir.value)>.99999)
   if(minute===420)assert.ok(sky.gold.value>.8&&sky.sunDir.value.x>0)
   if(minute===800)assert.ok(sky.gold.value<.05&&source.y>.8)
   if(minute===1220)assert.ok(sky.gold.value>.7&&sky.sunDir.value.x<0)
   if(minute>0)assert.ok(previous.distanceTo(sky.sunDir.value)<.009)
   previous.copy(sky.sunDir.value)
 }
})
test('Las traslaciones inferiores a un texel no arrastran las sombras',()=>{
 const light=new T.DirectionalLight(),dir=new T.Vector3(.49,.73,-.46).normalize()
 Object.assign(light.shadow.camera,{left:-36,right:36})
 light.shadow.mapSize.set(2048,2048)
 const east=new T.Vector3(dir.z,0,-dir.x).normalize()
 const pitch=72/2048
 anchorShadow(light,dir,-4668,430,778)
 const here=light.target.position.clone()
 const f=here.dot(east)/pitch
 assert.ok(Math.abs(f-Math.round(f))<1e-8)
 for(const [step,expected] of [[.45,0],[.52,1],[-1.11,-1]]){
   const q=here.clone().addScaledVector(east,step*pitch)
   anchorShadow(light,dir,...q.toArray())
   assert.ok(Math.abs(light.target.position.clone().sub(here).dot(east)/pitch-expected)<1e-8)
 }
})
test('El reflejo cambia al mover el coche, saltar de hora y volver de Eco, sin mezclar caras',()=>{
 const scene=new T.Scene(),sky=atmosphere(),frames=[]
 const dome=new T.Mesh(new T.SphereGeometry(),new T.ShaderMaterial({uniforms:sky}));scene.add(dome)
 const environment={cube:{value:null},strength:{value:0},night:{value:0},vuelta:{value:0}},partes=[]
 const world={environment,dome,stream:{stats:()=>({revision:1}),reflections:()=>{}}}
 const car={paint:new T.MeshStandardMaterial(),glass:new T.MeshStandardMaterial(),root:new T.Group()}
 const original=new T.WebGLRenderTarget(1,1)
 let target=original,face,listo=false
 const renderer={
   compile:()=>assert.ok(target.isWebGLCubeRenderTarget),properties:{get:()=>({currentProgram:{isReady:()=>listo}})},
   coordinateSystem:T.WebGLCoordinateSystem,xr:{enabled:false},shadowMap:{autoUpdate:true},
   getRenderTarget:()=>target,getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,
   setRenderTarget:(t,f)=>{target=t;face=f},
   render:escena=>{
     // El fundido escribe en la que leen los cristales, y solo con la nueva acabada.
     if(escena!==scene){
       const {nueva,parte}=escena.children[0].material.uniforms
       assert.ok(!environment.cube.value||environment.cube.value===target.texture)
       assert.notEqual(nueva.value,target.texture);assert.equal(frames.length%6,0)
       if(face===0)partes.push(parte.value)
       return
     }
     assert.notEqual(environment.cube.value,target.texture)
     assert.equal(renderer.shadowMap.autoUpdate,false)
     assert.equal(!!renderer.shadowMap.needsUpdate,[0,12,18].includes(frames.length))
     renderer.shadowMap.needsUpdate=false
     frames.push(face)
   }
 }
 const draw=reflections(scene,renderer,car,world)
 updateSky(sky,10,1,0);draw(true,1,0)
 const first=environment.cube.value
 assert.deepEqual(frames,[0,1,2,3,4,5])
 // La primera entra entera.
 assert.deepEqual(partes,[1]);assert.equal(environment.vuelta.value,1)
 car.root.position.x=4
 // Lo nuevo espera a su sombreador: ni una cara, y sigue la vista de antes.
 for(let i=1;i<=3;i++){
   draw(true,1,i/1000)
   assert.equal(frames.length,6);assert.equal(environment.cube.value,first);assert.equal(target,original)
 }
 listo=true
 for(let i=1;i<=5;i++){
   draw(true,1,i/10)
   assert.equal(environment.cube.value,first)
   assert.equal(target,original)
 }
 draw(true,1,.6)
 assert.equal(frames.length,12);assert.equal(partes.length,1)
 // La siguiente entra poco a poco, sin cambiar de textura ni empezar otra a medias.
 for(let i=1;i<=6;i++){
   assert.equal(environment.vuelta.value,1)
   car.root.position.x+=.5;draw(true,1,.6+i*.1001)
   assert.equal(environment.cube.value,first);assert.equal(frames.length,12);assert.equal(target,original)
 }
 assert.ok(partes[1]>.1&&partes[1]<.2&&partes.slice(1).every((p,i,l)=>!i||p>l[i-1])&&partes.at(-1)===1)
 assert.equal(environment.vuelta.value,2)
 updateSky(sky,18,1,1.31);draw(true,1,1.31)
 assert.equal(frames.length,18)
 draw(false,1,1.32);assert.equal(environment.strength.value,0)
 draw(true,1,1.33);assert.equal(environment.strength.value,1)
 assert.equal(frames.length,24)
 assert.equal(renderer.shadowMap.autoUpdate,true)
 assert.equal(target,original)
})
test('Las luces lejanas se quedan en la calle al cambiar el origen y se apagan de día',()=>{
 const {update,uniforms:{lampMap,lampOrigin,lampStrength}}=streetGlow([[-862,36,-169,'tomas']])
 const sample=(x,z)=>lampMap.value.image.data[(x-lampOrigin.value.x)+256*(z-lampOrigin.value.y)]
 update(-862,-169,1);const peak=sample(-862,-169)
 assert.ok(peak>210&&sample(-862,-181)===0)
 update(-832,-141,1);assert.equal(sample(-862,-169),peak)
 update(-832,-141,0);assert.equal(lampStrength.value,0)
 update(-5347,-301,1);assert.ok(lampMap.value.image.data.every(v=>v===0))
})
test('El mar y la arena comparten todos los quiebros del litoral, también en los espigones',()=>{
 const {sea,beach}=shoreGeometry(edge,shore)
 const points=new Map()
 function mark(z,x){
   if(!points.has(z))points.set(z,[])
   points.get(z).push(x)
 }
 // Each bank of the two inlets has its own vertices. The landward side
 // of the hooked arm overlaps the inside strip of water by 55 cm.
 for(let i=0;i<sea.p.length;i+=18){
   mark(sea.p[i+2],sea.p[i]+3)
   mark(sea.p[i+17],sea.p[i+15]+3)
   if(sea.p[i+3]-sea.p[i]<600){
     mark(sea.p[i+5],sea.p[i+3]-.55)
     mark(sea.p[i+8],sea.p[i+6]-.55)
   }
 }
 const close=([x,z])=>points.get(z)?.some(a=>Math.abs(a-x)<.001)
 for(const p of tideLine(shore)){
   assert.ok(close(p),'costa en '+p)
   const [x,z]=p
   assert.ok(beach.p.some((v,i)=>i%3===0&&Math.abs(v-x)<=.231&&beach.p[i+2]===z),'arena en '+p)
 }
 for(const [x,z] of shore)assert.ok(beach.p.some((v,i)=>i%3===0&&Math.abs(v-x+23)<.001&&beach.p[i+2]===z),'arena seca en '+[x,z])
 assert.ok(sea.p.every(Number.isFinite)&&beach.p.every(Number.isFinite))
 assert.ok(Math.max(...Array.from(points.keys()))>=11500)
 const data=wavePixels()
 assert.deepEqual(data,wavePixels())
 for(let i=0;i<3;i++){
   const channel=data.filter((_,k)=>k%4===i)
   assert.ok(Math.max(...channel)-Math.min(...channel)>150)
 }
})
test('Las piscinas mantienen un plano horizontal y un borde seco incluso en una ladera',()=>{
 const {pools}=JSON.parse(read('data/benicassim.json'))
 const wet=poolIndex({pools})
 const bed=(x,z)=>15+x*.13-z*.06
 assert.equal(pools.length,2494)
 for(const p of pools){
   assert.ok(wet(...p[0],.1))
   const mesh=poolGeometry([p],bed)
   assert.ok(mesh.p.every(Number.isFinite))
   const ys=[]
   for(let j=0;j<mesh.p.length/3;j++)if(mesh.uv[2*j]<0)ys.push(mesh.p[3*j+1])
   assert.ok(ys.length>=3&&ys.every(y=>y===ys[0]))
   assert.ok(ys[0]>=Math.max(...p.map(v=>bed(...v))))
   assert.ok(Math.max(...mesh.p.filter((_,i)=>i%3===1))>ys[0])
 }
 const rectangle=[[0,0],[4,0],[4,8],[0,8]]
 const index=poolIndex({pools:[rectangle]})
 assert.ok(index(1,1,0)&&index(4.4,2,.56)&&!index(4.65,2,.56))
 const bound=p=>poolGeometry([p],bed).p.slice(1,2)
 assert.deepEqual(bound(rectangle),bound(rectangle.toReversed()))
})
