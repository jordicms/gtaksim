import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey,inlandPlan} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {buildingIndex,dist,segment,yaw,move} from '../src/geo.js'
import {trips,tripGroups,matchingTrips,jump} from '../src/trips.js'
import {catalog,retailBlocks} from '../src/shops.js'
import {facadeBuilding} from '../src/shopStands.js'
import {recipe,details,skyline,shell} from '../src/blocks.js'
import {Surface} from '../src/art.js'
import {cladding} from '../src/fronts.js'
import {artwork,elevations,gallerySize,elevationTile,centreStoreys} from '../src/shopStyle.js'
import {storefront} from '../src/shopPanes.js'
import {alberedaPanels} from '../src/alberedaShops.js'
import {santAntoniPanels} from '../src/santAntoniShops.js'
import {footprint} from '../src/ratlla.js'
const panels={...alberedaPanels,...santAntoniPanels}
const map=JSON.parse(readFileSync('data/benicassim.json'))
map.street=survey(map)
const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
const rows=catalog.filter(t=>Object.hasOwn(panels,t.id))
const shop=id=>rows.find(t=>t.id===id)
const block=bi=>recipe([buildings[bi]],-960,-520,map.street.height,()=>40,fronts)
const side=(bi,i)=>fronts.get(buildings[bi])[i]
const cafes=map.street.bayer

test('Los dos chaflanes tienen número de calle y los laterales comparten entrada y textura con la ficha principal',()=>{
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
 const run=(bi,i)=>side(bi,i).stores.map(t=>t.panel||t.id)
 assert.deepEqual(run(22675,2),['puente-de-hierro','puente-paves'])
 assert.deepEqual(run(22676,12),['puente-11'])
 assert.deepEqual(run(21902,8),['siomara'])
 assert.deepEqual(run(21906,2),['asador-pollos'])
 assert.deepEqual(run(288,9),['siomara-carrer-de-sant-a'])
 assert.deepEqual(run(288,10),['siomara-cristal','siomara-puertas'])
 assert.equal(side(288,9).way,side(288,10).way)
 assert.equal(side(22044,4).way,side(22044,3).way)
 assert.deepEqual(run(268,6),['alameda-cinco'])
 assert.deepEqual(run(267,3),['benigraphic'])
 assert.deepEqual(run(780,4),['ochentaynueve'])
 assert.deepEqual(run(780,1),['tobiko'])
 assert.deepEqual(run(21760,0),['solet','solet-bandas'])
 assert.ok(dist(shop('siomara').p,shop('siomara-carrer-de-sant-a').p)>30)
 for(const [text,id] of [['Mercat de Vell','salvador-anticuarios'],['Frutas Siomara','siomara-carrer-de-sant-a'],
   ['Pérez Bayer 37','solet'],['Correus 1','solet'],['Ochenta y Nueve','ochentaynueve'],['Rooms Boutique','puente-de-hierro']])
   assert.equal(matchingTrips(tripGroups.Todos,text)[0],'local-'+id,text)
})

test('El taller y el aparthotel continúan por sus cuerpos estrechos sin alterar la planta ni las casas vecinas',()=>{
 for(const [bi,n] of [[304,2],[310,2],[22672,3],[22673,3],[22675,3]]){
   const b=buildings[bi],raw=map.buildings[bi]
   assert.equal(b.p,raw.p)
   assert.equal(b.levels,n)
   assert.equal(facadeBuilding(b,bi),b)
   assert.equal(facadeBuilding(raw,bi+100),raw)
   const other={...raw,p:raw.p.slice(1).concat([raw.p[0]])}
   assert.equal(facadeBuilding(other,bi),other)
 }
 for(const i of [267,271,310,780,21760,21902,22044,22675,288]){
   const spec=block(i)
   assert.ok(shell(spec).shops&&details(spec).length>0&&skyline(spec).tops,i)
 }
})

test('El letrero que sobresale del 13, el toldo del 2 y la bicicleta pertenecen a su propia celda en Eco',()=>{
 const cell=(g,j,id)=>{
   const i=artwork.indexOf(id),[x,y,w,h]=elevationTile(i),[W,H]=gallerySize
   assert.ok(i>=0)
   for(let k=j*12;k<(j+1)*12;k+=2){
     const u=(g.uv[k]-1)*W,v=(1-g.uv[k+1])*H
     assert.ok(u>x&&u<x+w&&v>y&&v<y+h,id)
   }
 }
 for(const [id,count] of [['puente-de-hierro',2],['solet',3]]){
   const [bi,i]=shop(id).wall,p=buildings[bi].p
   const f=side(bi,i),store=f.stores.find(t=>!t.corner),g=new Surface()
   const length=dist(p[i],p[(i+1)%p.length])
   storefront(g,{...f,stores:[store]},length,(u,y,z)=>[u*length,y,z],0,3.2)
   assert.equal(g.p.length,18*count,id)
   for(let j=0;j<count;j++)cell(g,j,id)
   for(let j=18;j<g.p.length;j+=3){
     const [a,b,d]=g.p.slice(j,j+3)
     assert.ok(a>=store.left&&a<=store.right&&b>1.92&&d>=.08&&d<=store.reach,id)
   }
 }
 const b=block(22044).group[0],f=b.fronts[4],g=new Surface()
 cladding(new Surface(),f,b.p[4],b.p[5],f.bottom,f.lintel,new Surface(),g)
 assert.equal(f.galleryDepth,.065)
 assert.deepEqual(f.gallery.map(n=>artwork[n]),['mercat-1901'])
 cell(g,0,'mercat-1901');cell(g,1,'salvador-anticuarios')
 const fruit=side(288,9),h=new Surface()
 storefront(h,fruit,2.44,(u,y,d)=>[u,y,d],0,3.2)
 const depths=h.p.filter((_,k)=>k%3===2)
 assert.ok(depths.some(d=>Math.abs(d-.812)<.001)&&Math.max(...depths)<=fruit.stores[0].reach)
})

test('Los veladores dejan paso libre por Correus y las plantas quedan fuera de las vías y de los locales',()=>{
 const items=cafes.props.filter(o=>['imprenta','sarthou','solet','asador'].includes(o.name))
 const tables=cafes.dining.filter(t=>t.venue==='solet')
 assert.equal(tables.length,4)
 assert.ok(tables.every(t=>t.high&&cafes.guests.some(g=>dist(g.table,t.q)<.001)))
 assert.equal(items.filter(o=>o.kind==='plane').length,7)
 const lanes=map.roads.filter(r=>!r.walk&&r.p.some(([x,z])=>z< -300&&z> -700&&x> -1100&&x< -620))
 const obstacles=map.street.obstacles
 for(const {p,w,d,kind} of items.concat(tables.map(t=>({p:t.q,w:t.width,d:2.067,kind:'table'})))){
   const corners=footprint(p,w,d)
   const other=buildingIndex([...map.buildings,...obstacles.filter(o=>o.bayer!==kind||dist(o.p[0],corners[0])>.001)])
   for(const [x,z] of [p,...corners]){
     assert.ok(!other(x,z,.021),kind)
     for(const r of lanes)for(let i=1;i<r.p.length;i++)
       assert.ok(segment(x,z,r.p[i-1],r.p[i]).d>r.w/2+.15,kind+' · '+r.id)
   }
 }
 const first=trips.findIndex(t=>t.id==='el-tres-de-sant-antoni')
 const last=trips.findIndex(t=>t.id==='el-canizo-del-31')
 const views=trips.slice(first,last+1)
 assert.equal(views.length,11)
 for(const s of [simulation(map),simulation({...map,street:null,inland:inlandPlan(map)})]){
   for(const t of views.concat(trips.filter(t=>t.shop&&shop(t.shop.id)))){
     jump(s,t)
     assert.ok(dist(t.walk,s.foot)<.02&&s.walkable(s.foot,.51),t.id)
     assert.ok(s.safe(s.car,1.35),t.id)
   }
   const a=[-882.14,-355.16],b=[-870.1,-355.97]
   for(let d=0;d<dist(a,b);d+=.14)assert.ok(s.walkable(move(a,yaw(a,b),d),.34),d)
 }
})
