import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Surface} from '../src/art.js'
import {simulation,move} from '../src/sim.js'
import {survey} from '../src/survey.js'
import {dist,buildingIndex} from '../src/geo.js'
import {crossSection,isCoastCrossing} from '../src/heliopolis.js'
import {endBassot} from '../src/bassot.js'
import {trips,jump} from '../src/trips.js'
import {accesses,bays,cycleAt,parada,localPoint,inlandCurb,plazaStart,island,piruli,
  beachBar,lookout,kayaks,square,fountains,fences,dryBeach} from '../src/ratlla.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const street=map.street=survey(map)
const at=crossSection(map),point=(z,d=0)=>at(z,d).slice(0,2)
const crosses=map.crossings.filter(p=>isCoastCrossing(...p)).map(p=>p[1])
const solid=buildingIndex(street.obstacles)

test('La Curva · el andén y las dos fuentes coinciden con la cartografía',()=>{
 for(const [kind,z,d] of [['bus_stop',parada,5.43],...fountains.map(p=>['drinking_water',...p])]){
   assert.ok(map.features.some(([k,p])=>kind===k&&dist(p,at(z,d))<.17))
   if(kind==='drinking_water')assert.ok(solid(...point(z,d),.05))
 }
 assert.ok(solid(...point(parada,6.19),.08))
 assert.equal(street.pavement(point(parada,3.8)),0)
 assert.equal(street.pavement(point(parada,5.32)),.105)
 assert.equal(street.pavement(point(parada,cycleAt(parada))),.105)
 assert.equal(street.pavement(point(parada,10.22)),.125)
 const cycle=map.roads.find(r=>r.id===95948733)
 for(const [x,z] of cycle.p){
   const [t,d]=localPoint(at,x,z)
   if(t<3690||t>plazaStart+.6)continue
   assert.ok(Math.abs(d-cycleAt(t))<.31,'Desvío ciclista en '+t)
 }
})

test('Ambas aceras, el eje y el carril bici quedan libres en toda la prolongación',()=>{
 const s=simulation(map)
 const occupied=[...bays(crosses)].filter(b=>b.occupied)
 assert.equal(occupied.length,30)
 for(const {z,d} of occupied)assert.ok(s.parked.some(v=>dist(v.p,point(z,d))<.05))
 for(const {z} of fences())assert.ok(solid(...point(z,-6.29),.066))
 for(let t=endBassot+.01;t<plazaStart;t+=.25){
   assert.ok(s.safe(point(t),2),'Calzada '+t)
   assert.ok(s.safe(point(t,inlandCurb(t)-.9),.43),'Acera '+t)
   assert.ok(s.safe(point(t,cycleAt(t)),.93),'Carril bici '+t)
   assert.ok(s.safe(point(t,10.38),.4),'Paseo '+t)
   assert.equal(street.pavement(point(t,cycleAt(t))),.105,'Firme bici '+t)
   assert.equal(street.pavement(point(t,10.38)),.125,'Firme paseo '+t)
 }
})

test('Los empalmes de Balaguer, la Curva, Senillar, la vía de servicio y la rotonda admiten coches',()=>{
 const s=simulation(map)
 for(const id of [24038001,24037978,24870443,301782150,664892727,23927022,690922457,690922442]){
   const {p}=map.roads.find(r=>r.id===id)
   for(let i=1;i<p.length;i++){
     const a=p[i-1],b=p[i],n=Math.ceil(dist(a,b)/.17)
     for(let j=0;j<=n;j++){
       const q=a.map((v,k)=>v+(b[k]-v)*j/n)
       if(Math.abs(q[0]-at(q[1])[0])<15)assert.ok(s.safe(q,1.42),id+' junto a '+q)
     }
   }
 }
 assert.ok(solid(...island,.1)&&solid(...piruli,.1))
 for(const row of square(at)){
   const mid=row[1].map((v,i)=>(v+row[2][i])/2)
   assert.ok(s.safe(mid,.91))
 }
})

test('Senillar · arena continua, pasos de madera y equipamiento de temporada',()=>{
 const s=simulation(map)
 for(const p of [beachBar,lookout,kayaks])assert.ok(solid(...point(...p),.1))
 for(const t of accesses){
   let d=10
   for(;d<100;d+=.25){
     const p=point(t,d)
     if(s.edge(p[1])-p[0]<10)break
     assert.ok(s.safe(p,.42),'Pasarela '+t+' · '+d)
   }
   assert.ok(d>=37&&d<100)
 }
 const sand=new Surface()
 dryBeach(sand,at,map,street.height)
 assert.ok(sand.p.length>0&&sand.p.every(Number.isFinite))
 for(let i=0;i<sand.p.length;i+=3){
   const [x,y,z]=sand.p.slice(i,i+3)
   assert.ok(s.edge(z)-x>=22.999&&y>=-.0981)
 }
})

test('La cámara de cada llegada está despejada y los peatones de todos los pasos pueden responder',()=>{
 const s=simulation(map)
 for(const id of ['balaguer','parada-curva','marquesina','curva','senillar','playa-senillar','socorrismo','palmeras','ratlla','piruli']){
   jump(s,trips.find(t=>t.id===id))
   for(let d=1.5;d<=(s.foot?5.9:9.3);d+=.18)
     assert.ok(!s.blocked(...move(s.player(),s.angle,-d),.4),id+' cámara a '+d)
 }
 for(const v of s.crossers){
   s.speaker=v
   assert.ok(v.seed>=0&&v.seed<1)
   assert.doesNotMatch(s.talk(),/undefined/)
 }
})
