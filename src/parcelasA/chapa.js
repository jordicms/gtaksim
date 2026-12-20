import {dist} from '../geo.js'

// A low BU under one sloping roof is the car shelter, not another
// apartment. Keep the survey corners and put the pillars on the inside.
// The little chamfer on the back of the eastern shelter is left open.
export function parkingPlan(p,{points,n,wall,stem,front=0,sections}){
 if(sections)return {piers:sections.flatMap(s=>parkingPlan(p,s).piers)}
 const [a,b,c,d]=points.map(i=>Array.isArray(i)?i:p[i])
 const along=(x,y,t)=>x.map((v,k)=>v+(y[k]-v)*t)
 const at=(u,v)=>along(along(a,b,u),along(d,c,u),v)
 const w=dist(a,b),depth=dist(a,d)
 const post=(l,r,s,t)=>[at(l,s),at(r,s),at(r,t),at(l,t)]
 const piers=[]
 for(let k=0;k<=n;k++){
   const v=front/depth+.23/depth+(1-(.46+front)/depth)*k/n
   if(stem!=null){
     piers.push(post(stem-.092/w,stem+.092/w,v-.091/depth,v+.091/depth))
     continue
   }
   for(const u of [.17/w,1-.17/w]){
     if(wall&&(u<.5?wall<0:wall>0))continue
     piers.push(post(u-.061/w,u+.061/w,v-.066/depth,v+.066/depth))
   }
 }
 if(wall)piers.push(post(wall<0?0:1-.126/w,wall<0?.126/w:1,0,1))
 return {piers,at,depth,w}
}

export function sheetMetal({quad},block,profile,tiles){
 if(profile.sections){
   for(const part of profile.sections)sheetMetal({quad},block,part,tiles)
   return
 }
 const {n,tilt=0,top,wall,fall=0,stem,front=0,posts,rafters}=profile
 const {piers,at,depth,w}=parkingPlan(block.p,profile)
 const z=(u,v,h=0)=>{
   const [x,t]=at(u,v)
   return [x,block.base+top+tilt*(u-.5)+fall*v+h,t]
 }
 const metal=profile.metal??(wall?'#775945':'#686f72')
 const col=profile.colour??(wall?'#d8c3a6':'#b8b3a5')
 const band=(l,r,a,b,h,c)=>quad(c,z(l,a,h),z(r,a,h),z(r,b,h),z(l,b,h))
 const edge=(x,a,y,b,h,t,c)=>quad(c,z(x,a,h),z(y,b,h),z(y,b,t),z(x,a,t))
 const ceiling=block.base+top
 for(let j=0;j<piers.length;j++){
   const side=wall&&j===piers.length-1,q=piers[j]
   const incline=stem!=null?tilt*(stem-.5):tilt*.473*(side?wall:wall?-wall:j%2?1:-1)
   const pos=wall||stem!=null?j:Math.floor(j/2)
   const level=(.23+front)/depth+(1-(.46+front)/depth)*pos/n
   const point=(k,h)=>[q[k][0],ceiling+h+incline+fall*(side?(k>=2?1:0):level),q[k][1]]
   for(let k=0;k<4;k++){
     const m=(k+1)%4
     quad(side?'#e4ded0':metal,point(k,-top-1),point(m,-top-1),point(m,posts?0:-.096),point(k,posts?0:-.096))
   }
 }
 // Sometimes BU is a gallery above a completely open passage. The
 // balcony builder supplies the successive slabs on the adjoining face.
 if(posts)return
 const from=front/depth
 if(rafters){
   // Two uninterrupted headers, open through the full depth. The
   // intermediate white cross-beams stop at the edge of the survey.
   const beam=(l,r,s,e,h)=>{
     band(l,r,s,e,0,col);band(l,r,e,s,-h,metal)
     for(const u of [l,r])edge(u,s,u,e,-h,0,col)
     for(const v of [s,e])edge(l,v,r,v,-h,0,col)
   }
   for(const u of [.17/w,1-.17/w])beam(u-.068/w,u+.068/w,from,1,.229)
   const m=tiles?rafters:Math.ceil(rafters/2),step=.064/depth
   for(let j=0;j<=m;j++){
     const v=from+step+(1-from-2*step)*j/m
     beam(0,1,v-step,v+step,.128)
   }
   return
 }
 band(0,1,from,1,0,col)
 band(0,1,1,from,-.077,'#86827a')
 for(const s of [0,1]){
   edge(s,from,s,1,-.221,.013,metal)
   edge(0,s||from,1,s||from,-.166,.016,metal)
 }
 for(let j=0;j<=n;j++){
   const v=(.23+front)/depth+(1-(.46+front)/depth)*j/n
   if(tiles&&stem!=null){
     // The blue brackets fork out from a single row of supports.
     for(const side of [-1,1])for(const offset of [-.088,.088]){
       const u=stem+side*Math.min(.918/w,side<0?stem:1-stem),d=v+offset/depth
       quad(metal,z(stem,d,-.947),z(u,d,-.239),z(u,d,-.117),z(stem,d,-.649))
     }
   }
   band(.017,.983,v-.085/depth,v+.085/depth,-.267,metal)
   for(const s of [-1,1])edge(.017,v+s*.085/depth,.983,v+s*.085/depth,-.268,-.039,metal)
 }
 if(!tiles)return
 const m=Math.ceil(depth/.282)
 for(let j=0;j<m;j++){
   const t=from+(1-from)*(j+.5)/m
   band(.002,.998,t-.098/m,t+.098/m,.034,col)
   for(const side of [-1,1]){
     const v=t+side*.169/m,u=t+side*.098/m
     quad(side>0?metal:'#e6dfd0',z(0,v,-.003),z(1,v,-.003),z(1,u,.034),z(0,u,.034))
   }
 }
 for(const s of [0,1])for(let j=0;j<Math.ceil(w/.264);j++){
   const x=j*.264/w
   band(x,Math.min(1,x+.057/w),(s||from)-.011,(s||from)+.012,-.176,metal)
 }
}
