// A car route ends on the main road network. Find a pedestrian continuation
// to the actual viewpoint, with room for a pedestrian beside obstacles.
// Build once so changing a destination never runs a grid search on the phone.
import {lotPlan} from '../src/parcelasA/parcelas.js'
import {dist,move,inside,buildingIndex,lineX,rect} from '../src/geo.js'
import {torreWalks} from '../src/parcelasA/pasosTorre.js'
import {pharmacyWalk} from '../src/parcelasA/farmacia.js'
import {clubWalk} from '../src/playingFields.js'
import {body} from '../src/contact.js'
import {stalls,tables} from '../src/shopStands.js'

function parking(v){
 const [l,w]=body(v)
 return {p:[[-l,-w],[-l,w],[l,w],[l,-w]].map(([x,y])=>move(v.p,v.a,x,y))}
}
function direct(hit,a,b){
 const n=Math.max(1,Math.ceil(dist(a,b)/.32))
 for(let i=1;i<=n;i++){
   const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n
   if(hit(x,z))return false
 }
 return true
}

// Short detours round gardens and forecourts. Use Euclidean distance
// to the door for the priority and stop as soon as the last bend is clear.
function detour(hit,a,b,step){
 const length=dist(a,b)
 const max=length+Math.min(130,Math.max(48,length*.94))
 const frontier=[],best=new Map()
 const add=(i,j,cost,prev)=>{
   const key=i+65536*j
   if(best.has(key)&&best.get(key).cost<=cost+1e-6)return
   const p=[+(a[0]+step*i).toFixed(2),+(a[1]+step*j).toFixed(2)]
   const remain=dist(p,b),priority=cost+remain
   if(priority>max||prev&&!direct(hit,prev.p,p))return
   const node={key,i,j,cost,p,prev,priority,remain}
   best.set(key,node)
   let lo=0,hi=frontier.length
   while(lo<hi){
     const m=(lo+hi)>>1
     if(frontier[m].priority>priority)lo=m+1
     else hi=m
   }
   frontier.splice(lo,0,node)
 }
 add(0,0,0)
 while(frontier.length){
   const u=frontier.pop()
   if(best.get(u.key)!==u)continue
   if((u.remain<6||u.remain<length&&u.cost%5<1)&&direct(hit,u.p,b)){
     const bends=[]
     let p=b
     for(let q=u;q?.prev;q=q.prev){
       if(!direct(hit,q.prev.p,p)){p=q.p;bends.push(p)}
     }
     return bends.reverse()
   }
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
     if(i||j)add(u.i+i,u.j+j,u.cost+step*Math.hypot(i,j),u)
   }
 }
}

// The street behind the stadium is nearer to the gym in a straight line.
// Enter by the actual gate on Frares and follow the aisles between courts.
const passages={
 ...torreWalks,
 'gorilla-box-benicassim':clubWalk,
 'farmacia-saura':pharmacyWalk
}

export function connections(map,rows,net){
 const {obstacles,parked}=map.street
 // Los cierres medidos de las fincas también cortan el paso en el juego.
 const solid=buildingIndex([...obstacles.filter(o=>!o.parked),...lotPlan(map).obstacles,...parked.map(parking),...map.buildings,
   ...stalls,...tables(map,rows),...map.pools.map(p=>({p})),{p:rect(.2,8,12.5,13)}])
 const hit=(x,z)=>!inside([x,z],1)||x>=lineX(map.shore,z)-1||solid(x,z,.389)
 const missing=[]
 for(const row of rows){
   const a=net.snap(row.walk,true,true).p,b=row.walk
   const path=passages[row.id]
   if(path){
     const [entry,...bends]=path
     const leg=[net.snap(entry,true,true).p,...bends,b]
     if(leg.slice(1).some((q,i)=>!direct(hit,leg[i],q)))missing.push(row.id)
     else Object.assign(row,{entry,bends})
     continue
   }
   if(direct(hit,a,b))continue
   // A road behind a hotel can be closer than its public frontage.
   // Try the second parking approach before committing to a long walk.
   const other=net.snap(row.point,true,true).p
   let length=Infinity
   for(const start of [a,other]){
     if(dist(start,b)>=length)continue
     const bends=direct(hit,start,b)?[]:detour(hit,start,b,.85)??detour(hit,start,b,.4)
     if(!bends)continue
     const leg=[start,...bends,b]
     const walk=leg.slice(1).reduce((n,p,i)=>n+dist(leg[i],p),0)
     if(walk>=length)continue
     length=walk
     if(start===other)row.entry=start.map(v=>+v.toFixed(2))
     if(bends.length)row.bends=bends
     else delete row.bends
   }
   if(!Number.isFinite(length))missing.push(row.id)
 }
 return missing
}
