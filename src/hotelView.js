import {sites} from './lodgings.js'
import {kit,ivory,sand,white,ink,wood,green,light,clay} from './hotelGardens.js'

// Balcony rails follow the actual wings. A single slab spans each row.
// Screen, planter and shutter positions stay stable across quality levels.
function wing(view,p,x,z,width,y,levels,bays,name,step=3.07){
 const {b,o}=kit(view,p)
 const bersoca=name==='bersoca',orange=name==='orange',montreal=name==='montreal'
 const length=width/bays,paint=orange?'#f4ebd0':bersoca?white:montreal?'#edc78d':'#cc643e'
 const post=montreal||bersoca||!orange?white:ink
 b(paint,x,z,y+step*levels/2,width,levels*step,.297)
 for(let j=0;j<levels;j++){
   const h=y+j*step,split=bersoca||orange&&j%3===2
   const depth=orange?1.18:bersoca?1.273:1.482
   if(!split)b(white,x,z+depth*.45,h,width+.18,.176,depth+.56)
   for(let i=0;i<bays;i++){
     if(bersoca&&i===bays-1&&j===levels-1)continue
     const m=x+(i+.5-bays/2)*length,tag=(i*59+j*93)%31
     const s=split?length*.814:length,glass=['#486268','#58757a','#31484b','#31474c','#495c61'][tag%5]
     if(split)b(white,m,z+depth*.469,h,s+.053,.166,depth+.39)
     if(!bersoca&&i>0)b(orange?'#544f42':ivory,m-length/2,z+.764,h+step*.437,.075,step*.837,1.35)
     b('#6b6053',m,z+.163,h+1.288,length*.692,2.351,.072)
     b(montreal||bersoca?white:wood,m,z+.211,h+1.256,length*.654,2.328,.09)
     b(glass,m,z+.267,h+1.253,length*.607,2.142,.036)
     b(post,m-length*.064,z+.304,h+1.293,.068,2.227,.061)
     if(tag<7)b('#ddd3bb',m,z+.328,h+1.782,length*.606,1.012,.059)
     else if(tag>=23)b('#d1c6b5',m+length*.177,z+.316,h+1.237,length*.243,2.081,.089)
     const rail=z+depth+.078
     if(bersoca){
       b((i+Math.floor(j/2))%2?'#e79258':'#c6d1d1',m,rail,h+.576,s-.063,.957,.037)
       for(const a of [-1,1])b('#ebebe2',m+a*(s-.067)/2,rail,h+.606,.056,.991,.072)
       b('#e5dfd1',m+length*.378,z+.379,h+2.008,.512,.54,.408)
       for(let n=0;n<3;n++)b('#736961',m+length*.378,z+.594,h+1.924+n*.082,.394,.033,.026)
     }else{
       for(const v of [.183,1.014])b(post,m,rail,h+v,s+.045,.049,.051)
       for(let n=0;n<7;n++)b(post,m+(n-3.5)*s/7,rail,h+.591,.034,.857,.036)
       if(!orange&&tag%4===0){
         b(clay,m+.389,rail-.163,h+.63,.782,.37,.31)
         for(let l=0;l<4;l++)o(l%2?green:light,m+.133+l*.192,rail-.11,h+.842,.193,.176,.129)
       }
     }
     b(post,m,rail,h+1.114,s+.051,.058,.063)
   }
 }
 b(white,x,z+.454,y+levels*step,width+.282,.24,1.636)
}
function lobby(view,p,x,z,w,y,h,n,paint){
 const {b}=kit(view,p),length=w/n
 b(paint,x,z,y+h/2,w,h,.176)
 for(let j=0;j<n;j++){
   const m=x+(j+.5-n/2)*length
   b('#465856',m,z+.116,y+h*.541,length*.882,h*.805,.077)
   b('#abc0be',m,z+.165,y+h*.739,length*.87,h*.335,.017)
   b('#fff4df',m,z+.17,y+h*.547,.071,h*.813,.064)
   b(white,m,z+.17,y+h*.641,length*.87,.061,.06)
 }
}
function tileCover(view,p,x,z,y,w,length,grade,rows=12){
 const {b,t}=kit(view,p)
 b('#945337',x,z,y,w,.16,length,0,grade)
 for(let j=0;j<rows;j++){
   const a=(j+.5-rows/2)*length/rows
   b(['#b65c39','#ce6c42','#b9664b'][j%3],x,z+a*Math.cos(grade),y+.115-a*Math.sin(grade),w+.08,.061,length/rows*1.04,0,grade)
 }
 for(let j=0,n=Math.round(w/.336);j<n;j++){
   const u=(j+.5-n/2)*w/n+x
   t(j%3?'#d57c52':'#b56543',u,z,y+.143,.081,length,.081,0,Math.PI/2+grade)
 }
}
function bonaire(view){
 const p=sites.bonaire,{b,t,sign,floor,seto}=kit(view,p)
 const roof='#ad5234'
 wing(view,p,8.94,-4.937,66.59,3.54,2,17,'bonaire',3.08)
 // Where the gatehouse meets the rooms, the roof edge follows the
 // cantilever. Brick-coloured walls continue behind the timber portico.
 for(const [x,w,z] of [[-9.599,29.442,.035],[19.736,15.3,.044],[34.43,15.55,-2.588]])lobby(view,p,x,z,w,.027,3.372,Math.round(w/3.91),roof)
 for(const x of [-14.14,1.583,30.398,39.16]){
   b(clay,x,-12.111,10.81,7.953,3.185,9.026)
   for(let i=-1;i<=1;i++)b('#633a2c',x+2.261*i,-7.545,11.132,1.321,1.943,.121)
   b('#bd6b47',x,-12.171,12.589,8.304,.241,10.095)
 }
 tileCover(view,p,1.243,-1.132,3.736,56.147,3.311,.22)
 tileCover(view,p,8.933,-5.51,9.9,66.94,3.352,.166,7)
 tileCover(view,p,12.01,1.778,3.218,6.889,3.59,.096,9)
 for(const x of [9.56,14.49]){
   b('#a34324',x,2.478,1.461,.344,3.121,.344)
   b('#edc59d',x,2.478,.246,.589,.548,.59)
   b('#f9c99e',x,2.478,2.948,.728,.191,.676)
 }
 b(wood,12.005,3.46,2.85,6.397,.23,.26)
 sign('I N T E L I E R',12.018,3.608,2.88,3.965,.412,wood,white)
 floor('#7b766b',12.05,22.72,5.86,45.399,.047)
 for(const s of [-1,1]){
   floor('#d2b799',12.015+s*4.157,22.38,2.64,44.684,.066)
   for(let j=0;j<8;j++){
     const x=12.02+s*6.04,z=5.1+4.719*j
     seto('#638041',x,z,.684,1.376,1.322,5.296)
   }
   for(let j=0;j<3;j++){
     const x=12.07+5.23*s,z=10.461+12.227*j
     t('#3c4646',x,z,2.168,.069,4.316,.064)
     b('#3c4646',x-s*.347,z,4.257,.809,.072,.126,0,0,.147*s)
     b('#f7deb0',x-s*.74,z,4.11,.354,.17,.329)
   }
 }
 b(white,20.98,43.483,1.32,6.248,1.349,.118)
 sign('I N T E L I E R',20.98,43.552,1.557,5.986,.627,white,ink)
 sign('Bonaire',20.98,43.555,1.056,2.567,.359,white,ink)
}
function montreal(view){
 const p=sites.montreal,{b,sign,floor}=kit(view,p)
 wing(view,p,12.34,-5.494,41.798,3.535,4,12,'montreal')
 lobby(view,p,17.521,.096,17.268,.038,3.172,5,sand)
 b('#99372e',-1.954,1.684,3.311,8.906,.271,3.435)
 for(let j=0;j<7;j++)b('#712b26',-5.8+j*1.317,1.73,3.153,.103,.119,3.44)
 b('#893733',11.064,.36,3.535,38.44,.162,.597)
 sign('HOTEL MONTREAL',-2.195,3.541,3.156,5.146,.484,'#843b32',ivory)
 b('#952f2c',.97,-9.443,16.181,14.148,.335,7.381)
 floor('#ddbf9c',.717,3.994,17.737,7.924,.081)
 floor('#d4c7b5',-2.391,8.507,5.08,2.093,.096)
 b(ink,-5.186,7.331,.779,1.13,1.61,.083)
 sign('BUFFET',-5.189,7.394,1.129,1.006,.39,ink,white)
 b('#c9c4bb',-8.781,6.512,1.037,.909,2.114,.135)
 sign('P',-8.78,6.602,1.651,.756,.719,blueSign,white)
}
const blueSign='#2c5e9c'
function bersoca(view){
 const p=sites.bersoca,{b,sign,floor,seto}=kit(view,p)
 wing(view,p,-.42,-4.596,25.729,3.616,4,6,'bersoca',3.084)
 b(white,-2.573,-10.397,16.091,16.928,1.137,6.452)
 for(const x of [-7.833,2.623])b('#675247',x,-3.344,16.359,.069,1.253,.078)
 sign('HOTEL BERSOCA',-2.6,-3.253,16.525,11.817,1.012,white,'#c35835')
 lobby(view,p,-9.28,-2.596,8.223,.012,3.443,3,ivory)
 b(white,0,1.466,3.239,6.658,.28,2.987)
 floor('#b5a389',0,6.414,6.081,12.776,.044)
 for(const k of [-1,1]){
   floor('#73924a',k*7.872,5.485,9.383,11.007,.06)
   for(let i=0;i<5;i++)seto(i%2?'#3b5f32':'#548342',k*(4.67+i*1.57),3.667+.782*(i%3),.883,2.681,2.092,2.274)
 }
 for(const x of [4.095,7.438])b(white,x,11.258,1.525,.107,1.652,.103)
 sign('HOTEL BERSOCA',5.786,11.348,1.805,4.282,.715,white,'#7e462b')
 for(let j=0;j<14;j++)b(wood,8.754+j*.433,11.307,1.274,.388,.716,.092)
}
function orange(view){
 const p=sites.orange,{b,sign,floor}=kit(view,p)
 // Each arm forms its own angle with the reception. The first storey
 // overlooks the circular drive and houses the buffet dining room.
 for(const [q,w] of [[[-577.25,1692,2.0781009],46.872],[[-546.85,1712.2,3.1626977],37.918]]){
   const {b:slab}=kit(view,q)
   wing(view,q,0,.192,w,6.817,5,Math.round(w/3.851),'orange',3.067)
   lobby(view,q,0,.148,w,3.417,3.144,Math.round(w/4.147),'#f1ebe2')
   slab(ivory,0,.299,6.716,w+.187,.322,.837)
   for(const h of [3.475,22.13])slab(white,0,.328,h,w+.149,.236,.923)
 }
 const wing1=[-578.2,1687.25,2.083799],wing2=[-549.3,1710.7,3.1515923]
 lobby(view,wing1,0,.068,44.382,.204,3.181,12,ivory)
 lobby(view,wing2,0,.072,19.998,.146,3.239,6,ivory)
 b(wood,0,.214,4.102,9.431,.523,8.146)
 b('#4b2d25',0,4.285,3.955,9.617,.827,.217)
 for(let j=0;j<9;j++)b('#32241f',(j-4)*1.072,.41,3.743,.173,.27,7.816)
 for(const k of [-1,1])b('#54433b',k*3.4,3.261,1.957,.238,3.966,.236)
 sign('I N T E L I E R',0,4.408,3.968,4.342,.516,'#4b2d25',white)
 floor('#d6c6ab',0,5.997,4.569,12.059,.067)
 floor('#86a550',-6.426,7.495,7.952,7.032,.053)
 floor('#8aab53',6.429,7.525,7.955,6.875,.049)
 b(ink,-4.146,9.091,.926,3.468,1.771,.163)
 sign('I N T E L I E R',-4.146,9.181,1.28,3.109,.516,ink,white)
 sign('Orange',-4.146,9.181,.717,2.121,.352,ink,'#edc494')
}
export function hotelView(view){
 montreal(view)
 bersoca(view)
 orange(view)
 bonaire(view)
}
