import {dist,segment} from '../src/geo.js'
import {edgeMark} from '../src/rowHomes.js'

const ratio=(a,b)=>Math.min(a,b)/Math.max(a,b)
// The fronts along the pavement are already assigned. Look for an
// exposed, uninterrupted return or a wall facing the communal garden.
// The whole footprint index, including buildings outside this sector,
// must be available before placing a single sill.
function gardenEdges(b,bi,front,{solid,upper,height,street,pool}){
 const {p,levels}=b
 const area=p.reduce((s,[x,z],i)=>{
   const [u,v]=p[(i+1)%p.length]
   return s+x*v-z*u
 },0)
 const side=area>0?-1:1,base=height(...p[0])
 const walls=[]
 for(let i=0;i<p.length;i++){
   if(i===front?.edge)continue
   const a=p[i],end=p[(i+1)%p.length],w=dist(a,end)
   if(w<3.12||w>26.7||Math.abs(height(...a)-base)>.79||Math.abs(height(...end)-base)>.79)continue
   const x=(a[0]+end[0])*.5,z=(a[1]+end[1])*.5
   const dx=(end[0]-a[0])/w,dz=(end[1]-a[1])/w,nx=-dz*side,nz=dx*side
   if(!solid(x-nx*.336,z-nz*.336,.024))continue
   let clear=true,deep=true,loft=false,space=0
   const n=Math.ceil((w-.6)/.61),nearby=street(x,z)||[]
   for(let j=0;j<=n;j++){
     const along=(j/n-.5)*(w-.6),u=x+dx*along,v=z+dz*along
     // A shared wall or a projecting volume at one end rules out the
     // whole edge. A pool permits flush windows, never a new balcony.
     if(upper(u+nx*.256,v+nz*.256,.171)||upper(u+nx*.916,v+nz*.916,.409)){
       clear=false;break
     }
     if(!loft&&(solid(u+nx*.115,v+nz*.115,.104)||solid(u+nx*.256,v+nz*.256,.171)||solid(u+nx*.916,v+nz*.916,.409)))loft=true
     if(loft||solid(u+nx*1.665,v+nz*1.665,.779)||pool(u+nx*.502,v+nz*.502,.67))deep=false
     if(!upper(u+nx*2.88,v+nz*2.88,1.128))space++
     for(const q of nearby){
       const gap=segment(u,v,q.a,q.b).d-q.w*.5
       if(gap<.46){clear=false;break}
       if(gap<1.49)deep=false
     }
     if(!clear)break
   }
   if(!clear||space<(n+1)*.52)continue
   const back=front?-(front.nx*nx+front.nz*nz):0
   const score=(loft?-.512:0)+w*(.586+.33*space/(n+1))+(deep?.735:0)+Math.max(back,0)*2.71
   walls.push({bi,edge:i,w,x,z,side,nx,nz,dx,dz,levels,height:b.h,deep,loft,score})
 }
 return walls.sort((a,b)=>b.score-a.score||a.edge-b.edge)
}

// Match the width of the actual wall, not the length of the parcel.
// Several copies of a plan share one donor when the same face is
// exposed. The other side may face a party wall and have no openings.
function gardenSeries(candidates,families,refs,buildings,closest,solid){
 const batches=new Map()
 for(const [bi,walls] of candidates){
   const family=families.get(bi)??bi
   if(!batches.has(family))batches.set(family,[])
   const classes=batches.get(family)
   let primary,n=0
   for(const q of walls){
     if(primary&&q.nx*primary.nx+q.nz*primary.nz>.92)continue
     const refsHere=refs.get(q.levels)
     if(!refsHere)continue
     if(!closest([q],refsHere))continue
     // Prefer to continue the same axes and pitch down a row.
     const existing=classes.find(row=>row.every(m=>Math.abs(m.dx*q.dx+m.dz*q.dz)>.986&&ratio(m.w,q.w)>.896)&&
       closest([...row,q],refsHere))
     if(existing)existing.push(q)
     else classes.push([q])
     primary??=q
     if(++n===2)break
   }
 }
 const samples=new Map()
 for(const batch of batches.values())for(const row of batch){
   const ref=closest(row,refs.get(row[0].levels))
   if(!samples.has(ref))samples.set(ref,[])
   for(const q of row){
     const result=[q.bi,q.edge,edgeMark(buildings[q.bi],q.edge),q.side*(q.deep?91:19)]
     if(q.loft){
       const mask=blockedBays(q,ref.bays,solid)
       if(mask)result.push(mask)
     }
     samples.get(ref).push(result)
   }
 }
 return [...samples].map(([ref,walls])=>[ref.bi,ref.edge,edgeMark(buildings[ref.bi],ref.edge),ref.bays,walls])
}

// Mask just the downstairs bays hidden behind a one-storey annex.
function blockedBays({x,z,side,dx,dz,nx,nz,w},bays,solid){
 let mask=0
 for(let j=0;j<bays;j++){
   const t=side*((j+.5)/bays-.5)*w
   for(const offset of [-.36,-.18,0,.18,.36]){
     const d=t+offset*w/bays
     const u=x+dx*d,v=z+dz*d
     if(solid(u+nx*.119,v+nz*.119,.106)||solid(u+nx*.416,v+nz*.416,.318)){mask|=1<<j;break}
   }
 }
 return mask
}

export function gardenPlans(candidates,plans,{buildings,refs,street,solid,height,pool,closest,upper}){
 const families=new Map(),streetFace=new Map(),checked=new Set()
 for(const [,,,,run,site] of plans.rows)for(const [bi,edge,,gap] of run){
   if(site)checked.add(bi)
   families.set(bi,run[0][0])
   const p=buildings[bi].p,a=p[edge],b=p[(edge+1)%p.length]
   const dx=b[0]-a[0],dz=b[1]-a[1],side=Math.sign(gap)/Math.hypot(dx,dz)
   streetFace.set(bi,{edge,nx:-dz*side,nz:dx*side})
 }
 for(const group of plans.pairs)for(const [bi] of group)families.set(bi,group[0][0])
 const eligible=new Map()
 const index={solid,upper,height,street,pool}
 for(const i of candidates){
   const b=buildings[i]
   if(checked.has(i)||b.levels<2||b.levels>6||!refs.has(b.levels))continue
   const list=gardenEdges(b,i,streetFace.get(i),index)
   if(list.length)eligible.set(i,list)
 }
 return gardenSeries(eligible,families,refs,buildings,closest,solid)
}
