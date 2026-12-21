import {cornerPlan} from '../parcelasA/esquinero.js'
import {tile} from '../parcelasA/piezas.js'

// F5692. A continuous gallery turns the corner, without party walls
// between arches. The shorter return carries two lower bays and three
// narrower openings above. Only ground-floor piers are obstacles.
function intervals(span,count,width){
 const pitch=(span-width)/count
 return Array.from({length:count},(_,j)=>[width+j*pitch,(j+1)*pitch])
}

export function porticoFoot(p,i,spec){
 const {at,body,pillar}=cornerPlan(p,i,spec),{depth,post}=spec
 const m=(depth-post)/2
 const pier=[at(0,m),at(0,m+post),at(post,m+post),at(post,m)]
 return [body,pillar,pier]
}

export function whiteArcade({quad},block,i,f,low,tiles){
 const spec=f.whiteArcade,{width:w,depth:d,post:p}=spec
 const {at,x,z}=cornerPlan(block.p,i,spec)
 const h=block.h/2,tint=f.tone,shade='#d8c6b0',wall='#e2d5bf'
 const v=(a,b,y)=>{
   const [x,z]=at(a,b)
   return [x,block.base+y,z]
 }
 const plane=(c,s,t,u,r,y,k)=>quad(c,v(s,t,y),v(u,r,y),v(u,r,k),v(s,t,k))
 const ceiling=(y,c)=>quad(c,v(0,0,y),v(w,0,y),v(w,d,y),v(0,d,y))
 plane(tint,w,0,x,0,low,block.h)
 plane(tint,0,d,0,z,low,block.h)
 plane(wall,w,0,w,d,low,block.h)
 plane(wall,w,d,0,d,low,block.h)
 for(let n=0;n<2;n++){
   const floor=n*h,top=(n+1)*h,soffit=top-.224
   ceiling(soffit,'#c4b498')
   if(n)ceiling(floor,'#ca9167')
   const light=(a,b,y=0)=>v(a,b,floor+y)
   for(const [x,r,u,s]of [[w-.021,.646,w-.021,2.526],[.412,d-.024,1.937,d-.024]]){
     const pts=[light(x,r,.061),light(u,s,.061),light(u,s,2.471),light(x,r,2.471)]
     if(tiles)tile(tiles,'nogal',...pts,'#936d52')
     else quad('#674b3c',...pts)
   }
   for(const swap of [false,true]){
     const span=swap?d:w,count=swap?2+n:1
     const vertex=(t,y,r=0)=>swap?v(r,t,y):v(t,r,y)
     const sill=n?floor+.799:low
     const panel=(a,b,y,k,r=0,c=tint)=>quad(c,vertex(a,y,r),vertex(b,y,r),vertex(b,k,r),vertex(a,k,r))
     const reveal=(u,y,k)=>quad(shade,vertex(u,y),vertex(u,y,p),vertex(u,k,p),vertex(u,k))
     if(n){
       panel(0,span,floor,sill)
       quad(tint,vertex(0,sill),vertex(span,sill),vertex(span,sill,p),vertex(0,sill,p))
     }
     panel(0,span,soffit,top)
     for(const [a,b]of intervals(span,count,p)){
       const drop=Math.min(.724,(b-a)*.417),m=tiles?10:5
       panel(a-p,a,sill,soffit)
       if(a>p)panel(a-p,a,sill,soffit,p,shade)
       reveal(a,sill,soffit-drop)
       reveal(b,sill,soffit-drop)
       const arch=(j,r,level)=>{
         const angle=j*Math.PI/m
         return vertex(a+(b-a)*(.5-.5*Math.cos(angle)),soffit-(level?0:drop*(1-Math.sin(angle))),r)
       }
       for(let j=0;j<m;j++){
         quad(tint,arch(j,0),arch(j+1,0),arch(j+1,0,true),arch(j,0,true))
         quad(shade,arch(j,0),arch(j,p),arch(j+1,p),arch(j+1,0))
       }
     }
   }
 }
}
