import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {galleryFocus,galleryGlance,galleryTilt,galleryRoute,galleryStops} from '../src/galleryTour.js'
import {startGalleries} from '../src/coastTour.js'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {collides,diff,dist,move,segment,yaw} from '../src/geo.js'
import {offset} from '../src/ratlla.js'
import {arcadeDoors} from '../src/arcades.js'
import {frontages} from '../src/eurosol.js'
import {commerce} from '../src/shopRoutes.js'
import {jump} from '../src/trips.js'
import {seatedAt} from '../src/evening.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const street=map.street=survey(map)
const {eurosol:plan,pavement,height,terrers:{paths}}=street
const {courts,site,land,guests}=plan
const xy=(q,x,z)=>offset(q,x,z).slice(0,2)
const top=p=>height(...p)+pavement(p)
const area=p=>Math.abs(p.reduce((s,[x,z],i)=>{
 const a=p[(i+1)%p.length]
 return s+x*a[1]-z*a[0]
},0)/2)

test('El terreno se recorta sin huecos fuera de los tres patios y el ala del Palmeral',()=>{
 const list=courts.flatMap(c=>c.plans)
 assert.equal(list.length,4)
 let left=0,all=0
 const point=(x,z)=>[x,height(x,z)-.23,z],surface={tri(a,b,c){
   const p=[a,b,c].map(([x,y,z])=>[x,z])
   const x=(a[0]+b[0]+c[0])/3,z=(a[2]+b[2]+c[2])/3
   for(const v of [a,b,c])assert.ok(v.every(Number.isFinite))
   assert.ok(!list.some(f=>collides(f,x,z,0)))
   left+=area(p)
 }}
 for(let x=-270;x<-120;x+=6)for(let z=1602;z<2106;z+=6){
   if(!land.near(x+3,z+3))continue
   all+=36
   land.cut(surface,point(x,z),point(x,z+6),point(x+6,z+6),point(x+6,z))
 }
 const expected=list.reduce((s,p)=>s+area(p),0)
 assert.ok(expected>1570&&expected<1576)
 assert.ok(Math.abs(all-left-expected)<1e-5)
})

test('Se pueden subir y bajar las diez escaleras, sin caerse por los bordes ni saltarse el último peldaño',()=>{
 const s=simulation(map)
 s.net.nearby=()=>[]
 let upCount=0,lowCount=0
 for(const {origin:o,steps,land:lower,deck,datum} of courts)for(const step of steps){
   const {u,up,run,end,w}=step
   if(up)upCount++
   else lowCount++
   const start=xy(o,1.173,u),finish=xy(o,-end+(up?.654:-1.201),u)
   const n=Math.ceil(dist(start,finish)/.061),time=dist(start,finish)/n/4
   for(const k of [-1,1])assert.ok(!s.safe(xy(o,-run*.56,u+k*w/2),.24))
   if(up)assert.ok(!s.safe(xy(o,-end,u),.21))
   s.foot=start
   s.angle=yaw(start,finish)
   s.near=s.net.snap(start)
   for(const [keys,dest] of [[{up:true},finish],[{down:true},start]]){
     for(let i=0;i<n;i++){
       const prev=top(s.foot)
       s.tick(time,keys)
       assert.ok(Math.abs(top(s.foot)-prev)<.18,[u,i])
     }
     assert.ok(dist(s.foot,dest)<.001,[u,dest,s.foot])
     if(keys.up)assert.ok(Math.abs(top(s.foot)-(up?datum+deck:lower))<.002)
   }
 }
 assert.deepEqual([upCount,lowCount],[3,7])
})

test('Las veinte entradas tienen rellano propio y la cámara está en la planta correcta',()=>{
 const s=simulation(map)
 assert.equal(arcadeDoors.size,20)
 for(const [id,p] of arcadeDoors){
   const t=commerce.find(t=>t.shop.id===id)
   assert.ok(t.shop&&t.lift===-.51&&dist(t.walk,p)<.01,id)
   jump(s,t)
   assert.ok(s.walkable(s.foot,.52),id)
   const c=courts.find(c=>c.units.some(b=>b.id===id))||courts[0]
   const high=id==='la-rosa-de-los-vientos'||id==='estanco-benisol'
   assert.ok(Math.abs(top(s.foot)-(high?c.deck+c.datum:c.land))<.002,id)
   assert.ok(high?pavement(p)>1.3:pavement(p)<-1,id)
 }
})

test('Los muros del 131, el 134, el 139, el 141 y el Palmeral permiten alcanzar las tiendas y la playa',()=>{
 const s=simulation(map)
 for(const [name,z,a,b] of [['onAir',0,1.33,16.09],['bocaPez',-.96,-10.04,-.87],
   ['villalmar',23.843,-2.945,19.497],['villalmar',3.12,-4,4],
   ['belumar',0,-5,2.4],['belumar',10,-5,4.27],
   ['market',.047,.965,9.338],['pinguins',0,1,6]]){
   const q=frontages[name]
   let h
   for(let x=a;x<b;x+=.076){
     const p=xy(q,x,z)
     assert.ok(s.walkable(p,.43),[name,x,z])
     if(h!==undefined)assert.ok(Math.abs(top(p)-h)<.18,[name,x,z])
     h=top(p)
   }
 }
 const outlet=commerce.find(t=>t.shop.id==='360-on-air')
 assert.deepEqual(outlet.shop.wall.slice(0,2),[15432,1])
 assert.ok(dist(outlet.shop.p,frontages.onAir)<.02)
 for(const {q} of [...plan.runs,...plan.rails,...plan.posts])assert.ok(!s.safe(q.slice(0,2),.12))
})

test('La obra del 135 respeta el ancho de todas las pasarelas de Eurosol',()=>{
 const s=simulation(map)
 assert.ok(area(site)>1310&&area(site)<1330)
 const ids=new Set()
 let margin=Infinity
 for(const [a,b,w,road] of paths){
   if(Math.max(a[1],b[1])<1876||Math.min(a[1],b[1])>1967)continue
   const n=Math.ceil(dist(a,b)/.19)
   for(let j=0;j<=n;j++){
     const p=a.map((t,i)=>t+(b[i]-t)*j/n)
     assert.ok(!collides(site,...p,w))
     const gap=Math.min(...site.map((q,i)=>segment(...p,q,site[(i+1)%site.length]).d-w))
     if(gap<5)ids.add(road.id)
     margin=Math.min(margin,gap)
   }
 }
 assert.ok(margin>1.4)
 for(const id of [128382765,128382770])assert.ok(ids.has(id))
 for(const p of site)assert.ok(!s.safe(p,.145))
 assert.ok(!s.safe(street.terrers.at(1923,18).slice(0,2),.24))
})

test('Cada comensal tiene mesa y silla en su planta y ningún asiento se repite a la misma hora',()=>{
 const s=simulation(map)
 const seats=courts.flatMap(c=>c.seats).concat(plan.tables.map(({q})=>q))
 assert.equal(seats.length,43)
 assert.equal(guests,s.eurosolGuests)
 for(const g of guests){
   assert.ok(!!commerce.find(t=>t.shop.id===g.venue),g.venue)
   assert.ok(seats.some(p=>dist(p,g.table)<1e-6))
   assert.ok(!s.safe(g.p,.19))
   assert.ok(dist(move(g.p,g.a,.747),g.table)<1e-6)
   assert.ok(Math.abs(height(...g.origin)+g.sitting-top(g.p)-.576)<.021,g.venue)
 }
 const busy=h=>guests.filter(g=>seatedAt(g,h))
 assert.ok(busy(14).length>30&&busy(21.3).length>25&&!busy(3).length)
 for(let h=0;h<24;h+=.1){
   const active=busy(h)
   assert.equal(new Set(active.map(q=>q.p.join())).size,active.length)
 }
})

test('El paseo de las galerías llega a la playa en los dos mapas sin saltar paradas, puertas ni peldaños',()=>{
 const alt={...map,street:null,inland:inlandPlan(map)}
 const {walkway}=galleryRoute(map)
 assert.equal(galleryStops.length,37)
 assert.equal(galleryFocus.facades.filter(Boolean).length,24)
 for(const m of [map,alt]){
   const s=simulation(m)
   for(const fps of [30,60,120])for(const running of [false,true]){
     let done=false
     s.onTourEnd=(tour,finished)=>done=finished
     const tour=startGalleries(s,m),seen=new Set()
     assert.ok(!s.traffic.length&&s.safe(s.car,1.35))
     assert.ok(tour.galleries&&tour.walk&&tour.id==='galerias')
     assert.ok(Math.abs(tour.total-552.83)<.05)
     assert.equal(s.time,813)
     tour.running=running
     let prev=0,altitude=top(s.foot)
     for(let i=0;s.tour&&i<fps*220;i++){
       s.tick(1/fps)
       seen.add(tour.label)
       const view=galleryGlance(tour,s.foot,s.angle)
       assert.ok(Math.abs(diff(view,prev))<.173,tour.label)
       assert.ok(Math.abs(galleryTilt(tour.metres))<1.6)
       prev=view
       const h=top(s.foot)
       assert.ok(Math.abs(h-altitude)<.185,tour.label)
       assert.ok(s.safe(s.foot,.34),tour.label)
       altitude=h
     }
     assert.ok(done&&tour.error<.27&&tour.metres===tour.total)
     assert.deepEqual([...seen],galleryStops.map(t=>t[1]))
     assert.ok(dist(s.foot,walkway.at(-1))<.51)
     assert.ok(running?tour.elapsed<108&&tour.elapsed>102:tour.elapsed<212&&tour.elapsed>205)
   }
 }
})

test('Pausa, cambios de ritmo y control manual en las galerías',()=>{
 const s=simulation(map),events=[]
 s.onTourEnd=(tour,finished)=>events.push([tour.id,finished])
 const tour=startGalleries(s,map)
 for(let i=0;i<195;i++)s.tick(1/60)
 tour.pause()
 const p=s.foot.slice(),t=s.time
 for(let i=0;i<90;i++)s.tick(1/60)
 assert.deepEqual(s.foot,p)
 assert.equal(s.time,t)
 tour.pause()
 for(let i=0;i<11800&&s.tour;i++){
   tour.running=Math.floor(i/281)%2===0
   s.tick(1/60)
 }
 assert.deepEqual(events,[['galerias',true]])
 startGalleries(s,map)
 s.tick(1/60,{left:true})
 assert.ok(!s.tour&&s.foot)
 startGalleries(s,map)
 s.rescue()
 assert.ok(!s.tour&&!s.foot)
 assert.deepEqual(events,[['galerias',true],['galerias',false],['galerias',false]])
})
