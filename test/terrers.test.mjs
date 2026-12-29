import test from 'node:test'
import {correCoche} from '../src/viario/corridos.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {box,Surface} from '../src/art.js'
import {dist,buildingIndex} from '../src/geo.js'
import {underMirador} from '../src/civic.js'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation,move} from '../src/sim.js'
import {inTerrers,inlandWalk,start,end,junction,eurosolTower} from '../src/terrers.js'
import {terrersBeach} from '../src/boardwalks.js'
import {terrersView} from '../src/terrersView.js'
import {coastalRoute,distance} from '../src/coastRoute.js'
import {localPoint} from '../src/ratlla.js'
import {trips,tripGroups,jump} from '../src/trips.js'
import {corridas,despejadas} from '../src/viario/portones.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const street=map.street=survey(map)
const alt={...map,street:null,inland:inlandPlan(map)}
const plan=street.terrers,{at,marks,features,paths,cycle}=plan
const point=(z,d=0)=>at(z,d).slice(0,2)
const solid=buildingIndex(street.obstacles)
function* samples(a,b,step=.25){
 const n=Math.ceil(dist(a,b)/step)
 for(let i=0;i<=n;i++)yield a.map((v,k)=>v+(b[k]-v)*i/n)
}

test('El enlace de la costa sigue los ejes, las veinte cebras y las siete paradas',()=>{
 const {axis,path,streets}=coastalRoute(map)
 assert.ok(Math.abs(distance(axis)-4460.425)<.01)
 assert.ok(Math.abs(distance(path)-4459.93)<.01)
 assert.equal(streets.length,9)
 assert.ok(streets.every(r=>!r.walk&&r.name==='Avinguda de Ferrandis Salvador'))
 const section=axis.filter(([,z])=>z>=1039.3&&z<=end)
 assert.ok(Math.abs(distance(section)-1820.413)<.01)
 assert.equal(marks.length,20)
 assert.equal(marks.filter(m=>m.dual).length,8)
 const stops=features.filter(f=>f.kind==='bus_stop')
 assert.equal(stops.length,7)
 assert.equal(stops.filter(f=>f.shelter).length,5)
 assert.equal(features.filter(f=>f.kind==='drinking_water').length,5)
 for(const f of features){
   assert.ok(dist(point(f.z,f.d),f.p)<.02)
   if(f.shelter)assert.ok(solid(...point(f.z,f.back),.02))
   if(f.kind==='drinking_water')assert.ok(solid(...f.p,.035))
 }
 for(const p of map.roads.find(r=>r.id===95948733).p){
   const [z,d]=localPoint(at,...p)
   if(z<start+1||z>end-10)continue
   assert.ok(Math.abs(cycle(z)-d)<.02)
 }
})

test('Ambas aceras, los carriles de circulación y el carril bici quedan libres',()=>{
 const s=simulation(map)
 const occupied=plan.bays.filter(t=>t.occupied)
 // Eran 70: uno caía sobre el zigzag amarillo del 120.
 assert.equal(occupied.length,69)
 // Dos tapaban un portón: uno se quitó y el otro se corrió dentro de su hueco.
 const hay=p=>s.parked.some(v=>dist(v.p,p)<.05),movidos=[]
 for(const {z,d} of occupied){
   // El que se corrió ante una puerta está en su sitio nuevo. Esta calle cuenta los metros al revés.
   const de=point(z,d),p=point(z-correCoche(...de.slice(0,2),1),d)
   if(hay(p))continue
   movidos.push(p)
   const nuevo=corridas.find(([de])=>dist(de,p)<.05)?.[1]
   assert.ok(nuevo?hay(nuevo):despejadas.some(q=>dist(q,p)<.05),'Falta el coche de '+p)
 }
 assert.equal(movidos.length,2)
 for(let t=start+.01;t<end;t+=.25){
   assert.ok(s.safe(point(t),2),'Eje en '+t)
   if(t<2035.8)for(const d of [-1.52,1.52])assert.ok(s.safe(point(t,d),1.22))
   assert.ok(s.safe(point(t,cycle(t)),.8),'Carril bici en '+t)
   assert.ok(s.safe(point(t,inlandWalk(t)),.32),'Acera interior en '+t)
   assert.ok(s.safe(point(t,plan.footway(t)),.32),'Acera de la playa en '+t)
   if(!junction(t,.25))assert.ok(street.pavement(point(t,inlandWalk(t)))>0,'Acera en '+t)
   assert.ok(street.pavement(point(t,plan.footway(t)))>0,'Firme en '+t)
 }
 assert.equal(street.pavement(street.pos(1000,-6.32)),.115)
 const branches=new Set()
 for(const r of map.roads){
   if(r.walk||r.name.includes('Ferrandis')&&r.id!==24884301)continue
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i]
     if(Math.min(a[1],b[1])>end+15||Math.max(a[1],b[1])<start-15||Math.max(a[0],b[0])< -260)continue
     for(const q of samples(a,b,.18))if(inTerrers(...q)){
       assert.ok(s.safe(q,1.26),r.name+' en '+q)
       branches.add(r.id)
     }
   }
 }
 assert.equal(branches.size,19)
})

test('La cubierta del mirador, las rampas y las pasarelas permiten llegar al mar',()=>{
 const s=simulation(map)
 assert.equal(map.buildings.filter(underMirador).length,3)
 for(const [z,d] of plan.posts)assert.ok(solid(...point(z,d),.03))
 assert.ok(solid(...point(...eurosolTower),.04))
 for(let d=5.63;d<61;d+=.22)assert.ok(s.walkable(point(1533.35,d),.43),'Salida del mirador en '+d)
 const rise=street.height(...point(1533,14))-street.height(...point(1533,61))
 assert.ok(rise>3&&rise<3.5)
 assert.equal(new Set(paths.map(l=>l[3].id)).size,34)
 assert.ok(paths.reduce((m,[a,b])=>m+dist(a,b),0)>2147)
 let count=0,slope=0
 for(const [a,b] of paths){
   let prev
   for(const p of samples(a,b)){
     assert.ok(s.walkable(p,.78),'Pasarela en '+p)
     if(prev)slope=Math.max(slope,Math.abs(street.height(...p)-street.height(...prev))/dist(p,prev))
     prev=p;count++
   }
 }
 assert.ok(slope<.17&&count>8700)
 const sand=new Surface()
 terrersBeach(sand,map,street.height)
 assert.ok(sand.p.length&&sand.p.every(Number.isFinite))
 for(let i=0;i<sand.p.length;i+=3)assert.ok(s.edge(sand.p[i+2])-sand.p[i]>=22.999)
})

test('El tráfico cede el paso desde los dos sentidos y los peatones completan el cruce',()=>{
 for(const data of [map,alt]){
   const s=simulation(data),layout=data.street||data.inland
   s.net.nearby=()=>[]
   const {yieldDistance}=layout
   for(const mark of layout.terrers.marks){
     const {p,a,dual,far,from}=mark
     for(const dir of [1,-1]){
       const car={p:move(p,a,-16*dir,dir*1.52),a:a+(dir<0?Math.PI:0)}
       const gap=yieldDistance(car,[p])
       if(dir>0||dual)assert.ok(Math.abs(gap-11.45)<1e-5,mark.z+' sentido '+dir)
       else assert.equal(gap,Infinity)
       for(const d of [-from,far])assert.equal(yieldDistance(car,[move(p,a,0,d)]),Infinity)
     }
     const w=s.crossers.find(v=>v.mark===mark)
     s.travel(s.net.snap(p,true,true))
     s.car=move(p,a,-21)
     w.until=0
     const dir=w.dir
     for(let i=0;i<740&&w.dir===dir;i++){
       s.tick(1/60)
       assert.ok(s.safe(w.p,.32),'Cebra en '+mark.z)
     }
     assert.equal(w.dir,-dir)
     assert.ok(w.travelled>=from+far-.01)
   }
 }
})

test('Las llegadas de Els Terrers y Frares dejan libres la cámara, la franja peatonal y las cebras',()=>{
 const ids=tripGroups.Costa.slice(tripGroups.Costa.indexOf('botavara'),tripGroups.Costa.indexOf('anden')+1)
 assert.equal(ids.length,153)
 for(const data of [map,alt]){
   const s=simulation(data)
   for(const id of ids){
     const trip=trips.find(t=>t.id===id)
     jump(s,trip)
     assert.ok(s.safe(s.car,1.35),id)
     if(s.foot){
       assert.ok(s.walkable(s.foot,.38))
       assert.ok(marks.every(m=>Math.abs(localPoint(at,...s.car)[0]-m.z)>5),id)
     }
     if(trip.first){
       // A view from inside a terrace or on stairs uses the player's
       // eyes. The camera must fit on the landing with room for a step.
       assert.ok(s.walkable(s.foot,.46)&&s.walkable(move(s.foot,s.angle,.16),.32),id)
       continue
     }
     for(let d=1.5;d<=(s.foot?5.9:9.3);d+=.18)
       assert.ok(!s.blocked(...move(s.player(),s.angle,-d),.4),id+' cámara a '+d)
   }
 }
})

test('Las marquesinas, la pérgola y los comercios se dibujan sin coordenadas inválidas',t=>{
 const scene=new Scene(),signs=[],road=new Surface(),lights=[],trees=[]
 const plant=(...args)=>trees.push(args)
 const ctx={fillRect(){},fillText(value){signs.push(value)},save(){},restore(){},translate(){},scale(){},rotate(){},
   beginPath(){},closePath(){},stroke(){},fill(){},lineTo(){},moveTo(){},arc(){},ellipse(){},bezierCurveTo(){}}
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>delete globalThis.document)
 terrersView({scene,map,height:street.height,lights,palm:plant,pine:plant,plants:{Seto:box},
    props:{Banco:box,Papelera:box,Bolardo:box},asphalt:road,paint:road,elevated:road,paving:road})
 for(const name of ['ELS TERRERS','Les Barraques','Palmeral','Fondo','Heliòpolis','Vigilància','la pimienta','rosa'])assert.ok(signs.includes(name))
 assert.ok(road.p.length&&road.p.every(Number.isFinite))
 for(const points of [trees,lights])assert.ok(points.length&&points.every(p=>p.slice(0,3).every(Number.isFinite)))
 for(const m of scene.children){
   assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
   if(m.isInstancedMesh)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 }
})
