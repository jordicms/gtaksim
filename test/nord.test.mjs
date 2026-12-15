import test from 'node:test'
import assert from 'node:assert/strict'
import map from '../data/benicassim.json' with {type:'json'}
import {footHeight} from '../src/paseo.js'
import {buildingIndex,dist,segment,yaw} from '../src/geo.js'
import {simulation} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {nordSites as sites,nordDoors,approachNord} from '../src/nord.js'
import {nordView} from '../src/nordView.js'
import {nordFinish} from '../src/nordFinish.js'
import {visits,special} from '../src/visits.js'
import {jump,trips,tripGroups,walkingPlace} from '../src/trips.js'
import {stalls} from '../src/shopStands.js'
import {footprint,offset} from '../src/ratlla.js'
import {fixture} from '../src/ribaltaGardens.js'
import {poolGeometry} from '../src/pools.js'
import {terrainBed} from '../src/terrain.js'
import {Surface,box} from '../src/art.js'

map.street=survey(map)
const {nord,obstacles,parked,height}=map.street
const game=simulation(map)
const at=(name,x,z)=>offset(sites[name],x,z).slice(0,2)

test('La visita a Dávalos sustituye seis volúmenes y conserva libre el acceso hasta las gradas',()=>{
 const [,p,a]=visits[6]
 assert.deepEqual([...p,a],sites.davalos)
 assert.deepEqual([...visits[4][1],visits[4][2]],sites.voramar)
 assert.equal(map.buildings.filter(b=>special(b)&&dist(b.p[0],p)<24).length,6)
 assert.equal(map.buildings.filter(b=>special(b)&&dist(b.p[0],sites.voramar)<36).length,8)
 for(let z=1.5;z<=17.6;z+=.12)assert.ok(game.walkable(at('davalos',0,z),.532))
 for(const [id] of Object.entries(nordDoors)){
   const t=trips.find(t=>t.id==='local-'+id)
   assert.ok(dist(approachNord(id),t.walk)<.01,id)
 }
 assert.equal([...map.buildings,...stalls].filter(nordFinish).length,45)
})

test('Las paradas del norte conservan su propio nombre, el paso y un aparcamiento en ambas ediciones',()=>{
 const coast=tripGroups.Costa
 const ids=coast.slice(coast.indexOf('villa-sofia-paseo'),coast.indexOf('terraza-natural')+1)
 assert.equal(ids.length,26)
 assert.ok(ids.includes('villa-davalos'))
 const alternate=simulation({...map,street:null,inland:inlandPlan(map)})
 for(const id of ['voramar','villa-ana',...ids]){
   const t=trips.find(q=>q.id===id)
   for(const s of [game,alternate]){
     jump(s,t)
     assert.equal(walkingPlace(s.foot,t),t.name,id)
     assert.ok(s.walkable(s.foot,.6),id)
     assert.ok(s.safe(s.car,1.35),id)
   }
 }
})


test('Se puede subir por un lado del Voramar, pasar tras la palmera y bajar por el otro',()=>{
 const {stairs:[left,right],datum,deck}=nord.porch
 const point=(x,z)=>at('voramar',x,z)
 const traverse=[point(left.x,20.56),point(left.x,13.16),point(right.x,13.16),point(right.x,20.56)]
 const other={...map,street:null,inland:inlandPlan(map)}
 for(const [m,paved] of [[map,map.street.pavement],[other,footHeight(other,other.inland.height)]]){
   const s=simulation(m)
   jump(s,trips.find(t=>t.id==='escalinata-voramar'))
   s.foot=traverse[0].slice()
   const level=()=>height(...s.foot)+paved(s.foot)
   let last=level(),up=0,down=0
   for(const [j,end] of traverse.slice(1).entries()){
     let i=0
     for(;i<300&&dist(s.foot,end)>.049;i++){
       s.angle=yaw(s.foot,end)
       s.tick(1/60,{up:true,pace:3})
       const y=level()
       if(y-last>.082)up++
       if(last-y>.082)down++
       assert.ok(Math.abs(y-last)<.207)
       if(j===1)assert.ok(Math.abs(y-datum-deck)<.002)
       last=y
     }
     assert.ok(i<300,'tramo '+j+' en '+s.foot)
   }
   assert.deepEqual([up,down],[8,8])
   assert.ok(paved(s.foot)<.05)
   assert.ok(s.blocked(...point(-12.795,14.748),.328))
 }
})

test('Los comensales del paseo se sientan fuera de muros, setos y cerramientos',()=>{
 assert.equal(nord.dining.length,67)
 assert.ok(nord.guests.length>=200)
 const solid=buildingIndex([...map.buildings,...stalls,...obstacles.filter(o=>o.nord!=='table')])
 for(const {q,venue} of nord.dining){
   for(const p of [q,...footprint(q,1.04,2.067)])assert.ok(!solid(p[0],p[1],.018),venue+' en '+p)
 }
})

test('Se puede pasar bajo el puente y el arco sin cruzar las vallas ni los coches aparcados',()=>{
 const lanes=map.roads.filter(r=>!['track','path','footway'].includes(r.kind)
   &&r.p.some(([x,z])=>z< -602&&z> -2265&&x> -330&&x<300)).flatMap(r=>r.p.slice(1).map((b,i)=>[r,r.p[i],b]))
 const solid=buildingIndex([...map.buildings,...stalls,...obstacles.filter(x=>!x.nord)])
 for(const {p,w,d,kind,name} of nord.props){
   for(const [x,z] of [p,...footprint(p,w,d)]){
     assert.ok(!solid(x,z,.021),name+' · '+kind)
     for(const [r,a,b] of lanes)assert.ok(segment(x,z,a,b).d>r.w/2+.15,name+' · '+kind+' · '+r.id)
   }
 }
 const cars=parked.filter(t=>t.camping)
 assert.equal(cars.length,10)
 for(const v of cars){
   for(const [x,z] of footprint([...v.p,-v.a],1.91,4.52)){
     assert.ok(!solid(x,z,.022))
     for(const [r,a,b] of lanes)assert.ok(segment(x,z,a,b).d>r.w/2+.09,'coche en '+r.id)
   }
 }
 for(const id of [690922456,288598298]){
   const {p}=map.roads.find(r=>r.id===id)
   for(let j=1;j<p.length;j++){
     const a=p[j-1],b=p[j],n=Math.ceil(dist(a,b)/.395)
     for(let i=0;i<=n;i++){
       const q=a.map((t,k)=>t+(b[k]-t)*i/n)
       if(dist(q,sites.camping)<160||dist(q,sites.via)<24)assert.ok(game.safe(q,1.161),id+' en '+q)
     }
   }
 }
})

test('Los sillares siguen la dimensión larga y no sobresalen por el lado de la calzada',()=>{
 for(const plan of [map.street.ribalta,map.street.plaza,nord]){
   for(const item of plan.props.filter(q=>q.kind==='stone')){
     let pieces=0
     fixture({height,local(p,shape,c,x,z,y,w,h,d){
       pieces++
       for(const q of footprint(offset(p,x,z),w,d)){
         const u=q[0]-item.p[0],v=q[1]-item.p[1],a=item.p[2]
         assert.ok(Math.abs(u*Math.cos(a)-v*Math.sin(a))<=item.w/2+.06)
         assert.ok(Math.abs(u*Math.sin(a)+v*Math.cos(a))<=item.d/2+.06)
       }
     }},item)
     assert.ok(pieces>10)
   }
 }
})

test('La piscina conserva el anillo de Catastro y la malla de terreno rodea el vaso a la misma cota',()=>{
 const pool=map.pools.find(p=>dist(p[0],at('camping',34.65,-101.73))<.1)
 const pt=(x,z)=>[x,height(x,z)-.23,z],bed=(x,z)=>terrainBed(x,z,pt,height.corridor)
 const level=height(...pool[0])
 for(const p of pool){
   assert.ok(Math.abs(height(...p)-level)<.002)
   assert.ok(Math.abs(bed(...p)+.23-level)<.03)
 }
 const surface=poolGeometry([pool],bed)
 for(let i=1;i<surface.p.length;i+=3)assert.ok(Math.abs(surface.p[i]-level)<.44)
 assert.ok(Math.abs(level-height(...at('camping',12.419,-95.633)))<.9)
})

test('Las pérgolas y las dependencias del hotel tienen dimensiones positivas y rótulos propios',()=>{
 const paving=new Surface(),labels=new Set()
 let count=0
 const local=(p,shape,c,x,z,y,w,h,d,...angles)=>{
   assert.ok([...p,x,z,y,w,h,d,...angles].every(Number.isFinite))
   assert.ok(w>0&&h>0&&d>0)
   count++
 }
 const letter=(text,p,y,w,h)=>{assert.ok([...p,y,w,h].every(Number.isFinite));labels.add(text)}
 nordView({plan:nord,paving,height,local,letter,plants:{Seto:box,Flor:box},pine(){},palm(){}})
 assert.ok(count>1000&&paving.p.length>0&&paving.p.every(Number.isFinite))
 for(const sign of ['AZAHAR','RECEPCIÓN','VILLA DÁVALOS','PRENSA  PIZARRO','GELATS','PALASIET','VORAMAR'])assert.ok(labels.has(sign),sign)
})
