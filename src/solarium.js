import {box,tube} from './art.js'
import {dist} from './geo.js'
import {summerShade,sunbed} from './sunbed.js'

import {poolFurniture,places} from './privatePools.js'

const styles=['#3c8994','#ca664c','#55849c','#86aca4']
const metal='#b3c2c7',porcelain='#f5ecd4'
let shadeMesh
export function furnishWater(blocks,detail){
 return (terrace,y)=>{
   const {long,ladder,seats,shade,seed,width}=poolFurniture(terrace)
   const frame=({x,z,dx,dz,yaw},shift=0,base=0)=>(
     shape,c,u,v,level,w,h,d,angle=0,rx=0,rz=0
   )=>{
     const batch=(shape===box&&w>.48||shape===tube&&h>2||shape===shadeMesh)?blocks:detail
     batch.add(shape,c,x+dx*(shift+u)-dz*(base+v),y+level,z+dz*(shift+u)+dx*(base+v),
       w,h,d,angle+yaw,rx,rz)
   }
   if(ladder){
     const add=frame(ladder,seed%2?.28*ladder.w:-.28*ladder.w)
     for(const u of [-.28,.28]){
       // The two uprights continue below the water. Only the first
       // rung remains visible above the waterline on the pool side.
       add(tube,metal,u,.391,.283,.031,.58,.031)
       add(tube,metal,u,-.146,.21,.031,.707,.031)
       const joint=i=>[.1225+Math.cos(i*Math.PI/6)*.2685,.561+Math.sin(i*Math.PI/6)*.207]
       for(let j=0;j<6;j++){
         const a=joint(j),b=joint(j+1)
         const angle=Math.atan2(a[0]-b[0],b[1]-a[1])
         add(box,metal,u,(a[0]+b[0])/2,(a[1]+b[1])/2,.056,dist(a,b)+.016,.056,0,-angle)
       }
     }
     add(box,metal,0,-.146,.04,.57,.047,.124)
   }
   if(!seats)return
   const centre=(width+.195)/2
   for(const u of places(seats)){
     const add=frame(long,u,centre)
     add(box,'#a69b83',.082,0,.005,1.988,.009,.764)
     sunbed(add,styles[seed%styles.length])
   }
   if(shade){
     shadeMesh??=summerShade('#45949a')
     const add=frame(long,0,centre)
     add(box,porcelain,0,0,.056,.47,.12,.47)
     add(tube,porcelain,0,0,1.077,.036,2.1,.036)
     add(shadeMesh,0xffffff,0,0,1.953,1.024,.94,1.024,seed%7*.19)
   }
 }
}
