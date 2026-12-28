import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,dist} from '../src/geo.js'
import {matchingTrips,tripGroups} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {recipe} from '../src/blocks.js'
import {Batch,Surface} from '../src/art.js'
import {cladding} from '../src/fronts.js'
import {artwork,elevations,gallerySize,elevationTile,centreStoreys} from '../src/shopStyle.js'
import {storefront} from '../src/shopPanes.js'
import {creusPanels} from '../src/creusShops.js'
import {trinquetPanels} from '../src/trinquetShops.js'
import {estacioPlan,guitar} from '../src/estacio.js'
import {estacioView} from '../src/estacioView.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map),solid=buildingIndex(map.buildings)
const {fronts,buildings}=retailBlocks(map,solid)
const block=i=>recipe([buildings[i]],-1080,0,map.street.height,()=>40,fronts).group[0]
const panels={...trinquetPanels,...creusPanels}
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))
const shop=id=>rows.find(t=>t.id===id)
const plaza=map.street.town.estacio

test('Vallejo y Taina comparten esquina, las dos casas de Les Creus comparten planta y el Casino abre a la plaza',()=>{
 assert.equal(rows.length,9)
 const drawn=[]
 for(const faces of fronts.values())for(const f of Object.values(faces)){
   for(const store of f.stores||[]){
     const key=store.panel||store.id
     if(!Object.hasOwn(panels,key))continue
     assert.equal(artwork[store.elevation],key)
     assert.ok(elevations.includes(store.id))
     if(store.corner)assert.equal(store.tables,undefined)
     drawn.push(key)
   }
 }
 assert.deepEqual(drawn.sort(),Object.keys(panels).filter(id=>!Object.hasOwn(centreStoreys,id)).sort())
 const run=(i,j)=>{
   const b=buildings[i],list=fronts.get(b)[j].stores.slice().sort((a,b)=>a.left-b.left)
   assert.ok(list[0].left>=0&&list[0].left<.006)
   assert.ok(Math.abs(list.at(-1).right-dist(b.p[j],b.p[(j+1)%b.p.length]))<.006)
   for(let k=1;k<list.length;k++)assert.ok(Math.abs(list[k].left-list[k-1].right)<.002)
   return list.map(o=>o.panel||o.id)
 }
 assert.deepEqual(run(21866,2),['papeleria-vallejo','trinquet-3','taina-corner'])
 assert.deepEqual(run(21866,1),['viatges-taina'])
 assert.deepEqual(run(21702,1),['creus-5','creus-7'])
 assert.deepEqual(run(21312,2),['caliu','creus-2'])
 assert.deepEqual(run(21321,3),['sapa-nails','azahar-1991'])
 assert.deepEqual(run(21321,4),['sapa-entrada'])
 assert.deepEqual(run(21237,2),['nou-casino'])
 assert.deepEqual(run(21237,1),['casino-curtains'])
 assert.deepEqual(run(21236,5),['casino-hall'])
 assert.deepEqual(run(21232,4),['casino-steps'])
 assert.deepEqual(run(20858,6),['latelier-de-clara'])
 assert.deepEqual(run(20856,8),['oliver-6'])
 assert.deepEqual(run(20868,15),['servitrama-sl'])
 assert.deepEqual(run(20870,4),['oliver-16'])
 const [bar]=block(21237).fronts[2].stores
 assert.equal(bar.steps.length,4)
 assert.ok(bar.steps.every((y,i)=>Number.isFinite(y)&&(!i||y<bar.steps[i-1])))
})

test('El mirador tiene dos retornos y la galería del Casino repite las ventanas en altura',()=>{
 const cell=(g,j,id)=>{
   const i=artwork.indexOf(id),[x,y,w,h]=elevationTile(i),[W,H]=gallerySize
   assert.ok(i>=0)
   for(let k=j*12;k<(j+1)*12;k+=2){
     const u=(g.uv[k]-1)*W,v=(1-g.uv[k+1])*H
     assert.ok(u>x&&u<x+w&&v>y&&v<y+h,id)
   }
 }
 for(const [id,count] of [['papeleria-vallejo',4],['azahar-1991',4],['cristaleria-el-canario',4],['cristaleria-paolo-paterno',3]]){
   const [bi,i]=shop(id).wall,p=buildings[bi].p
   const f=fronts.get(buildings[bi])[i],store=f.stores.find(t=>t.id===id&&!t.corner)
   const g=new Surface(),length=dist(p[i],p[(i+1)%p.length])
   storefront(g,{...f,stores:[store]},length,(u,y,z)=>[u*length,y,z],0,3.2)
   assert.equal(g.p.length,18*count,id)
   for(let j=0;j<count;j++)cell(g,j,id)
   for(let j=18;j<g.p.length;j+=3){
     const [a,b,d]=g.p.slice(j,j+3)
     assert.ok(a>=store.left&&a<=store.right&&b>1.91&&d>=.08&&d<=store.reach,id)
   }
 }
 for(const [bi,i,panes] of [[20837,1,['canario-mirador']],[21237,2,['casino-band','casino-fins']]]){
   const b=block(bi),f=b.fronts[i],p=buildings[bi].p,g=new Surface()
   assert.deepEqual(f.gallery.map(n=>artwork[n]),panes)
   assert.equal(f.plate,undefined)
   const y=f.stores[0].ground
   cladding(new Surface(),f,p[i],p[i+1],y,y+b.h,new Surface(),g)
   assert.equal(g.p.length,7*18)
   if(bi===20837){
     for(let j=0;j<3;j++)cell(g,j,'canario-mirador')
     const offsets=g.p.slice(0,54).filter((_,k)=>k%3===2)
     assert.ok(Math.max(...offsets)-Math.min(...offsets)>.4)
   }else for(let j=0;j<6;j++)cell(g,j,j<2?'casino-band':'casino-fins')
 }
})

test('Los nombres de las dos tiendas de Mossèn Oliver 4 y los del parque conservan su destino',()=>{
 for(const [q,id] of [['Ctrl Innova','latelier-de-clara'],['Atelier de Clara','latelier-de-clara'],
     ['Sapa Nail Vietnamita','sapa-nails'],['El Canario','cristaleria-el-canario'],['Paternò','cristaleria-paolo-paterno'],['Nou Casino','nou-casino']])
   assert.equal(matchingTrips(tripGroups.Todos,q)[0],'local-'+id,q)
 assert.deepEqual(matchingTrips(tripGroups.Todos,'guitarra'),['la-fuente-de-la-guitarra','local-nou-casino'])
})

test('La fuente, las figuras y el vallado son sólidos y quedan seis recorridos a pie',()=>{
 assert.equal(estacioPlan({},[]),undefined)
 assert.equal(estacioPlan({surfaces:[['playground',[[0,0],[1,1]]]]},[]),undefined)
 assert.ok(!s.safe(guitar,.12))
 for(const item of plaza)if(item.w){
   assert.ok(!s.safe(item.p,.12),item.type)
   assert.ok(s.blocked(...item.p,.13),item.type)
 }
 // From Les Creus and Pérez Bayer to the square, then either end of
 // the terrace. Sweep the entire paths, including the turns in the fence.
 for(const path of [
   [[-877.6,-219.2],[-871.45,-217.68],[-871.57,-210.23],[-871.65,-201.31],[-872.93,-200.66]],
   [[-870.73,-209.06],[-871.64,-213.96],[-876.16,-213.89],[-876.13,-209.02],[-876.04,-206.36]],
   [[-857,-206.28],[-861.09,-206.28],[-861.2,-203.21],[-869.81,-203.1],[-870.81,-201.56]],
   [[-857.07,-211.56],[-860.7,-211.55],[-860.8,-210.09],[-863.46,-210.12],[-865.78,-211.37]],
   [[-866.71,-194.55],[-868.59,-194.8],[-868.64,-196.7],[-871,-198.3],[-871,-210.12],[-871.36,-218.2]],
   [[-874.74,-201.71],[-873.28,-203.37],[-875.81,-203.95],[-876.03,-209.12]]
 ]){
   for(let j=1;j<path.length;j++){
     const a=path[j-1],b=path[j],n=Math.ceil(dist(a,b)/.058)
     for(let k=0;k<=n;k++){
       const p=a.map((x,m)=>x+(b[m]-x)*k/n)
       assert.ok(s.safe(p,.38)&&!s.blocked(...p,.355),p.join(','))
     }
   }
 }
})

test('La guitarra, el agua y los juegos usan las mismas coordenadas que el parque',()=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),lights=[],breezes=[]
 const {height}=map.street,stub=new BoxGeometry(),props={Banco:stub,Papelera:stub}
 const strip=(s,a,b,w,offset,y)=>{
   assert.equal(s,paving)
   assert.ok(dist(a,b)>0&&w>0&&offset>0&&y>0)
 }
 estacioView({batch,scene,props,plants:{Seto:stub},height,stamp:stub,paving,strip,lights,breezes},plaza)
 assert.equal(lights.length,4)
 assert.equal(breezes.length,1)
 const drops=scene.children.find(o=>o.isPoints)
 assert.ok(drops.geometry.boundingSphere.radius>0)
 const parts=[...batch.list.values()]
 const body=parts.find(b=>b.shape.type==='ExtrudeGeometry')
 const pos=[...body.items][0][0].elements
 assert.equal(pos[12],guitar[0]-.129)
 assert.equal(pos[14],guitar[1])
 for(const {shape,items} of parts){
   assert.ok(shape.getAttribute('position').array.every(Number.isFinite))
   for(const [m] of items){
     assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
     const [x,y,z]=m.elements.slice(12)
     assert.ok(x> -878&&x< -856&&z> -220&&z< -192)
     assert.ok(Math.abs(height(x,z)-y)<6)
   }
 }
})
