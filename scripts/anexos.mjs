// Match narrow porches and stepped bays with the dwelling sharing
// their boundary. No centroid guesses across a path or a garden.
import {dist,segment} from '../src/geo.js'
import {edgeMark} from '../src/rowHomes.js'
import {roofFrame} from '../src/roofPlan.js'

const edgeKey=(p,q)=>p.join(',')+'/'+q.join(',')
function boundary(b,visit){
 const {p}=b
 for(let j=0;j<p.length;j++)visit(p[j],p[(j+1)%p.length],j)
}
function wing(b){
 if(b.levels>2||b.p.length<3||b.p.length>20)return false
 const {w,d}=roofFrame(b.p)
 const width=Math.max(w,d),depth=Math.min(w,d)
 return width>=2.6&&width<=17.6&&depth>=.52&&depth<=(b.levels===2?2.45:4.83)&&w*d<=54
}
function match(b,edges,buildings){
 const lengths=new Map()
 boundary(b,(a,c)=>{
   const other=edges.get(edgeKey(c,a))
   if(other==null||b.levels>buildings[other].levels)return
   lengths.set(other,(lengths.get(other)||0)+dist(a,c))
 })
 const ranked=[...lengths].sort((a,b)=>b[1]-a[1])
 if(!ranked.length||ranked[0][1]<2.39||ranked[1]?.[1]>ranked[0][1]*.72)return
 return ranked[0][0]
}

// Keep the exposed lower edges only. An attached low garage may block
// the whole downstairs elevation, but not the taller return above it.
function exposed(b,{solid,upper,street,height,pool}){
 let area=0
 boundary(b,([x,z],[u,v])=>area+=x*v-u*z)
 const side=area>0?-1:1,base=height(...b.p[0]),walls=[]
 boundary(b,(a,c,j)=>{
   const w=dist(a,c)
   if(w<2.6||Math.max(Math.abs(height(...a)-base),Math.abs(height(...c)-base))>.44)return
   const bays=Math.max(1,Math.round(w/3.18))
   const x=(a[0]+c[0])/2,z=(a[1]+c[1])/2,dx=side*(c[0]-a[0])/w,dz=side*(c[1]-a[1])/w
   const nearby=street(x,z)||[],n=Math.ceil((w-.62)/.328)
   let deep=true,blocked=0
   for(let k=0;k<=n;k++){
     const along=(k/n-.5)*(w-.62)
     const u=x+dx*along,v=z+dz*along
     const hits=(hit,d,r)=>hit(u-dz*d,v+dx*d,r)
     if(!hits(solid,-.107,.018))return
     const shared=hits(solid,.133,.119)||hits(solid,.419,.19)
     if(shared){
       if(b.levels<2||hits(upper,.133,.119)||hits(upper,.419,.19))return
       blocked|=1<<Math.min(bays-1,Math.floor((along/w+.5)*bays))
     }
     if(shared||hits(solid,.944,.648)||hits(pool,.548,.668))deep=false
     for(const q of nearby){
       const gap=segment(u,v,q.a,q.b).d-q.w*.5
       if(gap<.46)return
       if(gap<1.38)deep=false
     }
   }
   walls.push([j,edgeMark(b,j),side*(deep?87:17),bays,blocked])
 })
 return walls
}

export function annexes(candidates,plans,context){
 const {buildings}=context,parents=new Set(),pending=new Set(candidates)
 for(const [,,,,row] of plans.sides)for(const [i] of row)parents.add(i)
 for(const row of plans.pairs)for(const [i] of row)parents.add(i)
 for(const [,,,,row,site] of plans.rows)for(const [i] of row){
   if(!site&&pending.has(i)&&buildings[i].levels>=2&&buildings[i].levels<=3)parents.add(i)
   pending.delete(i)
 }
 for(const i of parents)pending.delete(i)
 for(const i of pending)if(!wing(buildings[i]))pending.delete(i)
 const edges=new Map(),output=[],bridge=new Map()
 function include(i){
   boundary(buildings[i],(a,b)=>edges.set(edgeKey(a,b),i))
 }
 for(const i of parents)if(buildings[i].levels>=2&&buildings[i].levels<=3)include(i)
 // A fully enclosed return can separate the house from a projecting
 // upper window. Allow one such link and record it for validation.
 // Do not continue from one shed or garden wall to the next.
 for(const level of [2,2,1]){
   const next=[]
   for(const i of pending){
     const b=buildings[i]
     if(b.levels!==level)continue
     const root=match(b,edges,buildings)
     if(root==null)continue
     const walls=exposed(b,context)
     pending.delete(i)
     const link=bridge.get(root),owner=link??root
     if(!walls.length){
       if(level===2&&link==null){bridge.set(i,root);next.push(i)}
       continue
     }
     const row=[owner,edgeMark(buildings[owner],0),i,walls]
     if(link!=null)row.push(root,edgeMark(buildings[root],0))
     output.push(row)
     if(level===2)next.push(i)
   }
   for(const i of next)include(i)
 }
 return output
}
