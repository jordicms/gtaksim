import {dist} from './geo.js'

const angle=(a,b)=>Math.atan2(b[0]-a[0],a[1]-b[1])
const move=(p,a,d,r=0)=>[p[0]+Math.sin(a)*d+Math.cos(a)*r,p[1]-Math.cos(a)*d+Math.sin(a)*r]

// Smooth the square corners of a street graph without cutting across a
// building or an occupied bay. The line remains a guide, not an autopilot.
export function bends(points,car,clear){
 const path=points.filter((p,i)=>!i||dist(p,points[i-1])>.05)
 if(path.length<3)return points
 const out=[path[0]]
 for(let i=1;i<path.length-1;i++){
   const u=path[i-1],p=path[i],q=path[i+1]
   const a=angle(u,p),delta=angle(p,q)-a
   const turn=Math.atan2(Math.sin(delta),Math.cos(delta))
   const radius=1/car.lock+.32,offset=radius*Math.tan(Math.abs(turn)/2)
   if(Math.abs(turn)<.37||offset>Math.min(dist(u,p),dist(p,q))*.68){
     out.push(p);continue
   }
   const side=Math.sign(turn)
   const c=move(p,a,-offset,radius*side)
   const n=Math.ceil(Math.abs(turn)*radius/.58)
   const arc=Array.from({length:n+1},(_,j)=>move(c,a+j/n*turn,0,-radius*side))
   if(arc.every(p=>clear(p,car.size[1]+.16)))out.push(...arc)
   else out.push(p)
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
