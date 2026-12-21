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
