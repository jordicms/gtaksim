import test from 'node:test'
import assert from 'node:assert/strict'
import {fixtures,poolFurniture,privatePools} from '../src/privatePools.js'
import {furnishWater} from '../src/solarium.js'
import {simulation} from '../src/sim.js'
import {trips,jump} from '../src/trips.js'
import {rect,collides,buildingIndex,yaw} from '../src/geo.js'
import {paving,evidence,subdivide,infer,separated} from '../scripts/solados.mjs'
import {outdoorFloors,paintCourt,terraceOutline} from '../src/outdoorFloors.js'
import {poolGeometry} from '../src/pools.js'
import map from '../data/benicassim.json' with {type:'json'}
import sheet from '../data/solados.json' with {type:'json'}

test('El suelo distingue césped, grava, barro cocido, piedra y baldosa gris, y omite agua, sombra y reflejos',()=>{
 assert.deepEqual([0x648742,0xa69b8c,0xcf886b,0xcdc6ba,0x939597].map(paving),[0,1,2,3,4])
 assert.deepEqual([0x8ddbef,0x152729,0xfafdfb,0].map(paving),[-1,-1,-1,-1])
})

test('Un patio girado conserva dos paños rectos y el jardín vecino no le presta el color del tejado',()=>{
 const angle=.76,c=Math.cos(angle),s=Math.sin(angle)
 const turn=([x,z])=>[x*c-z*s,z*c+x*s]
 const area=rect(0,0,31.2,15.6).map(turn)
 const roof=rect(-.5,0,4.2,6.6).map(turn)
 const votes=evidence(area,[roof],(x,z)=>{
   assert.equal(collides(roof,x,z,0),false)
   return x*c+z*s<0?0x648742:0xd9cdb5
 })
 const {base,panels}=subdivide(votes)
 assert.equal(panels.length,5)
 assert.deepEqual([base,panels[0]].sort(),[0,3])
 assert.ok(Math.abs(panels[3]/votes.n-.5)<.081)
 const flat=evidence(area,[],(x,z)=>Math.hypot(x,z)<.71?0xc47755:0xd9cdb5)
 assert.deepEqual(subdivide(flat),{base:3,panels:[]})
})

test('Una terraza sigue la orientación de la piscina en ambos sentidos y deja fuera los entrantes',()=>{
 const plain=rect(0,0,10,5)
 for(const p of [plain,plain.slice().reverse()]){
   const edge=terraceOutline(p,1.3)
   assert.equal(edge.length,p.length)
   for(const [x,z]of edge){
     assert.ok(Math.abs(Math.abs(x)-6.3)<1e-6)
     assert.ok(Math.abs(Math.abs(z)-3.8)<1e-6)
   }
 }
 assert.equal(terraceOutline([[0,0],[6,0],[6,7],[2,4],[0,7]],1.2),undefined)
 assert.equal(terraceOutline([[0,0],[6,0],[6,0],[6,7],[0,7]],1.2),undefined)
})

test('No se proyecta una terraza sobre otro patio, ni se cambian zonas protegidas o con la cartografía antigua',()=>{
 const p=rect(-100,0,34,25),q=rect(-170,0,34,25)
 const pool=rect(-100,2,10,5)
 const input={buildings:[],yards:[['patio',p],['lawn',q]],pools:[pool],shore:[[0,-500],[0,500]]}
 const info=infer(input,()=>0x71924b,x=>x< -140,()=>true)
 assert.equal(info.rows.length,1)
 const {floor,edges}=outdoorFloors(input,info)
 assert.equal(floor.size,1)
 assert.equal(floor.get(p).pools[0].p,pool)
 assert.ok(edges.get(pool).outer)
 for(const drift of [{pools:[rect(-100,3,10,5)]},{yards:[['lawn',q],['patio',p]]}]){
   const {floor,edges}=outdoorFloors({...input,...drift},info)
   assert.equal(floor.size,0)
   assert.equal(edges.size,0)
 }
})

test('Las superficies comparten texturas con el terreno y no desplazan el agua ni la albardilla de ninguna piscina',()=>{
 const {floor,edges}=outdoorFloors(map,sheet)
 let slabs=0,painted=0
 const bed=(x,z)=>Math.sin(x*.025)+Math.cos(z*.036)
 const ctx={depth:0,restore(){this.depth--},save(){this.depth++},clip(){this.sealed=true},stroke(){assert.ok(this.sealed)},
   fill(){},beginPath(){},lineTo(){},closePath(){},
   transform(...args){assert.ok(args.every(Number.isFinite))},fillRect(...args){assert.ok(this.sealed&&args.every(Number.isFinite))}}
 const seen=new Set()
 for(const plan of floor.values()){
   ctx.sealed=false
   paintCourt(ctx,plan)
   assert.equal(ctx.depth,0)
   assert.equal(ctx.sealed,true)
   assert.ok(Number.isInteger(plan.panels.length/5))
   painted+=plan.panels.length/5
   for(const pool of plan.pools){
     assert.ok(!seen.has(pool.p))
     seen.add(pool.p)
     assert.equal(pool,edges.get(pool.p))
   }
 }
 assert.equal(seen.size,edges.size)
 for(const [p,{outer}]of edges)if(outer){
   const get=(terraces,floorHeight)=>poolGeometry([p],bed,floorHeight,null,terraces)
   const clean=get(),withDeck=get(edges)
   const water=mesh=>mesh.uv.flatMap((u,i)=>i%2===0&&u<0?mesh.p.slice(i*1.5,i*1.5+3):[])
   assert.deepEqual(water(clean),water(withDeck))
   assert.deepEqual(get(edges,()=>12.4).p,get(null,()=>12.4).p)
   assert.equal(withDeck.p.length-clean.p.length,36*p.length)
   assert.ok([...withDeck.p,...withDeck.uv,...withDeck.colors].every(Number.isFinite))
   for(let i=0;i<36*p.length;i+=9){
     const a=withDeck.p.slice(i,i+3),b=withDeck.p.slice(i+3,i+6),c=withDeck.p.slice(i+6,i+9)
     const u=b.map((v,k)=>v-a[k]),v=c.map((t,k)=>t-a[k])
     const area=[0,1,2].map(j=>u[(j+1)%3]*v[(j+2)%3]-u[(j+2)%3]*v[(j+1)%3])
     assert.ok(Math.hypot(...area)>.0001)
   }
   slabs++
 }
 assert.ok(slabs>0&&painted>0)
 assert.equal(floor.size,sheet.rows.length)
})

test('Las tumbonas de la playa y las escaleras caben en las terrazas y no ocupan ningún destino',()=>{
 const {edges,floor,obstacles,level}=privatePools(map)
 const marker=buildingIndex(obstacles),building=buildingIndex(map.buildings)
 const calls=[],batch={add:(shape,colour,...args)=>{
   assert.ok(shape.attributes.position&&colour&&args.every(Number.isFinite))
   calls.push(args)
 }}
 const furniture=furnishWater(batch,batch)
 let open=0
 for(const [p,terrace] of edges)if(terrace.outer){
   const {width,long,ladder,seats,shade}=poolFurniture(terrace)
   const solid=fixtures(terrace)
   for(const body of solid){
     for(const a of body.p){
       assert.ok(collides(terrace.outer,...a,.01))
       assert.ok(!building(...a,.09))
       if(body.sunbed||body.shade)assert.ok(!collides(p,...a,.21))
     }
     const centre=[0,1].map(k=>body.p.reduce((n,a)=>n+a[k]/body.p.length,0))
     assert.ok(marker(...centre,.04))
   }
   const side=(u,v)=>[long.x+long.dx*u-long.dz*v,long.z+long.dz*u+long.dx*v]
   calls.length=0
   poolGeometry([p],()=>1,null,null,edges,furniture)
   const tile=side(0,width*.78)
   assert.ok(Math.abs(level(tile)-1.105)<1e-6)
   if(ladder||seats)assert.ok(calls.length>0)
   if(!seats&&width>=.9){assert.ok(!marker(...tile,.28));open++}
   if(shade)assert.ok(calls.some(t=>t[1]>2.7&&t[4]===.94))
 }
 assert.ok(open>0)
 assert.equal(obstacles.filter(t=>t.sunbed).length,238)
 assert.equal(obstacles.filter(t=>t.ladder).length,610)
 assert.equal(obstacles.filter(t=>t.shade).length,38)
 assert.equal(floor.size,2694)
 for(const trip of trips){
   if(trip.walk)assert.ok(!marker(...trip.walk,.65),trip.id)
   if(trip.point)assert.ok(!marker(...trip.point,2.1),trip.id)
 }
})

test('Incluso dos piscinas contiguas dejan pavimento entre sus terrazas y no hay losas superpuestas',()=>{
 assert.ok(!separated(rect(0,0,9,2),rect(0,0,2,9)))
 assert.ok(separated(rect(-3,0,3,7),rect(3,0,3,7)))
 const {edges}=privatePools(map)
 const ranges=[]
 for(const {outer}of edges.values())if(outer){
   const xs=outer.map(a=>a[0])
   ranges.push([Math.min(...xs),Math.max(...xs),outer])
 }
 assert.equal(ranges.length,633)
 ranges.sort((a,b)=>a[0]-b[0])
 for(let i=0;i<ranges.length;i++){
   for(let j=i+1;j<ranges.length&&ranges[j][0]<=ranges[i][1];j++)
     assert.ok(separated(ranges[i][2],ranges[j][2]))
 }
 const pair=[113,114].map(n=>edges.get(map.pools[n]))
 assert.ok(pair.every(q=>q.outer&&q.width<1.9))
})

// Walk along the wide stone strip and then try to cross the waterline
// at a sprint. The long side has an unoccupied end beyond the sunbeds.
test('En Remolins se puede llegar a pie al borde, sin atravesar el agua ni las tumbonas',()=>{
 const s=simulation(map)
 s.free()
 jump(s,trips.find(t=>t.id==='la-piscina-de-remolins'))
 const {edges}=privatePools(map)
 const q=edges.get(map.pools[5]),{long,shade}=poolFurniture(q)
 assert.ok(shade&&long.w>13)
 const {x,z,dx,dz}=long
 const point=(u,v)=>[x+dx*u-dz*v,z+dz*u+dx*v]
 assert.ok(!s.walkable(point(0,1.05)))
 assert.ok(!s.walkable(point(1.46,1.05)))
 assert.ok(!s.safe(point(0,-1.7)))
 for(let j=0;j<=12;j++)assert.ok(s.walkable(point(4,.39+j*.1)))
 s.foot=point(4,1.65)
 s.angle=yaw(s.foot,point(4,-2))
 for(let i=0;i<38;i++)s.tick(1/60,{up:true,run:true})
 assert.ok(!collides(q.p,...s.foot,.317))
 assert.ok(collides(q.p,...s.foot,.55))
})
