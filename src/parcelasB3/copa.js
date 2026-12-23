import {tube} from '../art.js'
import {random} from '../geo.js'
import {forma} from '../flora/palmera.js'
import {gardenTile} from '../parcelasA/jardin.js'

// Keep the existing detailed tree for isolated specimens. For the
// smaller trees behind hedges use the cut-outs already present in
// the garden sheet. No separate texture, billboard or per-tree mesh.
const leaf=['#fffcd7','#ecf5de','#e4e6d3','#cbdead','#fff4d3']
// La misma palmera del resto de la ciudad, a la talla de la parcela.
export function palmeraDeFinca(b,x,y,z,h,talla,giro){
 const [tronco,copa]=forma('canaria',1),grueso=.72*talla
 b.add(tronco,'#ddd6cd',x,y,z,grueso,h,grueso,giro)
 b.add(copa,'#e6ebe0',x,y+h,z,.95*talla,.95*talla,.95*talla,giro)
}
export function gardenTree({b,garden,height},x,z,h,width,palm,round=false){
 const y=height(x,z)-.245
 const rng=random((Math.round(x*53)^Math.round(z*279))>>>0)
 const wood=palm?'#836748':'#62513f',radius=palm?.172*width:Math.min(.161,h*.024)
 const stem=palm?h+.215:h*.567
 if(palm!==true)b.add(tube,wood,x,y+stem/2,z,radius,stem,radius)
 const ring=(angle,d,v,w,t)=>[x+Math.cos(angle)*d+Math.sin(angle)*w,y+v+t,z+Math.sin(angle)*d-Math.cos(angle)*w]
 if(palm){
   if(palm==='cut'){
     b.add(tube,'#765941',x,y+stem-.303,z,.255*width,.671,.255*width)
     b.add(tube,'#ceb287',x,y+stem+.032,z,.225*width,.031,.225*width)
     return
   }
   palmeraDeFinca(b,x,y,z,stem,width,6.284*rng())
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
