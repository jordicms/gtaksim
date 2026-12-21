// Consecutive storey-high bays, viewed from the street. Cross sections
// meet at the nearer depth, so there is no wall behind a projection or
// duplicate slab between inhabited floors. Keep the same outline far away.
export function stepped({quad},a,f,draw){
 const {level,height,at,point}=a
 let prev=0,last
 const turn=(u,d,c)=>{
   if(Math.abs(prev-d)>.001)quad(c,point(u,level,prev),point(u,level,d),point(u,height,d),point(u,height,prev))
 }
 for(const [j,[t,d,spec]]of f.bays.entries()){
   const l=at(t),r=at(f.bays[j+1]?.[0]??1),length=r-l
   const colour=spec.trim??spec.tone??f.tone
   turn(l,d,prev>d?last:colour)
   if(d>.001){
     for(const y of [level,height])quad(colour,point(l,y,0),point(r,y,0),point(r,y,d),point(l,y,d))
   }
   const mid=(l+r)/2
   draw({plain:true,tone:f.tone,trim:f.trim,lightJoinery:true,...spec},{
     ...a,point:(u,y,v)=>point(u+mid,y,v+d),at:t=>(t-.5)*length,length
   })
   prev=d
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
