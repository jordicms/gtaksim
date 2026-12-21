// The corner of the white villas is an open porch. The two curved
// soffits meet the same column used in the ground plan, so looking
// in from one street reveals the garden behind the other opening.
export function cornerArches(quad,v,w,d,post,k,paint,[front,side,thickness=.192],near){
 const arc=(swap,span,drop)=>{
   if(!drop)return
   const n=near?14:7
   const p=(j,depth,top=false)=>{
     const a=Math.PI*j/n
     const u=post+(span-post)*(.5-.5*Math.cos(a)),y=top?k+.003:k-drop*(1-Math.sin(a))
     return swap?v(depth,u,y):v(u,depth,y)
   }
   for(let j=0;j<n;j++){
     quad(paint,p(j,0),p(j+1,0),p(j+1,0,true),p(j,0,true))
     quad('#d0c4b0',p(j,0),p(j,thickness),p(j+1,thickness),p(j+1,0))
     quad('#e8dfd1',p(j,thickness),p(j,thickness,true),p(j+1,thickness,true),p(j+1,thickness))
   }
 }
 arc(false,w,front)
 arc(true,d,side)
}

// The low parapet rises in a concave arc against the tall wall.
// The sign of the rise selects which end touches the upper room.
export function shoulders({quad},{at,height,point},rows,paint,near){
 const n=near?11:5
 for(const [l,r,rise,base=.284,depth=.224,run=.73]of rows){
   const ramp=(j,d,foot=false)=>{
     const a=j/n*Math.PI*.5,f=j<0?0:1-run*(1-Math.sin(a))
     const t=rise>0?l+(r-l)*f:r+(l-r)*f
     return point(at(t),height+(foot?-.063:base+(j<0?0:Math.abs(rise)*(1-Math.cos(a)))),d)
   }
   for(let j=-1;j<n;j++){
     for(const d of [0,-depth])quad(paint,ramp(j,d,true),ramp(j+1,d,true),ramp(j+1,d),ramp(j,d))
     quad(paint,ramp(j,0),ramp(j+1,0),ramp(j+1,-depth),ramp(j,-depth))
   }
   for(const j of [-1,n])quad(paint,ramp(j,0),ramp(j,-depth),ramp(j,-depth,true),ramp(j,0,true))
 }
}
