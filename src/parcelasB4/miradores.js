// Consecutive storey-high bays, viewed from the street. Cross sections
// meet at the nearer depth, so there is no wall behind a projection or
// duplicate slab between inhabited floors. Keep the same outline far away.
export function stepped({quad,panel},a,f,draw){
 const {level,at,point}=a
 const height=a.height-(f.aboveBays??0)
 if(f.aboveBays)panel(f.tone,0,height,0,a.length,f.aboveBays)
 let prev=0,last
 const turn=(u,d,c)=>{
   if(Math.abs(prev-d)>.001)quad(c,point(u,level,prev),point(u,level,d),point(u,height,d),point(u,height,prev))
 }
 // An optional fourth value is the depth at the right jamb. Take width
 // on the actual facet so that the sill and its rail turn with it.
 for(const [j,[t,d,spec,end=d]]of f.bays.entries()){
   const l=at(t),r=at(f.bays[j+1]?.[0]??1),length=Math.hypot(r-l,end-d)
   const colour=spec.trim??spec.tone??f.tone
   turn(l,d,prev>d?last:colour)
   if(Math.max(d,end)>.001){
     for(const y of [level,height])quad(colour,point(l,y,0),point(r,y,0),point(r,y,end),point(l,y,d))
   }
   const mid=(l+r)/2,s=(end-d)/length,c=(r-l)/length
   draw({plain:true,tone:f.tone,trim:f.trim,lightJoinery:true,...spec},{
     ...a,height,point:(u,y,v=0)=>point(mid+u*c-v*s,y,(d+end)/2+u*s+v*c),at:t=>(t-.5)*length,length
   })
   prev=end
   last=colour
 }
 turn(at(1),0,last)
}

// Shallow bow window. Width is the straight chord, projection is the
// sagitta, not a radius. The attic rail and the two sills follow the
// very same arc. There is no flat backing behind the glazing.
export function bowed(paint,a,f,tiles,clad){
 const {at,point,level,levels,height}=a,{quad}=paint
 const {rise,panes,sill=.471,frame='#e2d7bf',glass='#b5ceda',guard}=f.curved
 const n=tiles?panes:Math.min(3,panes)
 const p=(j,y,d=0)=>point(at(j/n),y,rise*(1-(j*2/n-1)**2)+d)
 for(let j=0;j<n;j++){
   const band=(l,r,c,pattern)=>{
     const q=[p(j,l),p(j+1,l),p(j+1,r),p(j,r)]
     if(tiles&&pattern)clad(tiles,pattern,...q,c)
     else quad(c,...q)
   }
   for(let i=1;i<levels;i++){
     const y=i*level,b=y+sill,h=y+level-.258
     band(y,b,f.tone)
     band(b,h,tiles?glass:'#748b91',tiles?'vidrio':null)
     band(h,y+level,f.tone)
     if(tiles){
       const x=b+.35*(h-b)
       quad(frame,p(j,x,.012),p(j+1,x,.012),p(j+1,x+.051,.012),p(j,x+.051,.012))
       quad(frame,p(j,b,.012),p(j+.054,b,.012),p(j+.054,h,.012),p(j,h,.012))
     }
   }
   for(const y of [level,height])quad(f.tone,p(j,y),p(j+1,y),point(at((j+1)/n),y,0),point(at(j/n),y,0))
   if(guard){
     if(tiles)band(height,height+guard,frame,'calado')
     band(height+guard-.058,height+guard,frame)
   }
 }
}

// Sequiota / Querol. Two catalogue panels meet at a sharp corner below
// one curved oriel. Use the actual BU vertex and the two independent
// chords. No post, glazed diagonal or hidden fin at the seam.
export function cornerRibbon({quad},block,i,a,tiles,clad,spec){
 const {level,height,bottom}=a
 const {width,depth,sill,paint,rim,rail}=spec
 const p=block.p,left=p[i],mid=p[(i+1)%p.length],right=p[(i+2)%p.length]
 const unit=([x,z])=>{
   const dx=x-mid[0],dz=z-mid[1],l=Math.hypot(dx,dz)
   return [dx/l,dz/l]
 }
 const [x,z]=unit(left),[u,v]=unit(right)
 const A=(w,t)=>[mid[0]+x*w-z*t,mid[1]+z*w+x*t]
 const B=(w,t)=>[mid[0]+u*w+v*t,mid[1]+v*w-u*t]
 const q=(l,r,t)=>l.map((x,j)=>x+(r[j]-x)*t)
 const at=([x,z],y)=>[x,bottom+y,z]
 const a0=A(width,depth),b0=B(width,depth),m=mid.map((x,j)=>x+1.231*(A(0,depth)[j]+B(0,depth)[j]-2*x))
 const seg=(p,q,side,blind)=>{
   const band=(l,r,c,name)=>{
     const pts=[at(p,l),at(q,l),at(q,r),at(p,r)]
     if(tiles&&name)clad(tiles,name,...pts,c)
     else quad(c,...pts)
   }
   for(let j=1;j<block.levels;j++){
     const y=level*j,b=y+sill,h=y+level-.176
     band(y,b,rim)
     if(!side)band(b,h,tiles?paint:'#722d3c',blind?'persiana':'media')
     else band(b,h,paint)
     band(h,y+level,rim)
   }
   if(rail){
     const [pattern,,h,c]=rail
     if(tiles)band(height,height+h,c,pattern)
     band(height+h-.066,height+h,c)
   }
 }
 const strips=(l,r,a,b)=>{
   for(const y of [level,height])quad(rim,at(l,y),at(r,y),at(b,y),at(a,y))
 }
 for(const [fn,q,start] of [[A,a0,Math.hypot(left[0]-mid[0],left[1]-mid[1])],
   [B,b0,Math.hypot(right[0]-mid[0],right[1]-mid[1])]]){
   const f=fn(start,depth),edge=fn(start,0),b=fn(width,0)
   strips(q,f,b,edge)
   strips(q,b,mid,mid)
   seg(edge,f,true)
   const part=(width+start)/2
   seg(q,fn(part,depth),false,true)
   seg(fn(part,depth),f,false,fn===A)
 }
 const n=tiles?6:3
 const arc=t=>q(q(a0,m,t),q(m,b0,t),t)
 for(let j=0;j<n;j++){
   const l=arc(j/n),r=arc((j+1)/n)
   seg(l,r,false,true)
   strips(l,r,mid,mid)
 }
}

// Small pots behind a rooftop railing. Only a planter and two crossed
// sprays at close range. At distance leave the parapet outline alone.
export function planters({point,at,height},{quad,panel},pots){
 for(const [t,d,w,y=height]of pots){
   const x=at(t)
   panel('#a7654a',x,y,-d,w,.27)
   for(let j=0;j<2;j++){
     const tint=j?'#5c7935':'#436636'
     const v=(l,b)=>point(x+w*(j?l:.4*l),y+b,-d+(j?.19:.05)*l)
     quad(tint,v(-.387,.24),v(.436,.222),v(.654,.724),v(-.616,.594))
     quad(tint,v(-.184,.441),v(.27,.373),v(.129,.691),v(-.042,1.087))
   }
 }
}
