import test from 'node:test'
import assert from 'node:assert/strict'
import {fenceDetails} from '../src/fenceDetails.js'
import {BoxGeometry,Group} from 'three'
import {collides,buildingIndex,dist,segment,move} from '../src/geo.js'
import {poolIndex,poolsSinValla} from '../src/pools.js'
import {laneWidth} from '../src/streets.js'
import {survey,inlandPlan} from '../src/survey.js'
import {lotPlan,measuredYard} from '../src/parcelasA/parcelas.js'
import {frontGardens} from '../src/rowGardens.js'
import {setbackView} from '../src/setbackView.js'
import {paving} from '../src/porchGarden.js'
import {gardenScreen} from '../src/patioView.js'
import {species} from '../src/forest.js'
import {storefrontView} from '../src/shopPaths.js'
import {simulation} from '../src/sim.js'
import {lotsOf} from '../src/viario/lots.js'
import {edge,outer} from '../src/viario/curbs.js'
import {jump,trips,tripGroups} from '../src/trips.js'
import plans from '../data/familias.json' with {type:'json'}
import land from '../data/plots.json' with {type:'json'}
import data from '../data/benicassim.json' with {type:'json'}

const street=survey(data)
const {setbacks:{plots,fields},obstacles}=street
const roads=new Map(data.roads.map(r=>[r.id,r]))
const walls=buildingIndex(data.buildings),pool=poolIndex(data)
// Una piscina de la ortofoto puede estar dentro de un jardín deducido: las plantas y
// las losas la esquivan. Lo que no puede es tocar la valla ni los laterales.
const dentro=poolsSinValla(data)
const fixed=buildingIndex(obstacles.filter(t=>!t.setback&&!t.party))
const hit=buildingIndex(obstacles)
const name=t=>roads.get(t.road).name
const calleDe=new Map(plans.yards.flatMap(([,l])=>l.map(r=>[r[0],r[3]])))
const byIndex=new Map(plots.map(t=>[t.index,t]))

test('Los cierres encajan en la parcela y las viviendas contiguas comparten su modelo',()=>{
 const groups=plans.yards.filter(t=>t[1].length>1)
 assert.equal(byIndex.size,plots.length)
 assert.equal(fields.length,plots.length*2)
 const signed=lotPlan(data).rows.filter(t=>t.yard!=null)
 const original=plans.yards.flatMap(([,series])=>series)
 assert.equal(plots.length+signed.length,original.length)
 assert.deepEqual(new Set([...byIndex.keys(),...signed.map(t=>t.yard)]),new Set(original.map(([i])=>i)))
 const {streetSide}=street.setbacks
 assert.deepEqual(streetSide.plots.filter(t=>!t.kerbOnly),plots)
 assert.equal(streetSide.measured,street.setbacks.measured)
 // Las calles cuyos jardines ya tienen todos su cierre propio siguen contando.
 const propias=lotPlan(data).rows.filter(t=>t.yard!=null).map(t=>roads.get(calleDe.get(t.yard))?.name)
 assert.ok(new Set([...[...streetSide.plots,...streetSide.measured].map(name),...propias]).size>=185)
 // Los ocho modelos se cuentan en todo el inventario: los jardines de arcilla y los de
 // rombos que quedaban por deducir ya tienen su cierre medido.
 const modelos=new Set(plans.yards.map(([style])=>style))
 assert.equal(modelos.size,8)
 assert.ok(plots.every(t=>modelos.has(t.site)))
 assert.ok(groups.length>=128&&groups.flatMap(t=>t[1]).length>=380)
 assert.ok(groups.some(([,g])=>g.length===15&&name(byIndex.get(g[0][0])).includes('Turina')))
 for(const [style,series] of groups){
   const replaced=series.filter(([index,,parcel])=>measuredYard(index,parcel))
   if(replaced.length){
     // A surveyed row needs its own continuous frontage. Leaving one
     // generated yard in the middle would duplicate the shared fence.
     assert.equal(replaced.length,series.length)
     const lots=lotPlan(data)
     for(const [index,,parcel] of replaced){
       assert.ok(!byIndex.has(index))
       const owners=lots.rows.filter(t=>t.yard===index&&t.plot===parcel)
       assert.equal(owners.length,1)
       assert.ok(owners[0].entries?.length)
       assert.ok(lots.obstacles.some(o=>o.lot===owners[0].id&&o.part==='gate'))
     }
     continue
   }
   const first=byIndex.get(series[0][0])
   for(const [order,[index]] of series.entries()){
     const t=byIndex.get(index)
     assert.equal(t.site,style)
     assert.equal(t.shared,first.seed)
     assert.equal(t.order,order)
     assert.equal(name(t),name(first))
     assert.equal(data.buildings[t.index].levels,data.buildings[first.index].levels)
   }
 }
 for(const t of plots){
   assert.ok(collides(land[t.parcel],t.x,t.z,.32),t.index)
   assert.ok(Math.abs(t.gate)+t.width*.5+.53<t.w*.5,t.index)
   assert.ok(t.depth>=1.6&&t.w>3.74&&t.w<29.33,t.index)
   assert.ok(hit(...t.point(t.gate,0),.02),t.index)
 }
})

// Donde la acera medida junto a los coches no llega a 65 cm, se exige el paso
// de una persona entre el coche y la tapia, no el metro y medio general. De ahí a
// un metro, el paso tiene que ser seguido a lo largo de toda la casa.
const parkedCars=buildingIndex(obstacles.filter(t=>t.parked)),others=buildingIndex(obstacles.filter(t=>!t.parked))
const estrecha=(id,p,tope=.65)=>lotsOf(street.viario).some(l=>{
 const r=l.runs.get(id)
 if(!r||!l.inside(...p))return false
 const {s,offset}=r.project(...p),k=Math.sign(offset)
 return outer(r,s,k)-edge(r,s,k)<tope&&r.bays.some(b=>b.k===k&&s>b.lo-3&&s<b.hi+3)
})
const seguido=({w,point})=>[.48,.5,.55,.6].some(d=>{for(let u=-w/2;u<=w/2;u+=.2)if(hit(...point(u,d),.32))return false;return true})

test('El paso de losas de un jardín no cruza la piscina que lleva dentro',()=>{
 const con=plots.filter(t=>t.home&&Array.from({length:40},(_,i)=>t.point(0,-t.depth*i/40)).some(p=>pool(...p,.5)))
 assert.ok(con.length)
 for(const t of con){
   let losas=0
   paving({t,height:()=>0,pool,surface:{quad:(...q)=>{losas++;for(const [x,,z] of q.slice(0,4))assert.ok(!pool(x,z,.2),t.index)}}})
   assert.ok(losas>10,t.index)
 }
})

test('Un lindero se construye una vez y la acera, las placas y los comercios siguen libres',()=>{
 const ends=new Set(),clear=(p,i,r,agua=pool)=>{
   assert.ok(!walls(...p,r)&&!agua(...p,r)&&!fixed(...p,r),i)
 }
 for(const t of plots){
   const {w,index,point,sides}=t
   const road=roads.get(t.road),curb=laneWidth(road)/2
   for(let j=0;j<=Math.ceil(w/.33);j++){
     const u=w*(j/Math.ceil(w/.33)-.5)
     const p=point(u,0)
     clear(p,index,.307)
     assert.ok(!others(...point(u,.914),.428),index)
     if(parkedCars(...point(u,.914),.428))
       assert.ok(estrecha(t.road,p)?[.34,.36,.38,.4,.42,.44,.46,.48].some(d=>!hit(...point(u,d),.32)):estrecha(t.road,p,1)&&seguido(t),index)
     assert.ok(!storefrontView(...p,.58),index)
     for(let k=1;k<road.p.length;k++)
       assert.ok(segment(...p,road.p[k-1],road.p[k]).d>curb+1.36,index)
     for(let d=.54;d<t.depth;d+=.51)clear(point(u,-d),index,.116,dentro)
   }
   for(const {u,length,s} of sides){
     const key=point(s*w/2).map(x=>x.toFixed(1)).join('/')
     assert.ok(!ends.has(key),index)
     ends.add(key)
     for(let d=.11;d<length;d+=.22)clear(point(u,-d),index,.156)
     assert.ok(hit(...point(u,-length/2),.03))
   }
 }
 // Un jardín medido sustituye los dos laterales del deducido.
 const medidos=lotPlan(data).rows.filter(t=>t.yard!=null).length
 assert.ok(ends.size+2*medidos>1700)
 const above=buildingIndex(obstacles.filter(t=>t.setback||t.party))
 for(const t of trips){
   if(t.walk)assert.ok(!above(...t.walk,.46),t.id)
   if(t.point)assert.ok(!above(...t.point,1.55),t.id)
 }
})

test('Un cambio en una casa retira su grupo de tapias sin tocar los demás',()=>{
 const series=plans.yards.find(t=>t[1].length===15)[1]
 const buildings=data.buildings.slice(),i=series[3][0]
 buildings[i]={...buildings[i],levels:1}
 const updated=frontGardens({...data,buildings})
 assert.equal(updated.plots.length,plots.length-series.length)
 assert.ok(!updated.plots.some(t=>series.some(r=>r[0]===t.index)))
 assert.equal(frontGardens({...data,roads:[]}).plots.length,0)
})

test('Los jardines reutilizan las tres celosías y cada árbol cabe entre el porche y el portón',()=>{
 let palmeras=0
 const screens=new Set(),props={Seto:new BoxGeometry(),palmeral:{suelta(b,{x,y,z,h,grueso,talla,giro}){
   assert.ok(h>0&&grueso>0&&talla>0&&[x,y,z,giro].every(Number.isFinite))
   assert.ok(!pool(x,z,.35)&&!walls(x,z,.39));palmeras++
 }}}
 const instances={add(shape,c,x,y,z,w,h,d,a,b=0,r=0){
   if(shape.attributes.uv&&shape.type!=='BoxGeometry')screens.add(shape)
   assert.ok(w>0&&h>0&&d>0&&[x,y,z,a,b,r,w,h,d].every(Number.isFinite))
 },block(c,...args){this.add(props.Seto,c,...args)}}
 let trees=0
 for(const t of plots){
   const forest={add(x,y,z,h,kind,scale){
     const radius=species[kind].radius*h*scale
     assert.ok(Number.isFinite(y)&&radius>0)
     assert.ok(collides(t.plot,x,z,0)&&!walls(x,z,radius)&&!pool(x,z,radius),t.index)
     assert.ok(dist([x,z],t.point(t.gate,0))>radius,t.index)
     trees++
   }}
   setbackView(t,instances,instances,props,street.height,pool,walls,forest)
 }
 // Por jardín, no en total: cada cierre propio quita uno de esta lista.
 assert.ok(trees>plots.length*.7&&palmeras>0,trees+' en '+plots.length)
 for(const site of ['sarasate','cremaller','delibes'])assert.ok(screens.has(gardenScreen(site)))
})

test('Al alejarse cada pieza conserva su silueta, su orientación y su tono en dos triángulos',t=>{
 const old=globalThis.document
 const ctx=new Proxy({createLinearGradient:()=>ctx},{get:(target,key)=>target[key]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document})
 const sites=['cremaller','sarasate','delibes']
 const positions=[-89,-34,-10,11,36,82]
 const scene=new Group(),batch=fenceDetails(scene)
 for(const site of sites)for(const x of positions)
   batch.add(gardenScreen(site),x>0?'#aaaacc':'#ffddaa',x,1.08,-7,.36,.33,.15,.86,0,site==='cremaller'?Math.PI/2:0)
 batch.flush()
 const state=(...meshes)=>meshes.flatMap(m=>Array.from({length:m.count},(_,i)=>[
   ...m.instanceMatrix.array.slice(i*16,i*16+16),...m.instanceColor.array.slice(i*3,i*3+3)
 ])).sort((a,b)=>a[12]-b[12])
 const rows=sites.map(site=>{
   const high=scene.children.find(m=>m.geometry===gardenScreen(site))
   const low=scene.children.find(m=>m.name==='Celosía · '+site)
   assert.equal(low.geometry.index.count,6)
   assert.ok(low.material.alphaTest>0&&low.material.map&&low.material.userData.sharedBlock)
   return {high,low,original:state(high)}
 })
 for(const [x,r] of [[0,165],[0,95],[78,95],[60,37],[-79,95],[330,165],[0,95]]){
   scene.userData.updateFences(x,-7,r)
   for(const {high,low,original} of rows){
     assert.deepEqual(state(high,low),original)
     assert.ok(state(high).every(row=>Math.abs(row[12]-x)<=r*.282+7))
     assert.ok(state(low).every(row=>Math.abs(row[12]-x)>=r*.282))
   }
 }
})

test('Se puede llegar a pie y en coche a los veinte jardines en las dos versiones de la costa',()=>{
 const gardens=[...plots,...lotPlan(data).rows.filter(t=>t.yard).map(t=>({left:t.a,right:t.b}))]
 const ids=tripGroups.Casas.slice(tripGroups.Casas.indexOf('nueve-portales-de-abril'),tripGroups.Casas.indexOf('la-tapia-de-carta-pobla')+1)
 assert.equal(ids.length,20)
 for(const map of [{...data,street},{...data,inland:inlandPlan(data)}]){
   const s=simulation(map)
   for(const id of ids){
     const t=trips.find(v=>v.id===id)
     jump(s,t)
     assert.ok(dist(t.point,s.car)<.016&&s.safe(s.car,1.59),id)
     assert.ok(s.walkable(s.foot,.46)&&s.walkable(move(s.foot,s.angle,.16),.32),id)
     assert.ok(gardens.some(t=>dist(s.foot,t.left)<24&&dist(s.foot,t.right)<29),id)
   }
 }
})
