import {kit,white,ivory,ink,wood,green} from './hotelGardens.js'
import {nordSites as sites} from './nord.js'
const cafe='#645345',stone='#dfd1c0',lino='#c9b396',gray='#575e62',glass='#385862'
const dark='#323f40',sky='#759da6'

function awning({b,t,o},x,z,w,side){
 const depth=2.197
 for(const s of [-1,1]){
   b(ink,x,z+s*depth,2.822,w+.078,.152,.113)
   b(lino,x,z+s*depth*.5,3.051,w+.086,.121,depth*1.028,0,s*.175)
   b(ivory,x,z+s*depth,2.746,w+.172,.059,.071)
   for(let j=0;j<2;j++){
     const u=x+w*(j-.5)
     b(stone,u,z+s*depth*.5,2.999,.127,.106,depth*1.017,0,s*.175)
     b(cafe,u,z+s*2.013,1.485,.095,2.941,.091)
     if((side===-1&&s===1)||(side===1&&s===-1)){
       const q=u+(j?-.112:.112)
       for(let i=0;i<4;i++){
         const p=q+i*.043
         b(i%2?stone:'#cdbdaa',p,z+s*2.011,.777,.069,1.369,.14,0,.131)
         b(i%2?ivory:stone,p,z+s*1.988,2.137,.077,1.483,.189,0,-.106)
       }
       b(cafe,q+.081,z+s*2.059,1.474,.268,.101,.261)
     }
   }
 }
 b(gray,x,z,3.225,w+.141,.118,.167)
 for(let j=0;j<3;j++){
   const u=x+w*((j+.5)/3-.5)
   t(cafe,u,z,2.918,.017,.595,.017)
   o('#e8d2a7',u,z,2.512,.223,.181,.223)
   o('#fff2c2',u,z,2.419,.149,.113,.149)
 }
}

function pot({o,t},x,z){
 t(ivory,x,z,.508,.259,.798,.319)
 for(let j=0;j<7;j++)t(white,x,z,.226+j*.097,.297+j*.009,.046,.289+j*.012)
 for(let j=-4;j<=4;j++){
   const angle=j*.109,y=1.48+Math.sin(j*.72)*.209
   t('#c2a371',x+j*.054,z,y-.115,.012,1.252,.012,0,0,-angle)
   o(j%2?'#dab87c':'#d7c8a9',x+j*.149,z+j%3*.073,y+.475,.066,.395,.061,0,.13*(j%3),-angle)
 }
}
export function villaSofia(view){
 const k=kit(view,sites.sofia)
 const {b,sign,t,o,seto,floor}=k
 floor('#779047',0,4.291,24.145,8.483,.021)
 b('#d5bfa6',2.668,3.821,.059,10.245,.124,7.44)
 b(white,2.663,-.534,1.721,10.472,3.493,.833)
 for(const x of [-1.347,1.754,4.737,6.712]){
   b(cafe,x,-.021,1.573,2.612,3.047,.204)
   b(dark,x,.114,1.572,2.441,2.851,.073)
   b(white,x,.202,2.521,2.496,.077,.089)
   for(const s of [-1,1])b(wood,x+s*.44,.205,1.571,.061,2.938,.073)
 }
 for(const x of [-2.471,7.978])b(ivory,x,3.466,1.696,.206,3.396,.179)
 for(let j=0;j<15;j++)b(j%3?'#4b403a':'#5f554c',2.625,.246+j*.391,3.192,10.291,.164,.411,0,.071)
 b(white,2.66,6.098,3.245,10.66,.214,.188)
 for(const x of [-2.551,-.107,3.586,7.896])b(white,x,6.087,1.655,.141,3.293,.171)
 for(let i=0;i<18;i++)b(white,-2.636+i*.613,3.451,3.477,.121,.113,6.113)
 // El mirador entre las adelfas y el lateral encalado al norte.
 for(const x of [-9.848,-6.966,-4.084]){
   b(gray,x,-.136,5.002,2.86,2.792,.666)
   b(glass,x,.213,5.097,2.711,2.461,.074)
   b(dark,x,.289,5.149,2.801,.092,.065)
   b(gray,x,.685,6.146,2.839,.101,1.274,0,.482)
   b(dark,x,1.214,5.809,2.869,.071,.162)
 }
 b(white,-6.951,-.102,6.734,9.127,.277,1.115)
 for(let i=0;i<16;i++){
   const u=-10.539+i*.506
   seto(i%2?'#3f592c':green,u,1.341,3.217,1.096,1.107,1.269)
   for(let j=0;j<3;j++)o(j%2?'#ee4f64':'#d93656',u+.183*j,1.913+.092*j,3.481+Math.sin(i*3+j)*.441,.14,.164,.146)
 }
 b(white,9.483,-.995,4.905,8.186,3.175,.345)
 for(const x of [6.671,8.681,10.66,12.432]){
   b(cafe,x,-.769,5.106,.958,1.747,.171)
   b(sky,x,-.642,5.105,.789,1.433,.103)
 }
 for(let j=0;j<17;j++)b(white,5.713+j*.46,-.315,3.962,.078,.833,.092)
 b(ivory,9.547,-.257,4.322,8.027,.1,.132)
 // El pabellón pequeño bajo las palmeras queda entre ambos salones.
 for(let j=0;j<16;j++)b(j%2?cafe:'#805b42',-2.117+j*.176,8.155,1.625,.166,3.241,.106)
 b(stone,-.721,8.192,3.404,3.121,.211,.429)
 for(const x of [-1.343,-.192]){
   b(gray,x,8.366,1.156,1.121,2.142,.341)
   b('#295183',x,8.584,1.253,.988,1.732,.124)
   for(let row=0;row<5;row++)
     for(let j=0;j<6;j++)b([white,'#5da699','#cb5745'][j%3],x-.379+j*.151,8.666,.618+row*.301,.117,.274,.087)
 }
 for(const side of [-1,1]){
   const z=side<0?9.708:19.675
   b('#927459',0,z,.029,18.586,.167,4.49)
   for(let j=0;j<46;j++)b(j%3?'#ac8663':'#b28b66',-9.044+j*.401,z,.111,.389,.036,4.414)
   for(const [x,w] of [[-6.724,4.93],[-1.738,5.047],[5.986,6.323]])awning(k,x,z,w,side)
   for(const x of [-8.794,-4.319,3.233,8.874])pot(k,x,z-side*1.768)
   if(side>0)for(const x of [-9.189,-4.319,3.233,8.946]){
     t(white,x,21.556,.616,.293,1.083,.363)
     seto('#4a6736',x,21.548,1.22,.798,.911,.882)
   }
 }
 b(cafe,-9.226,9.799,2.652,.102,.473,3.597)
 sign('VILLA SOFÍA',-9.288,9.798,2.651,3.529,.468,cafe,ivory,-Math.PI/2)
}
