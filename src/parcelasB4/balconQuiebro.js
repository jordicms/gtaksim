import {tile} from '../parcelasA/piezas.js'

// A change of depth in plan is shared by the lip, top, soffit and rail.
// Only the two ends of the run have returns. At distance the railing
// becomes a thin line, retaining the balcony's broken silhouette.
export function foldedBalconies({quad},{point,level,at},f,tiles){
 for(const {edge,from=1,to=from,rail='#303132',paint=f.trim,pattern='barras',guard=.945,bulge=0} of f.folded){
   for(let j=from;j<=to;j++){
     const y=j*level
     for(let k=1;k<edge.length;k++){
       const [t,d]=edge[k-1],[u,e]=edge[k],l=at(t),r=at(u)
       const a=(h,v=d)=>point(l,y+h,v),b=(h,v=e)=>point(r,y+h,v)
       if(r>l){
         quad(paint,a(-.121,0),b(-.121,0),b(-.121),a(-.121))
         quad(paint,a(.051,0),b(.051,0),b(.051),a(.051))
       }
       quad(paint,a(-.121),b(-.121),b(.051),a(.051))
       if(tiles&&bulge){
         // Kinked verticals in the old ironwork. One strip of the same
         // mask for each change of slope, straight returns at the ends.
         const rise=t=>.047+(guard-.047)*t
         const bow=(side,h,t,v)=>point(side,y+rise(t),h+v*bulge)
         const section=[[0,0],[.44,.733],[.695,1],[1,0]]
         for(let j=1;j<section.length;j++){
           const [t,v]=section[j-1],[u,w]=section[j]
           const p=(s,d,t,v)=>bow(s,d,t,d>.09?v:0)
           tile(tiles,pattern,p(l,d,t,v),p(r,e,t,v),p(r,e,u,w),p(l,d,u,w),rail,[0,t,1,u])
         }
       }else if(tiles)tile(tiles,pattern,a(.047),b(.047),b(guard),a(guard),rail)
       quad(rail,a(guard-.014),b(guard-.014),b(guard+.052),a(guard+.052))
     }
   }
 }
}
