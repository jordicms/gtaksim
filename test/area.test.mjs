import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {simulation} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {walkLine,parking} from '../src/coastal.js'
import {visits,special} from '../src/visits.js'
import {dist,lineX,elevation,inside} from '../src/geo.js'
import {model} from '../src/landmarks.js'
const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)
parking(map.street)
const s=simulation(map)
test('El mapa abarca el límite del término y las plantas completas de Catastro',()=>{
 assert.ok(map.boundary.every(p=>inside(p)))
 assert.ok(map.buildings.every(b=>b.p.every(p=>inside(p))))
 assert.ok(map.pools.every(b=>b.every(p=>inside(p))))
 assert.equal(map.refs,4082)
 assert.equal(map.buildings.length,22760)
 assert.ok(elevation(map)(-5354,-300)>600)
 assert.ok(map.crossings.length>530&&map.walls.length>700&&map.surfaces.length>600)
})
test('El paseo queda abierto desde la rotonda hasta el Voramar',()=>{
 const line=walkLine(map)
 assert.ok(Math.abs(line.reduce((l,p,j)=>j?l+dist(line[j-1],p):0,0)-1833.31)<.1)
 for(let z=-1668;z<=148;z+=.5)assert(s.safe([lineX(line,z),z],.35),String(z))
 for(let z=185;z<328;z+=.5)for(let k of [-1,1])assert(s.safe([-75.3-(z-161.5)*.61+k*1.72,z],1.2),String(z))
})
test('Cada visita empieza a pie y R recupera el vehículo',()=>{
 visits.forEach(([name],i)=>{
  s.visit(i);s.tick(.02)
  assert.ok(s.safe(s.foot,.34),name)
  assert.ok(s.safe(s.car,1.3),name)
  s.rescue();assert.equal(s.foot,null);assert(s.safe(s.car,1.16))
 })
})
test('Los 25 destinos se conectan por carretera al recorrido inicial',()=>{
 assert.equal(map.sites.length,25)
 s.stops.forEach((v,i)=>{
  s.travel(i);assert(s.safe(s.car,1.19),map.sites[i][0])
  const route=s.net.gps(v)(s.stops[9].p)
  assert(dist(route.at(-1),v.p)<.1)
  for(let j=1;j<route.length;j++)assert.ok(dist(route[j-1],route[j])<19,map.sites[i][0])
 })
})
test('Los modelos de la colección exportada coinciden con los del motor',async()=>{
 const raw=Uint8Array.from(read('assets/Monumentos.glb'))
 const glb=await new GLTFLoader().parseAsync(raw.buffer,'')
 const meshes=[]
 glb.scene.traverse(m=>{if(m.isMesh)meshes.push(m)})
 assert.equal(meshes.length,6)
 assert.equal(map.buildings.filter(special).length,19)
 meshes.forEach((m,i)=>{
  const g=model(i).geometry
  assert.equal(g.index.count,m.geometry.index.count)
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
  assert.equal(g.attributes.color.count,m.geometry.attributes.color.count)
 })
})
test('Las sugerencias de parcela se conservan separadas de los registros de OSM',()=>{
 assert.equal(map.parcelCount,6488)
 assert.equal(map.yards.length,2869)
 assert.ok(map.borders.length>13000)
 for(const [kind,[a,b]]of map.borders){
  assert(['gardenEdge','patioEdge'].includes(kind))
  assert(dist(a,b)>1&&dist(a,b)<5.2)
 }
 assert.ok(map.walls.every(([type])=>!type.endsWith('Edge')))
})
