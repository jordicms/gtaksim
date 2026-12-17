import {dist,move,diff,yaw as angle,clamp,segment} from './geo.js'

// Use the turning circle at the end of Ferrandis Salvador. The centre
// line of the mapped octagon is too tight for the van. Bias the arc
// towards the approach to clear the handrail with the whole van.
// Its minimum radius is 1/.201 m. This is the centre of the driving
// arc, offset from the geometric island in corte.js.
const island=[-69.43,152.88],fork=[-75.3,161.5],radius=4.98
const bearing=angle(island,fork),tangent=Math.acos(radius/dist(island,fork))
const returning=move(fork,angle(fork,[-80.1,169.35]),0,1.51)
const entry=bearing-tangent
const exit=angle(island,returning)+Math.acos(radius/dist(island,returning))
const span=2*Math.PI+entry-exit
const circle=Array.from({length:35},(_,i)=>move(island,entry-span*i/34,radius))

export function farcha(points){
 const end=points.findIndex((p,i)=>i>1&&p[0]===fork[0]&&p[1]===fork[1]&&
   points[i-1][0]===-72.3&&points[i-1][1]===153.5)
 if(end<0)return points
 let k=end-1
 while(k>1&&dist(points[k-1],island)<6)k--
 if(k>1&&points[k][0]!==-70.2)return points
 // Past the tangent, drop the part of the arc already behind the car.
 let start=0
 if(k===1){
   const swept=entry-angle(island,points[0])
   const remaining=(swept+2*Math.PI)%(2*Math.PI)
   if(remaining<=span+.35)start=Math.floor(remaining*34/span)+1
 }
 return [...points.slice(0,k),...circle.slice(start),returning,...points.slice(end+1)]
}

// Double-parked cars occupy the right side of the school approaches.
// Ease left only on their own one-way street, never across an oncoming lane.
export function schoolLine(q,schools,road){
 for(const {p,yaw:a,e} of schools){
   if(!e.r.one||road&&road!==e.r)continue
   const x=q[0]-p[0],z=q[1]-p[1]
   if(Math.abs(x)>39||Math.abs(z)>39)continue
   const d=x*Math.cos(a)+z*Math.sin(a)
   const k=clamp((39-dist(p,q))/13,0,1)
   if(!k||Math.abs(d)>=1.17)continue
   return move(q,a,0,(-1.04-d)*k)
 }
 return q
}
export function schoolRoute(points,schools,car,clear){
 return points.map((q,i)=>{
   const p=i?schoolLine(q,schools):q
   return p!==q&&clear(p,car.size[1]+.16)?p:q
 })
}

// Some junctions have a 3–5 m link along an otherwise straight approach.
// Reserve enough space for the arc on both sides of sharp turns.
function approaches(path,wanted,clear,r){
 for(let i=1;i<path.length-1;i++){
   const p=path[i],a=angle(path[i-1],p),b=angle(p,path[i+1])
   const turn=Math.abs(diff(a,b))
   if(turn<1.75||turn>2.32)continue
   const need=wanted*Math.tan(turn/2)/.88
   for(const side of [-1,1]){
     while(i+2*side>=0&&i+2*side<path.length&&dist(p,path[i+side])<need){
       const q=path[i+side*2],v=path[i+side]
       if(segment(...v,p,q).d>.38||!visible(p,q,x=>clear(x,r)))break
       path.splice(i+side,1)
       if(side===-1)i--
     }
   }
 }
}

// Smooth the square corners of a street graph without cutting across a
// building or an occupied bay. The line remains a guide, not an autopilot.
export function bends(points,car,clear){
 const path=points.filter((p,i)=>!i||dist(p,points[i-1])>.05)
 if(path.length<3)return points
 const out=[path[0]],wanted=1/car.lock+.32
 approaches(path,wanted,clear,car.size[1]+.16)
 // A short link may belong to two bends. Allocate the tangent lengths
 // together so the second arc cannot start behind the end of the first.
 const turns=path.map((p,i)=>{
   if(!i||i===path.length-1)return null
   const u=path[i-1],q=path[i+1],a=angle(u,p),delta=angle(p,q)-a
   const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
   const offset=wanted*Math.tan(Math.abs(turn)/2)
   if(Math.abs(turn)<.37||offset>Math.min(dist(u,p),dist(p,q))*(Math.abs(turn)>1.75?.88:.68))return null
   return {a,turn,offset}
 })
 for(let i=1;i<path.length-1;i++){
   const p=path[i]
   if(!turns[i]){out.push(p);continue}
   const {a,turn,offset}=turns[i]
   const share=j=>turns[j]?dist(p,path[j])*.97/(offset+turns[j].offset):1
   const scale=Math.min(1,share(i-1),share(i+1))
   const side=Math.sign(turn),radius=wanted*scale
   const margin=car.size[1]+.37
   function arcAt(r){
     const c=move(p,a,-offset*r/wanted,r*side)
     const n=Math.ceil(Math.abs(turn)*r/.58)
     return Array.from({length:n+1},(_,j)=>move(c,a+j/n*turn,0,-r*side))
   }
   let arc=arcAt(radius)
   // At a tight corner a comfortable radius cuts too close to the
   // inside kerb. Try full lock before giving up on rounding the turn.
   if(!arc.every(q=>clear(q,margin))){
     const narrow=arcAt(Math.min(radius,1/car.lock))
     if(narrow.every(q=>clear(q,car.size[1]+.26)))arc=narrow
     else if(!arc.every(q=>clear(q,car.size[1]+.16))){out.push(p);continue}
   }
   out.push(...arc)
 }
 out.push(path.at(-1))
 return out
}

export function visible(a,b,clear){
 const n=Math.ceil(dist(a,b)/.19)
 for(let i=1;i<=n;i++){
   const p=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]
   if(!clear(p))return false
 }
 return true
}

// Short pedestrian legs only. Terminate within reach of a counter, frame,
// door or parked car. A car-sized road snap misses obstacles on the plaza.
export function walkingRoute(from,to,clear,reach=.44){
 const gap=dist(from,to)
 if(gap<=reach)return [from]
 const end=move(to,angle(to,from),reach*.89)
 if(visible(from,end,clear))return [from,end]
 const stride=.425,open=[],best=new Map()
 function push(x,z,parent,cost){
   const key=257*z+x
   if((best.get(key)??Infinity)<=cost)return
   const p=[from[0]+x*stride,from[1]+z*stride]
   if(parent&&!visible(parent.p,p,clear))return
   best.set(key,cost)
   const d=dist(p,to),score=cost+d
   const node={key,x,z,p,d,score,cost,parent}
   let i=open.length
   while(i>0&&open[i-1].score<score)i--
   open.splice(i,0,node)
 }
 push(0,0,null,0)
 let closest
 for(let visits=0;open.length&&visits<1250;visits++){
   const current=open.pop()
   if(best.get(current.key)<current.cost)continue
   if(!closest||closest.d>current.d)closest=current
   if(current.d<=reach)break
   for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)if(x||z)
     push(current.x+x,current.z+z,current,current.cost+stride*Math.hypot(x,z))
 }
 const path=[]
 for(let node=closest;node;node=node.parent)path.unshift(node.p)
 const result=[from]
 for(let i=0;i<path.length-1;){
   let j=path.length-1
   while(j>i+1&&!visible(path[i],path[j],clear))j--
   result.push(path[j]);i=j
 }
 return result
}
