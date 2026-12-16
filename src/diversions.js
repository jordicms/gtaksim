import {dist} from './geo.js'
import {body} from './contact.js'
import {fleet} from './vehicles.js'

// Include the widest playable body, with room for steering correction.
const halfLane=Math.max(...fleet.map(v=>v.size[1]))+.17

// A disabled vehicle closes an interval of a directed lane. Treat a whole
// road as closed and an ordinary breakdown would block the opposite lane,
// the safe approach to a nearer destination and the road beyond the wreck.
function footprint(v,e,offset,add){
 const [x,z]=e.from.p,dx=(e.to.p[0]-x)/e.l,dz=(e.to.p[1]-z)/e.l
 const a=(v.p[0]-x)*dx+(v.p[1]-z)*dz
 const b=(v.p[1]-z)*dx-(v.p[0]-x)*dz
 const [l,w]=body(v),sin=Math.sin(v.a),cos=Math.cos(v.a)
 const parallel=Math.abs(sin*dx-cos*dz),across=Math.abs(sin*dz+cos*dx)
 const length=l*parallel+w*across+.32
 if(a+length<=0||a-length>=e.l)return
 const radius=w*parallel+l*across+halfLane
 for(const sign of e.r.one?[1]:[1,-1]){
   if(Math.abs(b-sign*offset)>radius)continue
   add({e,sign,lo:Math.max(0,(a-length)/e.l),hi:Math.min(1,(a+length)/e.l),v})
 }
}

// Search only when an ordinary driver would have entered a blocked
// street. Rejoin it at the next junction, without an immediate U-turn.
function reconnect(start,goal,avoid,allowed){
 const cost=new Map([[start,0]]),via=new Map(),open=[{node:start,d:0,f:0}]
 for(let count=0;open.length&&count<600;count++){
   const {node,d}=open.pop()
   if(cost.get(node)!==d)continue
   if(node===goal){
     const result=[]
     for(let n=goal;n!==start;){
       const {from,link}=via.get(n)
       result.unshift(link);n=from
     }
     return result
   }
   for(const link of node.links){
     const {next,e}=link
     const g=d+e.l*(e.r.w<5?1.3:1)
     if(!next.main||next===avoid||g>=Math.min(750,cost.get(next)??Infinity)||!allowed(node,link))continue
     const f=g+dist(next.p,goal.p)
     let i=open.length
     while(i>0&&open[i-1].f<f)i--
     open.splice(i,0,{node:next,d:g,f})
     cost.set(next,g);via.set(next,{from:node,link})
   }
 }
}

export function diversions(s,lane){
 let revision=0,previous=new Map(),next=0
 const cuts=new Map(),seen=new Map(),displaced=new Set()
 const state={refresh,clear,blocked,choice,signal,direct,displaced,detour:null,
    get active(){return cuts.size>0},get revision(){return revision}}
 function clear(){
   revision++;next=0;previous.clear();cuts.clear();seen.clear();displaced.clear();state.detour=null
 }
 function refresh(force=false){
   if(!force&&s.t<next)return
   next=s.t+.32
   const obstacles=new Map()
   const check=v=>{
     if(!v.trial&&!v.slide&&v.damage>=1)obstacles.set(v,[v.p[0],v.p[1],v.a])
   }
   for(const v of s.traffic)check(v)
   for(const v of s.incidents.away.keys())check(v)
   for(const v of s.parked)if(v.damage>0&&!v.slide)obstacles.set(v,[v.p[0],v.p[1],v.a])
   if(previous.size===obstacles.size&&[...obstacles].every(([v,p])=>
     p.every((value,i)=>value===previous.get(v)?.[i])))return
   clear();next=s.t+.32;previous=obstacles
   for(const v of obstacles.keys())for(const e of s.net.nearby(v.p,1)){
     if(s.bridge&&!s.bridge.matches(v,e.r))continue
     footprint(v,e,lane(e),entry=>{
       if(v.parked)displaced.add(v)
       if(!cuts.has(e))cuts.set(e,[])
       cuts.get(e).push(entry)
     })
   }
 }
 function blocked(e,from,to){
   if(from===to)return
   const rows=cuts.get(e)
   if(!rows)return
   const forward=from<to
   let closest
   for(const row of rows){
     if(forward!==(row.sign>0)||Math.min(from,to)>=row.hi||Math.max(from,to)<=row.lo)continue
     if(!closest||(forward?row.lo<closest.lo:row.hi>closest.hi))closest=row
   }
   return closest?.v
 }
 const allowed=(node,{e})=>node===e.from?!blocked(e,0,1):!blocked(e,1,0)
 // Follow a street past the road graph's intermediate samples. Stop at
 // the first actual choice. The result is shared across approaching cars.
 function obstruction(node,link){
   if(seen.has(link))return seen.get(link)
   const first=link
   let closed=false
   for(let d=0;link&&d<325;){
     if(!allowed(node,link))closed=true
     const {next,e}=link
     d+=e.l
     if(next.junction||next.links.length===0){
       seen.set(first,closed?next:null)
       return seen.get(first)
     }
     link=next.links.find(l=>l.next!==node)
     node=next
   }
   seen.set(first,null)
 }
 function direct(v,destination){
   v.destination=destination
   const links=reconnect(v.to,destination,v.from,allowed)
   if(links?.length)v.diversion={revision,links}
   else v.diversion=v.destination=null
 }
 function signal(v){
   if(v.destination&&v.diversion?.revision!==revision)direct(v,v.destination)
   if(v.blink||!v.diversion||v.diversion.revision!==revision)return
   let from=v.from,to=v.to,d=dist(v.p,to.p)
   for(const {next,e} of v.diversion.links){
     if(d>14)break
     const a=Math.atan2(to.p[0]-from.p[0],from.p[1]-to.p[1])
     const b=Math.atan2(next.p[0]-to.p[0],to.p[1]-next.p[1])
     const turn=Math.sin(b-a)
     if(Math.abs(turn)>.43){v.blink=Math.sign(turn);break}
     from=to;to=next;d+=e.l
   }
 }
 function choice(v,choices,rng,fallback){
   if(v.to===v.destination)v.destination=null
   else if(v.destination&&(v.diversion?.revision!==revision||!choices.includes(v.diversion?.links[0])))direct(v,v.destination)
   const plan=v.diversion
   if(plan?.revision===revision&&choices.includes(plan.links[0])){
     const link=plan.links.shift()
     if(!plan.links.length)v.diversion=null
     return link
   }
   v.diversion=null
   if(!cuts.size||choices.length<2)return fallback(choices,rng)
   const sample=rng(),wish=choices[Math.floor(sample*choices.length)]
   const end=obstruction(v.to,wish)
   if(end&&end!==v.to){
     const path=reconnect(v.to,end,v.from,allowed)
     if(path?.length){
       v.diversions=(v.diversions||0)+1
       const first=path.shift()
       if(path.length)v.diversion={revision,links:path}
       return first
     }
   }
   const open=choices.filter(l=>!obstruction(v.to,l))
   return fallback(open.length?open:choices,()=>sample)
 }
 return state
}
