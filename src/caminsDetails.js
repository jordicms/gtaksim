import {ball,box,tube} from './art.js'
import {caminsPots,ecoPlants,barberaPosts} from './town.js'
import {pottedTree} from './desertDetails.js'

export function caminsDetails(opts){
 const {batch,height,palm,letters,stamp}=opts
 for(const p of caminsPots)pottedTree(opts,p,'#ece8d6','#cbc8b9')
 for(const [x,z] of barberaPosts){
   const y=height(x,z)
   batch.add(tube,'#282d2e',x,y+.39,z,.065,.837,.065)
   batch.add(tube,'#c4c6bf',x,y+.687,z,.069,.055,.069)
   batch.add(stamp,0xffffff,x,y+.042,z,.47,1,.47)
 }
 // Upper wall above the single-storey terrace, facing the entrance.
 letters('A V E N I D A',-1052.28,height(-1072.9,12.5)+5.04,-10.36,Math.atan2(10,1.9),6.95,1.02,null,'#fcf1d2')
 const [[px,pz],[x,z]]=ecoPlants
 palm(px,pz,7.19)
 const y=height(x,z)
 batch.add(stamp,0xffffff,x,y+.041,z,1.62,1,1.28)
 batch.add(tube,'#ca7044',x,y+.238,z,.256,.502,.256)
 batch.add(tube,'#e78756',x,y+.451,z,.285,.077,.285)
 for(const [u,v,w,h,a] of [[0,.817,.149,.506,0],[-.245,1.119,.175,.391,.61],
    [.258,1.34,.22,.337,-.52],[.05,1.51,.166,.338,.26],[.336,1.752,.128,.26,-.1]]){
   batch.add(ball,'#5b804a',x+u,y+v,z+.26*u,w,h,.107,-.37,0,a)
   for(let j=0;j<4;j++)batch.add(box,'#bbbf5c',x+u+(j%2-.5)*w*.67,y+v+h*(j/2-.59)*.731,z+.26*u-.107,.015,.029,.021)
 }
}

// Keep the marked speed cushion clear of the actual crossing further
// along Les Oliveres. The white comb is readable at road level.
export function oliveresMarks(road,a,point,strip,paint){
 if(road.id!==23958107||a[0]!==-1127)return
 strip(paint,point(49.25),point(50.28),6.45,0,.033,'#26262a')
 for(let j=0;j<9;j++){
   const off=.707*(j-4)
   strip(paint,point(49.32),point(49.74),.279,off,.042,'#f8f6df')
   strip(paint,point(49.8),point(50.19),.277,off+.123,.042,'#f8f6df')
 }
 // Short yellow strokes by the three bollards on the opposite kerb.
 for(let t=44.6;t<49;t+=1.17)strip(paint,point(t),point(t+.69),.118,8,.029,'#efc754')
}
