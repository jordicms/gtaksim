// The survey has a 50 m elevation grid. Sample the centreline first, then
// cut the road bed into that grid instead of tilting the car with the hillside.
const clamp=t=>Math.max(0,Math.min(1,t))
const smooth=t=>t*t*(3-2*t)
const half=3.3,span=5.8
const address=(x,z)=>Math.floor(x/24)*10000+Math.floor(z/24)

function chain(roads){
 const sections=roads.filter(r=>!r.walk&&r.kind==='tertiary'&&r.w===6.6&&
   /Desert de les Palmes/.test(r.name)&&r.p.some(([x])=>x<-2450))
 const byStart=new Map(sections.map(r=>[String(r.p[0]),r]))
 const ends=new Set(sections.map(r=>String(r.p.at(-1))))
 const parts=[]
 // Only replace an uninterrupted chain. Preserve default strips on partial maps.
 let r=sections.find(r=>!ends.has(String(r.p[0])))
 while(r&&parts.length<sections.length){
   parts.push(r)
   r=byStart.get(String(r.p.at(-1)))
 }
 return parts.length===sections.length?parts:[]
}
function sectionsAlong(path,raw){
 const samples=[],dist=[0]
 for(let i=1;i<path.length;i++){
   const [x,z]=path[i],a=path[i-1]
   dist.push(dist.at(-1)+Math.hypot(x-a[0],z-a[1]))
 }
 const count=Math.ceil(dist.at(-1)/3),step=dist.at(-1)/count
 let j=1
 for(let i=0;i<=count;i++){
   const s=i*step
   while(j<path.length-1&&dist[j]<s)j++
   const t=(s-dist[j-1])/(dist[j]-dist[j-1]||1),a=path[j-1],b=path[j]
   samples.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
 }
 const points=samples.map(([x,z],i)=>{
   const a=samples[i-1]||[x,z],b=samples[i+1]||[x,z]
   if(i&&i<count){
     x=(a[0]+6*x+b[0])/8;z=(a[1]+6*z+b[1])/8
   }
   const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
   return {x,z,nx:-dz/l,nz:dx/l,s:i*step,y:raw(x,z)}
 })
 // Triangular filter with reflected slopes, keeping endpoints fixed.
 function blur(radius){
   const h=points.map(p=>p.y)
   const sample=i=>i<0?2*h[0]-h[-i]:i>count?2*h[count]-h[2*count-i]:h[i]
   for(let i=1;i<count;i++){
     let sum=h[i]*radius
     for(let k=1;k<radius;k++)sum+=(sample(i-k)+sample(i+k))*(radius-k)
     points[i].y=sum/(radius*radius)
   }
 }
 blur(Math.min(count,16))
 // Project steep stretches onto a bounded gradient while keeping mean height.
 for(let pass=0;pass<2;pass++){
   const low=points.map(p=>p.y),high=low.slice(),limit=.12*step
   for(const dir of [1,-1])for(let i=dir===1?1:count-1;i>=0&&i<=count;i+=dir){
     low[i]=Math.min(low[i],low[i-dir]+limit)
     high[i]=Math.max(high[i],high[i-dir]-limit)
   }
   for(let i=0;i<=count;i++)points[i].y=(low[i]+high[i])*.5
   blur(Math.min(count,5))
 }
 return points
}
export function sidePoint(a,d){
 const verge=clamp((Math.abs(d)-half)/(span-half))
 return [a.x+a.nx*d,a.y-.54*verge,a.z+a.nz*d]
}

// Use the very triangles submitted to WebGL as the wheel contact surface.
function triangle(a,b,c){
 const x=b[0]-a[0],z=b[2]-a[2],u=c[0]-a[0],v=c[2]-a[2],det=x*v-z*u
 return (X,Z)=>{
   const dx=X-a[0],dz=Z-a[2]
   const f=(dx*v-dz*u)/det,g=(dz*x-dx*z)/det
   if(f>=-1e-7&&g>=-1e-7&&f+g<=1.0000001)return a[1]+f*(b[1]-a[1])+g*(c[1]-a[1])
 }
}
export function desertProfile(roads,raw){
 const route=chain(roads)
 if(!route.length)return raw
 const path=[route[0].p[0],...route.flatMap(r=>r.p.slice(1))]
 const points=sectionsAlong(path,raw),index=new Map()
 const offsets=[-span,-half,half,span]
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],dx=b.x-a.x,dz=b.z-a.z
   const left=sidePoint(a,-half),right=sidePoint(b,half)
   const q={a,b,dx,dz,inv:1/(dx*dx+dz*dz),first:triangle(left,sidePoint(b,-half),right),second:triangle(left,right,sidePoint(a,half))}
   for(let x=Math.floor((Math.min(a.x,b.x)-22)/24);x<=Math.floor((Math.max(a.x,b.x)+22)/24);x++)
   for(let z=Math.floor((Math.min(a.z,b.z)-22)/24);z<=Math.floor((Math.max(a.z,b.z)+22)/24);z++){
     const k=x*10000+z
     if(!index.has(k))index.set(k,[])
     index.get(k).push(q)
   }
 }
 function nearest(x,z){
   const group=index.get(address(x,z))
   if(!group)return
   let best=22*22,edge,t
   for(const q of group){
     const u=x-q.a.x,v=z-q.a.z,f=clamp((u*q.dx+v*q.dz)*q.inv)
     const d=(u-q.dx*f)**2+(v-q.dz*f)**2
     if(d<best){best=d;edge=q;t=f}
   }
   if(edge)return {d:Math.sqrt(best),edge,t,group}
 }
 function height(x,z){
   if(x>-2400)return raw(x,z)
   const hit=nearest(x,z)
   if(!hit)return raw(x,z)
   const {edge:q,d,t,group}=hit
   if(d<3.6){
     const y=q.first(x,z)??q.second(x,z)
     if(y!==undefined)return y
     for(const r of group){
       const h=r.first(x,z)??r.second(x,z)
       if(h!==undefined)return h
     }
   }
   const bed=q.a.y+t*(q.b.y-q.a.y)-.055*clamp((d-half)/1.4)
   const f=smooth(clamp((d-5.3)/16.7))
   return bed+(raw(x,z)-bed)*f
 }
 const selected=new Set(route)
 // Skip delineators at side roads, paths and driveways.
 const crossings=roads.filter(r=>!selected.has(r)&&r.p.some(([x])=>x<-2400)).flatMap(r=>r.p.slice(1).map(([x,z],i)=>{
   const [u,v]=r.p[i],dx=x-u,dz=z-v
   return {u,v,dx,dz,inv:1/(dx*dx+dz*dz||1),margin:(7+r.w*.5)**2}
 }))
 const clear=({x,z})=>!crossings.some(q=>{
   const dx=x-q.u,dz=z-q.v,f=clamp((dx*q.dx+dz*q.dz)*q.inv)
   return (dx-q.dx*f)**2+(dz-q.dz*f)**2<q.margin
 })
 height.desert={points,offsets,clear,route:selected,distance:(x,z)=>x>-2400?Infinity:nearest(x,z)?.d??Infinity}
 return height
}
