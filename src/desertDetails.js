import {box,tube,ball} from './art.js'
import {llauradors,barrel,desertPots,sagratPots,workshopFence} from './town.js'

const stone='#ded4be',white='#f3f1e7',cream='#e3d5b9',steel='#85888a',
 zinc='#51575a',oak='#935b31',iron='#353638',red='#a63b34'

// Follow the crossfall of the pavement as well as the longitudinal
// grade. The small gaps between blinds look into the fitted tables.
function diningRoom({batch,height,stamp,paving,strip}){
 const {x,z,yaw,span,depth,bays}=llauradors
 const c=Math.cos(yaw),s=Math.sin(yaw)
 const at=(u,d)=>[x+u*c+d*s,z-u*s+d*c]
 const step=span/bays
 const anchor=(u,d)=>height(...at(u,d))
 const grade=Math.atan2(anchor(span,0)-anchor(0,0),span)
 const floor=anchor(0,0)+.066
 const add=(g,col,u,y,d,w,h,b,pitch=0,roll=0)=>{
   const [px,pz]=at(u,d)
   batch.add(g,col,px,floor+y+u*Math.tan(grade),pz,w,h,b,yaw,pitch,roll)
 }
 strip(paving,at(0,depth/2),at(span,depth/2),depth,0,-.021,'#d7c6ad')
 add(box,oak,span/2,.006,depth/2,span,.135,depth,0,grade)
 for(let j=0;j<=bays;j++){
   const u=step*j
   add(box,white,u,1.31,depth,.082,2.77,.079)
   add(box,steel,u,.19,depth,.097,.36,.106)
   add(box,white,u,2.672,depth/2,.059,.105,depth+.135,.14)
   if(j===bays)break
   const t=u+step/2
   add(stamp,0xffffff,t,-.03,depth/2,step*1.74,1,depth*1.94)
   add(box,cream,t,2.773,depth/2,step+.009,.069,depth+.12,.14,grade)
   add(box,white,t,2.517,depth+.017,step,.169,.103,0,grade)
   add(box,cream,t,2.365,depth,step,.237,.051,0,grade)
   add(box,cream,t,.326,depth,step,.632,.039,0,grade)
   for(let h of [.709,1.684,2.266])add(box,white,t,h,depth,step,.076,.067,0,grade)
   add(box,white,t,1.474,depth,.043,1.587,.063)
   if(j===0||j===bays-1)for(let k of [-1,1]){
     const v=t+k*step*.25
     add(box,cream,v,1.975,depth,step*.49,.533,.026)
   }
   add(box,stone,t,.83,1.31,.831,.071,.804)
   add(tube,iron,t,.433,1.31,.067,.78,.067)
   for(let k of [-1,1]){
     const v=t+k*.641
     add(box,zinc,v,.38,1.31,.398,.432,.453)
     add(box,white,v+k*.205,.692,1.31,.047,.481,.473)
     add(tube,white,t+k*.229,.877,1.31,.13,.021,.13)
   }
   add(tube,'#346449',t,.968,1.503,.049,.212,.049)
   add(tube,'#345946',t,1.098,1.503,.022,.091,.022)
 }
 for(let u of [0,span]){
   add(box,cream,u,.334,depth/2,.054,.629,depth)
   for(let d of [.114,depth/2])add(box,white,u,1.41,d,.063,2.817,.063)
   for(let h of [.696,1.692,2.277])add(box,white,u,h,depth/2,.069,.061,depth)
   add(box,cream,u,2.431,depth/2,.061,.291,depth)
 }
}

export function pottedTree({batch,stamp,height,plants},[x,z],pot,lip){
 const y=height(x,z)
 batch.add(stamp,0xffffff,x,y+.038,z,1.57,1,1.45)
 batch.add(tube,pot,x,y+.271,z,.329,.59,.329)
 batch.add(tube,lip,x,y+.548,z,.354,.09,.354)
 batch.add(tube,'#564334',x,y+.599,z,.311,.024,.311)
 batch.add(tube,'#695137',x,y+1.052,z,.064,.926,.064)
 for(let j=0;j<7;j++){
   const a=j*2.39,h=j%3*.135
   batch.add(plants.Seto,j%3?'#4c742f':'#729338',x+.31*Math.cos(a),y+1.517+h,z+.29*Math.sin(a),.613,.635,.547,a)
 }
}
function pots(opts){
 const {batch,stamp,height}=opts
 for(const p of sagratPots)pottedTree(opts,p,'#cbbfae','#a89b88')
 for(const [i,p] of desertPots.entries())pottedTree(opts,p,i?oak:'#b85538','#803e29')
 const [x,z]=barrel,y=height(x,z)
 batch.add(stamp,0xffffff,x,y+.039,z,1.5,1,1.38)
 batch.add(tube,oak,x,y+.51,z,.309,1.05,.309)
 batch.add(tube,'#84552f',x,y+.52,z,.341,.714,.341)
 for(let h of [.104,.222,.818,.949]){
   const r=h<.152||h>.9?.327:.356
   batch.add(tube,iron,x,y+h,z,r,.05,r)
 }
 batch.add(tube,oak,x,y+1.05,z,.397,.059,.397)
 batch.add(ball,'#d4ba91',x,y+1.093,z,.094,.035,.087)
}

function fence({batch,height}){
 const {x,z,yaw,span}=workshopFence
 const n=7,step=span/n
 for(let i=0;i<n;i++){
   const u=z+(i+.5-n/2)*step
   const slope=Math.atan2(height(x,u+step/2)-height(x,u-step/2),step)
   const slat=(col,h,w,t,d)=>batch.add(box,col,x,height(x,u)+h,u,w,t,d,yaw,0,slope)
   slat(red,.28,step+.015,.638,.236)
   slat(iron,.622,step+.015,.071,.27)
   for(let y of [.762,1.399,2.114])slat(iron,y,step+.009,.038,.045)
   for(let j=0;j<14;j++){
     const t=u+(j/14-.5)*step,w=j?.015:.072
     batch.add(box,iron,x,height(x,t)+1.365,t,w,1.55,w,yaw)
   }
 }
 batch.add(box,iron,x,height(x,z+span/2)+1.365,z+span/2,.072,1.55,.072,yaw)
}
export function desertDetails(opts){
 diningRoom(opts)
 pots(opts)
 fence(opts)
}
