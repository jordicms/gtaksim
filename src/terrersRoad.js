import {box,tube} from './art.js'
import {dist} from './geo.js'
import {atStop,inland,junction,margin,seaEdge,transition} from './terrers.js'
import {crossingSign} from './coastProps.js'

const white='#fbf6e5',red='#b6614e',cream='#e6d3bc'
const axis=t=>-3.31+1.16*transition(t)
export function avenueGround(view){
 const {at,height,plan,paint,asphalt,paving,elevated,place,batch}=view
 const {marks,cuts,cycle,walls,bays}=plan
 const b=(...args)=>place(box,...args)
 const left=t=>cycle(t)-1.11,right=t=>cycle(t)+1.11
 const kerb=t=>Math.min(left(t),margin(t))
 // A common mesh row at each gate and ramp keeps the cycle path continuous
 // around the two bus islands. Adjacent spans use identical end points.
 for(let i=1;i<cuts.length;i++){
   const a=cuts[i-1],end=cuts[i],z=(a+end)*.5
   const near=marks.some(m=>Math.abs(m.z-z)<1.9)
   const high=z>2074,h=high?.099:.016
   const point=(t,d,y)=>{
     const [x,v]=at(t,typeof d==='number'?d:d(t))
     return [x,height(x,v)+y,v]
   }
   function band(layer,l,r,y,color){
     layer.quad(point(a,l,y),point(end,l,y),point(end,r,y),point(a,r,y),color,(end-a)/6,1)
   }
   function edge(d,top,base=-.045){
     paving.quad(point(a,d,base),point(end,d,base),point(end,d,top),point(a,d,top),'#b6a48c')
   }
   const line=(d,w,y,c=white)=>band(paint,t=>d(t)-w/2,t=>d(t)+w/2,y,c)
   band(asphalt,inland,-1.7,.003,'#fdfdfd')
   band(asphalt,1.79,kerb,.004,'#ffffff')
   if(!junction(z)){
     const ramp=near?.037:.115
     band(paving,t=>inland(t)-2.09,near?t=>inland(t)-.9:inland,.115,'#ead3bd')
     if(near)band(paving,t=>inland(t)-.9,inland,ramp,'#be7359')
     band(paving,t=>inland(t)-.18,inland,ramp+.007,near?'#cb7a61':'#f1e2ca')
     edge(inland,ramp+.007)
     if(!near&&Math.floor(z/2)%2&&inland(z)<axis(z)-1.25)line(axis,.091,.022)
   }
   if(high)edge(kerb,h)
   if(kerb(z)<left(z))band(paving,kerb,left,h,near?'#c88064':cream)
   band(high?paving:paint,left,right,h,high?'#bfa894':red)
   const far=seaEdge(z)
   band(elevated,right,far,.124,'#ffffff')
   band(paving,t=>right(t)-.054,t=>right(t)+.114,.133,'#c38b6a')
   if(far-right(z)>2.79)band(paving,far-.81,far-.57,.132,'#bf8468')
   edge(right,.124,high?.099:-.012)
   if(high)band(paving,t=>kerb(t)-.075,t=>kerb(t)+.086,.118,'#e2c6a9')
   if(near){
     band(paving,right,t=>right(t)+.83,.139,'#b86a4d')
     continue
   }
   if(!atStop(z)){
     line(t=>kerb(t)-.115,.097,.027)
     line(t=>kerb(t)-.395,.088,.027)
   }
   if(z<2031&&(Math.floor(z/4)%2||z>1836&&z<1899))line(()=>0,.129,.027)
   if(!(Math.floor(z/2)%2))line(cycle,.073,h+.014)
   if(!high)line(t=>right(t)-.11,.087,.033)
 }
 for(const {a,b:end} of walls){
   const u=at(a,12.05),v=at(end,12.05),x=(u[0]+v[0])/2,z=(u[1]+v[1])/2
   const rot=Math.atan2(v[0]-u[0],v[1]-u[1]),l=dist(u,v)+.015
   const y=height(x,z)
   batch.block('#dec9aa',x,y+.224,z,.375,.718,l,rot)
   batch.block('#f2e3cd',x,y+.613,z,.458,.087,l,rot)
 }
 for(const {z,d,occupied} of bays){
   if(occupied)place(view.shadow,0xffffff,z,d,.023,2.77,1,5.62)
   const t=z-2.67*Math.cos(at(z)[2])
   b(white,t,d,.028,2.025,.014,.1)
   for(const k of [-1,1])b(white,t,d+k*.97,.028,.09,.014,.56)
 }
 for(const {z,dual} of marks){
   const far=right(z),lo=inland(z)
   if([1440.6,1907.4,2225.7,2593.1].includes(z))
     b('#ab5848',z,(lo+kerb(z))*.5,.037,kerb(z)-lo,.014,3.8)
   for(let d=lo+.36;d<far-.12;d+=.766){
     const y=z>2074&&d>kerb(z)-.185?.134:.058
     b(white,z,d,y,.413,.016,3.3)
   }
   for(const d of [lo-.45,far+.45])for(let i=-6;i<=6;i++)
     b('#e39a71',z+.221*i*Math.cos(at(z)[2]),d,d<0?.057:.156,.63,.016,.063)
   crossingSign(view,z,cycle(z+1.9)+1.39)
   if(dual&&!junction(z-2)){
     const x=lo-.32
     place(tube,'#839596',z-1.92,x,1.47,.052,2.94,.052)
     b('#899693',z-1.92,x,2.61,.76,.76,.066)
     b('#e2e0d5',z-1.88,x,2.62,.054,.77,.038)
   }
 }
 // The old two-way carriageway narrows at the approach to El Palmeral.
 // Chevrons stop before the side turning and the crossing.
 for(const z of [1193,1371,1522,1711,1851,1932,2014,2101,2273,2390,2488,2572,2680,2744]){
   const d=z<2036?1.43:0
   b(white,z,d,.039,.155,.018,2.65)
   for(const k of [-1,1])b(white,z-.845,d+k*.25,.039,.158,.018,1.21,.48*k)
 }
 for(const z of [2044.6,2048.5,2052.4,2056.3,2060.2,2064.1]){
   const d=2.31+(z-2044.6)*.023
   b(white,z,d,.048,.215,.014,.86,.75)
 }
}
