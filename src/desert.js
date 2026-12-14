// The elevation grid is spaced at 50 m. Work in metres along the mapped
// centreline, then cut that bed into the slope. Banking is a driving model,
// inferred from curvature, not a measurement of the actual crossfall.
const clamp=t=>Math.max(0,Math.min(1,t))
const smooth=t=>t*t*(3-2*t)
const address=(x,z)=>Math.floor(x/24)*10000+Math.floor(z/24)
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

function chain(sections){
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
const branches=[
 ['bartolo',[1289273441,822687933,1564242221,320701193,1564242222,822687932,1564242220,25916343],.19],
 ['refugi',[24279581,693718373],.17],
 ['parreta',[586081138,23997106],.1],
 ['montornes',[24270808],.1],
 ['terrerola',[24270829],.1],
 ['ebre',[24270833],.1],
 ['tajo',[24270898],.1]
]
function sectionsAlong(route,raw,grade,kind,earlier){
 const path=[route[0].p[0]],dist=[0],surfaces=[]
 const half=route[0].w*.5
 const rural=['desert','refugi','bartolo'].includes(kind),span=half+(rural?2.5:1.55)
 for(const road of route)for(const p of road.p.slice(1)){
   const size=length(p,path.at(-1))
   if(size<.01)continue
   path.push(p);dist.push(dist.at(-1)+size);surfaces.push(road.surface)
 }
 const count=Math.ceil(dist.at(-1)/(half<3?2.32:3)),step=dist.at(-1)/count
 const points=[]
 let j=1
 for(let i=0;i<=count;i++){
   const s=i*step
   while(j<path.length-1&&dist[j]<s)j++
   const t=(s-dist[j-1])/(dist[j]-dist[j-1]),a=path[j-1],b=path[j]
   points.push({x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,s,half,span,
     concrete:surfaces[j-1]==='concrete'||kind==='bartolo'&&s>dist.at(-1)-107})
 }
 // Smooth corners without moving the two junctions. Recompute the normals
 // after smoothing so the sections of a tight hairpin do not cross.
 for(let pass=0;pass<(half<3?3:1);pass++){
   const old=points.map(p=>[p.x,p.z])
   for(let i=1;i<count;i++){
     points[i].x=(old[i-1][0]+6*old[i][0]+old[i+1][0])/8
     points[i].z=(old[i-1][1]+6*old[i][1]+old[i+1][1])/8
   }
 }
 for(let i=0;i<=count;i++){
   const p=points[i],a=points[i-1]||p,b=points[i+1]||p
   const dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)
   p.nx=-dz/l;p.nz=dx/l;p.y=raw(p.x,p.z)
 }
 const original=points.map(p=>p.y)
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
 blur(Math.min(count,Math.round((rural?47:15)/step)))
 // Intersect the gradient envelopes from both directions. Keep fixed
 // endpoints feasible even on a steep descent to the main road.
 const arc=[0]
 for(let i=1;i<=count;i++)arc.push(arc[i-1]+Math.min(step,Math.hypot(points[i].x-points[i-1].x,points[i].z-points[i-1].z)))
 const limit=i=>(arc[i]-arc[i-1])*grade
 const joined=p=>earlier.some(r=>r.distance(p.x,p.z)<r.half+2.5)
 let first=0,last=count
 while(first+1<last&&joined(points[first+1]))first++
 while(last-1>first&&joined(points[last-1]))last--
 const start=original[first],end=original[last]
 // Ease into a climb after leaving another carriageway. Distribute the
 // height change over the approach instead of tilting a single triangle.
 const ramp=[0]
 for(let i=1;i<=count;i++){
   const stations=Math.min(first?i-first-.5:8,last<count?last-i+.5:8)
   ramp.push(ramp[i-1]+limit(i)*(.1+.9*smooth(clamp(stations/7))))
 }
 for(let pass=0;pass<2;pass++){
   const low=points.map(p=>p.y),high=low.slice()
   for(const dir of [1,-1])for(let i=dir===1?1:count-1;i>=0&&i<=count;i+=dir){
     const delta=limit(Math.max(i,i-dir))
     low[i]=Math.min(low[i],low[i-dir]+delta)
     high[i]=Math.max(high[i],high[i-dir]-delta)
   }
   for(let i=0;i<=count;i++){
     const y=(low[i]+high[i])*.5
     const left=ramp[i]-ramp[first],right=ramp[last]-ramp[i]
     points[i].y=i<=first||i>=last?original[i]:
       Math.max(start-left,end-right,Math.min(y,start+left,end+right))
   }
   blur(Math.min(count,6))
   // Project again after filtering. The arc of a rounded hairpin is shorter
   // than the source polyline and its outermost segments can be much steeper.
   for(let i=first;i>=0;i--)points[i].y=original[i]
   for(let i=last;i<=count;i++)points[i].y=original[i]
   for(const dir of [1,-1])for(let i=dir===1?first+1:last-1;i>first&&i<last;i+=dir){
     const delta=Math.abs(ramp[i]-ramp[i-dir]),y=points[i-dir].y
     const left=ramp[i]-ramp[first],right=ramp[last]-ramp[i]
     points[i].y=Math.max(start-left,end-right,y-delta,Math.min(y+delta,points[i].y,start+left,end+right))
   }
 }
 return {points,step,half,span,rural}
}

function insert(grid,q,x1,z1,x2,z2,pad){
 for(let x=Math.floor((Math.min(x1,x2)-pad)/24);x<=Math.floor((Math.max(x1,x2)+pad)/24);x++)
 for(let z=Math.floor((Math.min(z1,z2)-pad)/24);z<=Math.floor((Math.max(z1,z2)+pad)/24);z++){
   const k=x*10000+z
   if(!grid.has(k))grid.set(k,[])
   grid.get(k).push(q)
 }
}
function crossingIndex(roads){
 const index=new Map()
 for(const r of roads){
   if(!r.p.some(([x])=>x<-2360))continue
   for(let i=1;i<r.p.length;i++){
     const [u,v]=r.p[i-1],[x,z]=r.p[i],dx=x-u,dz=z-v
     insert(index,{u,v,dx,dz,road:r,inv:1/(dx*dx+dz*dz||1)},u,v,x,z,25+r.w/2)
   }
 }
 return (x,z,route,paths)=>{
   let best=25
   const group=index.get(address(x,z))
   if(group)for(const q of group){
     if(route.has(q.road)||!paths&&q.road.walk)continue
     const dx=x-q.u,dz=z-q.v,f=clamp((dx*q.dx+dz*q.dz)*q.inv)
     best=Math.min(best,Math.hypot(dx-q.dx*f,dz-q.dz*f)-q.road.w*.5)
   }
   return best
 }
}

function banking(profile,crossings){
 const {points,step,kind,route}=profile
 const n=points.length-1
 const max=kind==='desert'?.055:kind==='bartolo'?.038:kind==='refugi'?.035:.013
 // atan2 of the signed turn works across the +/- pi wrap. +d is to the
 // right of travel, so a right turn must lower that side of the road.
 for(let i=0;i<=n;i++){
   const p=points[i],a=points[Math.max(0,i-3)],b=points[Math.min(n,i+3)]
   p.turn=Math.atan2(a.nx*b.nz-a.nz*b.nx,a.nx*b.nx+a.nz*b.nz)/(b.s-a.s)
   // Only the inside verge narrows on bends with a radius below its span.
   // Preserve the full running width. Keep both ends of a strip in order.
   p.left=p.right=p.span
   for(const q of [points[i-1],points[i+1]])if(q){
     for(const r of [p,q]){
       const f=(q.x-p.x)*r.nz-(q.z-p.z)*r.nx
       const change=(q.nx-p.nx)*r.nz-(q.nz-p.nz)*r.nx
       if(Math.abs(change)<.001)continue
       const side=f*change<0?'right':'left'
       p[side]=Math.min(p[side],Math.max(p.half+.18,.89*Math.abs(f/change)))
     }
   }
   p.junction=crossings(p.x,p.z,route,false)
   const gap=d=>crossings(p.x+p.nx*d,p.z+p.nz*d,route,false)
   p.leftGap=gap(-p.half);p.rightGap=gap(p.half)
   p.clearance=Math.min(crossings(p.x,p.z,route,true),p.s,points[n].s-p.s)
 }
 for(let i=0;i<=n;i++){
   let curvature=0
   for(let j=-4;j<=4;j++)curvature+=points[Math.max(0,Math.min(n,i+j))].turn*(5-Math.abs(j))/25
   const p=points[i]
   p.bank=-max*Math.tanh(curvature*61)*smooth(clamp((p.junction-2)/17))*
     smooth(clamp(Math.min(p.s,points[n].s-p.s)/22))
 }
 // A rate bound prevents sudden reversals between successive bends.
 for(const dir of [1,-1])for(let i=dir===1?1:n-1;i>=0&&i<=n;i+=dir){
   const p=points[i],q=points[i-dir],delta=.0036*step
   // A reversal must respect the rate while leaving a junction flat.
   if(p.bank*q.bank<0&&Math.abs(p.bank-q.bank)>delta){
     p.bank=Math.sign(p.bank)*delta*.5;q.bank=Math.sign(q.bank)*delta*.5
   }else if(Math.abs(p.bank)>Math.abs(q.bank))p.bank=Math.max(q.bank-delta,Math.min(q.bank+delta,p.bank))
 }
}
export function sidePoint(a,d){
 const span=d<0?a.left:a.right
 const verge=clamp((Math.abs(d)-a.half)/(span-a.half))
 d=Math.max(-a.left,Math.min(a.right,d))
 return [a.x+a.nx*d,a.y+a.bank*d-.54*verge,a.z+a.nz*d]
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

function cut(profile,parent){
 const {points,half,rural}=profile,radius=rural?22:12
 const index=new Map()
 for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],dx=b.x-a.x,dz=b.z-a.z
   const left=sidePoint(a,-half),right=sidePoint(b,half)
   const q={a,b,dx,dz,inv:1/(dx*dx+dz*dz),first:triangle(left,sidePoint(b,-half),right),second:triangle(left,right,sidePoint(a,half))}
   insert(index,q,a.x,a.z,b.x,b.z,radius)
 }
 function nearest(x,z){
   const group=index.get(address(x,z))
   if(!group)return
   let best=radius*radius,edge,t
   for(const q of group){
     const u=x-q.a.x,v=z-q.a.z,f=clamp((u*q.dx+v*q.dz)*q.inv)
     const d=(u-q.dx*f)**2+(v-q.dz*f)**2
     if(d<best){best=d;edge=q;t=f}
   }
   if(edge)return {d:Math.sqrt(best),edge,t,group}
 }
 const flat=half+2.15,shoulder=half+.72
 function extension(q,x,z,t,d){
   const across=(x-q.a.x-q.dx*t)*(q.a.nx+t*(q.b.nx-q.a.nx))+(z-q.a.z-q.dz*t)*(q.a.nz+t*(q.b.nz-q.a.nz))
   const bank=q.a.bank+t*(q.b.bank-q.a.bank)
   return q.a.y+t*(q.b.y-q.a.y)+bank*across-.055*clamp((d-half)/1.4)
 }
 function surface(x,z,hit){
   const {edge:q,d,t,group}=hit
   if(d<half+.4){
     const y=q.first(x,z)??q.second(x,z)
     if(y!==undefined)return y
     for(const r of group){
       const h=r.first(x,z)??r.second(x,z)
       if(h!==undefined)return h
     }
   }
   const nearest=extension(q,x,z,t,d)
   if(d<=shoulder)return nearest
   // On the inside of a switchback, two arms can differ by several metres.
   // Blend their projected banks continuously in the space between them.
   // Distance weights vanish at the cut boundary and lock at each shoulder.
   let sum=0,weights=0
   for(const r of group){
     const u=x-r.a.x,v=z-r.a.z,f=clamp((u*r.dx+v*r.dz)*r.inv)
     const gap2=(u-r.dx*f)**2+(v-r.dz*f)**2
     if(gap2>=radius*radius)continue
     const gap=Math.sqrt(gap2),w=((radius-gap)/(gap-shoulder))**2
     weights+=w;sum+=w*extension(r,x,z,f,gap)
   }
   const bed=weights?sum/weights:nearest
   if(d<=flat)return bed
   return bed+(parent(x,z)-bed)*smooth(clamp((d-flat)/(radius-flat)))
 }
 profile.nearest=nearest
 profile.distance=(x,z)=>nearest(x,z)?.d??Infinity
 profile.clear=p=>p.clearance>7
 profile.offsets=[-profile.span,-half,half,profile.span]
 return (x,z)=>{
   const hit=nearest(x,z)
   if(!hit)return parent(x,z)
   const weight=profile.blend(x,z,Math.max(0,hit.d-half))
   if(!weight)return parent(x,z)
   const road=surface(x,z,hit)
   return weight===1?road:road*weight+parent(x,z)*(1-weight)
 }
}

function barriers(profile,raw,sample){
 const {points,kind,half}=profile
 const edges=[]
 // Keep gates and drives open on the unfenced side of the Riu Tajo.
 if(kind==='tajo'){
   const at=a=>{
     const x=a.x+a.nx*(half+1.87),z=a.z+a.nz*(half+1.87)
     return [x,sample(x,z),z]
   }
   for(const [from,to] of [[53,66],[71,82],[87,104],[109,123],[128,146],[151,158]]){
     const first=Math.round(from/profile.step),end=Math.round(to/profile.step)
     for(let k=first;k<end;k++){
       if(!points[k+1]||!profile.clear(points[k])||!profile.clear(points[k+1]))continue
       edges.push({a:at(points[k]),b:at(points[k+1]),k,type:'garden',sign:1,start:k===first,end:k+1===end})
     }
   }
   return edges
 }
 if(kind!=='desert'&&kind!=='refugi'&&kind!=='bartolo')return edges
 for(const sign of [-1,1]){
   const offset=sign*(half+.64)
   const choice=points.map(p=>{
     if(!profile.clear(p))return
     // The photographed right hander has a rock cutting and an inside rail.
     if(kind==='desert'&&Math.abs(p.s-7783)<44)return sign>0?'rail':undefined
     if(kind==='bartolo'&&sign<0&&p.s>2907)return 'parapet'
     const x=p.x+p.nx*sign*12,z=p.z+p.nz*sign*12
     const rise=raw(x,z)-p.y
     if((sign===1?p.right:p.left)<half+.98)return
     if(rise>(kind==='refugi'?2.65:3.88))return 'stone'
     if(rise< -2.92&&kind!=='bartolo')return kind==='desert'?'rail':'parapet'
   })
   for(let first=0;first<points.length;){
     const type=choice[first]
     let end=first
     while(end+1<points.length&&choice[end+1]===type)end++
     if(type&&end-first>=3)for(let k=first;k<end;k++){
       const a=sidePoint(points[k],offset),b=sidePoint(points[k+1],offset)
       edges.push({a,b,k,type,sign,start:k===first,end:k+1===end})
     }
     first=end+1
   }
 }
 return edges
}
export function desertProfile(roads,raw){
 const route=chain(roads.filter(r=>!r.walk&&r.kind==='tertiary'&&r.w===6.6&&
   /Desert de les Palmes/.test(r.name)&&r.p.some(([x])=>x<-2450)))
 if(!route.length)return raw
 const crossings=crossingIndex(roads),profiles=[],all=new Set(),byId=new Map(roads.map(r=>[r.id,r]))
 let sample=raw
 function add(kind,parts,grade){
   const profile={kind,grade,route:new Set(parts),...sectionsAlong(parts,sample,grade,kind,profiles)}
   banking(profile,crossings)
   // At a junction the through-road owns the entire running surface.
   // The branch blends out beyond it, without a second height discontinuity.
   const earlier=profiles.slice()
   profile.seam=(x,z)=>earlier.some(p=>p.distance(x,z)<p.half+2.35)
   profile.blend=(x,z,off=0)=>{
     let blend=1
     // Near parallel roads, do not drag a distant hillside across the
     // through-road's shoulder. Preserve both beds and use the space between.
     for(const road of earlier)blend=Math.min(blend,smooth(clamp((road.distance(x,z)-road.half-.18-.26*off)/(2.12+off))))
     return blend
   }
   sample=cut(profile,sample)
   profile.edges=barriers(profile,raw,sample)
   profiles.push(profile)
   for(const r of parts)all.add(r)
 }
 add('desert',route,.12)
 for(const [name,ids,grade] of branches){
   const parts=ids.map(id=>byId.get(id))
   if(parts.every(r=>r&&!r.walk)){
     const connected=chain(parts)
     if(connected.length)add(name,connected,grade)
   }
 }
 const height=(x,z)=>x> -2380?raw(x,z):sample(x,z)
 height.desert=profiles[0]
 height.corridor={profiles,route:all,distance(x,z){
   if(x> -2380)return Infinity
   let d=Infinity
   for(const p of profiles)d=Math.min(d,p.distance(x,z))
   return d
 }}
 return height
}

// Solid strips share the same endpoints as the stonework and steel rails.
// Entrances and footpaths are already removed in barriers().
export function roadsideColliders(corridor){
 const walls=[]
 for(const profile of corridor?.profiles||[])for(const {a,b,type} of profile.edges){
   const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz)
   const pad=(type==='rail'?.093:.19)/len
   const at=(p,k)=>[p[0]-k*dz*pad,p[2]+k*dx*pad]
   walls.push({p:[at(a,-1),at(a,1),at(b,1),at(b,-1)]})
 }
 return walls
}
