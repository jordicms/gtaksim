import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist,yaw} from '../src/geo.js'
import {pickAction} from '../src/touch.js'
import {following} from '../src/traffic.js'
import {oliveresPass,deck,portal,spring,arch,span,north} from '../src/oliveresPass.js'
import {Scene,BoxGeometry} from 'three'
import {embankment,vault,buildPass} from '../src/oliveresPassView.js'
import {Surface} from '../src/art.js'
import {jump,trips} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {pass,height}=map.street
const {road,walk,station,along,lateral,heading,angle,half}=pass
const near=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<e,a+' ≠ '+b)

test('El Passeig deja gálibo, las dos rampas empalman sin escalón y las calles paralelas conservan la cota',()=>{
 assert.ok(pass.path.walk&&!pass.trunk.walk)
 assert.ok(!oliveresPass({roads:[pass.path]},height,[]))
 near(dist(road(pass.left),pass.begin),0)
 near(dist(road(pass.cut),pass.trunk.p[1]),0)
 near(dist(road(pass.right),pass.trunk.p[2]),0)
 near(dist(walk(-half),pass.entry),0)
 near(dist(walk(half),pass.exit),0)
 for(let t=north-3;t<=span+3;t+=.25){
   for(const d of [-deck,-1.49,0,1.49,deck]){
     const p=road(t,d),v=pass.roadHeight(...p)
     near(station(...p),t)
     if(Math.abs(t)<=4)assert.ok(v-height(...p)>spring+arch+.74)
     if(t<=north||t>=span)near(v,height(...p))
     const prev=road(t-.25,d)
     assert.ok(Math.abs(v-pass.roadHeight(...prev))<.25*.129)
   }
   for(const d of [-13,-9,9,13])near(pass.lift(...road(t,d)),0)
 }
 for(const k of [-1,1])for(const t of [-4,4]){
   const edge=walk(k*half,pass.sideEdge(t,k))
   near(station(...edge),t)
   assert.ok(pass.banks.some(b=>b.p.some(p=>dist(p,edge)<1e-6)))
 }
})

test('Se puede atravesar corriendo por el centro y los dos bordes. Los muros no permiten subir de nivel',()=>{
 const s=simulation(map)
 s.free()
 for(const d of [-1.7,0,1.7])for(const k of [-1,1]){
   s.foot=walk(-k*15,d);s.angle=heading+(k>0?0:Math.PI)
   assert.equal(s.underpass,false)
   for(let j=0;j<175;j++){
     s.tick(1/60,{up:true,run:true})
     const u=k*along(...s.foot)
     near(lateral(...s.foot),d)
     near(u,-15+(j+1)*.175)
     if(Math.abs(u)<half)assert.ok(s.underpass)
   }
   assert.equal(s.underpass,false)
 }
 for(const k of [-1,1]){
   s.foot=walk(-14);s.angle=heading
   for(let j=0;j<80;j++)s.tick(1/60,{up:true,run:true})
   assert.ok(s.underpass)
   s.angle=heading+k*Math.PI/2
   for(let j=0;j<66;j++)s.tick(1/60,{up:true,run:true})
   assert.ok(s.underpass)
   near(along(...s.foot),0)
   near(lateral(...s.foot),k*(portal-.32),.004)
   assert.ok(!s.walkable(walk(0,k*(portal+.12))))
 }
})

test('Un coche sobre la bóveda no ofrece la puerta al peatón del nivel inferior ni le cede el paso',()=>{
 const s=simulation(map)
 s.free();s.foot=walk(-14);s.angle=heading
 s.car=road(0);s.parkAngle=angle
 for(let j=0;j<80;j++)s.tick(1/60,{up:true,run:true})
 assert.ok(s.underpass&&dist(s.car,s.foot)<.5)
 assert.deepEqual(s.rides(),[])
 assert.ok(s.garageReason('gt'))
 s.toggle()
 assert.ok(s.underpass)
 s.car=road(46)
 const v={p:road(-4),a:angle,seed:.3,v:8}
 const state={...s,traffic:[v],underpass:false}
 assert.ok(following(v,angle,state,11)<3)
 state.underpass=s.underpass
 assert.equal(following(v,angle,state,11),11)
 s.free(s.net.snap(road(0),true,true))
 s.tick(1/60)
 assert.ok(s.goal,'El GPS no da por alcanzado un punto de la carretera superior')
 s.traffic=[{...v,p:road(0)}]
 assert.deepEqual(s.rides(),[])
 s.people=[{p:road(0),v:0}]
 s.neighbours()
 assert.equal(s.speaker,null)
 assert.equal(pickAction(s,0,0,()=>[0,0]),undefined)
 jump(s,trips.find(t=>t.id==='ferrocarril'))
 assert.ok(s.foot&&!s.underpass)
})

test('Se puede recorrer la calzada elevada en los dos sentidos y bajar del coche sin caer al paso',()=>{
 const s=simulation(map)
 for(const k of [-1,1]){
   s.free()
   s.car=road(-k*91,k*1.35);s.parkAngle=s.angle=angle+(k<0?Math.PI:0)
   s.near=s.net.snap(s.car);s.speed=14
   for(let i=0;i<870&&station(...s.car)*k<91;i++){
     s.angle=yaw(s.car,road(station(...s.car)+k*5,k*1.35))
     s.traffic=[];s.tick(1/60,{up:s.speed<15})
     assert.equal(s.damage,0)
   }
   assert.ok(station(...s.car)*k>=91)
 }
 s.travel(s.net.snap(road(0),true,true));s.car=road(0);s.angle=angle
 s.toggle()
 assert.ok(s.foot&&!s.underpass)
 s.angle=heading+Math.PI
 for(let j=0;j<60;j++)s.tick(1/60,{up:true,run:true})
 assert.ok(!s.underpass&&Math.abs(along(...s.foot))<deck)
 s.toggle()
 assert.equal(s.foot,null)
})

test('Piedra, intradós, arcenes y pintura tienen caras válidas y el pavimento sigue el nivel inferior',()=>{
 const surfaces=Array.from({length:5},()=>new Surface())
 const [asphalt,paint,rock,shell,lamps]=surfaces
 const batch={add(shape,color,...args){
   assert.ok(shape&&color&&args.every(Number.isFinite))
   assert.ok(args.slice(3,6).every(x=>x>0))
 }}
 embankment(pass,height,{asphalt,paint},batch,rock,{Pino:{},Olivo:{}},{Seto:{}},new Surface())
 vault(pass,height,batch,rock,shell,lamps)
 for(const surface of surfaces){
   assert.ok(surface.p.length>0&&surface.p.every(Number.isFinite))
   assert.equal(surface.p.length,surface.uv.length*1.5)
   assert.ok(surface.uv.every(Number.isFinite))
 }
 near(shell.p[1],height(shell.p[0],shell.p[2])+.035)
 for(let i=0;i<asphalt.p.length;i+=3){
   const [x,y,z]=asphalt.p.slice(i,i+3)
   near(y,pass.roadHeight(x,z),.002)
 }
})

test('Todos los grupos del paso tienen esfera de recorte desde el primer fotograma',()=>{
 const scene=new Scene(),buildings=[],shape=new BoxGeometry()
 const material=()=>{}
 buildPass(scene,pass,height,{asphalt:new Surface(),paint:new Surface()},{Pino:shape,Olivo:shape},{Seto:shape},buildings,material)
 for(const [i,ids] of [[0,[2,5]],[1,[0,5]],[3,[2,5]],[4,[5]]]){
   const {geometry,material:mat}=buildings[i],{uv}=geometry.attributes
   assert.equal(mat.onBeforeCompile,material)
   const layers=new Set()
   for(let j=0;j<uv.count;j+=3){
     const layer=uv.getX(j)
     assert.equal(uv.getX(j+1),layer)
     assert.equal(uv.getX(j+2),layer)
     layers.add(layer)
   }
   assert.deepEqual(layers,new Set(ids))
 }
 assert.equal(buildings.length,5)
 for(const mesh of buildings){
   const b=mesh.geometry.boundingSphere
   assert.ok(b&&b.radius>0&&b.radius<98&&b.center.toArray().every(Number.isFinite))
 }
})
