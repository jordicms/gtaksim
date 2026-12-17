// A roof plane is a distance to an eave. The lower envelope of two
// such planes is a gable, and four planes give a hipped roof. Clip the
// existing footprint so returns in an L-shaped roof are never bridged.
import {floorPoint,worldPoint} from './roofPlan.js'
import {segment} from './geo.js'

const gap=(p,f)=>p[0]*f[0]+p[1]*f[1]+f[2]
const mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
const at=([x,z],h)=>[x,h,z]
const zero=[[0,0],[0,0],[0,0]]
const eps=1e-7
function clip(ring,f,g){
 const out=[]
 for(let i=0;i<ring.length;i++){
   const p=ring[i],q=ring[(i+1)%ring.length]
   const a=gap(p,g)-gap(p,f),b=gap(q,g)-gap(q,f)
   if(a>=-eps)out.push(p)
   if(a>eps&&b< -eps||a< -eps&&b>eps)out.push(mix(p,q,a/(a-b)))
 }
 return out
}

export function slopes(surface,outline,faces,frame,top,form,colour,tri,far){
 if(form.joint!=null)return sharedPitch(surface,outline,faces,top,form,colour,tri,far)
 const {w,d}=frame
 const {axis,lift,kind}=form
 const sides=[[0,1,0],[0,-1,d]],ends=[[1,0,0],[-1,0,w]]
 const hip=kind==='hip'
 const planes=hip?[...sides,...ends]:axis?ends:sides
 const scale=2*lift/(hip?Math.min(w,d):axis?w:d)
 const ring=outline.map(p=>floorPoint(frame,...p))
 const up=p=>scale*Math.max(0,Math.min(...planes.map(f=>gap(p,f))))
 const vertex=(p,y=up(p))=>at(worldPoint(frame,...p),top+y)
 // Save the clipped faces until all shared intersections are known.
 // Submillimetre corners can coincide in Float32, especially up in
 // the hills. Weld the entire fan to the corner closest to the outer
 // edge so the footprint keeps its area, including at a thin hip.
 const patches=[]
 let welded
 const f=Math.fround
 const key=p=>f(p[0])+','+f(p[2])
 const border=p=>Math.min(...outline.map((a,i)=>segment(p[0],p[2],a,outline[(i+1)%outline.length]).d))
 function pitch(a,b,c){
   const join=(p,q)=>{
     if(f(p[0])!==f(q[0])||f(p[2])!==f(q[2]))return
     welded??=new Map()
     const k=key(p),point=welded.get(k)??p
     welded.set(k,border(q)<border(point)?q:point)
   }
   join(a,b);join(a,c);join(b,c)
   patches.push(a,b,c)
 }
 for(const face of faces){
   const item=face.map(i=>ring[i])
   for(const f of planes){
     let points=item
     for(const g of planes)if(f!==g&&points.length>=3)points=clip(points,f,g)
     for(let j=2;j<points.length;j++)
       pitch(vertex(points[0]),vertex(points[j-1]),vertex(points[j]))
   }
 }
 if(welded)for(let i=0;i<patches.length;i++)patches[i]=welded.get(key(patches[i]))??patches[i]
 for(let i=0;i<patches.length;i+=3)tri(patches[i],patches[i+1],patches[i+2])
 // Fill only the portion of a gable above the existing wall. Split the
 // perimeter wherever the active plane changes, including at a hip.
 for(let i=0;i<ring.length;i++){
   const a=ring[i],b=ring[(i+1)%ring.length],cuts=[0,1]
   for(let j=0;j<planes.length;j++)for(let k=0;k<j;k++){
     const x=gap(a,planes[k])-gap(a,planes[j]),y=gap(b,planes[k])-gap(b,planes[j])
     if(x*y>=-eps)continue
     const t=x/(x-y),p=mix(a,b,t)
     if(Math.abs(up(p)-gap(p,planes[j])*scale)<eps)cuts.push(t)
   }
   cuts.sort((x,y)=>x-y)
   for(let j=1;j<cuts.length;j++){
     if(cuts[j]-cuts[j-1]<eps)continue
     const l=mix(a,b,cuts[j-1]),r=mix(a,b,cuts[j])
     const x=up(l),y=up(r)
     if(x>eps)surface.tri(vertex(l,0),vertex(l,x),vertex(r,y),colour,zero)
     if(y>eps)surface.tri(vertex(l,0),vertex(r,y),vertex(r,0),colour,zero)
   }
 }
 if(!far)coping(surface,ring,hip,axis,vertex,lift,w,d,scale,form.grey)
}

// A single slope rises towards the matching cadastral edge. The outer
// return is lower and flat. Split each triangle at that break, retaining
// the same horizontal coverage and aerial coordinates in both meshes.
function sharedPitch(surface,p,faces,top,{joint,lift},colour,tri,far){
 const a=p[joint],b=p[(joint+1)%p.length],w=Math.hypot(a[0]-b[0],a[1]-b[1])
 const x=(b[0]-a[0])/w,z=(b[1]-a[1])/w,run=6.36
 const flat=[0,0,0],plane=[z,-x,run-a[0]*z+a[1]*x]
 const rise=q=>Math.max(0,Math.min(1,gap(q,plane)/run))*lift
 const roof=q=>at(q,top+rise(q))
 for(const face of faces){
   const polygon=face.map(i=>p[i])
   for(const [f,g]of [[plane,flat],[flat,plane]]){
     const patch=clip(polygon,f,g)
     for(let j=2;j<patch.length;j++)tri(roof(patch[0]),roof(patch[j-1]),roof(patch[j]))
   }
 }
 for(const [i,u]of p.entries()){
   if(i===joint)continue
   const v=p[(i+1)%p.length],f=gap(u,plane),g=gap(v,plane)
   if(f<=eps&&g<=eps)continue
   const r=f<0?mix(u,v,f/(f-g)):u,s=g<0?mix(u,v,f/(f-g)):v
   const l=roof(r),h=roof(s)
   if(rise(r)>eps)surface.tri(at(r,top),l,h,colour,zero)
   if(rise(s)>eps)surface.tri(at(r,top),h,at(s,top),colour,zero)
   if(!far){
     const d=Math.hypot(v[0]-u[0],v[1]-u[1])
     const trim=(q,y)=>[q[0]+(v[1]-u[1])*.039/d,q[1]+y,q[2]-(v[0]-u[0])*.039/d]
     surface.quad(trim(l,-.117),trim(l,0),trim(h,0),trim(h,-.117),'#a9563c',0,0)
   }
 }
}

// Sweep a low clay cap along the actual intervals of the ridge. A
// concavity may split it in two, even on a single cadastral building.
function coping(surface,ring,hip,axis,vertex,lift,w,d,scale,grey){
 const colours=grey?['#85817a','#a7a49f']:['#ab583d','#cd7552']
 const vertical=hip?w<d:!!axis
 const span=vertical?d:w,breadth=(vertical?w:d)/2
 const ends=[]
 for(let i=0;i<ring.length;i++){
   const a=ring[i],b=ring[(i+1)%ring.length],k=vertical?0:1
   if((a[k]>breadth)===(b[k]>breadth))continue
   ends.push(mix(a,b,(breadth-a[k])/(b[k]-a[k]))[1-k])
 }
 ends.sort((a,b)=>a-b)
 const v=(u,side)=>vertex(vertical?[breadth+side,u]:[u,breadth+side],lift+(side?.012-scale*.101:.075))
 for(let i=1;i<ends.length;i+=2){
   const l=Math.max(ends[i-1]+.109,hip?breadth:0),r=Math.min(ends[i]-.109,hip?span-breadth:span)
   if(r-l<.27)continue
   for(const s of [-.101,.101]){
     const [a,b]=vertical===(s>0)?[l,r]:[r,l]
     surface.quad(v(a,s),v(a,0),v(b,0),v(b,s),colours[s>0?0:1],0,0)
   }
 }
}

// Low terraces keep a solid silhouette in the distance. At street
// level add the inside face and coping. Stop at a shared party wall.
export function parapet(surface,p,top,{lift,omit,fitting},body,far,frame){
 if(fitting)rooftop(surface,frame,top,fitting,far)
 const end=top+lift
 const signed=p.reduce((total,[x,z],i)=>{
   const q=p[(i+1)%p.length]
   return total+x*q[1]-z*q[0]
 },0)
 const normal=p.map(([x,z],i)=>{
   const [u,v]=p[(i+1)%p.length]
   const n=Math.sign(signed)/Math.max(.001,Math.hypot(u-x,v-z))
   return [(z-v)*n,(u-x)*n]
 })
 const inside=far?null:p.map(([x,z],i)=>{
   const a=normal[(i+p.length-1)%p.length],b=normal[i]
   const width=.147/Math.max(.76,1+a[0]*b[0]+a[1]*b[1])
   return [x+width*(a[0]+b[0]),z+width*(a[1]+b[1])]
 })
 const coat='#f7f1de',low='#aea496'
 const panel=(a,b,h,y,c)=>surface.quad(at(a,h),at(a,y),at(b,y),at(b,h),c,0,0)
 const absent=i=>omit&(1<<i)
 for(let i=0;i<p.length;i++){
   const j=(i+1)%p.length
   if(absent(i))continue
   const a=p[i],b=p[j]
   if(far){
     panel(a,b,top,end,coat)
     continue
   }
   const u=inside[i],v=inside[j]
   panel(a,b,top,end-.117,body)
   panel(a,b,end-.117,end,coat)
   panel(v,u,top,end,low)
   surface.quad(at(a,end),at(u,end),at(v,end),at(b,end),coat,0,0)
   if(absent((i+p.length-1)%p.length))panel(u,a,top,end,coat)
   if(absent(j))panel(b,v,top,end,coat)
 }
}

// Small rooftop lights and vents inferred from repeating patches. The
// dimensions and hardware are approximate. Share both profiles across
// the whole row and keep the shallow curb in the skyline.
export const fittingHeight=[1.04,.78]
function rooftop(surface,frame,top,[style,a,b],far){
 const vent=style===1
 const w=vent?.87:.702,d=vent?.494:.623
 const h=fittingHeight[style]
 const pt=(x,z,y)=>at(worldPoint(frame,frame.w*a*.01+x,frame.d*b*.01+z),top+y)
 const quad=(c,p,q,r,s)=>surface.quad(p,q,r,s,c,0,0)
 const side=(x,z,y)=>pt(x*w,z*d,y)
 const rim=(u,v,c)=>{
   for(const k of [-1,1]){
     quad(c,side(-k,k,u),side(k,k,u),side(k,k,v),side(-k,k,v))
     quad(c,side(k,k,u),side(k,-k,u),side(k,-k,v),side(k,k,v))
   }
 }
 const pale='#f5f0e2',metal='#85837c',glass='#545858'
 const y=vent?h-.047:h-.395
 rim(0,y,vent?pale:'#afa592')
 if(vent){
   rim(y,h,metal)
   quad(pale,side(-1,-1,h),side(-1,1,h),side(1,1,h),side(1,-1,h))
   if(far)return
   for(let i=0;i<9;i++){
     const x=-w+.176+.137*i
     quad('#686e6f',pt(x,-.323,h+.008),pt(x,.323,h+.008),pt(x+.059,.323,h+.008),pt(x+.059,-.323,h+.008))
   }
   for(const sign of [-1,1]){
     for(let k=0;k<6;k++){
       const z=(d+.009)*sign,v=.182+.069*k
       quad('#69685f',pt(-.63,z,v),pt(.63,z,v),pt(.63,z,v+.026),pt(-.63,z,v+.026))
     }
   }
 }else{
   const edge=(x,z)=>pt(x*w,z*d,y+(h-y)*(1-Math.abs(z)))
   for(const k of [-1,1]){
     quad(glass,edge(-k,k),edge(k,k),edge(k,0),edge(-k,0))
     surface.tri(edge(k,k),edge(k,-k),edge(k,0),metal,zero)
     if(far)continue
     const strip=(x,z)=>pt(x*w,z*d,y+(h-y)*(1-Math.abs(z))+.018)
     for(const i of [-.97,0,.97])
       quad(metal,strip(i-.029,k),strip(i+.029,k),strip(i+.029,0),strip(i-.029,0))
   }
 }
}
