import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,IcosahedronGeometry} from 'three'
import {Surface,box} from '../src/art.js'
import {groynes,riprap,shelf,shelfGrid,nearStone} from '../src/groynes.js'
import {schoolBeach,schoolView} from '../src/sailingView.js'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {dist,move,yaw,buildingIndex} from '../src/geo.js'
import {catalog} from '../src/shops.js'
import {jump,trips,tripIndex} from '../src/trips.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {school}=map.street
const s=simulation(map)
const local=id=>catalog.find(r=>r.id===id)

test('El paseo de la escuela une los dos tramos de madera y abre los catorce caminos',()=>{
 const board=school.paths.find(t=>t.id===34437785)
 assert.equal(school.paths.length,14)
 assert.deepEqual(board.p[0],map.street.corte.paths.find(t=>t.id===34437785).p[0])
 assert.ok(map.street.terrers.paths.some(([a,b])=>Math.min(dist(board.p.at(-1),a),dist(board.p.at(-1),b))<.001))
 const hit=buildingIndex(map.buildings)
 let length=0
 for(const {id,p,w} of school.paths){
   for(let j=1;j<p.length;j++){
     const a=p[j-1],b=p[j],l=dist(a,b)
     length+=l
     for(let step=0;step<=Math.ceil(l/.1);step++){
       const q=move(a,yaw(a,b),Math.min(step*.1,l))
       assert.ok(s.walkable(q,.44),id+' · '+q)
       assert.ok(!hit(...q,w/2-.025),id+' · '+q)
       assert.ok(map.street.pavement(q)>0,id+' · '+q)
     }
   }
 }
 assert.ok(length>894&&length<895)
 const sand=new Surface()
 schoolBeach(sand,map,map.street.height)
 assert.ok(sand.p.length&&sand.p.every(Number.isFinite))
 assert.ok(school.outline.every((p,i,l)=>!i||p[1]>l[i-1][1]))
})

test('El restaurante está en la arena, el albergue en el lado interior y los locales del 60 comparten galería',()=>{
 const r=local('rogesmar-av-ferrandis-salva'),p=local('el-rincon-de-paco')
 assert.ok(r.address.endsWith('60')&&p.address===r.address)
 assert.deepEqual(r.wall.slice(0,2),p.wall.slice(0,2))
 assert.ok(p.p[1]>r.p[1]&&p.p[0]<map.street.x(p.p[1])-7)
 const bar=local('botavara'),hostel=local('albergue-argentina')
 assert.ok(bar.p[0]>map.street.x(bar.p[1])+60&&hostel.p[0]<map.street.x(hostel.p[1])-20)
 assert.equal(school.parasols.length,4)
 for(const [x,z] of school.parasols){
   assert.ok(!s.safe([x,z],.41))
   assert.ok(!school.near([x,z],1.9))
   assert.equal(map.street.pavement([x,z]),.086)
 }
 for(let d=1.7;d<=10;d+=.1)assert.ok(s.walkable(move(bar.p,bar.look,-d),.6))
 assert.ok(school.boats.length>=20)
 for(const [x,z] of school.boats){
   assert.ok(!s.safe([x,z],.41))
   assert.ok(!school.near([x,z],2.41))
 }
 for(const id of ['escuela-de-vela','pasarela-terrers','local-botavara']){
   jump(s,trips[tripIndex('?vista='+id)])
   assert.ok(s.foot&&s.walkable(s.foot,.44))
 }
})

test('Cada espigón genera piedra, poca profundidad y una franja de oleaje',()=>{
 assert.equal(groynes.length,18)
 const {data,width,height}=shelfGrid(map.shore)
 assert.equal(data.length,width*height*2)
 const cell=([x,z])=>2*(Math.floor((z-shelf[1])/2)*width+Math.floor((x-shelf[0])/2))
 for(const [,line] of groynes)for(const p of line){
   assert.ok(nearStone(...p))
   assert.equal(data[cell(p)+1],0)
 }
 assert.equal(data[cell([375,767])],255)
 assert.equal(data[cell([375,767])+1],255)
 assert.ok(!nearStone(375,767))
 assert.ok(data[cell([32.2,500])+1]<12)
 const scene=new Scene()
 riprap(scene,s.edge,new IcosahedronGeometry(1,0))
 const total=scene.children.reduce((sum,m)=>sum+m.count,0)
 assert.ok(total>3500&&total<5000)
 for(const m of scene.children)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
})

test('Las embarcaciones, los tablones y la puerta se dibujan con coordenadas válidas',t=>{
 const scene=new Scene(),signs=[],road=new Surface(),lights=[],trees=[]
 const ctx={fillRect(){},fillText(value){signs.push(value)}}
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 schoolView({scene,map,height:map.street.height,lights,palm:(...args)=>trees.push(args),
   props:{Banco:box},plants:{Seto:box},paving:road})
 assert.ok(signs.includes('ESCOLES DE LA MAR')&&signs.includes('BENICÀSSIM'))
 assert.ok(trees.length>=4&&lights.length>=4)
 assert.ok(road.p.length&&road.p.every(Number.isFinite))
 for(const m of scene.children){
   assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 }
})
