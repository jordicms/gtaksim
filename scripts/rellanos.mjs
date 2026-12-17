// Sample the space in front of each possible window, including the
// volumes whose top is lower than the wall. A porch may hide the sill
// of one room while the bay next to it still opens onto a garden.
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {dist,segment,collides,elevation,buildingIndex} from '../src/geo.js'
import {roofFrame,planSignature,installSurvey} from '../src/roofPlan.js'
import survey from '../data/cubiertas.json' with {type:'json'}
import {edgeMark,residentialFronts} from '../src/rowHomes.js'
import {retailBlocks} from '../src/shops.js'
import {gualHomes} from '../src/gualHomes.js'
import {fraresHomes} from '../src/fraresHomes.js'
import {salinesHomes} from '../src/salines.js'
import {patioFinishes} from '../src/patioRows.js'
import {verandaFinishes} from '../src/verandas.js'
import {steppedRows} from '../src/painterRows.js'
import {roofFamilies} from '../src/roofFamilies.js'
import {localIndex} from './retranqueos.mjs'
import {fixed,streets,models,closest} from './familias.mjs'
import {poolIndex} from '../src/pools.js'
import plans from '../data/familias.json' with {type:'json'}
import peaks from '../data/cumbreras.json' with {type:'json'}
import city from '../data/benicassim.json' with {type:'json'}

export function surveyLevels(input){
 // Read the same roofs as cityBlocks, preserving the caller's data.
 // A pitched garage can hide part of a first floor window.
 const map={...input,buildings:input.buildings.map(b=>({...b}))}
 installSurvey(map.buildings,survey)
 const {buildings,fronts:known}=retailBlocks(map)
 gualHomes(buildings,known)
 fraresHomes(buildings,known)
 const fronts=residentialFronts(buildings,known,plans)
 salinesHomes(buildings,fronts)
 patioFinishes(map,buildings,fronts,plans)
 verandaFinishes(map,buildings,fronts)
 roofFamilies(map,buildings,fronts,known,peaks)
 fronts.painters=steppedRows(buildings,known)
 const roofs=localIndex(),height=elevation(map)
 for(const [id,b]of buildings.entries()){
   const profile=fronts.roofFamilies.get(b)
   const painter=fronts.painters.get(b)
   const extra=painter?.frame?1.18:profile?.lift??(b.roofRecord>>>27||fronts.covers.has(b)?1.42:.165)
   const top=height(...(painter?.a??fronts.joints.get(b)??b.p[0]))+b.h+extra
   const xs=b.p.map(p=>p[0]),zs=b.p.map(p=>p[1])
   roofs.register(b.p,{id,p:b.p,top,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)},1.33)
 }
 function horizon(x,z,r){
   let y=-Infinity
   for(const t of roofs.at(x,z)){
     if(t.top<=y||x>t.maxX+r||x<t.minX-r||z>t.maxZ+r||z<t.minZ-r)continue
     if(collides(t.p,x,z,r))y=t.top
   }
   return y
 }
 return {source:map,buildings,known,fronts,height,horizon,roads:streets(map.roads,true),pool:poolIndex(map),refs:models(known,buildings),
   solid:buildingIndex(buildings)}
}

const ratio=(x,y)=>Math.min(x,y)/Math.max(x,y)

export function sideCandidates(b,id,{roads,height,refs,fronts}){
 const {p,levels,h}=b
 if(!refs.has(levels)||levels<2||levels>6||p.length<4||p.length>36)return []
 const area=p.reduce((s,[x,z],i)=>{
    const [u,v]=p[(i+1)%p.length]
    return s+x*v-z*u
 },0)*.5
 if(Math.abs(area)<24.5||Math.abs(area)>1010)return []
 const frame=roofFrame(p)
 if(Math.min(frame.w,frame.d)<2.57||Math.max(frame.w,frame.d)>42)return []
 const sign=area>0?-1:1,base=height(...(fronts.joints.get(b)??p[0]))
 const walls=[]
 for(const [i,a]of p.entries()){
   const v=p[(i+1)%p.length],w=dist(a,v)
   if(w<3.41||w>30.8||Math.abs(height(...a)-base)>.671||Math.abs(height(...v)-base)>.671)continue
   const dx=(v[0]-a[0])/w,dz=(v[1]-a[1])/w,nx=-dz*sign,nz=dx*sign
   const x=(a[0]+v[0])/2,z=(a[1]+v[1])/2
   const at=(u,d)=>[x+dx*u*sign+nx*d,z+dz*u*sign+nz*d]
   if(!collides(p,...at(0,-.157),0))continue
   // Leave the road and pavement face of a street-level business to
   // the commercial catalogue, including the short returns round a bend.
   let gap=Infinity
   for(const road of roads(x,z)||[]){
     const n=Math.ceil(w/1.49)
     for(let k=0;k<=n;k++){
       const p=at(w*(k/n-.5),0)
       gap=Math.min(gap,segment(...p,road.a,road.b).d-.5*road.w)
     }
   }
   if(gap<.61)continue
   const q={id,i,w,x,z,dx,dz,sign,levels,base,height:h,at,gap}
   if(closest([q],refs.get(levels)))walls.push(q)
 }
 return walls.sort((a,b)=>b.w-a.w||a.i-b.i)
}

export function apertures(q,bays,{horizon,pool}){
 const {w,gap,base,height,levels,at}=q
 const step=height/levels,size=w/bays
 const floor=y=>Math.max(0,Math.min(levels,Math.ceil((y-base-.465)/step)))
 let deep=gap>=1.55,free=0
 const starts=[]
 for(let j=0;j<bays;j++){
   let start=0,sky=0
   const n=Math.ceil((size-.392)/.35)
   for(let i=0;i<=n;i++){
     const along=(j+.5)*size-w/2+(i/n-.5)*(size-.392)
     const eave=horizon(...at(along,.196),.187)
     const near=horizon(...at(along,.68),.483)
     const back=horizon(...at(along,1.391),.796)
     start=Math.max(start,floor(Math.max(eave,near,back)))
     if(start===levels)break
     if(deep&&(start>0||pool(...at(along,.658),.716)))deep=false
     if(horizon(...at(along,3.126),1.259)<base+height-.93)sky++
   }
   if(sky<(n+1)*.41)start=levels
   if(start>0)deep=false
   free+=levels-start
   starts.push(start)
 }
 if(!free||free<bays*levels*.218)return
 // A projecting balcony is only allowed if the whole span is clear,
 // including the joint between two neighbouring window modules.
 if(deep){
   const n=Math.ceil(w/.31)
   for(let i=0;i<=n;i++){
     const x=(i/n-.5)*(w-.387)
     if(horizon(...at(x,.245),.221)>base||horizon(...at(x,1.387),1.115)>base){deep=false;break}
   }
 }
 return {starts,deep,free}
}

// Match a stepped terrace by the street offset of each house. On a
// sawtooth frontage the next window can be several metres behind the
// plane of this wall. Its distance from the kerb stays almost constant.
function alignment(q,roads){
 const {x,z,sign,dx,dz}=q
 let best,nearest=23
 for(const road of roads(x,z)||[]){
   if(!road.name||road.name==='Benicàssim')continue
   const p=segment(x,z,road.a,road.b)
   if(p.d>=nearest)continue
   const u=(road.b[0]-road.a[0])/road.l,v=(road.b[1]-road.a[1])/road.l
   const cross=(p.x-x)*-v+(p.z-z)*u
   if(Math.abs(cross)<p.d*.978)continue
   const face=Math.sign(cross)
   best={name:road.name,ux:-face*v,uz:face*u,offset:p.d-.5*road.w}
   nearest=p.d
 }
 if(best&&(-dz*best.ux+dx*best.uz)*sign>.53)return best
}

function similar(q,t){
 return t.id!==q.id&&q.levels===t.levels&&Math.abs(q.height-t.height)<.3&&
   (q.dx*t.dx+q.dz*t.dz)*q.sign*t.sign>.985&&ratio(t.w,q.w)>.84
}

function neighbours(q,t){
 if(q.series!=null&&q.series===t.series)return true
 const a=q.line,b=t.line
 if(!a||!b||a.name!==b.name||a.ux*b.ux+a.uz*b.uz<.985||Math.abs(a.offset-b.offset)>1.24)return false
 const w=.5*(t.w+q.w),dx=t.x-q.x,dz=t.z-q.z
 const along=Math.abs(dx*a.uz-dz*a.ux)
 return along>w*.66&&along<Math.min(24,w*2.08+1.36)&&Math.abs(dx*a.ux+dz*a.uz)<2
}

export function batches(candidates,plans,{refs,roads}){
 const pairs=new Map(),index=localIndex()
 for(const series of plans.pairs)for(const [id]of series)pairs.set(id,series[0][0])
 for(const q of candidates){
   q.series=pairs.get(q.id)
   q.line=alignment(q,roads)
   index.register([[q.x,q.z]],q,25)
 }
 const order=(a,b)=>a.id-b.id||a.i-b.i
 const left=new Set(candidates.slice().sort(order)),groups=[]
 for(const first of left){
   left.delete(first)
   const group=[first],list=refs.get(first.levels)
   for(const a of group){
     for(const b of index.at(a.x,a.z).filter(t=>left.has(t)&&similar(a,t)&&neighbours(a,t)).sort(order)){
       if(!group.every(q=>similar(q,b)&&Math.abs(q.base-b.base)<1.32))continue
       if(!closest([...group,b],list))continue
       group.push(b);left.delete(b)
     }
   }
   groups.push(group)
 }
 return groups
}

// Choose one source of trim for each connected run before sorting the
// output by donor. Otherwise a corner can inherit the colour of the rear
// façade simply because its record happens to be read first.
function tieFinishes(rows){
 const groups=new Map(),edges=new Map()
 for(const [,,,,run]of rows)for(const row of run){
   const [id,,,,,key]=row
   if(!edges.has(id))edges.set(id,[])
   edges.get(id).push(row)
   if(key==null)continue
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(row)
 }
 const neighbours=new Map()
 const add=(id,run)=>{
   if(!neighbours.has(id))neighbours.set(id,new Set())
   neighbours.get(id).add(run)
 }
 for(const run of groups.values()){
   if(run.length===1){run[0].length=run[0][4]?5:4;continue}
   for(const [id]of run)add(id,run)
 }
 const seen=new Set()
 for(const [id,contacts]of neighbours){
   if(seen.has(id))continue
   const runs=new Set(contacts),homes=new Set()
   for(const run of runs)for(const [i]of run){
     homes.add(i);seen.add(i)
     for(const link of neighbours.get(i))runs.add(link)
   }
   const best=[...runs].sort((a,b)=>b.length-a.length||a[0][5]-b[0][5])[0]
   const anchor=Math.min(...best.map(t=>t[2]))
   for(const i of homes)for(const t of edges.get(i)){
     if(t.length<5)t.push(0)
     if(t.length<6)t.push(null)
     t.push(anchor)
   }
 }
}

export function records(map,index=surveyLevels(map)){
 const {fronts,known,buildings,refs}=index
 const candidates=[]
 for(let id=0;id<map.buildings.length;id++){
   const b=buildings[id]
   if(b!==index.source.buildings[id]||known.has(b)||fronts.has(b)||fronts.painters.has(b)||fronts.verandas.has(b)||fronts.covers.has(b)||fixed(b))continue
   candidates.push(...sideCandidates(b,id,index))
 }
 const near=new Map()
 for(const group of batches(candidates,plans,index)){
   const ref=closest(group,refs.get(group[0].levels))
   const joint=group.length>1?edgeMark(buildings[group[0].id],group[0].i):null
   for(const q of group){
     if(Math.abs(q.height-ref.height)>.59)continue
     const visible=apertures(q,ref.bays,index)
     if(!visible)continue
     if(!near.has(q.id))near.set(q.id,[])
     const score=(visible.free+.39*ref.bays)*q.w/ref.bays+(visible.deep?1.69:0)
     near.get(q.id).push({q,ref,...visible,score,joint})
   }
 }
 const list=new Map()
 for(const [id,walls] of near){
   const best=[]
   for(const {q,ref,starts,deep,joint}of walls.sort((a,b)=>b.score-a.score||a.q.i-b.q.i)){
     if(best.some(t=>q.dx*t.dx+q.dz*t.dz>.94))continue
     if(!list.has(ref))list.set(ref,[])
     const row=[id,q.i,edgeMark(buildings[id],q.i),q.sign*(deep?91:19)]
     if(starts.some(Boolean)||joint!=null)row.push(starts.some(Boolean)?starts:0)
     if(joint!=null)row.push(joint)
     list.get(ref).push(row)
     best.push(q)
     if(best.length===2)break
   }
 }
 const rows=[...list].map(([ref,run])=>[ref.bi,ref.edge,edgeMark(buildings[ref.bi],ref.edge),ref.bays,run])
 tieFinishes(rows)
 return {signature:planSignature(map.buildings),rows}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const {signature,rows}=records(city)
 writeFileSync('data/rellanos.json','{"signature":"'+signature+'","rows":[\n'+rows.map(t=>'  '+JSON.stringify(t)).join(',\n')+'\n]}\n')
 const faces=rows.flatMap(r=>r[4])
 const ids=new Set(faces.map(t=>t[0]))
 console.log(rows.length+' referencias · '+ids.size+' volúmenes · '+faces.length+' paredes · '+faces.filter(t=>t[4]).length+' escalonadas')
}
