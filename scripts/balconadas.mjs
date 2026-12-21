// Match only thin volumes with a real, high rear wall. Keep the
// footprints, number of storeys and solid ground floor unchanged.
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {collides,dist,buildingIndex} from '../src/geo.js'
import {parkWing,parkFacade,twinWing,twinFacade} from '../src/parkFacade.js'
import {towerStamp} from '../src/highBalconies.js'
import {elevations} from '../src/parcelasA/alzados.js'
import {roofFrame} from '../src/roofPlan.js'
import {terraceParts,apartmentBand} from '../src/promenadeFlats.js'
import {fixed} from './familias.mjs'
import {retailBlocks} from '../src/shops.js'
import plans from '../data/familias.json' with {type:'json'}
import {residentialFronts} from '../src/rowHomes.js'
import map from '../data/benicassim.json' with {type:'json'}

const edge=(a,b)=>a+'/'+b
const ratio=(a,b)=>Math.min(a,b)/Math.max(a,b)
const cores=(p,i)=>[p[i],p[(i+1)%p.length]]
const clean=n=>Math.round(n*100)
export function samples(buildings){
 const refs=[]
 for(const [id,b]of buildings.entries()){
   if(parkWing(b)){
     refs.push({id,j:0,band:0,bay:parkFacade.width/parkFacade.bays,step:parkFacade.step,edge:b.p.slice(0,2)})
     continue
   }
   if(twinWing(b)){
     refs.push({id,j:2,band:3,bay:twinFacade.width/twinFacade.bays,step:3.14})
     continue
   }
   if(b.levels!==11)continue
   const {p}=b,band=apartmentBand(...p[0])
   const j=band===12&&p.length===4?2:band===15&&p.length===29?9:band===15&&p.length===27?1:-1
   if(j<0)continue
   const {bay}=terraceParts(dist(...cores(p,j)),band===12)
   refs.push({id,j,band,bay,step:b.h/b.levels})
 }
 return refs
}

// Do not cut into the adjacent return or through the back of a narrow
// triangular balcony. Trim both ends at every change of direction.
export function recess(coords,width,depth){
 const top=depth+.052
 let l=.145,r=width-.145
 for(let j=1;j<coords.length;j++){
   const a=coords[j],b=coords[(j+1)%coords.length]
   if(Math.min(a[1],b[1])>=top)continue
   for(const [u,v]of [[a,b],[b,a]]){
     const x=u[1]<=top?u[0]:v[0]+(u[0]-v[0])*(top-v[1])/(u[1]-v[1])
     if(x<=width*.5)l=Math.max(l,x+.068)
     else r=Math.min(r,x-.068)
   }
 }
 if(l>.451||r<width-.451||r-l<width*.82||!collides(coords,width*.5,depth,0))return
 return [Math.ceil(l*100),Math.ceil((width-r)*100)]
}

export function balcony(id,buildings,neighbours,solid){
 const {p,levels:n}=buildings[id],frame=roofFrame(p)
 if(p.length<4||p.length>28||Math.max(frame.w,frame.d)<3.68||Math.min(frame.w,frame.d)>4.17)return
 let area=0
 for(const [i,[x,z]]of p.entries()){
   const [u,v]=p[(i+1)%p.length]
   area+=.5*(x*v-z*u)
 }
 if(area<4.2)return
 for(const [i,a]of p.entries()){
   const b=p[(i+1)%p.length],w=dist(a,b)
   if(w<3.68||w<.859*Math.max(frame.w,frame.d)||neighbours[i]!=null)continue
   const x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
   const coords=p.map((_,j)=>{
      const [u,v]=p[(i+j)%p.length]
      return [(u-a[0])*x+(v-a[1])*z,(v-a[1])*x-(u-a[0])*z]
   })
   const zs=coords.map(q=>q[1]),xs=coords.map(q=>q[0])
   const d=Math.max(...zs)
   if(d<1.09||d>3.52||w/d<1.73||area<w*d*.83||
     Math.min(...zs)<-.062||Math.min(...xs)<-.34||Math.max(...xs)>w+.34)continue
   let run=0,total=0
   const behind=new Set()
   for(let j=1;j<p.length;j++){
     const [a,b]=cores(coords,j),peer=neighbours[(i+j)%p.length]
     if(peer==null||buildings[peer].levels<n-1||buildings[peer].levels>n+3||
       Math.min(a[1],b[1])<.58*d||a[0]<=b[0]||Math.abs(a[1]-b[1])>(a[0]-b[0])*.138)continue
     behind.add(peer)
     run+=a[0]-b[0];total+=(a[0]-b[0])*(a[1]+b[1])*.5
   }
   if(run<w*.72)continue
   const depth=clean(Math.min(total/run*.78,1.48))
   const space=recess(coords,w,depth*.01)
   if(!space)continue
   // The entire outward face must be exposed, including the corners.
   let clear=true
   for(let u=.25;u<w-.18;u+=.34){
     if(solid(a[0]+x*u+z*.396,a[1]+z*u-x*.396,.283)){clear=false;break}
   }
   if(clear)return {id,i,a,b,w,space,depth,behind:[...behind],step:buildings[id].h/n}
 }
}

// Fit anonymous openings to the measured length of the wall. A tall
// building repeats a single floor. Its floor height still has to match.
export function match(q,refs){
 const available=q.w-(q.space[0]+q.space[1])*.01
 let result
 for(const {id,j,band,bay,step,edge}of refs){
   if(Math.abs(step-q.step)>.048)continue
   const bays=Math.max(1,Math.round((available+.16)/(bay+.16)))
   const clear=(available-.16*(bays-1))/bays
   const fit=ratio(bay,clear)
   if(fit<.81)continue
   if(band===0){
     if(!q.a||dist(q.a,edge[0])>144||q.w<21||q.depth<132)continue
     const [a,b]=edge
     const facing=((b[0]-a[0])*(q.b[0]-q.a[0])+(b[1]-a[1])*(q.b[1]-q.a[1]))/(dist(a,b)*q.w)
     if(facing>.95&&fit>.915)return {source:id,edge:j,band,bays,fit}
     continue
   }
   if(!result||fit>result.fit)result={source:id,edge:j,band,bays,fit}
 }
 return result
}


// Towers on the same plot are often rotated or mirrored. Compare the
// size and total footprint of the whole mass, not the narrow balcony
// alone. Only the paint and rails travel. Widths remain local.
export function matchFinish(rows,buildings){
 const list=rows.map(([band,ids,panels])=>{
   const high=Math.max(...ids.map(i=>buildings[i].levels))
   const spans=panels.map(([i,j])=>cores(buildings[i].p,j))
   const [a,b]=spans.sort((a,b)=>dist(...b)-dist(...a))[0]
   const w=dist(a,b),x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
   const plan=ids.flatMap(i=>buildings[i].p)
   const range=v=>[Math.min(...v),Math.max(...v)]
   const [u0,u1]=range(plan.map(([q,r])=>q*x+r*z))
   const [v0,v1]=range(plan.map(([q,r])=>r*x-q*z))
   const u=(u0+u1)/2,v=(v0+v1)/2
   let area=0
   for(const i of ids){
     const {p}=buildings[i]
     for(const [j,[x,z]]of p.entries()){
       const [a,b]=p[(j+1)%p.length]
       area+=.5*(x*b-z*a)
     }
   }
   return {band,w:spans.reduce((sum,t)=>sum+dist(...t),0),high,x,z,length:u1-u0,depth:v1-v0,area,p:[u*x-v*z,u*z+v*x]}
 })
 const links=list.map(()=>[])
 for(const [i,t]of list.entries())for(let j=i+1;j<list.length;j++){
    const q=list[j]
    if(t.high!==q.high||dist(t.p,q.p)>185||Math.abs(t.x*q.x+t.z*q.z)<.945||
      ratio(t.length,q.length)<1/1.17||ratio(t.depth,q.depth)<1/1.17||ratio(t.area,q.area)<1/1.19)continue
    links[i].push(j);links[j].push(i)
 }
 const seen=new Set()
 for(const i of links.keys())if(links[i].length&&!seen.has(i)){
   const partners=new Set([i]),weights=new Map()
   for(const v of partners){
     const {band,w}=list[v]
     weights.set(band,(weights.get(band)||0)+w)
     for(const j of links[v])partners.add(j)
   }
   const band=weights.has(0)?0:[...weights].sort((a,b)=>b[1]-a[1])[0][0]
   for(const k of partners){seen.add(k);rows[k][0]=band}
 }
}

export function records(map){
 const {buildings,fronts:surveyed}=retailBlocks(map)
 const fronts=residentialFronts(buildings,surveyed,plans),refs=samples(buildings)
 const measured=elevations(buildings)
 const high=buildings.filter(b=>b.levels>=5)
 const solid=buildingIndex(high)
 const steps=new Map(),edges=new Map()
 for(const [id,b]of buildings.entries()){
   if(!(b.levels>=6))continue
   const {p}=b
   for(const [i,a]of p.entries())edges.set(edge(a,p[(i+1)%p.length]),id)
   if(b.levels>=7&&b.levels<=18&&b===map.buildings[id]&&!fronts.has(b)&&!fronts.finishes.has(b)&&!fixed(b,null,18))steps.set(id,{id,b})
 }
 for(const v of steps.values()){
   const {p}=v.b
   v.adjacent=p.map((a,i)=>edges.get(edge(p[(i+1)%p.length],a)))
   const q=balcony(v.id,buildings,v.adjacent,solid)
   // Las Vegas 1. Its signed ring already supplies the slabs, rails and
   // alternate glazed floors. Keep the BU in the adjacency graph but
   // never put a second, inferred balcony on one of those edges.
   if(q&&measured.get(v.b)?.[0]?.vegas?.terrace?.edges.includes(q.i))continue
   if(q&&q.behind.every(id=>!fixed(buildings[id],surveyed.get(buildings[id]),19))){
     const ref=match(q,refs)
     if(ref)v.unit={...q,...ref,depth:ref.band===3?Math.min(q.depth,clean(twinFacade.depth)):q.depth}
   }
 }

 // Cadastral stairs, side wings and back walls frequently occupy their
 // own volume. A point contact cannot transfer a finish across a street.
 const seen=new Set(),rows=[]
 for(const start of steps.values())if(!seen.has(start.id)){
   seen.add(start.id)
   const queue=[start],ids=[],bays=[],count=new Map()
   for(const q of queue){
     ids.push(q.id)
     if(q.unit){
       const {id,i,space,depth,source,edge,bays:n,band,w}=q.unit
       bays.push([id,i,...space,depth,source,edge,n])
       count.set(band,(count.get(band)||0)+w)
     }
     for(const [j,id]of q.adjacent.entries()){
       if(!steps.has(id)||seen.has(id)||dist(...cores(q.b.p,j))<.682||
         Math.abs(q.b.levels-steps.get(id).b.levels)>3)continue
       seen.add(id);queue.push(steps.get(id))
     }
   }
   if(bays.length){
     const band=count.has(0)?0:[...count].sort((a,b)=>b[1]-a[1])[0][0]
     rows.push([band,ids,bays,towerStamp(buildings,ids,bays)])
   }
 }
 matchFinish(rows,buildings)
 return {rows}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {rows}=records(map)
 writeFileSync('data/balconadas.json','{"rows":[\n'+rows.map(t=>'  '+JSON.stringify(t)).join(',\n')+'\n]}\n')
 const list=rows.flatMap(t=>t[2])
 const repeats=list.reduce((n,r)=>n+(map.buildings[r[0]].levels-1)*r[7],0)
 console.log(rows.length+' conjuntos · '+rows.flatMap(t=>t[1]).length+' volúmenes · '+list.length+' frentes · '+repeats+' módulos')
}
