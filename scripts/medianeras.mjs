// Obra derivada de la cartografía parcelaria del Catastro y de
// PNOA MA · CC BY 4.0 scne.es. The data retains no addresses or owners.
import {limitesHSueltas} from '../src/parcelasH/sueltas/cierres.js'
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {dist,segment,buildingIndex,collides} from '../src/geo.js'
import {laneWidth} from '../src/streets.js'
import {rampas} from '../src/parcelasB3/rampas.js'
import {retailBlocks} from '../src/shops.js'
import {inlandPlan} from '../src/survey.js'
import {gardenKey} from '../src/outdoorFloors.js'
import {poolOutline} from '../src/pools.js'
import {privatePools} from '../src/privatePools.js'
import {storefrontView} from '../src/shopPaths.js'
import {protectedLand} from '../src/landReservations.js'
import {localIndex,plateAccess} from './retranqueos.mjs'
import {photography,eastNorth} from './ortofotos.mjs'
import parcels from '../data/plots.json' with {type:'json'}
import map from '../data/benicassim.json' with {type:'json'}
import tiles from '../assets/pnoa.json' with {type:'json'}

const ends=(a,b)=>a[0]<b[0]||a[0]===b[0]&&a[1]<b[1]
const signature=(a,b)=>ends(a,b)?a+':'+b:b+':'+a
const middle=ring=>[0,1].map(k=>ring.reduce((s,p)=>s+p[k]/ring.length,0))
function area(ring){
 return .5*ring.reduce((s,[x,z],i)=>{
    const [u,v]=ring[(i+1)%ring.length]
    return s+x*v-z*u
 },0)
}

// Match edges by their two endpoints. A duplicate survey, a single shared
// corner or two fences on opposite sides of a street cannot form a party wall.
export function partyLines(map,land){
 const owners=new Map(),edges=new Map()
 const plots=new Map(map.yards.map(([,p],i)=>[JSON.stringify(p),i]))
 const urban=localIndex()
 for(const [id,p] of land.entries()){
   const key=JSON.stringify(p),w=area(p),yard=plots.get(key)
   if(owners.has(key)||Math.abs(w)<54||Math.abs(w)>27500)continue
   const lot={id,p,yard,live:yard!=null,side:Math.sign(w)}
   if(!lot.live){
     if(Math.abs(w)>310)continue
     urban.register(p,lot)
   }
   owners.set(key,lot)
 }
 for(const {p}of map.buildings){
   const q=middle(p)
   for(const t of urban.at(...q))if(!t.live&&collides(t.p,...q,0))t.live=true
 }
 for(const t of owners.values())if(t.live){
   for(let i=0;i<t.p.length;i++){
     const a=t.p[i],b=t.p[(i+1)%t.p.length]
     if(dist(a,b)<.06)continue
     const key=signature(a,b)
     if(!edges.has(key))edges.set(key,[])
     edges.get(key).push({lot:t,i,side:t.side*(ends(a,b)?1:-1)})
   }
 }
 const result=[]
 for(const lot of owners.values())if(lot.yard!=null){
   const {p,yard}=lot,n=p.length
   const peers=p.map((a,i)=>{
     const adjacent=edges.get(signature(a,p[(i+1)%n]))
     if(adjacent?.length!==2||adjacent[0].side===adjacent[1].side)return
     const other=adjacent.find(t=>t.lot!==lot)?.lot
     if(other&&(other.yard==null||other.yard>yard))return other.id
   })
   // Start at a turn, not necessarily at the first (arbitrary) vertex.
   let start=0
   for(let i=0;i<n;i++)if(peers[i]!==peers[(i+n-1)%n]){start=i;break}
   for(let k=0;k<n;){
     const first=(start+k)%n,peer=peers[first],a=p[first]
     k++
     if(peer==null)continue
     let last=(start+k)%n,b=p[last]
     while(k<n&&peers[last]===peer){
       const c=p[(last+1)%n]
       if(dist(a,c)<=dist(a,b)||segment(...b,a,c).d>.052)break
       k++;last=(start+k)%n;b=c
     }
     // CP6191 / CP6234, July 2024 orthophoto. The diagonal passes between
     // the house and its pool. The measured hedge goes round the water
     // (parcelasB3/pinar.js). Keep the short divider behind the garage.
     if(yard===2809&&lot.id===6191&&peer===6234&&(
       [a,b].join('/')==='-749.8,-192.8/-753.1,-198.9'||
       [a,b].join('/')==='-753.1,-198.9/-784.9,-227.6'))continue
     if(dist(a,b)>=2.38)result.push({a,b,yard,first,last,other:peer,id:lot.id})
   }
 }
 return result
}

function crossings(map){
 const ways=localIndex()
 function reserve(p,r){
   for(let i=1;i<p.length;i++){
     const a=p[i-1],b=p[i]
     ways.register([a,b],{a,b,r},r)
   }
 }
 for(const r of map.roads)reserve(r.p,((r.walk?r.w:laneWidth(r))||1)*.5+(r.walk?1.06:1.75))
 for(const [,p]of map.tracks)reserve(p,3.8)
 for(const [,p]of map.walls)reserve(p,1.08)
 for(const [,p]of map.borders)reserve(p,.625)
 return (x,z)=>ways.at(x,z).some(t=>segment(x,z,t.a,t.b).d<t.r)
}

export function surveys(map){
 const inland=inlandPlan(map),protect=protectedLand({...map,inland})
 const plots=privatePools(map)
 const water=buildingIndex(plots.aros.map(p=>({p:plots.edges.get(p)?.outer??poolOutline(p)?.rim??p})))
 const fixtures=buildingIndex([...inland.obstacles,...plots.obstacles]),ways=crossings(map)
 const {fronts,buildings}=retailBlocks(map,buildingIndex(map.buildings))
 const plates=plateAccess(map,fronts),solid=buildingIndex(buildings.map(b=>({p:b.p})))
 // En el campo el cierre medido va por el mismo lindero: no se levanta otro debajo.
 const medidos=(x,z)=>limitesHSueltas.some(r=>Math.abs(x-r.a[0])<90&&Math.abs(z-r.a[1])<90&&segment(x,z,r.a,r.b).d<.3)
 const blocked=(x,z)=>medidos(x,z)||solid(x,z,.365)||water(x,z,.289)||fixtures(x,z,.448)||ways(x,z)||
   inland.gardens.reserved(x,z,.38)||inland.setbacks.reserved(x,z,.38)||
   protect(x,z)||storefrontView(x,z,1.27)||plates(x,z,.876)
 const existing=new Map()
 for(const plot of inland.setbacks.plots){
   if(!existing.has(plot.parcel))existing.set(plot.parcel,plot.site)
 }
 return {blocked,existing,height:inland.height}
}

// Survey a narrow strip on both sides. A long hedge should keep its
// character across gaps in a tree crown, but an isolated patch of green
// in the middle of a tiled courtyard should not turn into a hedge.
export function material(pictures,like){
 let wet=0,light=0,warm=0,valid=0
 for(const band of pictures){
   let vegetation=0,white=0,earth=0,samples=0
   for(const pixel of band){
     const r=pixel>>16,g=pixel>>8&255,b=pixel&255
     if(!pixel||g<31||b>g+18||r>239)continue
     if(g>r+2&&g>b+4&&g-b>g*.069)vegetation++
     else if(g>156&&g>=r-14)white++
     else if(r>g+13&&r>b+22)earth++
     samples++
   }
   if(samples<2)continue
   if(vegetation>=2)wet++
   if(white>=2)light++
   if(earth>=2)warm++
   valid++
 }
 if(valid&&wet/valid>=.42||like==='privet'&&wet>1)return 'hedge'
 if(like==='slats'||like==='rail'||like==='iron')return like
 if(like==='clay'||valid&&warm/valid>.43)return 'clay'
 return valid&&light/valid>.61?'white':'sand'
}

// Keep long straight walls in one instance. Add joints where a change
// of slope would leave a conspicuous gap under the coping.
export function wallPieces({length,point},height){
 let n=Math.ceil(length/15.6)
 const stop=Math.ceil(length/4.61)
 while(n<stop){
   const w=length/n,m=Math.ceil(w/1.26)
   let good=true
   for(let j=0;j<n&&good;j++){
     const a=height(...point(w*j)),b=height(...point(w*(j+1)))
     for(let k=1;k<m;k++){
       if(Math.abs(height(...point(w*(j+k/m)))-(a+(b-a)*k/m))>.064){good=false;break}
     }
   }
   if(good)return n
   n=Math.min(stop,n*2)
 }
 return n
}
export function partition(lines,{blocked,existing,height},photo){
 const rows=[]
 for(const {a,b,yard,first,last,other,id}of lines){
   const length=dist(a,b),dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length
   const at=(u,v=0)=>[a[0]+u*dx-v*dz,a[1]+u*dz+v*dx]
   let open
   const size=Math.floor(length*10),count=Math.ceil(size/3)
   // Martí 8–14. The CP joints project beyond the surveyed front walls.
   // Terminate inside the plinth shared by the two ramps, in decimetres.
   const ramp=rampas.find(r=>r.plot===id&&r.id.startsWith('marti-')&&dist(a,r.a)<.7)
   const start=ramp&&rampas.some(r=>r.plot===other&&dist(r.b,ramp.a)<.001)
     ?Math.round(10*(segment(...ramp.a,a,b).t*length+ramp.wall[1]/2)):0
   const keep=end=>{
     const span=end-open
     if(span<23)return
     const bands=[]
     let y=height(...at(open*.1))
     const steps=Math.ceil(span/6)
     for(let j=0;j<=steps;j++){
       const u=(open+j*span/steps)/10
       const h=height(...at(u))
       if(Math.abs(h-y)>.18)return
       y=h
       bands.push([-.69,-.34,0,.34,.69].map(v=>photo(...at(u,v))))
     }
     const kind=material(bands,existing.get(id)||existing.get(other))
     const row=[yard,first,last,open,end,kind]
     const length=span/10,pieces=wallPieces({length,point:u=>at(open*.1+u)},height)
     if(pieces!==Math.ceil(length/15.6))row.push(pieces)
     rows.push(row)
   }
   for(let j=0;j<=count;j++){
     const u=Math.round(j*size/count)
     if(!blocked(...at(u/10))){
       open??=Math.max(u,start)
       if(j===count)keep(u)
     }else if(open!=null){
       keep(Math.round((j-1)*size/count));open=undefined
     }
   }
 }
 return rows
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [dir,...options]=process.argv.slice(2)
 if(!dir)throw Error('Indica la carpeta de ortofotos del PNOA')
 const checks=surveys(map),lines=partyLines(map,parcels)
 const rgb=photography(dir,tiles,options)
 const rows=partition(lines,checks,(x,z)=>rgb(...eastNorth([x,z])))
 writeFileSync('data/medianeras.json','{"signature":"'+gardenKey(map)+'","rows":[\n'+rows.map(t=>'  '+JSON.stringify(t)).join(',\n')+'\n]}\n')
 console.log(lines.length+' linderos · '+rows.length+' tramos · '+(rows.reduce((n,r)=>n+r[4]-r[3],0)/10).toFixed(1)+' m')
}
