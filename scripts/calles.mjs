import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {dist,segment,nearRoad,buildingIndex} from '../src/geo.js'
import {platePosition} from '../src/fronts.js'
import {simulation,yaw,move} from '../src/sim.js'
import {survey,inlandPlan} from '../src/survey.js'
import {lampSites,bayWidth} from '../src/town.js'
import {retailBlocks} from '../src/shops.js'
import {streetType,parkingStrip} from '../src/streets.js'
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {poolIndex} from '../src/pools.js'

// Bake the walking tour once. The browser only needs the chosen positions.
// Choose a pavement with room to look along the frontage and back the
// camera away from the character. Do not start in a lane or parked car.
const round=p=>p.map(v=>+v.toFixed(2))
const clear=(blocked,p,direction,from,to,r)=>{
 for(let d=from;d<=to;d+=.26)if(blocked(...move(p,direction,d),r))return false
 return true
}
// Yard boundaries are mostly low railings. They do not appear in the
// driving collision index, but can hide a walker from the chase camera.
function footways(map){
 const plots=buildingIndex(map.yards.map(([,p])=>({p})))
 const edges=[...map.borders,...map.walls].flatMap(([,p])=>
   p.slice(1).map((b,i)=>({p:[p[i],b]})))
 const lamps=map.street.town.fixtures.filter(o=>o.type==='lamp'||o.type==='tree').map(o=>({p:[o.p]}))
 for(const r of map.roads)if(!streetType(r))for(let i=1;i<r.p.length;i++){
   const a=r.p[i-1],b=r.p[i]
   for(const p of lampSites(r,a,b,dist(a,b)))lamps.push({p:[p]})
 }
 return {plots,pool:poolIndex(map),fence:buildingIndex(edges),post:buildingIndex(lamps)}
}
function viewpoint(s,{p,road},{plots,pool,fence,post}){
 const axis=nearRoad([road],...p)
 const roads=s.net.nearby(p,1)
 const side=Math.sign((p[0]-axis.x)*Math.cos(axis.yaw)+(p[1]-axis.z)*Math.sin(axis.yaw))
 const margins=road.walk?[-road.w*.5,0,.7]:[.91,.56,.4,.7,1.3,1.85,2.4,3.15]
 let best
 const cerca=[4.8,3.25,6.6,2.08,8.2,10.5,13]
 // Si nada sirve a esas distancias, se busca más fino con las mismas exigencias.
 for(const offsets of [cerca,Array.from({length:34},(_,i)=>+(2+i*.35).toFixed(2))]){
 if(best)break
 // Work from the public edge of the road. A fixed distance from the
 // facade can put the player behind a hedge or even inside a pool.
 for(const margin of margins)for(const k of [1,-1])for(const offset of offsets)for(const dir of [-1,1]){
   if(parkingStrip(road)&&margin<bayWidth(road,axis.z,side*k)+.35)continue
   const lateral=k*(road.w*.5+margin)
   const gap=axis.d-lateral
   const score=Math.abs(margin-.91)+Math.abs(4.8-offset)+Math.abs(gap-2.4)*.69+(k<0?6:0)
   if(gap<.43||best&&score>=best.score)continue
   const walk=round(move([axis.x,axis.z],axis.yaw,dir*offset,side*lateral))
   if(roads.some(e=>segment(...walk,e.from.p,e.to.p).d<e.r.w*.5+.37)||!s.safe(walk,.46)||plots(...walk,.38))continue
   if(nearRoad([road],...walk).d>road.w*.5+3.45)continue
   const target=move([axis.x,axis.z],axis.yaw,0,side*(lateral+Math.max(gap*.15,gap-1.6)))
   const look=+yaw(walk,target).toFixed(4)
   if(!clear(s.blocked,walk,look,-5.95,1.72,.45)||!clear(fence,walk,look,-5.95,1.72,.46))continue
   if(!clear(pool,walk,look,-5.95,2.5,.55))continue
   if(!clear(post,walk,look,-5.95,-3.3,1.1)||!clear(s.blocked,walk,yaw(walk,p),0,dist(walk,p)-.75,.09))continue
   best={score,walk,look}
 }
 }
 return best
}
function carPoint(s,{walk,look},alternate){
 const options=[]
 for(const e of s.net.nearby(walk,2)){
   if(!e.from.main||!e.to.main)continue
   for(const t of [.5,.2,.8]){
     const p=round(e.from.p.map((v,i)=>v+(e.to.p[i]-v)*t))
     const d=dist(walk,p)
     if(d<9||d>65)continue
     const score=Math.abs(d-13)+5*Math.cos(yaw(walk,p)-look)
     options.push({score,p})
   }
 }
 options.sort((a,b)=>a.score-b.score)
 for(const {p} of options){
   // In the overhead view the parking sequence starts inland. A van
   // may replace a compact on the same spot. Check both footprints.
   if(!s.safe(p,2)||!alternate.safe(p,2))continue
   const snap=s.net.snap(p,true,true)
   if(snap.d<.015&&clear(s.blocked,p,snap.yaw,-1.62,1.62,1.04)&&
     clear(alternate.blocked,p,snap.yaw,-1.62,1.62,1.04))return p
 }
}
export function streetWalks(map){
 const s=simulation(map),names=[],{fronts}=retailBlocks(map,undefined,names)
 const alternate=simulation({...map,street:undefined,inland:inlandPlan(map)})
 const byId=new Map(map.roads.map(r=>[r.id,r])),paths=footways(map)
 const rows=new Map(names.map(name=>[name,{name,faces:0,metres:0,shops:0,signs:[]}]))
 for(const [b,edges] of fronts)for(const [i,f] of Object.entries(edges)){
   const a=b.p[i],end=b.p[(+i+1)%b.p.length],len=dist(a,end)
   if(f.way==null){
     // The hotel door occupies the chamfer (no road ID of its own).
     // Keep the address of the shop on Leopoldo Querol, 3.
     if(f.stores?.some(t=>!t.corner&&t.id==='hotel-sunna'))rows.get('Carrer de Leopoldo Querol').shops++
     continue
   }
   const road=byId.get(f.way),name=road.name.replace('Carrer de Sant Tomàs','Carrer Sant Tomàs')
   const row=rows.get(name)
   if(!row)throw Error('Falta una placa en '+name)
   row.faces++;row.metres+=len
   row.shops+=f.stores?.filter(t=>!t.corner).length||0
   if(f.plate==null)continue
   const {t}=platePosition(f,len),u=f.side>0?t:1-t
   const p=a.map((v,k)=>v+u*(end[k]-v))
   // If the plaque is on a recessed house, approach its fence. The
   // original building is still the carrier, beyond a private garden.
   const fence=lotPlan(map).rows.find(t=>t.frontage&&map.buildings[t.frontage[0]]===b&&t.frontage[1]===+i)
   const site=fence&&segment(...p,fence.a,fence.b)
   row.signs.push({p:site?[site.x,site.z]:p,road})
 }
 return [...rows.values()].map(({name,faces,metres,shops,signs})=>{
   const spots=signs.map(sign=>viewpoint(s,sign,paths)).filter(Boolean)
   // Favour the block by the theatre and the square on the two long
   // shopping streets when several plaques have a clear approach.
   if(name==='Carrer Bayer'||name==='Carrer Sant Tomàs')
     for(const spot of spots)spot.score+=Math.abs(spot.walk[1]+255)*.035
   spots.sort((a,b)=>a.score-b.score)
   for(const spot of spots){
     const point=carPoint(s,spot,alternate)
     if(point)return {name,faces,metres:Math.round(metres),shops,plates:signs.length,point,walk:spot.walk,look:spot.look}
   }
   throw Error('Falta una llegada segura en '+name)
 }).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0)
}
// Use the very same URL keys as the in-game menu. Publishing the list
// as readable Markdown makes it possible to open any street directly.
export function streetGuide(rows,trips){
 const links=new Map(trips.filter(t=>t.street).map(t=>[t.name,t.id]))
 const lines=[
   '# Brisa · Callejero de Benicàssim',
   '',
   'Abre una calle para llegar a pie. El GT queda en una vía cercana. Con **B** y **N** puedes retroceder o avanzar por esta lista. En **J → Calles** puedes buscar sin tildes.',
   '',
   'La longitud suma los tramos de fachada recreados en cada calle y se redondea al metro. Una finca en esquina puede tener más de un frente. La columna de locales cuenta las entradas situadas en estos frentes del centro. El [directorio de comercios](COMERCIOS.md) incluye también los demás barrios. Consulta las [referencias de calle](README.md#referencias-del-centro-y-del-interior) y los [puntos de llegada](data/calles.json).',
   '',
   '| Calle o plaza | Frentes | Longitud (m) | Locales | Placas |',
   '|---|---:|---:|---:|---:|'
 ]
 for(const {name,faces,metres,shops,plates} of rows){
   const id=links.get(name)
   if(!id)throw Error('Falta el enlace de '+name)
   lines.push('| ['+name+'](https://jordicms.github.io/gtaksim/index.html?vista='+id+') | '+faces+' | '+metres+' | '+shops+' | '+plates+' |')
 }
 return lines.join('\n')+'\n'
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 map.street=survey(map)
 const rows=streetWalks(map)
 writeFileSync('data/calles.json','[\n'+rows.map(v=>'  '+JSON.stringify(v)).join(',\n')+'\n]\n')
 const {trips}=await import('../src/trips.js')
 writeFileSync('CALLEJERO.md',streetGuide(rows,trips))
 console.table(rows.map(({name,faces,metres,shops,plates})=>({calle:name,frentes:faces,metros:metres,comercios:shops,placas:plates})))
}
