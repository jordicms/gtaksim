import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {box,Surface} from '../src/art.js'
import {simulation,move} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {dist} from '../src/geo.js'
import {distance} from '../src/coastRoute.js'
import {overlap,body} from '../src/contact.js'
import {crossBike,turn,join,split,curb,cycle,inlandCurb} from '../src/corte.js'
import {corteView,corteBeach} from '../src/corteView.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const alt={...map,street:null,inland:inlandPlan(map)}
const {pos,paths}=map.street.corte

function* samples(p){
 for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i],n=Math.ceil(dist(a,b)/.25)
   for(let j=0;j<=n;j++)yield a.map((v,k)=>v+(b[k]-v)*j/n)
 }
}

test('La fila en batería respeta la cebra, las entradas y la última plaza en ambas versiones',()=>{
 for(const data of [map,alt]){
   const {bays,marks}= (data.street||data.inland).corte
   const s=simulation(data),cars=bays.filter(b=>b.occupied).map(b=>s.parked.find(v=>v.p===b.p))
   assert.equal(cars.length,41)
   assert.equal(bays.filter(b=>b.last).length,2)
   assert.equal(bays.filter(b=>b.d>0&&b.occupied).length,27)
   assert.ok(cars.every(Boolean))
   for(const v of cars)for(const w of cars)if(w!==v)assert.ok(!overlap(v.p,v.a,w,body(v)))
   assert.equal(marks.length,1)
   const {p,a,from,far}=marks[0]
   assert.deepEqual(p,[-147.4,279.8])
   for(let d=-from;d<=far;d+=.1)assert.ok(s.safe(move(p,a,0,d),.8))
   assert.ok(s.safe([-73.01,168.76],1.35))
 }
})

test('Ambos carriles, las aceras, la bifurcación y las siete vías de playa quedan abiertos',()=>{
 const s=simulation(map)
 for(let z=turn;z<=join;z+=.25){
   const single=z>crossBike&&z<split
   const check=(d,r)=>assert.ok(s.safe(pos(z,d),r),'Obstáculo en '+z+', '+d)
   check(single?0:1.55,1.37)
   if(!single)check(-1.55,1.37)
   check(curb(z)+.88,.59)
   if(z<336||z>388)check(inlandCurb(z)-.91,.54)
   if(z>crossBike)check(cycle(z),.88)
 }
 const roads=[1154969282,1154988392,169409378,1149735879,24842277,24842380,378023310,441637358,586081282]
 for(const id of roads){
   const r=map.roads.find(r=>r.id===id)
   for(const p of samples(r.p)){
     if(Math.abs(pos(p[1],0)[0]-p[0])>21)continue
     assert.ok(s.safe(p,r.walk?.85:1.34),id+' en '+p)
   }
 }
 assert.equal(paths.length,7)
 assert.ok(paths.reduce((m,r)=>m+distance(r.p),0)>409)
 for(const {id,p} of paths)for(const q of samples(p))assert.ok(s.walkable(q,.84),id+' en '+q)
})

test('El tráfico para por el peatón del otro carril y arranca al dejar la calzada',()=>{
 for(const data of [map,alt])for(const dir of [1,-1]){
  const layout=data.street||data.inland
  const s=simulation(data),mark=layout.corte.marks[0],p=move(mark.p,mark.a,-19*dir,1.52*dir)
  const {e}=s.net.snap(p),from=(e.from.p[1]-e.to.p[1])*dir>0?e.from:e.to,to=from===e.from?e.to:e.from
  const car={p,a:mark.a+(dir<0?Math.PI:0),v:9,pace:9,seed:.3,from,to,e,offset:1.52}
  s.net.nearby=()=>[]
  s.crossers=[];s.car=move(mark.p,mark.a,-26*dir,-1.55*dir);s.foot=move(mark.p,mark.a,0,-1.55*dir)
  const run=n=>{for(let i=0;i<n;i++){s.traffic=[car];s.people=[];s.tick(1/60)}}
  const ahead=()=>((car.p[1]-mark.z)*Math.cos(mark.a)-(car.p[0]-mark.p[0])*Math.sin(mark.a))*dir
  run(300)
  assert.ok(car.v<.05&&Math.abs(ahead()-4.55)<.04)
  s.foot=move(mark.p,mark.a,0,mark.far)
  run(160)
  assert.ok(car.v>6&&ahead()<0)
 }
})

test('Los viandantes atraviesan la fila en batería sin tocar los coches',()=>{
 for(const data of [map,alt]){
   const s=simulation(data),mark=(data.street||data.inland).corte.marks[0]
   const w=s.crossers.find(v=>v.mark===mark)
   s.travel(s.net.snap(mark.p,true,true))
   s.car=move(mark.p,mark.a,-21)
   s.net.nearby=()=>[]
   for(let j=0;j<2;j++){
     w.until=0
     const {dir}=w
     for(let i=0;i<720&&w.dir===dir;i++){
       s.tick(1/60)
       assert.ok(s.safe(w.p,.39))
     }
     assert.equal(w.dir,-dir)
   }
   assert.ok(w.travelled>=2*(mark.from+mark.far))
 }
})

test('Firme, vados, arena y farolas se generan sin coordenadas inválidas',()=>{
 const scene=new Scene(),lights=[],trees=[]
 const paving=new Surface(),asphalt=new Surface(),paint=new Surface(),sand=new Surface()
 const height=map.street.height,tree=(...p)=>trees.push(p)
 const strip=(layer,a,b)=>assert.ok([...a,...b].every(Number.isFinite)&&dist(a,b)>0)
 corteView({scene,map,height,asphalt,paving,paint,strip,lights,palm:tree,pine:tree,plants:{Seto:box,Flor:box}})
 corteBeach(sand,map,height)
 for(const surface of [paving,asphalt,paint,sand])assert.ok(surface.p.length&&surface.p.every(Number.isFinite))
 assert.equal(lights.length,8)
 // Los cierres medidos de B4.8 y B5 quitan la valla supuesta, no su arbolado.
 assert.ok(trees.length>24)
 const {gardens,fences}=map.street.corte
 for(const side of [-1,1])assert.ok(gardens.some(t=>t.measured&&t.side===side))
 assert.deepEqual(fences,gardens.filter(t=>!t.measured))
 for(const m of scene.children)assert.ok(m.instanceMatrix.array.every(Number.isFinite))
 for(const d of [-6.19,8.77])assert.equal(map.street.pavement(pos(279.8,d)),.033)
})
