// Match only exposed residential walls. The offline pass sees the whole
// town, including the neighbours beyond each streaming tile.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {buildingIndex,dist,segment,elevation} from '../src/geo.js'
import {steppedRows} from '../src/painterRows.js'
import {salinesHomes} from '../src/salines.js'
import {fraresHomes} from '../src/fraresHomes.js'
import {gualHomes} from '../src/gualHomes.js'
import {annexes} from './anexos.mjs'
import {setbacks} from './retranqueos.mjs'
import {gardenPlans} from './laterales.mjs'
import {retailBlocks} from '../src/shops.js'
import {roofFrame,worldPoint,planSignature} from '../src/roofPlan.js'
import {poolIndex,poolsSinValla} from '../src/pools.js'
import {laneWidth} from '../src/streets.js'
import {special,summitBlock} from '../src/visits.js'
import {civicBlock,suspended,openCourt,railBlock,serraWings} from '../src/civic.js'
import {hotelFinish} from '../src/hotelBlocks.js'
import {ribaltaFinish} from '../src/ribaltaFinish.js'
import {pinarFinish} from '../src/pinarFinish.js'
import {nordFinish} from '../src/nordFinish.js'
import {plazaFinish} from '../src/plazaFinish.js'
import {tomasFinish} from '../src/tomasFinish.js'
import {centreFinish} from '../src/centreFinish.js'
import {bayerFinish} from '../src/bayerFinish.js'
import {apartmentBand} from '../src/promenadeFlats.js'
import {edgeMark} from '../src/rowHomes.js'

const roads=new Set(['residential','living_street','unclassified','pedestrian','secondary','tertiary'])
const cell=x=>Math.floor(x/48)
const key=(x,z)=>cell(x)*10000+cell(z)
export function streets(list,all=false){
 const grid=new Map()
 for(const r of list){
   if(all?r.walk||!r.w:!r.name||r.name==='Benicàssim'||!roads.has(r.kind))continue
   for(let i=1;i<r.p.length;i++){
     const a=r.p[i-1],b=r.p[i],l=dist(a,b)
     if(l<.3)continue
     const road={a,b,l,name:r.name,id:r.id,w:laneWidth(r)}
     for(let x=cell(Math.min(a[0],b[0])-27);x<=cell(Math.max(a[0],b[0])+27);x++)
       for(let z=cell(Math.min(a[1],b[1])-27);z<=cell(Math.max(a[1],b[1])+27);z++){
         const k=x*10000+z
         if(!grid.has(k))grid.set(k,[])
         grid.get(k).push(road)
       }
   }
 }
 return (x,z)=>grid.get(key(x,z))
}

export function fixed(b,faces,maxLevels=11){
 const [x,z]=b.p[0]
 if(b.arcade||b.holes?.length||b.levels>maxLevels||special(b)||summitBlock(b)||civicBlock(b)||
   railBlock(b)||openCourt(b)||suspended(b)||serraWings(b)||hotelFinish(b)||tomasFinish(b)||
   bayerFinish(b)||centreFinish(b)||pinarFinish(b)||nordFinish(b)||plazaFinish(b)||ribaltaFinish(b))return true
 if(faces&&Object.values(faces).some(f=>f.house||f.stores||f.plate!=null||f.style==='school'||f.upper!=null||f.tint))return true
 // Keep the seafront galleries, coastal villas and industrial estate.
 return apartmentBand(x,z)!=null||z>2919&&z<2967&&x>103&&x<154||
   z>392&&z<1067&&Math.abs(x+156)<80||x< -1580&&z>260&&z<1188||z>4248
}

// The nominal width of a module is measured on its source wall. There
// is no copy of a store, an address, a logo or a unique landmark here.
export function models(fronts,buildings){
 const refs=new Map()
 for(const [bi,b] of buildings.entries()){
   const faces=fronts.get(b)
   if(!faces)continue
   for(const [i,t] of Object.entries(faces)){
     if(t.nonResidential||!t.house||!t.stores?.some(s=>!s.corner)||t.house==='convent'||t.house==='brise')continue
     const edge=+i,a=b.p[edge],end=b.p[(edge+1)%b.p.length],width=dist(a,end)
     if(width<3.6||width>34)continue
     const pitch=t.kind==='bayer'||t.kind==='cross'?3.09:t.kind==='avenue'?3.88:3.47
     const bays=t.house==='mint'?6:Math.max(width>=4.688?2:1,Math.round(width/pitch))
     if(!refs.has(b.levels))refs.set(b.levels,[])
     refs.get(b.levels).push({bi,edge,house:t.house,width,height:b.h,bays,way:t.way,x:(a[0]+end[0])*.5,z:(a[1]+end[1])*.5})
   }
 }
 return refs
}

const ratio=(a,b)=>Math.min(a,b)/Math.max(a,b)
function eligible(b,bi,faces,street,solid,height){
 const {p,levels}=b
 let area=0
 for(let j=0;j<p.length;j++){
   const a=p[j],v=p[(j+1)%p.length]
   area+=a[0]*v[1]-v[0]*a[1]
 }
 // Small detached sheds, chimneys and utility annexes are not homes.
 if(Math.abs(area)<(levels===1?101:55)||Math.abs(area)>(levels===1?560:1960))return
 const side=area>0?-1:1
 let best
 for(let i=0;i<p.length;i++){
   const a=p[i],end=p[(i+1)%p.length],w=dist(a,end)
   if(w<4.2||w>(levels===1?16.6:32)||!!faces&&!faces[i])continue
   const x=(a[0]+end[0])*.5,z=(a[1]+end[1])*.5,nearby=street(x,z)
   if(!nearby||Math.abs(height(...a)-height(...end))>Math.min(1.71,w*.195))continue
   const dx=(end[0]-a[0])/w,dz=(end[1]-a[1])/w,nx=-dz*side,nz=dx*side
   let depth=0
   for(const v of p)depth=Math.max(depth,(x-v[0])*nx+(z-v[1])*nz)
   if(depth<4.21||depth>43||!solid(x-nx*.45,z-nz*.45,.09))continue
   let road,d=levels>3?26:21
   for(const q of nearby){
     if(faces&&faces[i].way!==q.id)continue
     const along=Math.abs((q.b[0]-q.a[0])*dx+(q.b[1]-q.a[1])*dz)
     if(along<.925*q.l)continue
     const hit=segment(x,z,q.a,q.b)
     if(hit.d>=d||hit.d<q.w*.5+.62)continue
     if((hit.x-x)*nx+(hit.z-z)*nz<hit.d*.948)continue
     road=q;d=hit.d
   }
   if(!road)continue
   const curb=d-road.w*.5
   const score=w*.918+Math.min(10,depth)*.21-d*.363+(faces?2:0)
   if(best&&score<=best.score)continue
   // Look past the whole width of the future balcony. A wall facing
   // another building across a garden must not acquire a second door.
   let blocked=false
   for(const t of [-.426,-.23,0,.23,.426]){
     for(let v=.24;v<curb;v+=v<1.6?.31:.735){
       if(solid(x+dx*w*t+nx*v,z+dz*w*t+nz*v,.082)){blocked=true;break}
     }
     if(blocked)break
   }
   if(blocked)continue
   const reach=Math.floor(Math.min(1.02,curb-.324,faces?.[i].reach??Infinity)*100)
   if(reach<21)continue
   best={bi,edge:i,w,x,z,nx,nz,dx,dz,side,reach,depth,levels,height:b.h,road,d,score,centre:!!faces}
 }
 return best
}

// Compare the ends, not just the centres. Two long buildings separated
// by an actual street must not become one continuous development.
export function neighbours(a,b){
 if(a.levels!==b.levels||a.road.name!==b.road.name||a.nx*b.nx+a.nz*b.nz<.991||
    ratio(a.w,b.w)<.824||ratio(a.depth,b.depth)<.737||Math.abs(a.d-b.d)>2.17)return false
 const x=a.x-b.x,z=a.z-b.z
 if(Math.abs(x*a.nx+z*a.nz)>2.312)return false
 const gap=Math.abs(x*a.dx+z*a.dz)-(a.w+b.w)*.5
 return gap>-.392&&gap<Math.min(6.3,1.121+.483*Math.min(a.w,b.w))
}

// A narrow junction may still fit inside the maximum gap. Do not join
// the two corners across it, even when both roads share a name.
function crossing(a,b,street){
 const x=(a.x+b.x)*.5,z=(a.z+b.z)*.5
 for(const q of street(x,z)||[]){
   if(q.id===a.road.id||q.id===b.road.id)continue
   if(Math.abs((q.b[0]-q.a[0])*a.dx+(q.b[1]-q.a[1])*a.dz)>.71*q.l)continue
   if(segment(x,z,q.a,q.b).d<q.w*.5+.274)return true
 }
 return false
}
function rowsOf(choices,grid){
 const streets=new Map()
 for(const item of choices){
   const key=item.road.name
   if(!streets.has(key))streets.set(key,[])
   streets.get(key).push(item)
 }
 const rows=[]
 for(const street of streets.values()){
   const order=(a,b)=>a.z-b.z||a.x-b.x||a.edge-b.edge
   const rest=new Set(street.sort(order))
   for(const first of rest){
     rest.delete(first)
     const members=[first]
     for(const a of members)for(const b of rest){
       if(!neighbours(a,b)||crossing(a,b,grid))continue
       if(!members.every(t=>ratio(t.w,b.w)>.8&&ratio(t.depth,b.depth)>.69&&t.nx*b.nx+t.nz*b.nz>.972))continue
       members.push(b);rest.delete(b)
     }
     rows.push(members.sort((a,b)=>(a.x-b.x)*first.dx*first.side+(a.z-b.z)*first.dz*first.side))
   }
 }
 return rows
}

export function closest(group,refs){
 const a=group[0],w=group.reduce((n,t)=>n+t.w,0)/group.length
 let score=Infinity,best
 for(const ref of refs){
   if(Math.abs(a.height-ref.height)>.59||!group.every(q=>ratio(ref.width,q.w)>.81&&q.w/ref.bays>=2.21&&q.w/ref.bays<4.77))continue
   const d=Math.hypot(a.x-ref.x,a.z-ref.z)
   const fit=Math.abs(Math.log(ref.width/w))*4+Math.log1p(d/48)*.148-(a.road?.id===ref.way ? .218 : 0)
   if(fit<score){score=fit;best=ref}
 }
 return best
}

// The street wall is sometimes a tiny part of a deeper block. For rows
// behind a courtyard only share the render, without adding an entrance.
function outline(b,bi,record){
 const {p,levels}=b
 if(levels<2||p.length<4||p.length>26)return
 const frame=roofFrame(p),[x,z]=worldPoint(frame,frame.w/2,frame.d/2)
 const w=Math.min(frame.w,frame.d),d=Math.max(frame.w,frame.d)
 if(w<4.02||d<5.92||d>52||w*d>1450)return
 let area=0
 for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length]
   area+=a[0]*b[1]-a[1]*b[0]
 }
 area=Math.abs(area)/2
 if(area<30||area<.647*w*d)return
 // Long axis, invariant to a reversed ring or a different start vertex.
 const [dx,dz]=frame.w>=frame.d?[frame.x,frame.z]:[-frame.z,frame.x]
 return {x,z,dx,dz,w,d,area,levels,bi,hip:!!(record&134217728),mark:edgeMark(b,0)}
}
function samePlan(a,b){
 return a.levels===b.levels&&a.hip===b.hip&&ratio(a.w,b.w)>.933&&ratio(a.d,b.d)>.938&&
   ratio(a.area,b.area)>.918&&Math.abs(a.dx*b.dx+a.dz*b.dz)>.994
}
function adjacent(a,b,street){
 const x=a.x-b.x,z=a.z-b.z
 const u=Math.abs(x*a.dx+z*a.dz),v=Math.abs(x*a.dz-z*a.dx)
 const side=u<Math.min(3.21,a.d*.245)
 if(!side&&v>Math.min(2.84,a.w*.243))return false
 const gap=side?v-(a.w+b.w)*.5:u-(a.d+b.d)*.5
 if(gap<-.813||gap>8.69)return false
 const mx=(a.x+b.x)*.5,mz=(a.z+b.z)*.5
 return !street(mx,mz)?.some(q=>segment(mx,mz,q.a,q.b).d<=q.w*.5+.71)
}
export function twins(outlines,street){
 const grid=new Map()
 for(const a of outlines){
   const k=key(a.x,a.z)
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push(a)
 }
 const plans=[],used=new Set()
 for(const first of outlines){
   if(used.has(first))continue
   const set=[first]
   used.add(first)
   for(const a of set){
     const n=a.d>38?2:1,mid=key(a.x,a.z)
     for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
       const nearby=grid.get(mid+10000*i+j)
       if(!nearby)continue
       for(const b of nearby){
         if(used.has(b)||!samePlan(first,b)||!adjacent(a,b,street))continue
         if(!set.every(t=>samePlan(t,b)))continue
         set.push(b);used.add(b)
       }
     }
   }
   if(set.length>1)plans.push(set.map(q=>[q.bi,q.mark]))
 }
 return plans
}

// Spot checks, by first cadastral volume in pavement order. Each entry
// also requires the named street and the expected size of the run.
const checked=new Map([
 [19340,['Germà Colom',6,'colom',4.93]],[19314,['Germà Colom',9,'colom',4.93]],
 [1433,['Jorge Comín',8,'comin',7.9]],[1389,['Jorge Comín',7,'comin',7.9]],
 [8730,['José Serrano',7,'serrano',6.15]],[8722,['José Serrano',7,'serrano',6.15]],
 [679,['Albocàsser',6,'albocasser',3.13]],[8490,['Riu Millars',6,'millars',6.57]],
 [12543,['Benlliure',6,'benlliure',5.51]],[13777,['Quevedo',5,'quevedo',5.63]],
 [19588,['Leopoldo Querol',3,'querol']],[14712,['Ferrocarril',2,'ochre',7.99]]
])
// Trace both possible entrances from the sill to the kerb. A pool often
// occupies only one end of a wall. Block the drive in that case as well.
function access(q,bays,water){
 let mask=0
 for(let k=0;k<2;k++){
   const u=(k?1:-1)*q.side*q.w*.5*(1-1/bays)
   for(let v=.28;v<q.d-q.road.w*.5;v+=.62){
     if(water(q.x+q.dx*u+q.nx*v,q.z+q.dz*u+q.nz*v,1.08)){mask|=1<<k;break}
   }
 }
 return mask
}
function encode({ref,row},buildings,pool){
 const first=row[0],rule=checked.get(first.bi)
 const matched=rule&&row.length===rule[1]&&first.road.name.includes(rule[0])
 const walls=row.map(q=>{
   const wall=[q.bi,q.edge,edgeMark(buildings[q.bi],q.edge),q.side*q.reach]
   const mask=access(q,ref.bays,pool)
   if(mask)wall.push(mask)
   return wall
 })
 const result=[ref.bi,ref.edge,edgeMark(buildings[ref.bi],ref.edge),ref.bays,walls]
 if(matched)result.push(rule[2],rule[3]||0)
 return result
}

export function collections(map,survey){
 const roof=survey?.signature===planSignature(map.buildings)?survey.rows:[]
 const {fronts,buildings}=retailBlocks(map)
 fraresHomes(buildings,fronts)
 gualHomes(buildings,fronts)
 salinesHomes(buildings,fronts)
 const refs=models(fronts,buildings)
 const street=streets(map.roads),solid=buildingIndex(buildings),height=elevation(map)
 // A lower wing attached to a taller dwelling is usually its garage,
 // porch or stairwell. Keep it with the original building.
 const high=new Map()
 for(const b of buildings)for(const p of b.p)high.set(p.join(','),Math.max(high.get(p.join(','))||0,b.levels))
 const choices=[],other=[],unmarked=[]
 const painters=steppedRows(buildings,fronts)
 for(let i=0;i<map.buildings.length;i++){
   const b=buildings[i],faces=fronts.get(b)
   if(fixed(b,faces)||painters.has(b))continue
   if(!faces&&b.levels<=3)unmarked.push(i)
   if(b.p.some(v=>high.get(v.join(','))>b.levels+(b.levels===1?0:1)))continue
   const q=refs.has(b.levels)&&eligible(b,i,faces,street,solid,height)
   if(q&&closest([q],refs.get(q.levels)))choices.push(q)
   else if(!faces){
     const shape=outline(b,i,roof[i])
     if(shape)other.push(shape)
   }
 }
 const series=[]
 for(const row of rowsOf(choices,street)){
   const ref=closest(row,refs.get(row[0].levels))
   if(ref)series.push({ref,row})
   else for(const q of row)series.push({ref:closest([q],refs.get(q.levels)),row:[q]})
 }
 const pool=poolIndex(map),plans={rows:series.map(group=>encode(group,buildings,pool)),pairs:twins(other,street)}
 const courtyards=[...choices.filter(q=>!q.centre),...other].map(q=>q.bi)
 const index={buildings,refs,street:streets(map.roads,true),solid,height,pool:poolsSinValla(map),closest,upper:buildingIndex(buildings.filter(b=>b.levels>=2))}
 plans.sides=gardenPlans(courtyards,plans,index)
 plans.wings=annexes(unmarked,plans,index)
 plans.yards=setbacks(map,plans,{...index,floors:other.map(q=>q.bi)},fronts)
 return {series,plans}
}
const compact=list=>'[\n'+list.map(row=>'  '+JSON.stringify(row)).join(',\n')+'\n]'
export const serial=({rows,pairs,sides,wings,yards})=>'{"rows":'+compact(rows)+',\n"pairs":'+compact(pairs)+',\n"sides":'+compact(sides)+',\n"wings":'+compact(wings)+',\n"yards":'+compact(yards)+'}\n'

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const map=JSON.parse(readFileSync('data/benicassim.json'))
 const survey=JSON.parse(readFileSync('data/cubiertas.json'))
 const {series,plans}=collections(map,survey),groups=series.filter(t=>t.row.length>1)
 writeFileSync('data/familias.json',serial(plans))
 const count=groups.reduce((n,t)=>n+t.row.length,0)
 console.log(series.length-groups.length+count+' fachadas · '+count+' en '+groups.length+' grupos · '+new Set(series.map(t=>t.row[0].road.name)).size+' calles')
 console.log(plans.pairs.flat().length+' volúmenes en '+plans.pairs.length+' familias de planta similar')
 const returns=plans.sides.flatMap(r=>r[4])
 console.log(returns.length+' laterales y traseras · '+new Set(returns.map(a=>a[0])).size+' edificios · '+plans.sides.length+' modelos')
 const plots=plans.yards.flatMap(r=>r[1])
 console.log(plots.length+' jardines en '+new Set(plots.map(t=>t[3])).size+' tramos')
 console.log(plans.wings.length+' anexos · '+plans.wings.reduce((n,r)=>n+r[3].length,0)+' paredes')
}
