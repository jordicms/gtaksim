import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {retailBlocks} from '../src/shops.js'
import {streetWalks,streetGuide} from '../scripts/calles.mjs'
import {buildingIndex,dist,nearRoad,segment} from '../src/geo.js'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation,move} from '../src/sim.js'
import {jump,trips,tripGroups,matchingTrips,walkingPlace,walkingAim} from '../src/trips.js'
import {civicBlock,suspended} from '../src/civic.js'
import {centreLane,inTown,plateTile,wallTile,atlasWidth,atlasHeight} from '../src/streets.js'
import {frontages,platePosition} from '../src/fronts.js'
import {poolIndex} from '../src/pools.js'
import {recipe,shell,skyline} from '../src/blocks.js'

const map=JSON.parse(read('data/benicassim.json'))
map.street=survey(map)
const directory=JSON.parse(read('data/calles.json'))
const labels=[],solid=buildingIndex(map.buildings)
const fronts=frontages(map,solid,labels)
const height=map.street.height
const nameOf=r=>r.name==='Carrer de Sant Tomàs'?'Carrer Sant Tomàs':r.name
const roads=new Map(map.roads.map(r=>[r.id,r]))

test('El callejero se reproduce con las plantas, las placas y la red de la edición publicada',()=>{
 assert.deepEqual(streetWalks(map),directory,'Ejecuta npm run calles después de cambiar el mapa')
 assert.equal(read('CALLEJERO.md','utf8'),streetGuide(directory,trips))
 assert.deepEqual(new Set(labels),new Set(directory.map(row=>row.name)))
 assert.equal(labels.length,79)
 // El solar del colegio Santa Àgueda es patio abierto: sus cinco lados a la
 // Comba dejan de contar como fachada.
 // Dos cuerpos volados de Castelló y Bodolz tampoco cuentan.
 assert.equal(fronts.size,1227)
 assert.equal(directory.reduce((n,r)=>n+r.faces,0),1753)
 // La fachada principal de Sapa Nails da a Les Creus. El segundo panel
 // hacia Bayer pertenece al mismo local y no añade otra entrada.
 const {fronts:retail}=retailBlocks(map,solid)
 const creus=[],ids=[]
 for(const edges of retail.values())for(const f of Object.values(edges)){
   for(const shop of f.stores??[]){
     if(shop.corner||f.way==null&&shop.id!=='hotel-sunna')continue
     ids.push(shop.id)
     if(roads.get(f.way)?.name==='Carrer de les Creus')creus.push(shop.id)
   }
 }
 assert.deepEqual(creus.sort(),['azahar-1991','caliu','sapa-nails'])
 assert.equal(directory.find(r=>r.name==='Carrer de les Creus').shops,creus.length)
 assert.equal(ids.filter(id=>id!=='sapa-nails').length,362)
 assert.equal(ids.length,363)
 assert.equal(new Set(ids).size,ids.length)
 assert.equal(directory.reduce((n,r)=>n+r.shops,0),ids.length)
 assert.equal(directory.reduce((n,r)=>n+r.plates,0),161)
})
test('El buscador respeta el grupo, admite varias palabras y normaliza acentos y apóstrofos',()=>{
 const {Todos,Calles,Centro,Montaña}=tripGroups
 assert.deepEqual(matchingTrips(Calles,'  BAYER pérez  '),['calle-passeig-de-perez-bayer'])
 assert.deepEqual(matchingTrips(Calles,'L’ESTATUT'),['calle-carrer-de-l-estatut'])
 assert.deepEqual(matchingTrips(Calles,'santa agueda'),['calle-carrer-de-santa-agueda'])
 assert.deepEqual(matchingTrips(Centro,'santa agueda'),['colegio','santa-agueda','el-balcon-de-1901'])
 assert.equal(matchingTrips(Calles,'mar')[0],'calle-carrer-de-la-mar')
 assert.deepEqual(matchingTrips(Montaña,'santa agueda'),[])
 assert.deepEqual(matchingTrips(Todos,'   '),Todos)
 for(const t of trips.filter(t=>t.street))assert.equal(matchingTrips(Calles,t.name)[0],t.id)
})
test('Las placas, los portales y los balcones no pisan otras celdas del atlas',()=>{
 const tiles=[...Array.from({length:46},(_,i)=>wallTile(i)),...Array.from({length:96},(_,i)=>plateTile(i))]
 for(const [i,[x,y,w,h]] of tiles.entries()){
   assert.ok(x>=0&&y>=0&&x+w<=atlasWidth&&y+h<=atlasHeight)
   for(const [a,b,c,d] of tiles.slice(0,i))assert.ok(x+w<=a||a+c<=x||y+h<=b||b+d<=y)
 }
})
test('Cada placa da a su calle y cada hueco escalonado conserva la altura de paso en cuesta',()=>{
 const spec=recipe([...fronts.keys()],-1080,-360,height,()=>40,fronts)
 let stepped=0,metres=0,signs=0
 for(const b of spec.group)for(const [i,f] of Object.entries(b.fronts)){
   const a=b.p[i],end=b.p[(+i+1)%b.p.length],len=dist(a,end)
   metres+=len
   if(f.sills)stepped++
   if(f.style!=='school'){
     const first=f.bottom+(f.lintel-f.bottom)/f.levels
     for(const sill of f.sills||[f.bottom])assert.ok(first-sill>=2.55-1e-8)
     assert.ok(f.lintel<=b.base+b.h+1e-8)
   }
   if(f.plate==null)continue
   const road=roads.get(f.way)
   assert.equal(labels[f.plate],nameOf(road))
   const {t}=platePosition(f,len),u=f.side>0?t:1-t
   const dx=(end[0]-a[0])*f.side/len,dz=(end[1]-a[1])*f.side/len
   const x=a[0]+u*(end[0]-a[0])-.042*dz,z=a[1]+u*(end[1]-a[1])+.042*dx
   for(const off of [-.647,0,.647])assert.ok(!solid(x+dx*off,z+dz*off,.015))
   assert.ok(road.p.slice(1).some((b,j)=>{
     const q=segment(x,z,road.p[j],b)
     return q.d<=15&&(q.z-z)*dx-(q.x-x)*dz>.8*q.d
   }),road.name)
   signs++
 }
 assert.equal(signs,161)
 assert.equal(stepped,437)
 assert.equal(metres.toFixed(2),'11946.31')
})
test('La base del teatro, el ayuntamiento y el Moll sigue siendo sólida y los voladizos quedan elevados',()=>{
 const blocks=map.buildings.filter(civicBlock),upper=map.buildings.filter(suspended)
 assert.equal(blocks.filter(b=>b.p[0][1]<0).length,21)
 assert.equal(blocks.filter(b=>b.p[0][1]>0).length,8)
 assert.equal(upper.length,171)
 for(const b of [...blocks,...upper])assert.ok(!fronts.has(b))
 for(const b of blocks)assert.ok(solid(...b.p[0],.05))
 const corner=map.buildings.filter(b=>b.p[0].join(',')==='-869.7,-358.2')
 assert.equal(corner.length,3)
 assert.equal(corner.filter(suspended).length,1)
 for(const b of upper){
   const spec=recipe([b],0,0,height,()=>40,fronts)
   const {base}=spec.group[0]
   assert.ok(b.p.every(p=>base>=height(...p)+3.09))
   assert.ok(!buildingIndex([b])(...b.p[0],.1))
   for(const geom of [shell(spec).tops,skyline(spec).tops]){
     for(let i=1;i<geom.position.length;i+=3)assert.ok(geom.position[i]>=base-1e-4)
   }
 }
})
test('Se puede seguir el eje de cada calle del centro con 1,35 m libres hasta las fachadas y el mobiliario',()=>{
 const s=simulation(map)
 const names=new Set(labels)
 let samples=0,narrow=0
 for(const r of map.roads){
   if(r.walk||!names.has(nameOf(r)))continue
   if(centreLane(r)){assert.ok(r.one&&r.w<=3.35);narrow++}
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i],n=Math.ceil(dist(a,b)/.8)
     for(let j=0;j<=n;j++){
       const p=a.map((v,k)=>v+(b[k]-v)*j/n)
       if(!inTown(...p))continue
       assert.ok(s.safe(p,1.35),r.name+' '+p)
       samples++
     }
   }
 }
 assert.equal(narrow,19)
 assert.ok(samples>=15881)
})
test('Las 79 llegadas quedan en la vía pública, con espacio para el GT y la cámara horizontal y vertical',()=>{
 const pool=poolIndex(map),plots=buildingIndex(map.yards.map(([,p])=>({p})))
 const edges=buildingIndex([...map.borders,...map.walls].flatMap(([,p])=>
   p.slice(1).map((b,i)=>({p:[p[i],b]}))))
 const sims=[simulation(map),simulation({...map,street:undefined,inland:inlandPlan(map)})]
 for(const t of trips.filter(t=>t.street)){
   const {name,walk,point,look}=t
   assert.equal(walkingPlace(walk,t),name)
   assert.ok(!plots(...walk,.38),name)
   for(let d=-5.95;d<=2.5;d+=.1)assert.ok(!pool(...move(walk,look,d),.45),name)
   const road=nearRoad(map.roads,...walk,r=>nameOf(r)===name)
   assert.ok(road.d<=road.r.w*.5+3.45,name)
   assert.ok(dist(point,walk)>=9&&dist(point,walk)<=65)
   for(const s of sims){
     jump(s,t)
     assert.ok(s.safe(s.foot,.46)&&s.safe(s.car,2),name)
     assert.ok(s.net.snap(s.car,true,true).d<.015)
     assert.ok(!s.net.nearby(walk,1).some(e=>segment(...walk,e.from.p,e.to.p).d<e.r.w*.5+.37))
     for(let d=-5.95;d<=1.72;d+=.1){
       const p=move(walk,look,d)
       assert.ok(!s.blocked(...p,.4)&&!edges(...p,.41),name+' '+d)
     }
   }
 }
})
test('La cámara eleva el encuadre ante las fachadas altas y vuelve suavemente al nivel de calle',()=>{
 for(const id of ['plaza','teatre','ajuntament']){
   const {walk}=trips.find(t=>t.id===id)
   assert.ok(Math.abs(walkingAim(walk)-3.92)<1e-6)
   for(let d=0;d<12;d+=.05){
     const delta=walkingAim(move(walk,0,d))-walkingAim(move(walk,0,d+.05))
     assert.ok(Math.abs(delta)<.022)
   }
 }
 assert.equal(walkingAim([0,0]),2.53)
})
