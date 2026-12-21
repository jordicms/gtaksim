// Vertical sun screens, set forward from their shadow. Two faces per
// blade in the near mesh, one continuous shaded panel at skyline distance.
export function sunScreens({quad,panel},axis,spans,far){
 const {point,at}=axis
 for(const [t,w,y,h,c,d=.189,pitch=.136] of spans){
   const centre=at(t)
   panel(far?c:'#252b31',centre,y,d-.093,w,h)
   if(far)continue
   const n=Math.max(2,Math.round(w/pitch)),step=w/n
   for(let j=0;j<n;j++){
     const x=centre+(j-(n-1)*.5)*step,edge=x+.241*step
     panel(c,x,y,d,step*.482,h)
     quad(c,point(edge,y,d),point(edge,y,d-.096),point(edge,y+h,d-.096),point(edge,y+h,d))
   }
 }
}
