import {buildingIndex,dist,segment} from './geo.js'
import {special} from './visits.js'
import {civicBlock,suspended} from './civic.js'
import {atlasHeight,atlasWidth,plateTile,wallTile,inTown,streetIndex,streetPlates} from './streets.js'

// Use the actual facing edges. A centre point alone would also decorate
// party walls, courtyards and the next building behind a narrow townhouse.
export function frontages(map,solid=buildingIndex(map.buildings),labels=[]){
 const nearby=streetIndex(map.roads)
 const result=new Map(),shops=[],sites=[]
 for(const b of map.buildings){
   const {p}=b,[x,z]=p[0]
   if(x< -1620||x> -600||z< -1160||z>350||special(b)||civicBlock(b)||suspended(b))continue
   const edges={}
   for(let i=0;i<p.length;i++){
     const a=p[i],end=p[(i+1)%p.length],length=dist(a,end)
     if(length<2.55||length>74)continue
     const mx=(a[0]+end[0])*.5,mz=(a[1]+end[1])*.5
     const dx=(end[0]-a[0])/length,dz=(end[1]-a[1])/length
     let best=14.5,match,blockedSide=0
     for(const q of nearby(mx,mz)){
       if(!q.main&&!inTown(mx,mz))continue
       const [u,v]=q.a,[w,t]=q.b
       if(mx<Math.min(u,w)-best||mx>Math.max(u,w)+best||mz<Math.min(v,t)-best||mz>Math.max(v,t)+best)continue
       if(Math.abs((w-u)*dx+(t-v)*dz)<.8*q.l)continue
       const hit=segment(mx,mz,q.a,q.b)
       if(hit.d>=best||hit.d<q.width*.5-.55)continue
       const d=(hit.x-mx)*(-dz)+(hit.z-mz)*dx
       if(Math.abs(d)<.91*hit.d)continue
       const side=Math.sign(d)
       if(side===blockedSide)continue
       // A nearer street behind the parcel is not a candidate. Reject it
       // before reducing the search radius on the exposed side.
       if(solid(mx-dz*side*.32,mz+dx*side*.32,.09)){blockedSide=side;continue}
       best=hit.d;match={q,side,d:Math.abs(d)}
     }
     if(!match)continue
     const {q,side,d}=match
     const nx=-dz*side,nz=dx*side
     let clear=true
     for(let v=.28;v<d-q.width*.4;v+=.87){
       if(solid(mx+nx*v,mz+nz*v,.095)){clear=false;break}
     }
     if(!clear)continue
     const seed=Math.abs(Math.round(mx*39.4+mz*82.7))
     const school=q.kind==='comba'&&mx> -1499&&mx< -1372&&mz> -257&&mz< -242&&nz<0
     const historic=q.kind==='tomas'||q.kind==='bayer'
     const commercial=q.kind==='tomas'?mz> -415&&seed%6!==0:
       q.kind==='bayer'?mz> -355&&(mz> -260||seed%3===0):
       q.id===23957476?nz>0:q.id===43941624?false:
       q.id===23957721?nz>0&&seed%3!==0:q.kind==='cross'?seed%3!==0:
       q.kind==='avenue'||q.kind==='promenade'?seed%3===0:false
     const shop=length>3.5&&commercial
     const style=school?'school':shop?'shop':!historic&&length>5.6&&seed%3===0?'garage':'portal'
     // Avoid projecting awnings into the traffic lane, even on one-way streets.
     const reach=Math.min(1.37,Math.max(0,d-q.width*.5-.24))
     const front={kind:q.kind,way:q.id,style,seed,side,reach}
     edges[i]=front
     if(shop)shops.push({p:[mx,mz],front})
     else if(!school){
       const p=[mx,mz],score=Math.min(dist(p,q.a),dist(p,q.b))+(length<5?5:0)
       sites.push({q,p,score,front})
     }
   }
   if(Object.keys(edges).length)result.set(b,edges)
 }
 streetPlates(sites,labels)
 // Avoid adjacent duplicate signs, including across a sector boundary.
 shops.sort((a,b)=>a.p[1]-b.p[1])
 const last=[]
 for(const {p,front} of shops){
   while(last.length&&last[0].p[1]<p[1]-12)last.shift()
   let best=-1
   for(let j=0;j<8;j++){
     const trade=(front.seed+j)%8
     let separation=12
     for(const prev of last)if(prev.trade===trade)separation=Math.min(separation,dist(prev.p,p))
     if(separation>best){best=separation;front.trade=trade}
     if(best===12)break
   }
   last.push({p,trade:front.trade})
 }
 return result
}

// The first twelve tiles are upper floors, entrances, barred windows
// and the school wall. Shops use a named pane and a separate continuation.
const plaster=['#fff2d6','#f5e6ca','#ffe0ac','#ebb89e','#f2d293','#fffcf0','#c87458','#e8f0eb']
const enamel=['#2d5650','#a13f30','#327184','#484a51','#a77a3a','#85414a','#56633f','#30476a']
function layout(front,length,h){
 const {seed,style,kind}=front
 const levels=front.levels??Math.max(1,Math.round(h/3.1))
 const width=kind==='bayer'||kind==='cross'?3.09:kind==='avenue'?3.88:3.47
 const bays=Math.max(1,Math.round(length/width))
 const home=style==='portal'||style==='garage'
 const entrance=seed%2?0:bays-1
 const upper=['agueda','comba','promenade'].includes(kind)?2+seed%2:kind==='cross'?seed%3:seed%4
 const tint=plaster[seed%(kind==='agueda'?5:plaster.length)]
 return {levels,bays,home,entrance,upper,tint}
}
// Sample each ground-floor bay separately on a slope. The shop windows
// can step with the pavement while the balconies above stay level.
export function measureFront(face,a,b,levels,height){
 const at=t=>height(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)-.08
 const bottom=at(.5),result={...face,bottom,levels}
 const {bays}=layout(result,dist(a,b))
 if(bays>1&&face.style!=='school'){
   const sills=Array.from({length:bays},(_,j)=>at(face.side>0?(j+.5)/bays:1-(j+.5)/bays))
   if(sills.some(y=>Math.abs(y-bottom)>.04))result.sills=sills
 }
 return result
}
export function platePosition(front,length){
 const {bays,entrance}=layout(front,length)
 const bay=bays===2?1-entrance:Math.floor(bays/2)
 return {bay,t:(bay+.5)/bays}
}
export function cladding(surface,front,a,b,bottom,top,plinth){
 const length=dist(a,b),{side,style,seed}=front
 const {levels,bays,home,entrance,upper,tint}=layout(front,length,top-bottom)
 // Local X increases towards the viewer's right for lettering on both sides.
 const point=(t,y,offset=0)=>{
   if(side<0)t=1-t
   const dx=b[0]-a[0],dz=b[1]-a[1]
   return [a[0]+dx*t-dz*side*offset/length,y,a[1]+dz*t+dx*side*offset/length]
 }
 const uv=(start,x,y,w,h,margin)=>{
   for(let k=start;k<surface.uv.length;k+=2){
     surface.uv[k]=(x+margin+(w-margin*2)*surface.uv[k])/atlasWidth
     surface.uv[k+1]=1-(y+h-margin-(h-margin*2)*surface.uv[k+1])/atlasHeight
   }
 }
 for(let floor=0;floor<levels;floor++){
   const y=bottom+floor*(top-bottom)/levels,h=bottom+(floor+1)*(top-bottom)/levels
   for(let j=0;j<bays;j++){
     let id=upper
     if(!floor){
       if(style==='school')id=11
       else if(!home)id=(j===0?12:20)+front.trade
       else if(j===entrance)id=style==='garage'?7:4+seed%3
       else id=8+seed%3
     }
     const start=surface.uv.length
     const startY=floor?y:front.sills?.[j]??y
     if(!floor&&plinth&&front.sills){
       const low=bottom-3
       plinth.quad(point(j/bays,low),point((j+1)/bays,low),point((j+1)/bays,startY),point(j/bays,startY),'#d0bfa3')
     }
     surface.quad(point(j/bays,startY),point((j+1)/bays,startY),point((j+1)/bays,h),point(j/bays,h),
       id<4||id>=8&&id<11?tint:'#ffffff')
     // Inset the sample to avoid leaking type from neighbouring cells.
     uv(start,...wallTile(id),id<12?4.6:3.2)
   }
 }
 // Prefer a central window, avoiding the door on two-bay fronts.
 // Single portals omit the projecting lintel where the plaque sits.
 if(front.plate!=null){
   const start=surface.uv.length,{bay:j,t}=platePosition(front,length)
   const w=.647/length
   const first=bottom+(top-bottom)/levels,level=first-(front.sills?.[j]??bottom)
   const lo=first-.174*level,hi=first-.041*level
   surface.quad(point(t-w,lo,.042),point(t+w,lo,.042),point(t+w,hi,.042),point(t-w,hi,.042),'#ffffff')
   uv(start,...plateTile(front.plate),3)
 }
}
export function joinery(writer,front,a,b,base,h){
 const length=dist(a,b),{side,seed,style,reach,kind}=front
 const {levels,bays,upper,home,entrance}=layout(front,length,h)
 const dx=(b[0]-a[0])/length*side,dz=(b[1]-a[1])/length*side
 const mx=(a[0]+b[0])*.5,mz=(a[1]+b[1])*.5,rot=-Math.atan2(dz,dx)
 const slab=(c,u,y,v,w,t,d,tilt=0)=>writer.block(c,mx+dx*u-dz*v,base+y,mz+dz*u+dx*v,w,t,d,rot,tilt)
 const trim=enamel[seed%enamel.length],iron='#354047',cap='#f8edd6'
 const bay=length/bays,level=h/levels
 slab(cap,0,h-.06,.09,length,.14,.24)
 if(style==='school')return
 slab('#bfaa8c',0,h-.2,.065,length,.12,.17)
 if(home){
   const x=(entrance+.5)*bay-length/2
   const step=(front.sills?.[entrance]??base)-base
   if(bays>1||front.plate==null)slab('#dfcfb7',x,level*.84+step*.16,.126,bay*.8,.12,.29)
   if(!front.sills&&(kind==='agueda'||kind==='comba'))slab('#b5a48d',0,.19,.04,length,.38,.115)
 }else if(reach>.44&&seed%5!==0){
   const depth=reach*(seed%3===0?.73:.97)
   const cover=seed%3?trim:'#e2d5b3'
   const rise=.26*depth
   slab(cover,0,level*.767+rise*.5,depth*.5,length-.1,.067,depth*1.04,.255)
   slab(cover,0,level*.767-.093,depth-.012,length-.1,.206,.067)
   if(seed%3===1){
     const n=Math.max(4,Math.round(length/.56))
     for(let j=0;j<n;j++){
       const x=length*((j+.5)/n-.5)
       slab('#fff1d2',x,level*.767+rise*.5+.039,depth*.5,.204,.016,depth*1.04,.255)
       slab('#fff1d2',x,level*.767-.084,depth+.025,.204,.225,.022)
     }
   }
   slab('#eadbb8',0,level*.767-.201,depth,length-.06,.027,.077)
 }
 const historic=kind==='bayer'||kind==='tomas'||kind==='cross'
 for(let floor=1;floor<levels;floor++){
   const y=floor*level
   if(upper>1||reach<.25||floor>4){
     slab('#eee4d0',0,y+.045,.051,length,.14,.163)
     continue
   }
   // Single wrought-iron balconies for the older houses, continuous ones
   // on wider fronts. Leave stretches of blank wall between the small bays.
   const count=historic&&upper===0?bays:1
   const width=count>1?bay*.706:length-.42
   const n=Math.max(4,Math.ceil(width/.31))
   const depth=Math.min(reach,upper?.77:.52)
   for(let j=0;j<count;j++){
     const x=length*((j+.5)/count-.5)
     slab('#d3bc98',x,y+.035,depth*.5,width+.09,.142,depth+.075)
     slab(cap,x,y+.095,depth*.5,width+.14,.053,depth+.118)
     for(const dy of [.22,.92,1.04])slab(iron,x,y+dy,depth,width+.04,.04,.043)
     for(let k=0;k<=n;k++)slab(iron,x+width*(k/n-.5),y+.592,depth,.028,.906,.03)
     for(const k of [-1,1])slab(iron,x+k*width/2,y+1.04,depth/2,.04,.04,depth)
     if((seed+floor+j)%4===0){
       slab('#a75b3e',x+.14,y+.86,depth+.066,.76,.19,.19)
       slab('#4e7338',x+.14,y+1.001,depth+.06,.84,.16,.22)
       for(let k=-1;k<=1;k++)slab('#ce4d56',x+.14+k*.26,y+1.096,depth+.096,.127,.106,.123)
     }
   }
 }
}
