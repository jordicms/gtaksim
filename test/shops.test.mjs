import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {survey} from '../src/survey.js'
import {simulation} from '../src/sim.js'
import {move,yaw,dist,buildingIndex,segment} from '../src/geo.js'
import {shopWalks} from '../scripts/comercios.mjs'
import {guide,source} from '../scripts/directorio.mjs'
import {catalog,retailBlocks} from '../src/shops.js'
import {footwayEdges} from '../src/courtyards.js'
import {tables,stalls,terraceSigns,shopMap,facadeBuilding} from '../src/shopStands.js'
import {commerce,trades,shopPin} from '../src/shopRoutes.js'
import {tripGroups,matchingTrips,tripIndex} from '../src/trips.js'
import {elevationArt} from '../src/elevationArt.js'
import {crossroads} from '../src/crossingShops.js'
import {marketRow} from '../src/avenueMarket.js'
import {southRow} from '../src/avenueSouth.js'
import {centrePanels,centreTrim} from '../src/centreShops.js'
import {centreShops,centreSides,centreStoreys,crossingShops,avenueSides} from '../src/shopStyle.js'
import {avenueTrim} from '../src/avenueShops.js'
import {bayerTrim} from '../src/bayerShops.js'
import {tomasTrim} from '../src/tomasShops.js'
import {pinarTrim} from '../src/pinarShops.js'
import {nordTrim} from '../src/nordShops.js'
import {plazaTrim} from '../src/plazaShops.js'
import {ribaltaTrim} from '../src/ribaltaShops.js'
import {hotelTrim} from '../src/hotelShops.js'
import {eurosolTrim} from '../src/eurosolShops.js'
import {summerTrim} from '../src/summerShops.js'
import {musicTrim,upperTrim} from '../src/musicShops.js'
import {townTrim} from '../src/oldTownShops.js'
import {panels,paneTile,display,signTile,catalogueStyles,townShops,avenueShops,musicShops,summerShops,eurosolShops,hotelShops,ribaltaShops,plazaPanels,nordShops,pinarShops,tomasShops,bayerShops,upperShops,gallerySize,artwork,elevations,elevationTile,atlasSize} from '../src/shopStyle.js'
import {skinStyle,skins} from '../src/housing.js'

const map=JSON.parse(readFileSync('data/benicassim.json'))
const refs=JSON.parse(readFileSync('data/comercio.json'))
map.street=survey(map)
const s=simulation(map)
const solid=buildingIndex(map.buildings)
const pools=buildingIndex(map.pools.map(p=>({p})))
const channels=buildingIndex(map.surfaces.filter(([k])=>k==='water').map(([,p])=>({p})))

test('El directorio se reproduce a partir de las referencias y cada enlace conduce al negocio correspondiente',()=>{
 const {rows,unplaced,surveyed}=shopWalks(map,refs)
 assert.deepEqual(unplaced,[])
 assert.equal(rows.length,refs.length)
 assert.deepEqual(JSON.parse(JSON.stringify(rows)),catalog)
 assert.equal(guide(refs,rows),readFileSync('COMERCIOS.md','utf8'))
 assert.equal(new Set(refs.map(t=>t.id)).size,rows.length)
 assert.equal(surveyed.length,rows.length-Object.keys(terraceSigns).length)
 const all=new Set()
 for(const r of refs){
   assert.match(r.id,/^[a-z0-9-]+$/)
   assert.ok(r.name&&trades[r.trade]&&r.sources.length,r.id)
   for(const e of r.sources){
     assert.match(source(e),/^\[.+?\]\(https:\/\/[^\s]+\)$/)
     all.add(e)
   }
 }
 for(const [section,min] of [['c/',278],['r/',132],['h/',29],['o/',133]]){
   assert.ok([...all].filter(s=>s.startsWith(section)).length>=min,section)
 }
})
test('Escaparates, direcciones y nombres abreviados se encuentran sin tildes en los cuatro grupos',()=>{
 const ids=['Comer','Tiendas','Servicios','Pubs'].flatMap(name=>tripGroups[name])
 assert.equal(ids.length,catalog.length)
 assert.equal(new Set(ids).size,catalog.length)
 for(const t of commerce){
   const list=tripGroups[t.group]
   assert.ok(matchingTrips(list,t.name).includes(t.id),t.id)
   if(t.alias)assert.ok(matchingTrips(list,t.alias).includes(t.id),t.id)
 }
 for(const [q,id] of [['vina','la-vina'],['mamma luisa','mamma-luisa'],['bayer 26','veintiseis'],['desierto de las palmas','desierto-de-las-palmas'],['bonaire','intelier-bonaire']]){
   assert.ok(matchingTrips(tripGroups.Todos,q).includes('local-'+id),q)
 }
})
test('Cada local ocupa un tramo exterior propio con la entrada en el centro y las letras orientadas al peatón',()=>{
 const {fronts,buildings}=retailBlocks(map,solid)
 const found=[],corners=[]
 for(const [b,faces] of fronts.entries())for(const [i,t] of Object.entries(faces)){
   let end=0
   for(const store of [...(t.stores||[])].sort((a,b)=>a.left-b.left)){
     const {id,left,right}=store
     assert.ok(left>=end-.001&&right>left,id)
     end=right
     const a=b.p[i],v=b.p[(Number(i)+1)%b.p.length],len=dist(a,v)
     assert.ok(right<=len&&Math.abs(t.side)===1,id)
     const mid=(left+right)*.5
     const p=move(a,yaw(a,v),t.side>0?mid:len-mid)
     assert.ok(!solid(...move(p,yaw(a,v),0,t.side*.23),.034),id)
     if(store.corner){corners.push(id);continue}
     found.push(id)
     assert.ok(right-left>=2.34&&store.palette.length===4,id)
     const row=catalog[store.number]
     assert.ok(dist(p,row.p)<.009&&buildings[row.wall[0]]===b,id)
     assert.equal(row.id,id)
     for(let j=0;j<10;j++)assert.ok(panels[display(store,j,3)],id)
   }
 }
 assert.deepEqual(corners.sort(),['auto-reparaciones-morales-sl','auto-reparaciones-morales-sl','banco-sabadell','casa-vicente','chino-hung',...Array(7).fill('clinica-dental'),'clinica-miriam-arbas','dinamic','dormoa','dormoa','el-charquito','el-mejillon','fotoestudi-marti','inter-shopping-benicassim','inter-shopping-benicassim','kailani','sedano-interiorismo','la-pimienta-rosa','mamma-luisa','mamma-luisa','merca-euro-sant-tomas','neutral','neutral','nou-cafe','oii-sushi','roots','roots','roots','roots','santa-lucia','the-phone-shop','sedano-interiorismo',...Object.values(centreSides),...Array(6).fill('club-montornes'),...Array(7).fill('masia-rodriguez'),...Array(11).fill('desierto-de-las-palmas'),...Array(8).fill('bruno'),...Array(11).fill('el-refugio'),...Array(40).fill('aquarama'),...Array(5).fill('buddha-benicassim'),'benikarts','kristal-bolera','kristal-bolera','fobesa','enredados','enredados','ujibike','ujibike','carmelitano','carmelitano',...Array(2).fill('centro-educativo-mediterraneo'),'montecasim-i','montecasim-ii',...Array(3).fill('hotel-eco-avenida'),'itinerantur-estatut','camping-gran-avenida','camping-tauro','la-cabana'].sort())
 assert.deepEqual(found.sort(),catalog.filter(r=>r.wall).map(r=>r.id).sort())
})
test('Cada local revisado conserva un destino único con los nombres y los enlaces anteriores',()=>{
 for(const [old,id,label] of [
   ['sun-magic','san-miguel-e-hijos','Sun Magic Home'],
   ['bec','kilkenny-centro-de-ingles','Arche Academy'],
   ['autoescuela-benicassim','la-carta-daurada','Autoescuela Benicàssim'],
   ['cafetto','el-gauchito','Cafetto'],
   ['loto-moda','a-mitges','Loto Moda'],
   ['pepes-pollos','degusto','Pepe’s Pollos'],
   ['druni','druni-sant-tomas','Druni'],
   ['natural-petshop','flora-i-fauna','Natural Petshop'],
   ['la-dolcoreta','amori-e-sapori','La Dolçoreta'],
   ['la-montgarri','la-piccolina','La Montgarri'],
   ['sara','portal-castello-62','Zapatería Sara'],
   ['sedano','sedano-interiorismo','Sedano Interiorismo'],
   ['bufambo','ay-carino','Bufambo'],
   ['acapulpo','acapulco','Acapulpo'],
   ['fuit','fuit-lounge','Fuit Fuio'],
   ['tasca-instinto','tobiko','Tasca Instinto'],
   ['paquita-baier-59','el-patio-de-la-masia','Paquita Bayer'],
   ['pass4word','adrian-fernandez','Pass4word'],
   ['alfredo-marques','madre-superiora','Alfredo Marqués'],
   ['cafeteria-churreria','pizzeria-pinarlandia','Cafetería Churrería'],
   ['benicassim-home','portal-castello-62','Benicàssim Home']
 ]){
   assert.deepEqual(matchingTrips(tripGroups.Todos,label),['local-'+id])
   assert.equal(tripIndex('?vista=local-'+old),tripIndex('?vista=local-'+id))
   assert.ok(tripIndex('?vista=local-'+id)>=0)
 }
 // A second business still answers to this name in Avinguda de Castelló.
 assert.deepEqual(matchingTrips(tripGroups.Todos,'Ctrl Innova'),['local-latelier-de-clara','local-beep-benicasim'])
 assert.equal(tripIndex('?vista=local-ctrl-innova'),tripIndex('?vista=local-latelier-de-clara'))
 assert.equal(catalog.find(t=>t.id==='amori-e-sapori').trade,'panaderia')
 assert.equal(catalog.find(t=>t.id==='nacher').trade,'drogueria')
 assert.ok(matchingTrips(tripGroups.Tiendas,'drogueria').includes('local-nacher'))
 assert.ok(matchingTrips(tripGroups.Servicios,'bayer 68').includes('local-casal-jove'))
 assert.equal(catalog.find(t=>t.id==='taste-of-india').address,'Sant Tomàs, 6')
})
test('Los frentes continuos respetan las fincas y la acera de Bayer, Sant Tomàs y Els Dolors',()=>{
 const row=id=>catalog.find(t=>t.id===id)
 const work=shopMap(map)
 const refs=[['red-burger',20745,11,16],['casal-jove',21665,0,16],['villa-juana',21755,1,4],
   ['adrian-fernandez',21645,1,2.8],['el-patio-de-la-masia',21858,9,6],['taste-of-india',19743,1,3.7]]
 for(const [id,b,i,width] of refs){
   const {wall,p,walk}=row(id)
   assert.deepEqual(wall.slice(0,2),[b,i])
   assert.ok(wall[4]-wall[3]>=width,id)
   if(b===21858)assert.ok(walk[0]>p[0],id)
   if(b===21755||b===21665)assert.ok(walk[0]<p[0],id)
 }
 assert.equal(map.buildings[20745].p.length,16)
 assert.equal(map.buildings[19743].p.length,11)
 assert.equal(map.buildings[21858].p.length,24)
 assert.deepEqual(work.buildings.filter((b,i)=>b!==map.buildings[i]),[304,310,771,772,773,777,865,13073,13939,15241,15251,15252,15253,15254,16867,16871,17433,17453,17712,17715,17716,17750,17760,17819,17892,17912,18183,18227,18372,18377,18382,18383,18829,18880,18970,19002,19107,19148,19573,19624,19706,19726,19734,19743,19749,19776,19817,19850,19859,19869,19873,19890,19964,19966,20071,20523,20582,20597,20679,20688,20745,20858,20859,20870,21068,21203,21244,21248,21258,21278,21365,21387,21430,21464,21672,21858,21865,21980,21994,22632,22672,22673,22675].map(i=>work.buildings[i]))
 for(const i of [304,310,771,772,773,777,865,17433,17453,17712,17715,17716,17750,17760,17819,17892,17912,18183,18227,18372,18377,18382,18383,18829,18880,18970,19002,19107,19573,19624,19706,19726,19734,19743,19749,19776,19817,19850,19859,19869,19873,19890,19964,19966,20071,20523,20582,20597,20679,20688,20745,20858,20859,20870,21203,21244,21248,21258,21278,21365,21387,21430,21464,21672,21858,21865,21980,22632,22672,22673,22675]){
   const b=work.buildings[i]
   assert.equal(facadeBuilding(b,i),b)
   for(const p of map.buildings[i].p)assert.ok(b.p.some((v,j)=>segment(...p,v,b.p[(j+1)%b.p.length]).d<=.14))
 }
 const changed=structuredClone(map.buildings[20745])
 changed.p[14][0]+=1
 assert.equal(facadeBuilding(changed,20745),changed)
})
test('Castelló mantiene las tiendas en orden y los accesos por la calle correcta',()=>{
 const row=id=>catalog.find(t=>t.id===id)
 const block=['abella','antonio-mata','portal-castello-62','telepizza','oii-sushi'].map(row)
 assert.deepEqual(block.map(t=>t.wall.slice(0,2)),[[17750,15],[17712,5],[17712,6],[17712,7],[17712,9]])
 for(const [i,t] of block.entries()){
   assert.ok(!i||t.p[1]>block[i-1].p[1])
   assert.ok(t.walk[0]>t.p[0]&&t.point[0]>t.walk[0])
 }
 assert.deepEqual(row('caravanas-tauro').wall.slice(0,2),[16852,9])
 assert.ok(dist(row('caravanas-tauro').p,[-1040.6,863.1])<.2)
 assert.equal(row('caravanas-tauro').address,'Carrer dels Frares, s/n')
 assert.deepEqual(['nanos','nomadas-kids'].map(id=>row(id).trade),['juguetes','juguetes'])
 assert.equal(row('nomadas-kids').address,'García Sangüesa, 18')
 assert.equal(row('bessones-patch').trade,'merceria')
 assert.deepEqual(row('templat').wall.slice(0,2),[17703,2])
 assert.ok(row('templat').walk[1]>row('templat').p[1])
 assert.deepEqual(row('centre-de-salut').wall.slice(0,2),[18164,3])
 assert.ok(row('centre-de-salut').walk[1]<row('centre-de-salut').p[1])
 assert.deepEqual(matchingTrips(tripGroups.Todos,'Tasca Nova'),['local-tic-toc'])
 assert.ok(row('la-gaira').p[1]<row('tic-toc').p[1])
 for(const id of ['lucio','muebles-bellido','india-bisbe']){
   const t=row(id)
   assert.ok(t.memory&&!t.tables)
   assert.match(commerce.find(v=>v.shop===t).detail,/^Recuerdo/)
 }
})
test('Querol, Estatut y Barberà conservan los accesos, los cambios de uso y la acera de cada puerta',()=>{
 const rows=catalog.filter(t=>/Querol|Estatut|Barber[àa]/i.test(t.address)&&!t.address.includes('Grau'))
 assert.equal(rows.length,31)
 for(const {id} of rows)assert.ok(elevations.includes(id),id)
 assert.deepEqual(Object.keys(centrePanels).sort(),[...centreShops,...Object.keys(centreSides),...Object.keys(centreStoreys)].sort())
 const row=id=>catalog.find(t=>t.id===id)
 for(const [side,id] of Object.entries({...centreSides,...centreStoreys})){
   assert.ok(artwork.includes(side)&&elevations.includes(id),side)
 }
 for(const id of ['dizmotors','pescalamarsala','kilkenny-centro-de-ingles','la-carta-daurada','el-gauchito',
   'pura-vida','akrasia','framiser','aula-reggia','farmacia-estatut','itinerantur-estatut']){
   const {p,walk}=row(id)
   assert.ok(walk[0]<p[0]-2,id)
 }
 for(const id of ['asesoria-garcia-julve','hotel-la-torre'])assert.ok(row(id).walk[0]>row(id).p[0]+2)
 const both=matchingTrips(tripGroups.Todos,'Pescadería Sergio')
 assert.deepEqual(both.sort(),['local-itinerantur-estatut','local-la-pescaderia'])
 assert.equal(tripIndex('?vista=local-pescaderia-sergio'),tripIndex('?vista=local-itinerantur-estatut'))
 assert.equal(row('itinerantur').memory,true)
 assert.equal(row('itinerantur-estatut').address,'Estatut, 45')
 assert.equal(row('farmacia-estatut').address,'Estatut, 43')
 assert.ok(row('farmacia-estatut').p[1]<row('itinerantur-estatut').p[1])
 const left=row('apouquet'),right=row('pizza-da-mirko')
 assert.ok(left.p[0]<right.p[0])
 assert.ok(Math.abs(dist(left.p,right.p)-(left.wall[4]+right.wall[4])/2)<.01)
 assert.ok(right.wall[4]>5.5)
})
test('El edificio de Querol 33 ocupa el hueco de la manzana y no invade las parcelas vecinas',()=>{
 const q=catalog.find(t=>t.id==='kilkenny-centro-de-ingles'),{fronts,buildings}=retailBlocks(map,solid)
 const building=buildings[q.wall[0]]
 assert.equal(building.id,q.id)
 assert.equal(building.levels,4)
 const shops=fronts.get(building)[0].stores.slice().sort((a,b)=>a.left-b.left)
 assert.deepEqual(shops.map(s=>s.panel||s.id),['querol-blind',q.id,'querol-garage'])
 assert.equal(shops[0].right,shops[1].left)
 assert.equal(shops[1].right,shops[2].left)
 assert.equal(shops[2].right,dist(building.p[0],building.p[1]))
 for(const [j,p] of building.p.entries()){
   const end=building.p[(j+1)%building.p.length]
   for(let d=0;d<dist(p,end);d+=.17)assert.ok(!solid(...move(p,yaw(p,end),d),.003))
 }
 const full=buildingIndex(buildings)
 assert.ok(!full(...q.walk,.25))
 assert.ok(!full(...move(q.p,q.look,-.42),.2))
 assert.ok(full(...move(q.p,q.look,1),.2))
})
test('Los cincuenta y tres destinos de Castelló tienen alzado y las esquinas comparten la misma referencia',()=>{
 const avenue=catalog.filter(t=>/castell[oó]/i.test(t.address)&&!t.address.includes('Grau'))
 assert.equal(avenue.length,53)
 for(const {id} of avenue)assert.ok(elevations.includes(id),id)
 const panels=[crossroads,marketRow,southRow].flatMap(o=>Object.keys(o))
 assert.deepEqual(panels.sort(),[...crossingShops,...Object.keys(avenueSides)].sort())
 for(const [side,id] of Object.entries(avenueSides)){
   assert.ok(artwork.includes(side)&&crossingShops.includes(id),side)
 }
 for(const ids of [['la-vina','atmosfera-sport'],['claudio','inter-shopping-benicassim']]){
   const [a,b]=ids.map(id=>avenue.find(t=>t.id===id))
   assert.deepEqual(a.wall.slice(0,3),b.wall.slice(0,3))
   assert.equal(a.wall[3],b.wall[4])
   assert.ok(a.p[1]<b.p[1])
 }
})
test('La acera mantiene la continuidad entre las terrazas del casco y la calzada',()=>{
 const {fronts}=retailBlocks(map,solid)
 const strips=new Map()
 footwayEdges(fronts,null,(_,a,b,width,offset,y,color,extend)=>{
   assert.ok(width>0&&y<0&&y>-.2&&Math.abs(offset)<width)
   if(extend)strips.set(a,{width,offset,b})
 })
 const volumes=new Set()
 let count=0,length=0,local=0
 const checked=[]
 for(const [b,faces] of fronts)for(const [i,f] of Object.entries(faces)){
   if(f.way==null)continue
   volumes.add(b)
   const a=b.p[i],end=b.p[(Number(i)+1)%b.p.length]
   count++;length+=dist(a,end)
   if(!f.stores)continue
   local+=f.stores.filter(t=>!t.corner).length
   if(f.curb<=.25)continue
   const strip=strips.get(a)
   assert.ok(strip,f.stores[0].id)
   assert.equal(strip.b,end)
   assert.ok(f.side*strip.offset>0)
   assert.ok(strip.width>=Math.min(9.5,f.curb))
   checked.push(...f.stores.map(t=>t.id))
 }
 // Sunna's entrance is on the recessed corner between the two runs of
 // pavement. Verify that only this entrance has left the count on way.
 const chamfer=fronts.get(map.buildings[19601])[1]
 assert.equal(chamfer.way==null,true)
 const across=chamfer.stores.filter(t=>!t.corner)
 assert.deepEqual(across.map(t=>t.id),['hotel-sunna'])
 assert.deepEqual([volumes.size,count,length.toFixed(2),local+across.length],[1255,1753,'12533.03',363])
 for(const id of ['montesol','la-manduca','el-lipizano','bessones-patch'])assert.ok(checked.includes(id),id)
})
test('Las fachadas dibujadas tienen una referencia, una lámina y relieves de tamaño válido',()=>{
 assert.equal(elevations.length,new Set(elevations).size)
 for(const id of elevations)assert.equal(catalog.filter(q=>q.id===id&&q.wall).length,1,id)
 const canvas={arc(){},rotate(){},translate(){},save(){},restore(){},scale(){},clip(){},beginPath(){},rect(){},moveTo(){},lineTo(){},bezierCurveTo(){},closePath(){},ellipse(){},fill(){},stroke(){},createLinearGradient(){return {addColorStop(){}}}}
 const doors=new Set([...townShops,...centreShops,...avenueShops,...musicShops,...summerShops,...eurosolShops,...hotelShops,...ribaltaShops,...plazaPanels,...nordShops,...pinarShops,...tomasShops,...bayerShops])
 // All panes are drawn at startup, even if a side wall or an upper
 // floor is only visible from a roof. Exercise the entire atlas here.
 for(const id of artwork){
   let letters=0,glass=0,parts=0,rectangles=0
   const c={...canvas,fillText(){letters++},fillRect(...dimensions){
     rectangles++
     assert.ok(dimensions.every(Number.isFinite),id+' dibujo '+dimensions)
     if(c.globalCompositeOperation==='destination-out')glass++
   }}
   elevationArt(c,id)
   assert.ok(rectangles>0,id)
   // The sign is above the door facing Bayer. Only the three manicure
   // displays face Les Creus on the longer of the two panels.
   if(id==='sapa-entrada')assert.ok(letters>0&&glass>0,id)
   if(!doors.has(id))continue
   const ref=refs.find(t=>t.id===id)
   assert.ok(ref.sources.some(t=>/^sv\d+$|^mapa-/.test(t)),id)
   // The frontón carries its own panel on the upper part of its blue wall.
   if(id==='sapa-nails')assert.ok(letters===0&&artwork.includes('sapa-entrada'),id)
   else if(id!=='mas-dels-frares')assert.ok(letters>0,id)
   // The paint store's former display is fully shuttered.
   if(id==='pinturas-benicassim')assert.equal(ref.note,'Cerrado')
   else assert.ok(glass||id==='nacher'||id==='mas-dels-frares'||ref.memory,id)
   const {wall}=catalog.find(t=>t.id===id)
   const trim=centreShops.includes(id)?centreTrim:bayerShops.includes(id)?bayerTrim:tomasShops.includes(id)?tomasTrim:pinarShops.includes(id)?pinarTrim:nordShops.includes(id)?nordTrim:plazaPanels.includes(id)?plazaTrim:ribaltaShops.includes(id)?ribaltaTrim:hotelShops.includes(id)?hotelTrim:eurosolShops.includes(id)?eurosolTrim:summerShops.includes(id)?summerTrim:musicShops.includes(id)?musicTrim:avenueShops.includes(id)?avenueTrim:townTrim
   trim({id},(color,x,y,z,w,h,d,...angles)=>{
     assert.ok(color&&[x,y,z,w,h,d,...angles].every(Number.isFinite),id)
     assert.ok(w>0&&h>0&&d>0&&x>=0&&x<=512&&z<=Math.max(.69,wall[5]+.02),id)
     parts++
   },Math.min(wall[5],1.48),wall[4]-wall[3],3.1)
   assert.ok(parts>0,id)
 }
})
test('Las familias de vivienda aparecen en el mapa y las celdas del atlas comercial no se solapan',()=>{
 const styles=new Set(map.buildings.map(({p:[p],h})=>skinStyle(p,h,p[0]>s.edge(p[1])-250)))
 assert.deepEqual([...styles].sort((a,b)=>a-b),skins.map((_,i)=>i))
 const sheets=[atlasSize(catalog.length),gallerySize]
 for(const [w,h] of sheets)assert.ok(Math.max(w,h)<=4096&&w%2===0&&h%2===0)
 const words=catalogueStyles(catalog).filter(t=>t.slot>=0)
 assert.equal(words.length,catalog.length-elevations.length)
 assert.deepEqual(words.map(t=>t.slot),words.map((_,i)=>i))
 const rects=[...panels.map((_,i)=>paneTile(i)),...artwork.map((_,i)=>elevationTile(i)),...words.map(t=>signTile(t.slot))]
 for(const [i,[x,y,w,h,sheet=0]] of rects.entries()){
   const [width,height]=sheets[sheet]
   assert.ok(x>=0&&y>=0&&x+w<=width&&y+h<=height)
   for(let j=0;j<i;j++){
     const [a,b,c,d,other=0]=rects[j]
     if(other!==sheet)continue
     assert.ok(x>=a+c||a>=x+w||y>=b+d||b>=y+h)
   }
 }
})
test('Los conjuntos de sillas y mesa tienen colisión y dejan paso hacia las entradas',()=>{
 const shared=tables(map,catalog)
 const sunken=map.street.obstacles.filter(q=>q.arcade==='table'||q.eurosol==='table')
 const hotels=map.street.obstacles.filter(q=>q.hotel==='table')
 const other=map.street.obstacles.filter(q=>q.ribalta==='table'||q.plaza==='table'||q.nord==='table'||q.pinar==='table'||q.tomas==='table'||q.bayer==='table')
 const items=[...shared,...sunken,...hotels,...other]
 assert.ok(hotels.length===21&&sunken.length===43&&items.length>=205)
 // Outside of the turn from Les Oliveres at Nou Café.
 assert.ok(!buildingIndex(items)(-1116.7,-122.83,1.08))
 const open=buildingIndex([...map.buildings,...stalls,...map.street.obstacles.filter(q=>!items.includes(q))])
 for(const {p:[a,,b]} of items){
   const p=[(a[0]+b[0])/2,(a[1]+b[1])/2]
   assert.ok(!open(...p,.08)&&s.blocked(...p,.08))
   assert.ok(!s.safe(a,.1)&&!s.safe(b,.1))
 }
})
test('Cada GPS enlaza una calle de la red principal con una llegada a pie sin atravesar cerramientos, terrazas ni piscinas',()=>{
 let samples=0
 for(const t of commerce){
   const goal=shopPin(s,t)
   assert.ok(!channels(...t.walk,.45),t.id)
   assert.ok(goal.e.from.main&&goal.e.to.main&&s.safe(goal.p,1.35),t.id)
   assert.deepEqual(goal.trail.at(-1),t.walk)
   assert.ok(goal.metres>=goal.d-1e-5||t.shop.entry,t.id)
   for(let i=1;i<goal.trail.length;i++){
     const a=goal.trail[i-1],b=goal.trail[i]
     const count=Math.max(1,Math.ceil(dist(a,b)/.19))
     for(let j=0;j<=count;j++){
       const p=a.map((v,k)=>v+(b[k]-v)*j/count)
       assert.ok(s.safe(p,.338)&&!pools(...p,.338),t.id+' a '+p)
       samples++
     }
   }
 }
 assert.ok(samples>20000)
})
test('El GPS mantiene el destino al aparcar, guía a pie y se apaga al llegar al comercio',()=>{
 const player=simulation(map)
 for(const id of ['local-mamma-luisa','local-kiosco-pizarro-playa','local-intelier-bonaire']){
   const t=commerce.find(t=>t.id===id),pin=shopPin(player,t)
   player.travel(pin);player.free(pin)
   player.tick(.033)
   assert.equal(player.hint,'Baja del coche · E')
   assert.equal(player.goal,pin)
   player.toggle()
   assert.ok(player.foot)
   player.tick(.033)
   if(dist(player.foot,t.walk)>=1.86){
     assert.deepEqual(player.route.at(-1),t.walk)
     for(const turn of pin.trail.slice(1,-1))assert.deepEqual(player.guide(turn).at(-1),t.walk)
     player.foot=t.walk.slice()
     player.tick(.033)
   }else assert.equal(id,'local-intelier-bonaire','Llegada directa al bajar en la acera')
   assert.equal(player.goal,null)
   assert.equal(player.route.length,0)
 }
})
