import test from 'node:test'
import assert from 'node:assert/strict'
import data from '../data/benicassim.json' with {type:'json'}
import stores from '../data/locales.json' with {type:'json'}
import references from '../data/comercio.json' with {type:'json'}
import {buildingIndex,diff,dist,move,segment,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {stalls,tables} from '../src/shopStands.js'
import {retailBlocks} from '../src/shops.js'
import {artwork,upperShops} from '../src/shopStyle.js'
import {upperTrim} from '../src/musicShops.js'
import {tripGroups,trips} from '../src/trips.js'
import {offset} from '../src/ratlla.js'
import {wallLamps,seatedAt,chairPlace} from '../src/evening.js'
import {terracePath,terraceStops,attention,streetGlance} from '../src/nightTour.js'
import {startTerraces} from '../src/coastTour.js'

const map={...data,street:survey(data)}
const {items,guests}=map.street.evening
const row=id=>stores.find(t=>t.id===id)
const advance=(s,n,keys={})=>{for(let i=0;i<n;i++)s.tick(1/60,keys)}

test('Los pubs abren al anochecer y El Tinglao tiene dos accesos independientes',()=>{
 const guide=references.filter(q=>q.sources.includes('pubs'))
 assert.equal(guide.length,12)
 const pubs=trips.filter(t=>tripGroups.Pubs.includes(t.id))
 assert.ok(pubs.length>=14)
 for(const q of [...guide,{id:'buddha-benicassim'},{id:'la-gaira'}]){
   const t=pubs.find(t=>t.id==='local-'+q.id)
   assert.ok(t&&t.time>=1240&&t.time<1330,q.id)
 }
 const garden=row('el-tinglao'),pub=row('el-tinglao-pub')
 assert.match(garden.address,/Barberà.*4/)
 assert.match(pub.address,/Tomàs.*16/)
 assert.ok(dist(garden.walk,pub.walk)>33)
 assert.equal(garden.trade,'restaurante')
 assert.equal(pub.trade,'pub')
 assert.match(row('fuit-lounge').address,/28/)
 assert.match(row('pasticcio').address,/52/)
 assert.equal(row('tobiko').name,'Tasca Instinto')
 assert.match(row('tobiko').alias,/Tobiko/)
 assert.equal(row('tobiko').note,'Cierre temporal')
 assert.ok(!row('tobiko').tables)
 assert.equal(row('piropo').wall[0],20796)
})
test('Las láminas superiores siguen su fachada y dejan sitio para la barandilla',()=>{
 const {fronts}=retailBlocks(map,buildingIndex(map.buildings))
 const drawn=new Set()
 for(const [b,faces] of fronts)for(const [i,f] of Object.entries(faces)){
   if(f.upper==null)continue
   const id=f.stores[0].id
   assert.equal(artwork[f.upper],id+'-upper')
   assert.equal(f.stores.length,1,id)
   assert.ok(b.h>5,id)
   const length=dist(b.p[i],b.p[(Number(i)+1)%b.p.length])
   upperTrim(id,(color,x,y,z,w,h,d,...angles)=>{
     assert.ok(color&&[x,y,z,w,h,d,...angles].every(Number.isFinite),id)
     assert.ok(w>0&&h>0&&d>0&&x>=0&&x<=512&&z<=1.5,id)
   },length,Math.min(1.48,row(id).wall[5]))
   drawn.add(id)
 }
 assert.deepEqual([...drawn].sort(),[...upperShops].sort())
})
test('Terrazas, arbolado y vallado dejan libres los carriles y los muros',()=>{
 const obstacles=map.street.obstacles.filter(o=>o.evening)
 assert.equal(items.length,obstacles.length)
 const solid=buildingIndex([...map.buildings,...stalls,...map.street.obstacles.filter(o=>!o.evening),...tables(map,stores)])
 const edges=map.roads.filter(r=>!r.walk).flatMap(r=>r.p.slice(1).map((b,j)=>({r,a:r.p[j],b})))
 for(const {p,evening} of obstacles)for(const [x,z] of p){
   assert.ok(!solid(x,z,.09),evening+' '+[x,z])
   for(const {r,a,b} of edges){
     if(x<Math.min(a[0],b[0])-8||x>Math.max(a[0],b[0])+8||z<Math.min(a[1],b[1])-8||z>Math.max(a[1],b[1])+8)continue
     assert.ok(segment(x,z,a,b).d>r.w/2+.17,evening+' '+r.id)
   }
 }
 const walls=buildingIndex(map.buildings)
 for(const p of wallLamps){
   assert.ok(walls(p[0],p[1],.12),String(p))
   const [x,z]=offset(p,0,.81)
   assert.ok(!walls(x,z,.2),String(p))
 }
})
test('Los grupos comparten mesa y cada persona ocupa una sola silla orientada hacia el tablero',()=>{
 const tables=items.filter(t=>t.type==='table')
 assert.equal(tables.length,12)
 const seats=new Set()
 for(const person of guests){
   const {table,seat,p,a}=person,t=tables[table]
   assert.ok(t&&seat<t.chairs)
   assert.ok(dist(p,chairPlace(t.p,seat))<1e-6)
   assert.ok(dist(move(p,a,.562),t.p)<1e-6)
   seats.add(table+':'+seat)
 }
 assert.equal(seats.size,guests.length)
 const seated=h=>guests.filter(g=>seatedAt(g,h)).length
 assert.ok(seated(21)>seated(14)&&seated(14)>seated(1))
 assert.ok(seated(1)>0&&seated(4)===0)
})
test('Las mesas y los bolardos dejan paso a la ruta desde la estación hasta La Lluna',()=>{
 const s=simulation(map)
 const tour=startTerraces(s)
 assert.equal(Math.round(tour.total),568)
 for(let i=1;i<terracePath.length;i++){
   const a=terracePath[i-1],b=terracePath[i],direction=yaw(a,b)
   for(let j=0;j<=dist(a,b);j+=.09){
     const point=move(a,direction,j)
     assert.ok(s.walkable(point,.7),String(point))
   }
 }
 for(const [i,[start,,,id,end,from=start]] of terraceStops.entries()){
   if(!id)continue
   assert.ok(row(id),id)
   assert.ok(attention(i,Math.min(end-5,from+8))>.86,id)
 }
})
test('Andando y corriendo, a tres frecuencias y con los dos mapas, se llega sin perder ninguna parada',()=>{
 const alt={...data,inland:inlandPlan(data)}
 for(const m of [map,alt]){
   const s=simulation(m)
   for(const fps of [30,60,120])for(const running of [false,true]){
     let done=false
     s.onTourEnd=(t,reached)=>done=reached
     const tour=startTerraces(s),seen=new Set()
     assert.ok(s.foot&&s.parkAngle!=null&&s.time===1242)
     tour.running=running
     let prev=0
     for(let i=0;s.tour&&i<fps*254;i++){
       s.tick(1/fps,{})
       seen.add(tour.label)
       const view=streetGlance(tour,s.foot,s.angle)
       assert.ok(Math.abs(diff(view,prev))<.25,tour.label)
       prev=view
     }
     assert.ok(done&&tour.error<.62&&tour.metres===tour.total)
     assert.deepEqual([...seen],terraceStops.map(t=>t[1]))
     assert.ok(dist(s.foot,row('la-lluna').walk)<.82)
     assert.ok(tour.elapsed<(running?82:220)&&tour.elapsed>(running?78:210))
   }
 }
})
test('La pausa detiene el reloj y el paseo. Con el control manual y el rescate se sale de la ruta',()=>{
 const s=simulation(map),events=[]
 s.onTourEnd=(tour,finished)=>events.push([tour.id,finished])
 const t=startTerraces(s),car=s.car.slice()
 advance(s,570)
 t.pause()
 const p=s.foot.slice(),time=s.time
 advance(s,660)
 assert.deepEqual(s.foot,p)
 assert.equal(s.time,time)
 t.pause();advance(s,60,{run:true})
 assert.ok(dist(s.foot,p)>6.5)
 advance(s,4,{left:true})
 assert.equal(s.tour,null)
 assert.ok(s.foot)
 startTerraces(s)
 advance(s,4200)
 s.rescue()
 assert.equal(s.tour,null)
 assert.ok(!s.foot&&dist(s.car,car)<6)
 assert.deepEqual(events,[['noches',false],['noches',false]])
})
