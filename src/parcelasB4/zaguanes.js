// A recess is identified by its slot in the ground floor. The field width
// is the clear mouth. The step, reveal and final door share its two jambs.
export function vestibules(f){
 return f.recesses.map(([i,d,c])=>{
   const [t,w]=f.ground[i]
   return {i,t,w,d,c}
 }).sort((a,b)=>a.t-b.t)
}

export function recessedRing({ring,faces}){
 if(!Object.values(faces).some(f=>f.recesses))return ring
 return ring.flatMap((p,i)=>{
   const f=faces[i]
   if(!f?.recesses)return [p]
   const [x,z]=p,[u,v]=ring[(i+1)%ring.length],length=Math.hypot(u-x,v-z)
   const dx=(u-x)/length,dz=(v-z)/length
   const pt=(s,d=0)=>[x+dx*s-dz*d,z+dz*s+dx*d]
   return [p,...vestibules(f).reverse().flatMap(({t,w,d})=>{
     const k=length*(1-t),l=k-w/2,r=k+w/2
     return [pt(l),pt(l,d),pt(r,d),pt(r)]
   })]
 })
}

export function entryWall(paint,a,f,low,top,opening,far){
 const {panel,quad,repeat}=paint,{point,at}=a,{tone,trim=tone}=f
 // Cut the plinth at the jambs too. A single overlaid stone strip would
 // cover a perfectly accessible, recessed entrance at street level.
 const span=(l,r,b,k)=>{
   if(r-l<=.001||k<=b)return
   if(f.dado&&b<f.dado[1]){
     const [tint,h,name]=f.dado,end=Math.min(k,h),depth=end-b
     repeat(far&&f.farPlinth||tint,(l+r)/2,b,0,r-l,depth,name,2.56,Math.max(1,Math.round(depth/1.29)))
     b=end
   }
   if(k>b)repeat(tone,(l+r)/2,b,0,r-l,k-b,f.wallFinish,2.822,2)
 }
 let left=at(0)
 for(const {i,d,c=trim}of vestibules(f)){
   const slot=f.ground[i]
   const {x,w,y,h,name,paint:colour,metal}=opening(slot,a,0,f)
   const l=x-w/2,r=x+w/2,k=y+h
   span(left,l,low,top)
   span(l,r,k,top)
   left=r
   for(const u of [l,r])quad(c,point(u,low,0),point(u,low,-d),point(u,k,-d),point(u,k,0))
   quad(c,point(l,k,-d),point(r,k,-d),point(r,k,0),point(l,k,0))
   panel('#58493e',x,low,-d,w,y-low)
   if(name==='cuatro'){
     panel(colour,x,y,-d,w,h)
     if(!far)for(let j=1;j<=3;j++)panel('#706f6b',l+w*j/4,y,.012-d,.026,h)
   }
   else panel(colour,x,y,-d,w,h,name==='seccional'?null:name)
   if(far)continue
   if(name==='seccional')for(let j=1;j<5;j++)panel('#a29d91',x,y+h*j/5,.008-d,w,.012)
   if(metal)repeat(metal,x,y,-d+.049,w,h,'barras',1.112)
   // The sill runs right across the bay. Downhill ends meet the terrain
   // even when a porch is cut into a previously inferred long frontage.
   quad(c,point(l,y+.036,.007),point(r,y+.036,.007),point(r,y+.036,-d),point(l,y+.036,-d))
   panel(c,x,y-.213,.007,w,.249)
 }
 span(left,at(1),low,top)
}
