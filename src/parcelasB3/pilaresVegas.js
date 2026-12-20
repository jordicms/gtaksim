import {dist} from '../geo.js'
import {tile} from '../parcelasA/piezas.js'

const concrete='#c7c4be',white='#fbfaf3',underside='#cfc8ba',grey='#98958f',metal='#f5f4ed'
const balcony=3.33,end=4.116
// Metres within each outline, rather than a single scaled mesh at
// both addresses. The west side of BU 547 is shorter than BU 549.
function frame(p){
 const w=dist(p[0],p[1]),d=dist(p[0],p[3])
 const at=(u,v)=>[0,1].map(k=>{
   const a=p[0][k]+(p[1][k]-p[0][k])*u/w
   const b=p[3][k]+(p[2][k]-p[3][k])*u/w
   return a+(b-a)*v/d
 })
 return {at,w,d}
}
// Only the columns meet the garden. The two separate lift cores are
// still given by the inner outlines BU 548 and 550. The same vertices
// are used by the near mesh, skyline and walking/driving simulation.
export function towerBase(p){
 const {at,w,d}=frame(p),columns=[]
 for(const right of [false,true])for(const rear of [false,true]){
   const x=u=>right?w-u:u,z=v=>rear?d-v:v
   for(const [u,v]of [[.327,.326],[balcony+.017,.329],[.326,end+.018]]){
     columns.push(Array.from({length:6},(_,j)=>at(x(u+.194*Math.cos(j*Math.PI/3)),z(v+.194*Math.sin(j*Math.PI/3)))))
   }
   for(const u of [6.353,11.178]){
     columns.push([[u,.485],[u+.411,.485],[u+.411,.895],[u,.895]].map(([i,j])=>at(x(i),z(j))))
   }
 }
 return columns
}

export function towerSkin({quad},tiles,block,profile){
 const {p,base,h}=block,{at,w,d}=frame(p)
 const step=h/9,close=!!tiles
 const pos=([x,z],y)=>[x,base+y,z]
 const point=(u,y,v)=>pos(at(u,v),y)
 for(const col of towerBase(p))for(let j=0;j<col.length;j++){
   const a=col[j],b=col[(j+1)%col.length],top=col.length===6?h-.237:step-.16
   quad(white,pos(a,-1.684),pos(b,-1.684),pos(b,top),pos(a,top))
 }
 const deck=(u,v,x,z,y,c)=>quad(c,point(u,y,v),point(x,y,v),point(x,y,z),point(u,y,z))
 deck(0,0,w,d,step-.243,underside)
 deck(-.424,-.424,w+.424,d+.424,h-.355,underside)
 deck(-.424,-.424,w+.424,d+.424,h,'#c08c69')
 // Each corner is an L-shaped loggia. A single floor slab turns the
 // corner and the two rails stop at the very same round column.
 for(const x of [0,w-balcony])for(const z of [0,d-end])for(let n=1;n<9;n++){
   const y=n*step
   if(n>1)deck(x,z,x+balcony,z+end,y-.225,underside)
   deck(x,z,x+balcony,z+end,y,'#b8987a')
 }
 for(let side=0;side<4;side++){
   const longitudinal=side%2===0,span=longitudinal?w:d
   const reach=longitudinal?balcony:end,recess=longitudinal?end:balcony
   // Keep the side coordinate in the same west/east order on both
   // long faces. The central recess and the bay must not swap sides.
   const pt=(s,y,r)=>side===0?point(s,y,r):side===1?point(w-r,y,s):side===2?point(s,y,d-r):point(r,y,s)
   const wall=(l,r,b,t,v,c,name,to=v)=>{
     const q=[pt(l,b,v),pt(r,b,to),pt(r,t,to),pt(l,t,v)]
     if(close&&name)tile(tiles,name,...q,c)
     else quad(name==='luna'||name==='galeria'?'#87959a':c,...q)
   }
   const rail=(l,r,y,v)=>{
     if(close)wall(l,r,y+.041,y+.986,v,metal,'barras')
     wall(l,r,y+.96,y+1.031,v-.019,metal)
     wall(l,r,y,y+.082,v-.013,white)
   }
   const window=(x,y,b,depth=0,width=1.231)=>{
     const l=x-width/2,r=x+width/2,sill=y+.932,top=y+2.199
     if(close)wall(l-.067,r+.063,sill-.067,top+.112,depth+.029,'#a09f95')
     wall(l,r,sill,top,depth,b?'#fff9ec':'#edece8',b?'persiana':'galeria')
   }
   wall(-.424,span+.424,h-.355,h,-.424,white)
   wall(reach,span-reach,step-.243,step+.011,.079,concrete)
   for(let layer=1;layer<=8;layer++){
     const y=layer*step,z=layer===8?h-.354:y+step-.225
     const edge=layer>5?.213:.073
     for(const far of [false,true]){
       const l=far?span-reach:0,r=l+reach
       const index=longitudinal?(side===0?0:2)+(far?1:0):(side===3?0:1)+(far?2:0)
       const closed=profile.glass[index].includes(layer)
       wall(l,r,y-.23,y,-.012,'#e1dacd')
       wall(l,r,y,z,recess,'#bdb5a8')
       if(closed){
         wall(l+.058,r-.058,y+.034,z-.02,.222,'#d7e3ed','galeria')
         if(close)for(let k=1;k<4;k++){
           const u=l+reach*k/4
           wall(u-.022,u+.022,y,z,.192,white)
         }
       }else{
         wall(l+.442,r-.463,y+.129,z-.236,recess-.018,'#b7bfc6','luna')
       }
       rail(l,r,y,.063)
     }
     // Slightly faceted projecting window groups are present only up
     // to the ledge between storeys five and six. Retain the changing
     // depth at distance. Only near views need the mullions and shutters.
     const windowGroup=(l,r)=>{
       const mid=(l+r)/2,depth=layer<=5?-.326:.138
       const a=layer<=5?.177:.138,b=layer<6
       if(layer===8&&!longitudinal){
         wall(l,r,y,z,.774,grey)
         rail(l,r,y,.109)
         return
       }
       for(const [u,v,s,t]of [[l,mid,a,depth],[mid,r,depth,a]]){
         wall(u,v,y,y+step,s,concrete,null,t)
         const glass=(layer+profile.phase+side)%5===0||(layer===4&&side!==3)
         wall(u+.021,v-.017,y+.866,y+2.198,s-.039,glass?'#cfd7d8':white,glass?'galeria':'persiana',t-.039)
         if(b&&close)wall(u,u+.04,y+.845,y+2.216,s-.055,white)
       }
     }
     if(longitudinal){
       const left=reach+2.886,lo=span*.447,hi=span*.544
       windowGroup(reach,left)
       wall(left,lo,y,y+step,edge,concrete)
       wall(hi,span-reach,y,y+step,edge,concrete)
       const k=layer>5?1.121:.482
       wall(lo,hi,y,y+step,k,'#aaa7a0')
       wall(lo,lo,y,y+step,edge,grey,null,k)
       wall(hi,hi,y,y+step,k,grey,null,edge)
       if(layer>5){
         rail(lo,hi,y,edge)
         wall(lo+.471,hi-.448,y+.095,z-.316,k-.038,white,'persiana')
         wall(lo,hi,y-.174,y,edge-.071,concrete)
         quad(underside,pt(lo,y-.174,edge),pt(hi,y-.174,edge),pt(hi,y-.174,k),pt(lo,y-.174,k))
       }else window((lo+hi)/2,y,layer!==4,k-.029)
       for(const [a,b,n]of [[left,lo,2],[hi,span-reach,3]])for(let j=0;j<n;j++)
         window(a+(b-a)*(j+.5)/n,y,layer!==4&&(layer+side+j+profile.phase)%6!==0,edge-.048,j===2?1.478:1.259)
       if(layer===5){
         wall(left,span-reach,y+step-.154,y+step+.092,-.198,white)
         quad(underside,pt(left,y+step-.154,-.198),pt(span-reach,y+step-.154,-.198),
           pt(span-reach,y+step-.154,.485),pt(left,y+step-.154,.485))
       }
     }else{
       windowGroup(reach,span/2)
       windowGroup(span/2,span-reach)
     }
   }
 }
}
