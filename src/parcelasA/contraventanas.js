import {tile} from './piezas.js'

// Timber leaves lie against the wall when open. Keep the two panes,
// rails and edges distinct at oblique angles. Wall slots are unclipped.
export function woodwork(paint,a,f,tiles){
 const {at,point,level}=a
 const {slab,panel,quad}=paint
 for(const [t,w,b,h,c,s=.478,d=.146] of f.shutters||[]){
   const u=at(t)
   for(const k of [-1,1]){
     const x=u+k*(w*.5+s*.5+.057)
     slab(c,x,b,s,h,d,d-.064)
     if(!tiles)continue
     panel(c,x,b+.044,d+.004,s-.087,h-.083,'mallorquina')
     for(const g of [.09,.84])slab('#39332f',x-k*(s*.5-.008),b+h*g,.046,.122,d+.032,d-.063)
   }
   if(!tiles)continue
   const bars=w>1.91?6:w>1.3?4:3
   for(let j=0;j<=bars;j++)slab(c,u-w/2+w*j/bars,b,j===0||j===bars?.073:.032,h,.107,.079)
   for(let j=0;j<=4;j++)slab(c,u,b+h*j/4,w+.066,j===0||j===4?.049:.031,.109,.081)
 }
 // Arched lights over the 38. The fan and reveal are each drawn
 // against the same arc, with two horizontal muntins across the pane.
 for(const [t,w,b,h,c] of f.lights||[]){
   const x=at(t),r=w*.5,mid=b+h-r
   const k='#272729',glass=tiles?'#405359':k
   panel(glass,x,b,.067,w,mid-b)
   const q=(i,delta=0,z=.074)=>point(x+(r+delta)*Math.cos(i*Math.PI/12),mid+(r+delta)*Math.sin(i*Math.PI/12),z)
   const centre=point(x,mid,.074)
   for(let j=0;j<12;j++){
     quad(glass,centre,q(j),q(j+1),centre)
     quad(c,q(j),q(j+1),q(j+1,.064,.136),q(j,.064,.136))
     quad('#8d7f68',q(j,.064,.136),q(j+1,.064,.136),q(j+1,.074,.024),q(j,.074,.024))
   }
   for(const s of [-1,1])slab(c,x+s*(r+.027),b,.061,mid-b,.135)
   slab('#887b70',x,b-.046,w+.179,.046,.18)
   if(tiles){
     slab(c,x,b,.036,h,.112)
     for(const m of [.32,.66,1])slab(c,x,b+(mid-b)*m,w,.035,.114)
   }
 }
 // A separate little clay-tiled roof above the entrance. The two
 // angle braces tie back to the wall on either side of the door.
 for(const [t,w,y,d,r=.331,c='#50342c',braces=true] of f.hoods||[]){
   const x=at(t),n=Math.max(2,Math.round(w/1.26))
   for(let k=0;k<n;k++){
     const u=x+w*(k/n-.5),v=u+w/n
     const pts=[point(u,y,d),point(v,y,d),point(v,y+r,.016),point(u,y+r,.016)]
     if(tiles)tile(tiles,'tejas',...pts,'#e4ad85')
     else quad('#aa5738',...pts)
   }
   slab(c,x,y-.078,w,.079,d,d-.168)
   if(!braces)continue
   for(const s of [-1,1]){
     const u=x+s*(w*.5-.185)
     slab(c,u,y-.786,.079,.76,.119)
     const p=(j,o,z)=>point(u+j*.037,y+o,z)
     for(const j of [1,-1])quad(c,p(j,-.694,.053),p(j,-.613,.053),p(j,-.087,d-.144),p(j,-.16,d-.144))
     quad(c,p(1,-.694,.053),p(-1,-.694,.053),p(-1,-.16,d-.144),p(1,-.16,d-.144))
   }
 }
 for(const [t,w,d,y=.206,c='#94836e'] of f.stoops||[]){
   slab(c,at(t),-.245,w,y+.245,d)
   slab('#bbac95',at(t),-.253,w+.137,y*.449+.253,d+.308,d-.034)
 }
 for(const [t,y,d,drop,reach,c]of f.handrails||[]){
   const x=at(t)
   for(const s of [-1,1]){
     const p=(a,b,h=0)=>point(x+s*a*.032,y-drop*b+h,d+b*reach)
     quad(c,p(1,0),p(1,1),p(-1,1),p(-1,0))
     quad(c,p(1,0),p(1,1),p(1,1,-.068),p(1,0,-.068))
   }
 }
 for(const [t,w,d,c]of f.railPiers||[]){
   slab(c,at(t),level-.103,w,1.161,d+.028,d-.19)
 }
}
