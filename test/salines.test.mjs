import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene,BoxGeometry} from 'three'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {cityBlocks} from '../src/cityBlocks.js'
import {recipe,shell,skyline} from '../src/blocks.js'
import {edgeMark} from '../src/rowHomes.js'
import {catalog} from '../src/shops.js'
import {dist,buildingIndex} from '../src/geo.js'
import {offset,footprint} from '../src/ratlla.js'
import {matchingTrips,tripGroups} from '../src/trips.js'
import {Batch,Surface} from '../src/art.js'
import {salines,avenida,cabana,tauro,salinesHomes,salinesRows,salinesPlan} from '../src/salines.js'
import {salinesView} from '../src/salinesView.js'
import {salinesPanels} from '../src/salinesShops.js'
import {campingsPanels} from '../src/campingsShops.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const s=simulation(map)
const {fronts,buildings}=cityBlocks(map)
const square=map.street.town.salines
const items=type=>square.items.filter(q=>q.type===type)
const panels={...salinesPanels,...campingsPanels}
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))

test('Los locales dan a Salines y se encuentran también por sus nombres anteriores',()=>{
 assert.equal(rows.length,12)
 const seq=rows.filter(q=>q.wall?.[0]===10453).sort((a,b)=>a.p[0]-b.p[0])
 assert.deepEqual(seq.map(q=>q.id),['lom','vivis','maros-estilistas','clinica-miguel-gimeno','santa-pola','mundo-mascota','la-tendeta-de-alejandra'])
 assert.deepEqual(seq.map(q=>q.wall[1]),[6,8,13,18,23,28,33])
 for(const [text,goal] of [['Mundo Mascota','mundo-mascota'],['Pet Center','mundo-mascota'],['Lápiz y Papel','vivis'],['Miguel Gimeno','clinica-miguel-gimeno'],['Maros','maros-estilistas']]){
   assert.equal(matchingTrips(tripGroups.Todos,text)[0],'local-'+goal,text)
 }
 assert.deepEqual(rows.filter(q=>q.note).map(q=>q.id).sort(),['agemar','lom'])
 for(const t of rows)assert.ok(s.safe(t.walk,.38)&&!s.blocked(...t.walk,.35),t.id)
 const visible=Object.values(fronts.get(buildings[10459])).flatMap(t=>t.stores.map(s=>s.panel))
 assert.deepEqual(visible,['pet-door','pet-letters'])
})

test('Los adosados comparten dos huecos, respetan sus portales y rechazan una parcela obsoleta',()=>{
 const gates=items('garden')
 assert.equal(gates.length,24)
 assert.equal(new Set(gates.map(q=>q.number)).size,24)
 assert.equal(salinesRows.length,25)
 for(const [i,j,mark] of salinesRows){
   const b=buildings[i],f=fronts.get(b)[j]
   assert.equal(edgeMark(b,j),mark)
   assert.equal(b.levels,2)
   assert.equal(f.module.type,'salines')
   assert.equal(f.module.bays,2)
   assert.equal(f.house,'brick')
   assert.ok(!f.stores&&f.plate==null)
 }
 for(const q of gates)assert.ok(Math.abs(q.gate)<q.w/2-.8)
 for(const [number,x,z] of [[5,-896,2695.1],[7,-900.7,2693.7],[8,-865.3,2688.8],[14,-879.9,2685.1]]){
   const g=gates.find(t=>t.number===number)
   assert.ok(dist(offset(g.p,g.gate,0),[x,z])<.31)
 }
 const [i]=salinesRows[0],temp=[],known=new Map()
 temp[i]={...buildings[i],levels:7}
 salinesHomes(temp,known)
 assert.equal(known.size,0)
 const protectedFront={stores:['custom']}
 temp[i]=buildings[i];known.set(temp[i],protectedFront)
 salinesHomes(temp,known)
 assert.equal(known.get(temp[i]),protectedFront)
})
test('Las cubiertas a dos aguas mantienen su cumbrera en los dos niveles de detalle',()=>{
 for(const i of [13285,11245,12750,12751,12752]){
   const payload=recipe([buildings[i]],0,0,map.street.height,()=>40,fronts)
   const {base,h,hotel}=payload.group[0]
   const top=base+h+hotel.gable[4]
   for(const render of [skyline,shell]){
     const roof=render(payload).tops
     assert.ok(roof.position.every(Number.isFinite)&&roof.uv.every(Number.isFinite))
     assert.ok(Math.abs(Math.max(...roof.position.filter((_,k)=>k%3===1))-top)<.001)
   }
 }
})

test('Las vallas protegen los jardines y quedan libres la acera, los accesos y la calle interior del camping',()=>{
 assert.equal(salinesPlan({roads:[]},[]),undefined)
 assert.equal(items('slide').length,1)
 assert.equal(items('terrace').length,1)
 assert.equal(items('flag').length,3)
 const pool=buildingIndex(map.pools.map(p=>({p}))),building=buildingIndex(map.buildings)
 for(const q of square.items)if(q.w){
   for(const [x,z] of footprint(q.p,q.w,q.d)){
     assert.ok(!pool(x,z,.035),q.type+' invade una piscina')
     assert.ok(!building(x,z,.015),q.type+' invade un edificio')
   }
   const point=q.p.slice(0,2)
   assert.ok(!s.safe(point,.11)&&s.blocked(...point,.09),q.type+' '+point)
 }
 for(const [p,path,r=.38] of [
   [salines,[[32,9],[64,9],[64,11.98],[76.35,11.98],[76.35,9.24],[92.01,9.24]]],
   [salines,[[-32,5.51],[26,5.51]]],
   [salines,[[-33,-5.24],[60,-5.24]]],
   [salines,[[77.91,-3.06],[77.83,-7],[75.41,-15.86],[75.19,-21.71],[82,-25.13],[93,-23.48]]],
   [avenida,[[0,2],[-1,-1.7],[-2,-5.17],[-5.7,-5.1]]],
   [tauro,[[-19.67,1.42],[-19.74,-7.59]]],
   [tauro,[[-2.55,5.38],[-2.29,-4.36],[-1.85,-23.42]],1.38],
   [cabana,[[-2.14,1.84],[-2.13,-2.16],[-4.22,-5.64]]]
 ]){
   for(let j=1;j<path.length;j++){
     const a=offset(p,...path[j-1]),b=offset(p,...path[j]),n=Math.ceil(dist(a,b)/.076)
     for(let i=0;i<=n;i++){
       const q=[0,1].map(k=>a[k]+(b[k]-a[k])*i/n)
       assert.ok(s.safe(q,r)&&!s.blocked(...q,r-.02),q.join(','))
     }
   }
 }
})
test('Los rótulos de las casas comparten una lámina y el mobiliario usa posiciones y escalas válidas',t=>{
 const scene=new Scene(),batch=new Batch(scene,112),paving=new Surface(),paint=new Surface(),lights=[]
 const {height}=map.street,stub=new BoxGeometry(),props={Banco:stub,Papelera:stub}
 const strip=(s,a,b,w,offset,y)=>assert.ok(dist(a,b)>0&&w>0&&Number.isFinite(y))
 const ctx={fillRect(){},strokeRect(){},beginPath(){},ellipse(){},fillText(){},fill(){}}
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 salinesView({batch,scene,props,plants:{Seto:stub,Flor:stub},height,stamp:stub,paving,paint,strip,lights,palm(){}},square.items)
 assert.ok(!!paint.p.length&&paint.p.every(Number.isFinite))
 assert.equal(lights.length,16)
 assert.equal(scene.children.length,1)
 const {uv,position}=scene.children[0].geometry.attributes
 assert.ok(position.array.every(Number.isFinite))
 assert.ok(uv.count>24*6&&uv.array.every(v=>v>=0&&v<=1))
 for(const {items} of batch.list.values())for(const [m] of items){
   assert.ok(m.elements.every(Number.isFinite)&&m.determinant()>0)
   const [x,y,z]=m.elements.slice(12)
   assert.ok(x> -960&&x< -635&&z>2272&&z<2754)
   assert.ok(Math.abs(height(x,z)-y)<12)
 }
})
