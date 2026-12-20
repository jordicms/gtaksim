import {dist} from './geo.js'

// Reverse Dijkstra. Compute the normal tree once per destination. A second
// tree is only needed if the route actually intersects a stranded vehicle.
function tree(goal,closures){
 const links=new Map(),cost=new Map(),heap=[],access=[]
 function push(n,d,via){
   if(d>=(cost.get(n)??Infinity))return
   cost.set(n,d);links.set(n,via)
   let i=heap.length
   while(i>0&&heap[(i-1)>>1][1]>d){heap[i]=heap[(i-1)>>1];i=(i-1)>>1}
   heap[i]=[n,d]
 }
 const {e,t}=goal
 if(!closures?.blocked(e,0,t))push(e.from,dist(e.from.p,goal.p),null)
 if(!e.r.one&&!closures?.blocked(e,1,t))push(e.to,dist(e.to.p,goal.p),null)
 for(const {via,forward} of e.gpsEntries??[]){
   if(!closures?.blocked(e,forward?0:1,t))push(via,dist(via.p,goal.p),null)
 }
 // Settle public routes before extending back into access-only streets.
 // A delivery inside the zone can still be reached from its entrances.
 // An origin inside can leave, but cannot create a shortcut for other cars.
 const arrival=new Set(e.r.local?[e.from,e.to]:[])
 let publicRoutes
 while(heap.length||access.length){
   if(!heap.length){
     publicRoutes=new Set(cost.keys())
     for(const [next,d,link] of access)if(!publicRoutes.has(next))push(next,d,link)
     access.length=0
     if(!heap.length)break
   }
   const [n,d]=heap[0],tail=heap.pop()
   if(heap.length){
     let i=0
     while(i*2+1<heap.length){
       let j=i*2+1
       if(j+1<heap.length&&heap[j+1][1]<heap[j][1])j++
       if(heap[j][1]>=tail[1])break
       heap[i]=heap[j];i=j
     }
     heap[i]=tail
   }
   if(d===cost.get(n))for(const link of n.gpsIncoming??n.incoming){
     const {next,e}=link
     const start=next.p===e.from.p?0:1
     if(publicRoutes?.has(next)||closures?.blocked(e,start,1-start))continue
     const distance=d+e.l*(e.r.w<5?1.3:1)
     if(e.r.local&&!publicRoutes){
       if(!arrival.has(n)||n.incoming.some(l=>!l.e.r.local)){
         access.push([next,distance,link])
         continue
       }
       arrival.add(next)
     }
     push(next,distance,link)
   }
 }
 return {links,cost}
}

function trace(p,start,goal,tree,closures,verify=false){
 const path=[p,start.p],{links,cost}=tree,{e,t}=start
 const hit=(e,from,to)=>closures?.blocked(e,from,to)
 // Along a partial edge a wreck behind the player is harmless. Likewise
 // a destination just before the obstruction is still reachable.
 if(e===goal.e&&(!e.r.one||t<=goal.t)){
   const wreck=hit(e,t,goal.t)
   if(!wreck)return {path:[...path,goal.p]}
   if(verify)return {path,wreck}
 }
 const score=n=>{
   if(!verify&&hit(e,t,n===e.from?0:1))return Infinity
   return dist(n.p,start.p)+(cost.get(n)??Infinity)
 }
 let node=!e.r.one&&score(e.from)<score(e.gpsTo??e.to)?e.from:e.gpsTo??e.to
 if(score(node)===Infinity)return
 if(verify){
   const wreck=hit(e,t,node===e.from?0:1)
   if(wreck)return {path,wreck}
 }
 while(node){
   path.push(node.p)
   const link=links.get(node)
   if(!link)break
   const from=node.p===link.e.from.p?0:1
   if(verify){
     const wreck=hit(link.e,from,1-from)
     if(wreck)return {path,wreck}
   }
   node=link.arrive??(from?link.e.from:link.e.to)
 }
 if(verify){
   const wreck=hit(goal.e,node.p===goal.e.from.p?0:1,goal.t)
   if(wreck)return {path,wreck}
 }
 path.push(goal.p)
 return {path}
}

const length=path=>path.reduce((n,p,i)=>i?n+dist(p,path[i-1]):0,0)

export function navigator(snap,goal,closures,shape=p=>p){
 const normal=tree(goal)
 let alternate,revision=-1
 return p=>{
   const start=snap(p,true)
   const watch=closures?.active?closures:null
   const direct=trace(p,start,goal,normal,watch,!!watch)
   if(closures)closures.detour=null
   if(!direct?.wreck)return shape(direct?.path||[p])
   if(revision!==watch.revision){
     alternate=tree(goal,watch)
     revision=watch.revision
   }
   const via=trace(p,start,goal,alternate,watch)
   watch.detour={wreck:direct.wreck,blocked:!via}
   if(via){
     const normalPath=trace(p,start,goal,normal).path
     const changed=via.path.findIndex((q,i)=>i>1&&normalPath[i]!==q)
     if(changed>0){
       const edge=via.path[changed].map((x,i)=>(x+via.path[changed-1][i])/2)
       watch.detour.street=snap(edge,true).e.r.name
     }
     const path=shape(via.path)
     watch.detour.extra=Math.round(length(path)-length(shape(normalPath)))
     return path
   }
   return shape(direct.path)
 }
}
