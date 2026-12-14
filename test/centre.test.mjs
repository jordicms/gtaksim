import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {buildingIndex,dist,project,elevation} from '../src/geo.js'
import {survey} from '../src/survey.js'
import {frontages} from '../src/fronts.js'
import {recipe,shell} from '../src/blocks.js'
import {station} from '../src/town.js'
import {simulation} from '../src/sim.js'

const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)
const h=elevation(map),fronts=frontages(map),solid=buildingIndex(map.buildings)
const {fixtures,streets}=map.street.town
test('La planta de la estación concuerda con OSM y deja libre el cruce ante el vestíbulo',()=>{
 const way=JSON.parse(read('data/atlas.json')).city.elements.find(e=>e.id===800511864)
 assert.equal(way.tags.building,'train_station')
 assert.equal(station.length,way.geometry.length-1)
 station.forEach((p,i)=>assert.ok(dist(p,project(way.geometry[i]))<.008))
 const s=simulation(map)
 assert.ok(s.blocked(-1560,-25,.26))
 for(const z of [-32.9,-26,-21.5,-17.26])assert.ok(s.safe([-1550,z],1.3))
 s.travel(6);assert.ok(s.safe(s.car,1.35))
})
test('Los frentes respetan los pisos, miran a la calle y no atraviesan la manzana',()=>{
 const totals={}
 const spec=recipe([...fronts.keys()],-1080,-360,h,()=>40,fronts)
 const packet=shell(spec).town
 assert.ok(packet.position.every(Number.isFinite))
 assert.ok(packet.uv.every(n=>n>0&&n<1))
 for(const b of spec.group){
   for(const [i,face] of Object.entries(b.fronts)){
     const {kind,side,reach,style,levels,trade}=face
     const a=b.p[i],end=b.p[(+i+1)%b.p.length],len=dist(a,end)
     const nx=-side*(end[1]-a[1])/len,nz=side*(end[0]-a[0])/len
     const x=(a[0]+end[0])/2,z=(a[1]+end[1])/2
     assert.ok(!solid(x+.32*nx,z+.32*nz,.09))
     assert.equal(levels,Math.round(b.h/3.1))
     assert.ok(reach>=0&&reach<=1.37)
     if(style==='shop'){
       assert.ok(['tomas','bayer'].includes(kind))
       assert.ok(trade>=0&&trade<4)
     }
     totals[kind]=(totals[kind]||0)+1
   }
 }
 assert.deepEqual(totals,{tomas:125,bayer:81,agueda:47,comba:27})
 assert.equal(spec.group.flatMap(b=>Object.values(b.fronts)).filter(f=>f.style==='school').length,8)
})
test('Faroles, árboles y estacionamiento respetan los ejes, las esquinas y los pasos',()=>{
 const hit=buildingIndex(map.street.obstacles)
 for(const {a,b,l,kind} of streets)for(let t=0;t<l;t++){
   const p=a.map((x,j)=>x+(b[j]-x)*t/l)
   assert.ok(!hit(...p,1.35),kind+' '+p)
 }
 const cars=map.street.parked.filter(v=>v.p[0]<-800)
 assert.ok(cars.length>40)
 assert.ok(fixtures.some(f=>f.kind==='bayer'&&f.type==='post'))
 for(const {p} of [...cars,...fixtures]){
   assert.ok(!solid(...p,.1)&&hit(...p,.05))
   assert.ok(map.crossings.every(c=>dist(c,p)>4.35))
 }
})
