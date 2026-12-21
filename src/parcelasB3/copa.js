import {tube,ball,Surface} from '../art.js'
import {random} from '../geo.js'
import {gardenTile} from '../parcelasA/jardin.js'

// Keep the existing detailed tree for isolated specimens. For the
// smaller trees behind hedges use the cut-outs already present in
// the garden sheet. No separate texture, billboard or per-tree mesh.
const leaf=['#fffcd7','#ecf5de','#e4e6d3','#cbdead','#fff4d3']
let fronds
// One folded frond fan shared by the low palms. Each blade has its
// own tip and its own orientation. No transparent stack on the mobile.
function fan(){
 if(fronds)return fronds
 const group=new Surface(),rng=random(18261)
 const colours=['#71973b','#7a993e','#9caf50','#728942','#628033','#99a452']
 for(let j=0;j<19;j++){
   const k=j/18,a=2.399*j,dx=Math.sin(a),dz=Math.cos(a),r=.787+.323*rng()
   const span=r*(3.46-k**4*1.841),h=r*(.995+1.754*k),droop=r*(2.658-k*1.87)
   const p=(u,v=0,t=0)=>[dx*span*u+dz*v,h*u+3.031*r*u*(1-u)-droop*u*u+t,dz*span*u-dx*v]
   const n=14
   // Each pair of leaflets shares one bent segment of the rachis.
   // Their inner edges follow that segment, including the narrowing tip.
   for(let i=0;i<n;i++){
     const l=i/n,u=(i+.94)/n,d=.475*(l+u)
     const start=(i-i%2)/n,end=start+2/n
     const w=.044-.034*start,t=.044-.034*end
     if(i%2===0)group.quad(p(start,-w),p(start,w),p(end,t),p(end,-t),'#acac58')
     const a=p(start),b=p(end),root=v=>a.map((value,k)=>value+(b[k]-value)*(v-start)/(end-start))
     for(const side of [-1,1]){
       const tip=(.183+.389*Math.sin(Math.PI*l))*(.823+.42*rng())*side*r
       const q=p(d+.083+rng()*.042,tip,-Math.abs(tip)*(.917+rng()*.337))
       group.tri(root(l),root(u),q,colours[Math.floor(rng()*6)])
     }
   }
 }
 fronds=group.geometry()
 fronds.deleteAttribute('uv')
 fronds.name='Fincas · palmera baja'
 return fronds
}
export function gardenTree({b,garden,height},x,z,h,width,palm,round=false){
 const y=height(x,z)-.245
 const rng=random((Math.round(x*53)^Math.round(z*279))>>>0)
 const wood=palm?'#836748':'#62513f',radius=palm?.172*width:Math.min(.161,h*.024)
 const stem=palm?h+.215:h*.567
 b.add(tube,wood,x,y+stem/2,z,radius,stem,radius)
 const ring=(angle,d,v,w,t)=>[x+Math.cos(angle)*d+Math.sin(angle)*w,y+v+t,z+Math.sin(angle)*d-Math.cos(angle)*w]
 if(palm){
   if(palm==='cut'){
     b.add(tube,'#765941',x,y+stem-.303,z,.255*width,.671,.255*width)
     b.add(tube,'#ceb287',x,y+stem+.032,z,.225*width,.031,.225*width)
     return
   }
   b.add(ball,'#775131',x,y+stem-.198,z,.374*width,.465*width,.374*width)
   b.add(fan(),'#f8ffed',x,y+stem,z,width,width,width,6.284*rng())
 }else{
   // The pruned trees in front of the Las Vegas lobbies have a
   // rounded crown at the end of a clear trunk, with short lateral
   // shoots. Keep the same number of quads as the spreading crowns.
   const span=h*width*.379
   for(let j=0;j<8;j++){
     const a=j*2.398+x,r=(.55+.47*rng())*span,top=h*(.627+.189*rng()+.231*j/8)
     const d=.604*r,dy=(top-.371*h)*.633
     const centre=ring(a,d/2,.397*h,0,dy/2)
     // Only trunks need round sections. Use the existing solid batch
     // for the eight small interior branches of each background tree.
     b.block(wood,...centre,.09,Math.hypot(d,dy),.101,-a,0,-Math.atan2(d,dy))
     for(let k=0;k<3;k++){
       const dir=a+k*1.047,start=ring(a,d,.397*h,0,dy-.183*h)
       const end=round?ring(a,k===2?r*.339:r*.812,k===2?h*(.931+.076*rng()):h*(.735+.107*rng()),0,0):
         ring(a,r*.854,top,0,0)
       const w=round?span*(k===2?.616:.707):span*(.625+.541*rng())
       const p=(at,v,t)=>[at[0]+Math.sin(dir)*w*v,at[1]+t,at[2]-Math.cos(dir)*w*v]
       if(round)gardenTile(garden,'brotes',p(start,-1,.213),p(start,1,.093),p(end,.762,r*.037),p(end,-.824,r*.024),leaf[(k+j)%5])
       else gardenTile(garden,'brotes',p(start,-.829,0),p(start,.829,0),p(end,1,r*.177),p(end,-1,r*.059),leaf[(k+j)%5])
     }
   }
 }
}
