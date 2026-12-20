// Paired masonry panels of small triangular openings. A backing in shade
// and real, sloping underside faces cast a different silhouette from the
// round-topped breeze blocks at the garden wall.
export function perforations({panel,quad,slab},{level,at,point,levels},items,far){
 for(const [t,w,b,h,n,m,colour,from=1,to=levels-1] of items){
   const x=at(t),dx=w/n,dy=h/m
   for(let floor=from;floor<=to;floor++){
     const y=floor*level+b
     panel('#666361',x,y,.046,w,h)
     if(far){
       for(let j=0;j<=m;j++)panel(colour,x,y+j*dy-.061,.084,w,.125)
       continue
     }
     for(const side of [-.5,0,.5])slab(colour,x+side*w,y-.026,.078,h+.061,.217,.049)
     for(let i=0;i<n;i++)for(let j=0;j<m;j++){
       const q=(s,v,d=.176)=>point(x-w/2+(s+i)*dx,y+(v+j)*dy,d)
       for(const k of [0,1]){
         const u=k?.886:.114
         quad(colour,q(k,0),q(u,0),q(u,.174),q(k,.174))
         quad(colour,q(k,.174),q(u,.174),q(.5,.885),q(k,1))
         quad('#b7afa4',q(u,.174),q(.5,.885),q(.5,.885,.046),q(u,.174,.046))
       }
       quad(colour,q(0,1),q(.5,.885),q(1,1),q(.5,1))
       quad(colour,q(.114,0),q(.886,0),q(.886,.174),q(.114,.174))
       quad('#ded9ca',q(.114,.174),q(.886,.174),q(.886,.174,.047),q(.114,.174,.047))
     }
   }
 }
}
