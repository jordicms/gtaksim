// The rectangular BU includes the wing of the staircase. From the
// street the stair window is carried by a round projection with a high
// parapet. Sample the same arc for the two renderers and for collisions.
const steps=20
export function stairCurve(length,[t,width]){
 return Array.from({length:steps+1},(_,i)=>{
   const a=Math.PI*(i/steps-.5)
   return [length*t+Math.sin(a)*width/2,Math.cos(a)*width/2]
 })
}

export function roundStair({quad},{point,height,length},f,low,far){
 const {turret,tone,trim}=f,top=height+turret[2]
 const pts=stairCurve(length,turret)
 const c=(i,y)=>point(pts[i][0]-length/2,y,pts[i][1])
 const x=length*(turret[0]-.5),r=turret[1]*.5
 for(let j=0;j<steps;j++){
   quad(tone,c(j,low),c(j+1,low),c(j+1,top),c(j,top))
   quad('#cd8574',c(j,top),c(j+1,top),point(x,top,0),point(x,top,0))
 }
 quad(tone,c(steps,height-.046),c(0,height-.046),c(0,top),c(steps,top))
 // The jambs follow the curved render. Recess each pane in its own
 // white collar and leave the wall between both flights opaque.
 const pt=(u,y,o)=>point(x+(r+o)*Math.sin(u/r-.583),y,(r+o)*Math.cos(u/r-.583))
 function band(c,l,p,b,h,d){
   const n=Math.max(1,Math.ceil((p-l)/.179))
   for(let j=0;j<n;j++){
     const v=l+(p-l)*j/n,w=l+(p-l)*(j+1)/n
     quad(c,pt(v,b,d),pt(w,b,d),pt(w,h,d),pt(v,h,d))
   }
 }
 for(const [b,h] of [[.769,3.291],[3.643,6.239]]){
   band('#3a4345',-.414,.414,b,h,.025)
   for(const s of [-1,1])band(trim,s*.4-.051,s*.4+.051,b-.065,h+.086,.086)
   for(const y of [b,h])band(trim,-.45,.45,y-.034,y+.079,.094)
   if(far)continue
   for(const i of [-1,0,1])band(trim,i*.199-.015,i*.199+.015,b,h,.123)
   for(const i of [1,2])band(trim,-.391,.391,b+i*(h-b)/3-.013,b+i*(h-b)/3+.013,.129)
 }
}

// Tensioned triangular shades on the patio. Each edge sags slightly,
// with the attachment points held fast to the eave and to the mast.
export function shades({quad,slab},{point,at},f){
 const {sails}=f
 const nodes=sails.points.map(([t,h,d,pole])=>{
   const u=at(t)
   if(pole)slab('#e4dfd1',u,-.489,.054,h+.573,d+.03,d-.03)
   return [u,h,d]
 })
 for(const [i,j,k,tint,fall]of sails.fabric){
   const a=nodes[i],b=nodes[j],c=nodes[k],n=7
   function p(l,r){
     const u=l/n,v=r/n,w=1-u-v
     const [x,y,z]=a.map((t,d)=>w*t+u*b[d]+v*c[d])
     return point(x,y-fall*3*(u*w+w*v+v*u),z)
   }
   for(let l=0;l<n;l++)for(let r=0;r<n-l;r++){
     const m=p(l+1,r),q=p(l,r+1)
     quad(tint,p(l,r),m,l+r===n-1?m:p(l+1,r+1),q)
   }
 }
}
