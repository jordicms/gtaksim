import {box,tube,cone,ball} from './art.js'
import {courtFrame,courtStone,stairFlights} from './arcadeView.js'
import {terraceTable} from './beachBusinessView.js'
import {offset} from './ratlla.js'

const white='#fbfaf3',cream='#ead8ba',ink='#303237',blue='#235d94',navy='#314975'
const gold='#ecc476',leaf='#557338',bark='#885431',reed='#c19b66',mint='#84c4a0'
const half=Math.PI*.5

// The covered terraces span the public gallery. Keep the two open stairs
// to the lower floor free of foundations and place the posts on the piers.
function balconies(v){
 const {c,b,add,sign}=v
 const {origin:o,lo,hi,deck:y,depth:d,floor}=c
 const front=-4.674,back=-d-.81,mid=(lo+hi)/2,span=hi-lo
 b(cream,(front+back)/2,mid,y-.109,front-back,.219,span+.083)
 b(white,front,mid,y-.092,.221,.275,span+.096)
 // Angled shades sit on a thin white frame. Illumination and fabrics
 // differ on the sports bar and the open dining terrace next door.
 for(const z of [lo+.11,-6.32,-3.69,1.28,3.717,10.597,hi-.11]){
   const w=z<-3.7?.175:.214
   b(z<-3.7?ink:white,front-.225,z,y+1.55,w,3.13,w)
   b(white,(front+back)/2,z,y+3.089,front-back+.28,.139,.108)
   if(z===-6.32||z===1.28)continue
   b(blue,-d+.067,z,floor+1.63,.32,3.25,.214)
   b(white,-d+.067,z,floor+2.722,.377,1.035,.253)
 }
 function rail(x,a,e){
   const count=Math.ceil((e-a)/1.496)
   for(const h of [.236,.575,.996])b(white,x,(a+e)/2,y+h,.057,.058,e-a)
   for(let j=0;j<=count;j++)b(white,x,a+(e-a)*j/count,y+.496,.071,1.039,.061)
 }
 let start=lo
 for(const t of c.steps.filter(s=>s.up)){
   rail(front-.077,start,t.u-t.w*.5)
   start=t.u+t.w*.5
 }
 rail(front-.077,start,hi)
 for(const z of [lo,hi]){
   for(const h of [.236,.575,.996])b(white,(front-d)*.5,z,y+h,d+front,.058,.071)
   for(let i=0;i<5;i++)b(white,-d+i*(front+d)*.239,z,y+.496,.064,1.039,.061)
 }
 b(white,-7.285,1.31,y+1.416,5.199,2.833,.183)
 b('#d5c3a2',-7.29,1.211,y+1.46,4.914,2.562,.06)
 for(let j=0;j<39;j++)b('#f3e8cf',-4.825-j*.13,1.155,y+1.46,.036,2.54,.034)
 for(let j=0;j<2;j++){
   const z=lo+3.53+7.06*j
   // Tent roof with a low ridge and rolled white side cloths.
   for(const k of [-1,1]){
     b(j?'#426a94':'#39628f',-7.3,z+1.761*k,y+3.52,5.89,.104,3.61,0,k*.221)
     b(white,-7.32,z+3.457*k,y+3.015,5.878,.089,.092)
   }
   b(white,-4.43,z,y+3.081,.146,.204,7.035)
   b(ink,-4.305,z,y+2.882,.131,.538,7.024)
   const txt=j?'SPORTS BAR   ·   TV   ·   TAPAS Y MÁS':'H U L A    H U L A'
   sign(txt,offset(o,-4.226,z),y+2.892,6.759,.431,ink,gold)
 }
 const facing=offset(o,-7.34,lo-.11)
 facing[2]+=half
 sign('HULA HULA   ·   SPORTS BAR',facing,y+2.834,5.371,.568,ink,gold)
 for(const z of [lo+.77,-1.16]){
   add(o,tube,bark,-5.921,z,y+1.135,.045,2.27,.045)
   add(o,cone,'#467450',-5.921,z,y+2.33,1.026,.627,1.026)
   add(o,cone,'#dee2be',-5.921,z,y+2.256,.955,.469,.955)
   b('#995934',-5.919,z,y+.247,.467,.49,.478)
 }
 for(const z of [lo+.84,-4.64,.52,1.97,7.62,hi-.783]){
   b(bark,-5.069,z,y+.271,.475,.514,.571)
   for(let j=-2;j<3;j++)
     add(o,ball,j%2?'#81904c':leaf,-5.07,z+.103*j,y+.879,.071,.636,.089,0,.316*j)
 }
 const light=1.36,n=hi-light
 b('#d4b68a',-7.24,(light+hi)*.5,y+3.236,5.595,.081,n)
 for(let i=0;i<111;i++){
   const z=light+n*(i+.5)/111
   b([bark,reed,'#9b7952','#ceab76'][i%4],-7.27,z,y+3.202,5.632,.079,.102)
 }
 for(let i=0;i<8;i++){
   const z=light+.191+i*(n-.39)/7
   b(white,-7.235,z,y+3.108,5.62,.145,.096)
   if(i%2!==0){
     add(o,tube,ink,-5.511,z,y+2.884,.019,.51,.019)
     add(o,cone,ink,-5.511,z,y+2.583,.243,.218,.243)
     add(o,ball,'#ffe9ac',-5.511,z,y+2.453,.098,.125,.098)
   }
 }
 b(white,-4.434,light+n/2,y+3.028,.168,.34,n)
 sign('CASA SERGIO',offset(o,-4.336,11.3),y+2.986,6.308,.452,white,navy)
 b(white,-6.094,hi,y+1.147,2.818,2.267,.073)
 for(let j=0;j<16;j++)b(j%2?'#5994cc':white,-4.798-.176*j,hi-.058,y+1.166,.177,2.258,.066)
 for(const z of [4.808,17.503]){
   add(o,tube,white,-4.737,z,y+1.01,.058,2.05,.058)
   add(o,ball,'#fff2c9',-4.737,z,y+2.049,.239,.251,.239)
 }
 // Painted board beside the newspaper stand and vertical bakery blade.
 sign('EL PAÍS',offset(o,-8.45,7.11),floor+1.785,2.381,.254,mint,ink)
 const blade=offset(o,-8.421,3.657)
 blade[2]+=half
 b('#b83838',-8.421,3.657,floor+1.98,1.37,.439,.132)
 sign('PANADERÍA',offset(blade,0,.073),floor+1.98,1.356,.372,'#b83838',white)
 const frontP=offset(o,-7.821,-.272)
 for(let i=0;i<4;i++){
   const u=-.691+i*.456
   b('#a7654a',-8.077,.539+u,floor+.186,.25,.367,.429)
   add(frontP,ball,leaf,-.256,u+.803,floor+.414,.183,.212,.254)
   for(const k of [-1,1])add(frontP,ball,i%2?white:gold,-.147,u+.819+k*.11,floor+.552,.064,.074,.073)
 }
}

function bodega(v){
 const {c,b,add,sign}=v
 const {origin:o,lo,hi,deck:y,depth:d,floor}=c
 const mid=(lo+hi)/2,span=hi-lo,green='#5c744e'
 b(cream,-d-2.67,mid,y+.096,5.464,.238,span+.081)
 for(let i=0;i<3;i++){
   const z=lo+(i+.5)*span/3
   for(const k of [-1,1]){
     const x=-d-2.633+k*1.506
     b(green,x,z,y+.541,3.153,.108,span/3+.046,0,0,-.262*k)
     for(let j=0;j<18;j++){
       const t=z-1.865+j*.22
       b(j%3?'#718452':'#859855',x,t,y+.594,3.162,.082,.115,0,0,-.262*k)
     }
   }
   b('#9b9d65',-d-2.631,z,y+.991,.228,.166,span/3+.054)
 }
 // A white lattice and a shallow green roof mark the garage just
 // south of the entrance. Leave the dark apron level with the pavement.
 b('#8c8881',-5.69,6.531,.014,11.284,.03,5.151)
 for(const z of [4.25,8.769]){
   b(cream,-5.684,z,.392,11.343,.849,.245)
   b(white,-5.684,z,.843,11.369,.119,.331)
   for(let j=0;j<21;j++)b(white,-10.961+j*.376,z,1.261,.184,.753,.15,0,0,.341)
   b(white,-7.263,z,1.681,7.876,.088,.234)
 }
 b('#efe0bf',-12.14,6.51,1.138,2.025,2.346,4.744)
 b(ink,-11.088,6.51,1.119,.114,2.224,4.083)
 for(let j=0;j<14;j++)b('#584e41',-11.018,6.513,.091+j*.154,.05,.058,4.03)
 for(let i=0;i<20;i++)b(i%2?green:'#6b8655',-11.328,4.256+i*.243,2.295,4.584,.109,.234,0,0,-.139)
 // The fascia stays clear of the scallops and is legible from the road.
 for(const [z,len,s] of [[lo+1.332,2.66,'TAPAS'],[mid,6.258,'PATA NEGRA'],[hi-1.332,2.66,'MENÚ DEL DÍA']]){
   b(ink,-7.111,z,y-.292,.202,.683,len)
   sign(s,offset(o,-6.995,z),y-.192,len-.098,.443,ink,white)
 }
 b('#d8c39e',-8.086,mid,y-.263,2.363,.11,span+.035,0,0,-.139)
 for(const z of [lo+.268,hi-.268]){
   b(white,-6.966,z,floor+1.622,.133,3.28,.144)
   for(let n=0;n<9;n++)b(white,-7.82,z+.086,floor+.448+.214*n,1.762,.035,.075)
   for(let n=0;n<8;n++)b(white,-7.066-.219*n,z+.086,floor+1.31,.048,1.842,.075)
 }
 for(let j=0;j<41;j++)add(o,ball,'#eedbbb',-6.998,lo+.133+j*(span-.266)/40,y-.665,.077,.081,.163)
}

export function twoLevels(view){
 for(const court of view.plan.annex){
   const v=courtFrame(view,court)
   courtStone(v)
   stairFlights(v)
   if(court.number===152)balconies(v)
   else bodega(v)
 }
 for(const item of view.plan.dining){
   const {origin,x,z,y,palette}=item
   terraceTable(view,origin,x,z,y,palette)
 }
}
