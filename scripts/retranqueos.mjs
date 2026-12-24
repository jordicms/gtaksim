import {dist,segment,buildingIndex,collides,clamp,nearRoad} from '../src/geo.js'
import {platePosition} from '../src/fronts.js'
import {laneWidth} from '../src/streets.js'
import {edgeMark,residentialFronts} from '../src/rowHomes.js'
import {inlandPlan} from '../src/survey.js'
import {storefrontView} from '../src/shopPaths.js'
import {porchPlots,porchCatalog,porchGate,rampGate} from '../src/porchRows.js'
import {limitesHEste} from '../src/parcelasH/este/cierres.js'
import {patioRows} from '../src/patioRows.js'
import {frenteDSur} from '../src/parcelasD/sur/ferrandis.js'
import parcels from '../data/plots.json' with {type:'json'}

const cell=x=>Math.floor(x/32)
export function localIndex(){
 const list=new Map()
 const at=(x,z)=>list.get(cell(x)*1e5+cell(z))||[]
 function register(p,value,r=0){
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
   const left=cell(Math.min(...xs)-r),right=cell(Math.max(...xs)+r)
   const top=cell(Math.min(...zs)-r),bottom=cell(Math.max(...zs)+r)
   for(let i=left;i<=right;i++)for(let j=top;j<=bottom;j++){
     const key=i*1e5+j
     if(!list.has(key))list.set(key,[])
     list.get(key).push(value)
   }
 }
 return {at,register}
}
const mid=p=>[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length)
const interior=p=>{
 const q=mid(p)
 if(collides(p,...q,0))return q
 for(const a of p){
   const c=mid([a,q])
   if(collides(p,...c,0))return c
 }
 return null
}
// A frontage can be split into several consecutive cadastral edges
// at a step, a post or a drive. Join only nearly straight runs. Keep the
// original polygon for point-in-parcel tests and for passable corners.
function boundary(p){
 const edge=p.slice()
 let j=0
 while(edge.length>3&&j<edge.length){
   const a=edge[(j+edge.length-1)%edge.length],b=edge[(j+1)%edge.length]
   const {t,d}=segment(...edge[j],a,b)
   if(t>0&&t<1&&d<.122){
     edge.splice(j,1)
     j=Math.max(0,j-1)
   }else j++
 }
 return edge
}

function geography(map){
 const urban=localIndex(),streets=localIndex()
 for(const [id,p] of parcels.entries()){
   const area=Math.abs(p.reduce((a,[x,z],i)=>{const [u,v]=p[(i+1)%p.length];return a+x*v-z*u},0))*.5
   if(area>84&&area<25000)urban.register(p,{id,p,area})
 }
 const line=(p,info)=>{
   for(let j=1;j<p.length;j++){
     const a=p[j-1],b=p[j],w=dist(a,b)
     if(w<.13)continue
     streets.register([a,b],{...info,a,b,dx:(b[0]-a[0])/w,dz:(b[1]-a[1])/w},info.half+10)
   }
 }
 for(const r of map.roads)line(r.p,{name:r.name,id:r.id,type:r.walk?'walk':'road',half:(r.walk?r.w:laneWidth(r))*.5||.46})
 for(const [,p] of map.walls)line(p,{type:'wall',half:.26})
 for(const [,p] of map.tracks)line(p,{type:'track',half:2.5})
 return {urban,streets}
}
// For each cadastral edge, face a parallel street and measure the
// recess between the porch and the plot. A facade in another row
// cannot claim an entrance across its neighbours' gardens.
function facing(index,b,land,center,{streets,solid,pool}){
 const options=[]
 const {p,id}=land
 const edge=land.edge??=boundary(p)
 for(let j=0;j<edge.length;j++){
   let a=edge[j],d=edge[(j+1)%edge.length]
   const width=dist(a,d)
   if(width<4.04)continue
   let dx=(d[0]-a[0])/width,dz=(d[1]-a[1])/width
   if((center[1]-a[1])*dx>(center[0]-a[0])*dz){[a,d]=[d,a];dx=-dx;dz=-dz}
   const point=(u,v=0)=>[a[0]+u*dx-v*dz,a[1]+u*dz+v*dx]
   const project=([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(z-a[1])*dx-(x-a[0])*dz]
   const coords=b.p.map(project)
   const xs=coords.map(q=>q[0]),zs=coords.map(q=>-q[1])
   const l=Math.min(...xs),r=Math.max(...xs),c=(l+r)/2,depth=Math.min(...zs),w=r-l
   if(c<1.53||c>width-1.53||w<3.96||w>29||depth<2.87||depth>21||Math.max(...zs)-depth>23)continue
   if(!coords.some(([x,z],k)=>{
     const v=coords[(k+1)%coords.length]
     return Math.abs(x-v[0])>Math.min(w*.38,3.8)&&Math.abs(z-v[1])<Math.abs(x-v[0])*.185
   }))continue
   const middle=point(c)
   if(!collides(p,...point(c,-1),0)||collides(p,...point(c,.3),0))continue
   let best
   for(const road of streets.at(...middle)){
     if(road.type!=='road'||!road.name||road.name==='Benicàssim')continue
     const {x,z,d}=segment(...middle,road.a,road.b),gap=d-road.half
     const parallel=Math.abs(dx*road.dx+dz*road.dz)
     if(parallel<.957||gap<-.5||gap>8.6||(z-middle[1])*dx-(x-middle[0])*dz<d*.92)continue
     if(!best||best.gap>gap)best={road,gap,parallel}
   }
   if(!best)continue
   const {gap,road,parallel}=best
   const inset=Math.max(.08,1.76-gap)
   if(depth-inset<2.53)continue
   let clear=true
   for(let s=inset;s<depth-2.46;s+=.57){
     if(solid(...point(c,-s),.51)||pool(...point(c,-s),.66)){clear=false;break}
   }
   if(!clear)continue
   const score=depth+gap+25*(1-parallel)
   options.push({score,index,parcel:id,edge:j,point,road,width,l,r,c,depth,w,inset})
 }
 return options.sort((a,b)=>a.score-b.score)[0]
}
function select(plans,g){
 const {buildings}=g
 const indices=new Set([...plans.pairs.flat().map(r=>r[0]),...plans.rows.flatMap(r=>r[4].map(t=>t[0])),...plans.sides.flatMap(r=>r[4].map(t=>t[0]))])
 const result=[]
 for(const i of new Set([...indices,...g.floors])){
   const b=buildings[i]
   if(b.levels>3||b.holes?.length)continue
   const center=interior(b.p)
   if(!center)continue
   const p=g.urban.at(...center).find(q=>collides(q.p,...center,0))
   if(!p)continue
   const q=facing(i,b,p,center,g)
   if(q&&!frenteDSur(q.point(q.c)))result.push({...q,extra:!indices.has(i)})
 }
 // A stepped or mirrored extension can spoil the match by floor plan.
 // Only recover it when a measured peer ends beside it on the same road.
 const peers=localIndex()
 for(const q of result)if(!q.extra)peers.register([q.point(q.c)],q,28)
 return result.filter(q=>!q.extra||peers.at(...q.point(q.c)).some(t=>
   q.road.id===t.road.id&&buildings[q.index].levels===buildings[t.index].levels&&
   Math.min(t.w,q.w)>.77*Math.max(t.w,q.w)&&Math.abs(t.depth-q.depth)<1.86&&
   Math.min(dist(q.point(q.l),t.point(t.r)),dist(q.point(q.r),t.point(t.l)))<2.61))
}
function groups(qs,skip){
 const edges=new Map()
 for(const q of qs){
   if(skip.has(q.index))continue
   const key=q.parcel+'_'+q.edge
   if(!edges.has(key))edges.set(key,[])
   edges.get(key).push(q)
 }
 const result=[]
 for(const front of edges.values()){
   front.sort((a,b)=>a.depth-b.depth)
   const owners=[]
   for(const q of front){
     if(owners.some(t=>Math.abs(t.c-q.c)<(q.w+t.w)*.33))continue
     owners.push(q)
   }
   owners.sort((a,b)=>a.c-b.c)
   for(const [j,q] of owners.entries()){
     const prev=owners[j-1],next=owners[j+1]
     const leftLimit=prev?(prev.r+q.l)/2:0
     const rightLimit=next?(q.r+next.l)/2:q.width
     let left=Math.max(leftLimit,q.l-2.95,0),right=Math.min(rightLimit,q.r+2.95,q.width)
     if(left-leftLimit<2.1)left=leftLimit
     if(rightLimit-right<2.1)right=rightLimit
     const w=right-left
     if(w<4.13||w>29)continue
     const inset=Math.max(q.inset,prev&&prev.r>=left-.7?prev.inset:0,next&&next.l<=right+.7?next.inset:0)
     result.push({...q,left,right,inset,group:owners.length})
   }
 }
 return result
}
function rowPlot(q,g){
 const {streets,solid,pool,height,protectedArea,fixtures}=g
 const {point,depth,left:l,right:r}=q
 const range=r-l
 const n=Math.ceil(range/.65)
 let inset=q.inset
 for(let j=0;j<=n;j++){
   const u=l+range*j/n
   for(const road of streets.at(...point(u))){
     if(road.type!=='road')continue
     const gap=segment(...point(u),road.a,road.b).d-road.half
     inset=Math.max(inset,1.81-gap)
   }
 }
 if(inset>2.42||depth-inset<2.72)return 'narrow'
 const check=(u,d,r)=>{
   const p=point(u,-d)
   if(solid(...p,r))return 'built'
   if(pool(...p,r+.12))return 'pool'
   if(protectedArea(...p,r+.58)||fixtures(...p,r+.1))return 'views'
   for(const t of streets.at(...p)){
     const gap=segment(...p,t.a,t.b).d-t.half
     if(gap<(t.type==='road'?1.412:t.type==='wall'?1.22:.67)+r-.44)return t.type
   }
 }
 let low=Infinity,high=-Infinity
 let run=Math.min(11.66,depth-inset-.28)
 for(let j=0;j<=n;j++){
   const u=l+range*j/n
   const x=height(...point(u,-inset))
   low=Math.min(x,low);high=Math.max(x,high)
   const blocked=check(u,inset,.615)||check(u,inset+1.01,.653)
   if(fixtures(...point(u,.94-inset),.806))return 'walk'
   if(blocked)return blocked
   for(let d=1.33;d<=run;d+=.67)if(check(u,inset+d,.522)){
     run=d-.238
     break
   }
 }
 if(high-low>.489||high-low>range*.066)return 'grade'
 if(run<1.73)return 'shallow'
 const a=point(l,-inset),b=point(r,-inset)
 const uid=edgeMark(g.buildings[q.index],0)
 return {index:q.index,uid,a,b,run,range,inset,road:q.road,plot:q.parcel}
}

// Co-linear pairs frequently differ by a few centimetres. Use the
// street tangent for those panels so their side fences do not cross
// behind the frontage. Move the shallower panel into its own parcel.
function alignPlots(plots){
 const starts=localIndex()
 for(const q of plots){
   const {a,b,range:w,road}=q
   const x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
   const dot=road.dx*x+road.dz*z
   const shift=w*.5*Math.abs(road.dx*z-road.dz*x)
   if(Math.abs(dot)>.998&&shift<.236&&q.run-shift>1.82){
     const u=road.dx*Math.sign(dot),v=road.dz*Math.sign(dot)
     const [mx,mz]=mid([a,b])
     q.a=[mx-u*w*.5+v*shift,mz-v*w*.5-u*shift]
     q.b=[mx+u*w*.5+v*shift,mz+v*w*.5-u*shift]
     q.run-=shift
     q.inset+=shift
   }
   starts.register([q.a],q,1.37)
 }
 // One offset can carry through to the next pair of the same terrace.
 for(let pass=0;pass<6;pass++){
   let moved=false
   for(const q of plots){
     const {a,b,range:w}=q,x=(b[0]-a[0])/w,z=(b[1]-a[1])/w
     for(const t of starts.at(...b)){
       if(q===t||q.road.name!==t.road.name||dist(t.a,b)>1.05)continue
       if((t.b[0]-t.a[0])*x+(t.b[1]-t.a[1])*z<t.range*.996)continue
       const offset=(t.a[1]-b[1])*x-(t.a[0]-b[0])*z
       const front=offset>0?t:q,delta=Math.abs(offset)
       if(delta>=.045&&front.run-delta>=1.78&&delta<.74){
         for(const p of [front.a,front.b]){p[0]+=z*delta;p[1]-=x*delta}
         front.run-=delta
         front.inset+=delta
         moved=true
       }
       const gap=(t.a[0]-b[0])*x+(t.a[1]-b[1])*z
       if(Math.abs(gap)<.32){
         b[0]+=x*gap/2;b[1]+=z*gap/2
         t.a[0]-=x*gap/2;t.a[1]-=z*gap/2
         q.range=dist(q.a,q.b);t.range=dist(t.a,t.b)
       }
     }
   }
   if(!moved)break
 }
}

// Test the final endpoints after joining a run. At the back of a
// plot a corner of a shed may reach beyond the original sample grid.
function trim(q,g){
 const n=Math.ceil(q.range/.43),{solid,pool,fixtures,protectedArea}=g
 const dx=(q.b[0]-q.a[0])/n,dz=(q.b[1]-q.a[1])/n
 for(let j=0;j<=n;j++){
   const x=q.a[0]+j*dx,z=q.a[1]+j*dz
   const at=v=>[x-dz*n*v/q.range,z+dx*n*v/q.range]
   const blocked=p=>solid(...p,.383)||pool(...p,.442)||fixtures(...p,.463)||protectedArea(...p,.55)
   if(blocked(at(0))||blocked(at(-.91))||fixtures(...at(.96),.716))return false
   for(let d=1.38;d<q.run;d+=.44){
     if(blocked(at(-d))){q.run=d-.07;break}
   }
   while(q.run>1.61&&blocked(at(-q.run)))q.run-=.26
   if(q.run<1.61)return false
 }
 return true
}

// Two rectangles can share a party wall, but their interiors and
// access paths must stay disjoint at the angle of a street corner.
function overlaps(a,b){
 for(const q of [a,b])for(const axis of [q.dx,q.dz]){
   const project=t=>t.outline.map(([x,z])=>x*axis[0]+z*axis[1])
   const A=project(a),B=project(b)
   if(Math.min(Math.max(...A),Math.max(...B))-Math.max(Math.min(...A),Math.min(...B))<.035)return false
 }
 return true
}

function sync(result,buildings){
 const prior=localIndex(),match=new Map()
 // A wide property may include two rows. A closer house takes priority
 // over another projected onto the same bit of frontage.
 for(const q of result.sort((a,b)=>a.inset-b.inset||a.index-b.index)){
   const {a,b,range:w,run}=q,dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w
   q.dx=[dx,dz];q.dz=[-dz,dx]
   q.outline=[a,b,...[b,a].map(([x,z])=>[x+dz*run,z-dx*run])]
   const nearby=new Set(q.outline.flatMap(p=>prior.at(...p)))
   if([...nearby].some(t=>overlaps(q,t)))continue
   prior.register(q.outline,q,4)
   const linked=[]
   for(const t of nearby){
     if(t.road.name!==q.road.name||buildings[t.index].levels!==buildings[q.index].levels)continue
     if(t.dx[0]*dx+t.dx[1]*dz<.985||Math.min(dist(t.a,b),dist(t.b,a))>2.46)continue
     if(Math.min(q.range,t.range)<.7*Math.max(q.range,t.range)||Math.abs(q.run-t.run)>5)continue
     linked.push(t)
   }
   const shared=new Set([q])
   for(const other of linked)for(const peer of match.get(other))shared.add(peer)
   for(const m of shared)match.set(m,shared)
 }
 return [...new Set(match.values())].map(group=>{
   const [x,z]=group.values().next().value.dx
   return [...group].sort((a,b)=>(a.a[0]-b.a[0])*x+(a.a[1]-b.a[1])*z)
 })
}

// Give each shared side to one owner. A single physical wall and
// one continuous cap replace the two overlapping halves of a divider.
function returns(lots){
 const used=localIndex()
 for(const q of lots.sort((a,b)=>b.run-a.run||a.index-b.index)){
   q.returns=0
   for(const [side,p] of [q.a,q.b].entries()){
     if(used.at(...p).some(t=>dist(p,t)<.378))continue
     q.returns|=1<<side
     used.register([p],p,.47)
   }
 }
}

// Use the measured spans of the game's existing garden walls. The
// geometry of a gate is reusable. Its address and lettering stay put.
const styles={colom:'iron',comin:'privet',benlliure:'slats',albocasser:'clay',
 quevedo:'privet',serrano:'iron',millars:'rail',ochre:'slats',
 cremaller:'diagonal',sarasate:'arches',delibes:'spindle'}
function exemplar(row,library){
 const width=row.reduce((n,q)=>n+q.range,0)/row.length
 const depth=row.reduce((n,q)=>n+q.run,0)/row.length
 const scores=new Map()
 for(const {w,site,a,left,depth:run} of library){
   const style=styles[site]
   if(!style)continue
   // Broad frontages can repeat two or three panels, divided by
   // masonry piers. Keep the hardware at its original scale.
   const panels=clamp(Math.round(width/w),1,3)
   const score=Math.abs(Math.log(width/(w*panels)))+.43*Math.abs(Math.log(depth/(run??dist(a,left))))+.073*(panels-1)
   if(!scores.has(style)||scores.get(style)>score)scores.set(style,score)
 }
 const nearest=[...scores].sort((a,b)=>a[1]-b[1])
 const good=nearest.filter(t=>t[1]<nearest[0][1]+.247)
 return good[(row[0].uid>>>8)%good.length][0]
}
const cm=x=>Math.round(x*100)
// Align to the door or vehicle bay where the selected elevation has
// one facing this road. Leave clear shoulders for the two gateposts.
function pack(t,order,{buildings,fronts,homes}){
 const {a,b,index,range:w,uid,run,dx:[x,z]}=t
 const building=buildings[index]
 let gate=(order%2?1:-1)*w*.235,width=w>6.48&&uid%3!==0?2.8:1.28
 for(const [j,face] of Object.entries(fronts.get(building)||{})){
   if(face.style!=='portal'||!face.module)continue
   const {module:m,side}=face
   const which=m.gate>=0?m.gate:m.entry
   if(which<0)continue
   const p=building.p,u=p[j],v=p[(+j+1)%p.length]
   const span=((v[0]-u[0])*x+(v[1]-u[1])*z)*side
   if(span<dist(u,v)*.91)continue
   const along=((u[0]+v[0]-a[0]-b[0])*x+(u[1]+v[1]-a[1]-b[1])*z)*.5
   gate=along+span*((which+.5)/m.bays-.5)
   width=m.gate>=0?Math.min(3.21,w-1.42):1.24
 }
 const home=homes.get(index)
 if(home?.road===t.road.id){
   ;[gate,width]=porchGate(home,w)
   if(home.site==='cajal')gate=rampGate(home,buildings,mid([a,b]),x,z)
 }
 const limit=(w-width)*.5-.59
 let sides=t.returns
 // Two separate sunken drives share their central apron. A full-height
 // return between them would cut across the inner edge of the ramp.
 if(home?.road===t.road.id){
   if(home.site==='cajal'&&home.order)sides&=home.mirror>0?1:2
   if(home.site==='machado'&&!home.order)sides&=2
 }
 return [index,uid,t.plot,t.road.id,...a.map(cm),...b.map(cm),cm(run),cm(clamp(gate,-limit,limit)),cm(width),sides]
}

// Some corner addresses belong to an attached porch. The wall right
// behind them may be unlabelled, but the way to the plaque is public.
export function plateAccess(map,known){
 const roads=new Map(map.roads.map(r=>[r.id,r])),paths=[]
 for(const [b,faces] of known)for(const [j,f] of Object.entries(faces)){
   const r=roads.get(f.way)
   if(f.plate==null||!r)continue
   const a=b.p[j],end=b.p[(+j+1)%b.p.length]
   const {t}=platePosition(f,dist(a,end)),u=f.side>0?t:1-t
   const p=a.map((v,k)=>v+u*(end[k]-v))
   const {x,z,d}=nearRoad([r],...p)
   if(d<26)paths.push({p:[p,[x,z]]})
 }
 return buildingIndex(paths)
}

export function setbacks(map,plans,index,known){
 // Build just the measured gardens and street furniture in this pass.
 // Never feed an earlier set of inferred fences back into the selector.
 const base=inlandPlan(map,[],[],{rows:plans.rows})
 const {patios,gardens,rail}=base
 const fixtures=buildingIndex(base.obstacles),plates=plateAccess(map,known)
 const protectedArea=(x,z,r)=>storefrontView(x,z,r+.8)||plates(x,z,r+.35)||rail?.reserved(x,z,r)||
   gardens.reserved(x,z,r)||patios.reserved(x,z,r)
 const g={...index,...geography(map),fixtures,protectedArea}
 const skip=new Set(plans.rows.filter(r=>r[5]).flatMap(r=>r[4].map(t=>t[0])))
 for(const row of patioRows)for(const [i] of row.homes)skip.add(i)
 // CP 4671 has its own measured fence on Ferrandis (E centro).
 skip.add(15654)
 // En la Parreta este cada finca tiene su cierre medido. La casa enlazada
 // con él sigue en la lista aunque su calle tenga pendiente, porque la verja
 // deducida no se dibuja. Las demás no reciben otra delante.
 const enlazadas=Map.groupBy(limitesHEste,r=>r.plot)
 const medida=t=>enlazadas.get(t.parcel)?.some(r=>r.yard===t.index)
 const duplicada=t=>enlazadas.has(t.parcel)&&!medida(t)
 const llano={...g,height:()=>0}
 const candidates=select(plans,g)
 const checked=[]
 for(const q of porchPlots(map)){
   const p=mid([q.a,q.b])
   const distance=r=>segment(...p,r.a,r.b).d
   const road=g.streets.at(...p).filter(r=>r.id===q.road).sort((a,b)=>distance(a)-distance(b))[0]
   if(!road)continue
   checked.push({...q,road})
 }
 // Subdivide the entire cadastral edge before substituting the measured
 // ends. Omitting the last bay would grant its frontage to its neighbour.
 const plots=groups(candidates,skip).filter(t=>!checked.some(q=>q.index===t.index))
   .filter(t=>!duplicada(t)).map(t=>rowPlot(t,medida(t)?llano:g)).filter(t=>typeof t!=='string')
 plots.push(...checked)
 alignPlots(plots)
 const library=[...gardens.plots,...patios.plots]
 const fronts=residentialFronts(g.buildings,known,plans)
 const series=sync(plots.filter(t=>trim(t,g)),g.buildings)
 returns(series.flat())
 const context={buildings:g.buildings,fronts,homes:porchCatalog(map)}
 return series.map(row=>[exemplar(row,library),row.map((q,i)=>pack(q,i,context))])
}
