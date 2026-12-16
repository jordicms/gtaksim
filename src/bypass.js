import {body} from './contact.js'

const heading=(p,q)=>Math.atan2(q[0]-p[0],p[1]-q[1])
const along=(frame,p)=>(p[0]-frame.p[0])*frame.x+(p[1]-frame.p[1])*frame.z
const across=(frame,p)=>(p[1]-frame.p[1])*frame.x-(p[0]-frame.p[0])*frame.z
const point=(frame,d,y)=>[frame.p[0]+frame.x*d-frame.z*y,frame.p[1]+frame.z*d+frame.x*y]
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
function laneChange(path,d){
 const out=smooth((d-path.start)/path.run)
 const back=smooth((d-path.back)/path.run)
 return path.shift*(out-back)
}

// Only pass on straight links wide enough for both vehicles. Stop the
// projection at junctions, blind bends, dead ends and changes in width.
function corridor(v,path){
 let from=v.from,node=v.to
 for(let i=0;i<32;i++){
   const d=along(path,node.p)
   if(Math.abs(across(path,node.p)+v.offset)>.27)return false
   if(d>path.end+4.5)return true
   if(node.junction)return false
   const next=node.links.find(l=>l.next!==from)
   if(!next||next.e.r.w<v.e.r.w-.2||Math.cos(heading(node.p,next.next.p)-path.a)<.994)return false
   from=node;node=next.next
 }
 return false
}

function clearRoute(path,v,s){
 const [length,width]=body(v),edge=v.e.r.w/2
 for(let d=Math.max(0,path.start);d<path.end+1;d+=.72){
   const y=laneChange(path,d)
   const slope=(laneChange(path,d+.25)-laneChange(path,d-.25))*2
   const r=(length-width)/Math.hypot(1,slope)
   for(const tip of [-r,0,r]){
     const side=y+tip*slope
     if(Math.abs(v.offset+side)+width+.2>edge||!s.safe(point(path,d+tip,side),width+.14))return false
   }
 }
 return true
}

// Reserve room to return before committing. Look further up the opposing
// lane for moving cars than for a stationary obstacle or a pedestrian.
function clearTraffic(path,v,s,walkers){
 const occupied=(p,a,speed)=>{
   const y=across(path,p)
   if(y<Math.min(path.shift,0)-2.4||y>Math.max(path.shift,0)+2.4)return false
   const ahead=along(path,p)
   const closing=Math.max(0,-Math.cos(a-path.a)*speed)
   return ahead> -4.7&&ahead<path.end+6+closing*Math.min(9,path.end/4+1)
 }
 if(!s.bridge?.different(v,s)&&occupied(s.car,s.foot?s.parkAngle:s.angle,s.foot?0:s.speed))return false
 for(const u of s.traffic)if(u!==v&&u!==path.obstacle&&!s.bridge?.different(v,u)&&occupied(u.p,u.a,u.v))return false
 for(const p of walkers)if(occupied(p,0,0))return false
 return true
}

// The regular navigator still chooses all edges. The temporary target
// changes only lateral position and is removed when back in the lane.
export function bypass(v,s,obstacles,walkers=[]){
 v.waitForGap=Infinity;v.blink=0
 if(!v.pass&&(!obstacles.length||v.recover||v.e.r.w<5.55||!v.offset))return
 const a=heading(v.from.p,v.to.p)
 if(v.pass){
   const path=v.pass,d=along(path,v.p)
   if(d<path.end-.2&&d>=-1&&Math.cos(a-path.a)>.97&&Math.abs(across(path,v.p))<5){
     const reach=Math.min(d+1.6,path.end)
     v.blink=d<path.back?Math.sign(path.shift):-Math.sign(path.shift)
     return point(path,reach,laneChange(path,reach))
   }
   v.pass=null
 }
 if(!obstacles.length||Math.cos(v.a-a)<.97)return
 const path={p:v.p,x:Math.sin(a),z:-Math.cos(a),a}
 let distance=Infinity
 const [l,w]=body(v)
 for(const u of obstacles){
   if(u===v||u.slide||s.bridge?.different(v,u))continue
   const d=along(path,u.p)
   if(d<3||d>32||d>=distance)continue
   const y=across(path,u.p),[length,width]=body(u)
   const sine=Math.abs(Math.sin(u.a-a)),cosine=Math.abs(Math.cos(u.a-a))
   const side=length*sine+width*cosine+w+.61
   if(Math.abs(y)>side-.32)continue
   distance=d
   path.obstacle=u
   const left=y-side,right=y+side,allow=v.e.r.w/2-w-.36
   path.shift=Math.abs(v.offset+left)<=allow?left:right
   path.half=length*cosine+width*sine+l
 }
 if(!path.obstacle)return
 path.run=Math.max(7.5,Math.abs(path.shift)*3.18)
 const start=distance-path.half-path.run
 path.start=Math.max(0,start)
 path.back=distance+path.half
 path.end=path.back+path.run
 if(start<-.9||start>6.5||Math.abs(path.shift)>3.6)return
 if(v.nextCheck>s.t){v.waitForGap=Math.max(0,start);return}
 v.nextCheck=s.t+.25
 if(!corridor(v,path)||!clearTraffic(path,v,s,walkers)||!clearRoute(path,v,s)){
   v.waitForGap=Math.max(0,start)
   return
 }
 v.pass=path
 return bypass(v,s,obstacles,walkers)
}
