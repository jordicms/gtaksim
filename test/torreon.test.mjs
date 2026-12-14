import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {box,Surface} from '../src/art.js'
import {dist} from '../src/geo.js'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation,move} from '../src/sim.js'
import {towerBeds} from '../src/torreon.js'
import {towerBeach,torreonView} from '../src/torreonView.js'
import {trips,tripGroups,jump} from '../src/trips.js'
import {parking} from '../src/coastal.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
parking(map.street)
const alt={...map,street:null,inland:inlandPlan(map)}
const {paths,props,barriers}=map.street.torreon

test('Los senderos del Torreón dejan libre un metro a cada lado en ambas ediciones',()=>{
 const games=[map,alt].map(m=>simulation(m))
 assert.equal(paths.length,24)
 let length=0,samples=0
 for(const {id,p} of paths){
   assert.ok(p.length>=2)
   for(let i=1;i<p.length;i++){
     const a=p[i-1],b=p[i],d=dist(a,b),n=Math.ceil(d/.25)
     assert.ok(d>0)
     length+=d
     for(let j=0;j<=n;j++){
       const q=a.map((v,k)=>v+(b[k]-v)*j/n)
       samples++
       for(const game of games)assert.ok(game.safe(q,1),id+' en '+q)
     }
   }
 }
 assert.equal(samples,4663)
 assert.ok(Math.abs(length-1135.368)<.01)
 assert.equal(props.filter(p=>p.kind==='pine').length,21)
 assert.equal(props.filter(p=>p.kind==='palm').length,23)
})

test('El puente deja cruzar y sus barandillas, bancos y troncos detienen al personaje',()=>{
 for(const data of [map,alt]){
   const game=simulation(data),plan=(data.street||data.inland).torreon
   for(const p of towerBeds)assert.ok(game.blocked(...p,.2))
   for(const prop of props)assert.ok(game.blocked(...prop.p,.13),prop.kind)
   for(const {kind,a,b} of barriers){
     assert.ok(game.blocked((a[0]+b[0])/2,(a[1]+b[1])/2,.13),kind)
   }
   for(let z=121;z<148;z+=.29){
     for(const side of [-1,1]){
       assert.ok(game.blocked(...plan.at(z,side*4.68),.44))
       assert.ok(!game.blocked(...plan.at(z,side*2.7),.38))
     }
   }
 }
})

test('Las vistas de Farcha, el parque, la torre y la tarima tienen espacio para la cámara',()=>{
 const coast=tripGroups.Costa
 const ids=coast.slice(coast.indexOf('farcha'),coast.indexOf('jardin-torreon')+1)
 assert.equal(ids.length,6)
 for(const data of [map,alt]){
   const game=simulation(data)
   for(const id of ids){
     jump(game,trips.find(t=>t.id===id))
     assert.ok(game.safe(game.car,1.35)&&game.walkable(game.foot,.8),id)
     for(let d=0;d<=6.3;d+=.14){
       assert.ok(!game.blocked(...move(game.foot,game.angle,-d),.5),id+' a '+d)
     }
   }
 }
})

test('La pasarela y el parque generan geometría válida e iluminación',()=>{
 const scene=new Scene(),paving=new Surface(),gravel=new Surface(),sand=new Surface()
 const lights=[],trees=[],height=map.street.height
 towerBeach(sand,map,height)
 torreonView({scene,map,height,lights,palm:(...args)=>trees.push(args),plants:{Seto:box},
    props:{Pino:box},gravel,paving})
 for(const surface of [paving,gravel,sand]){
   assert.ok(surface.p.length>0&&surface.p.every(Number.isFinite))
 }
 assert.ok(trees.length===23&&lights.length===11)
 for(const points of [trees,lights])assert.ok(points.every(p=>p.every(Number.isFinite)))
 for(const m of scene.children){
   assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 }
})
