import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {box,Surface} from '../src/art.js'
import {dist,lineX} from '../src/geo.js'
import {distance} from '../src/coastRoute.js'
import {simulation,move} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {coast,villasBeach} from '../src/coastal.js'
import {trips,tripGroups,jump} from '../src/trips.js'
import {footHeight} from '../src/paseo.js'
import {isVillasLink} from '../src/villas.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const alt={...map,street:null,inland:inlandPlan(map)}
const {paths,props,walls}=map.street.villas

function* samples(p){
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],n=Math.ceil(dist(a,b)/.25)
   for(let j=0;j<=n;j++)yield a.map((v,k)=>v+(b[k]-v)*j/n)
 }
}

test('Desde Bernat Artola se puede cruzar el paseo, acceder a las villas y bajar al mar',()=>{
 const games=[map,alt].map(m=>simulation(m))
 assert.equal(paths.length,36)
 assert.equal(paths.filter(r=>r.wood).length,15)
 assert.equal(paths.filter(r=>isVillasLink(r.id)).length,10)
 let count=0
 for(const {id,p,wood} of paths){
   if(isVillasLink(id)){
     const original=map.roads.find(r=>r.id===id)
     assert.deepEqual(p[0],original.p[0])
     assert.deepEqual(p.at(-1),original.p.at(-1))
   }
   for(const q of samples(p)){
     const r=id==='paseo'?2:1.04
     for(const s of games)assert.ok(s.walkable(q,r),id+' en '+q)
     if(wood)assert.ok(q[0]<games[0].edge(q[1])-17.6)
     count++
   }
 }
 assert.ok(count>=13800)
 assert.ok(paths.reduce((m,r)=>m+distance(r.p),0)>3416)
})

test('Ambos lados de la calzada y las entradas de las villas conservan el paso',()=>{
 const s=simulation(map)
 const ids=[24030906,24034513,37853194,45561371,46261227,329262103,525637952,842370137]
 for(const id of ids){
   const {p}=map.roads.find(r=>r.id===id)
   for(const q of samples(p)){
     if(q[0]<map.street.villas.road(q[1])-18||q[1]< -1681)continue
     assert.ok(s.safe(q,1.26),id+' en '+q)
   }
 }
 for(const i of [1,2,3,4]){
   s.visit(i)
   for(let d=-6.46;d<6.26;d+=.22)assert.ok(s.walkable(move(s.foot,s.angle,d),.47),String(i))
 }
})

test('El mobiliario comparte posición con los obstáculos y los huecos del muro',()=>{
 const s=simulation(map)
 for(const {p} of [...props,...walls])assert.ok(s.blocked(p[0],p[1],.012))
 const taps=props.filter(v=>v.kind==='tap')
 assert.equal(taps.length,2)
 for(const {p} of taps)assert.ok(map.features.some(([id,q])=>id==='drinking_water'&&q[1]===p[1]))
 for(const {id,p} of paths){
   if(typeof id!=='string'||id==='paseo')continue
   for(const q of samples(p.slice(0,2)))assert.ok(s.safe(q,1.12))
 }
})

test('La zona norte dispone de llegada segura y espacio para la cámara en las dos ediciones',()=>{
 const coast=tripGroups.Costa
 const ids=[...coast.slice(coast.indexOf('la-corte'),coast.indexOf('farcha')),
   ...coast.slice(coast.indexOf('bernat-artola'),coast.indexOf('voramar')+1)]
 assert.equal(ids.length,16)
 for(const s of [simulation(map),simulation(alt)])for(const id of ids){
   jump(s,trips.find(v=>v.id===id))
   assert.ok(s.safe(s.car,1.35),id)
   if(s.foot)assert.ok(s.walkable(s.foot,.81),id)
   for(let j=0;j<(s.foot?6.6:9.6);j+=.1)assert.ok(!s.blocked(...move(s.player(),s.angle,-j),.52),id+' a '+j)
 }
})

test('Las suelas y la sombra pisan las losas y las pasarelas del norte en las dos ediciones',()=>{
 const {villas,torreon}=map.street
 for(const height of [map.street.pavement,footHeight(alt,alt.inland.height)]){
   for(const {p,id,wood} of paths){
     if(id==='paseo')for(const point of samples(p))assert.ok(height(point)>=.032)
     else if(typeof id==='string'){
       const [x,z]=p.at(-1)
       assert.equal(height([x-.25,z]),wood?.018:.024)
       assert.equal(height([x+2,z]),0)
     }
   }
   for(const point of samples(torreon.paths[0].p))assert.equal(height(point),.035)
   assert.equal(height([-63.7,157.7]),.018)
   assert.equal(height([35,93]),.006)
   assert.equal(height(villas.at(-310,-14)),0)
   assert.equal(height([20,-1800]),0)
 }
})

test('Los enlosados, las pasarelas, la arena y las luces conservan valores finitos',()=>{
 const scene=new Scene(),lights=[],trees=[],height=map.street.height
 const paving=new Surface(),gravel=new Surface(),sand=new Surface()
 const palm=(...p)=>trees.push(p)
 villasBeach(sand,map,height)
 coast({scene,map,height,lights,palm,plants:{Seto:box,Flor:box},gravel,paving})
 for(const surface of [paving,gravel,sand])assert.ok(surface.p.length&&surface.p.every(Number.isFinite))
 // 133 farolas en dos filas, una por franja crema (agosto de 2024), y dos candelabros.
 assert.equal(lights.length,135)
 const delMar=trees.filter(([x,z])=>z>=-1481&&z< -1460&&x>map.street.villas.road(z))
 assert.equal(trees.length-delMar.length,101)
 assert.deepEqual(delMar.map(p=>p[1]),[-1480.86,-1475.82,-1470.98,-1465.33,-1460.5])
 for(const m of scene.children)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 for(let i=0;i<sand.p.length;i+=3)assert.ok(sand.p[i]+22.999<=lineX(map.shore,sand.p[i+2]))
})
