import {centreElevation} from './centreShops.js'
import {centreShops,centreSides,centreStoreys} from './shopStyle.js'
import {bayerElevation} from './bayerShops.js'
import {tomasElevation} from './tomasShops.js'
import {pinarElevation} from './pinarShops.js'
import {nordElevation} from './nordShops.js'
import {plazaElevation} from './plazaShops.js'
import {ribaltaElevation} from './ribaltaShops.js'
import {hotelElevation} from './hotelShops.js'
import {eurosolElevation} from './eurosolShops.js'
import {summerElevation} from './summerShops.js'
import {musicElevation} from './musicShops.js'
import {avenueElevation} from './avenueShops.js'
import {townElevation} from './oldTownShops.js'
import {shoreShops,townShops,avenueShops,avenueSides,musicShops,summerShops,eurosolShops,hotelShops,ribaltaShops,plazaShops,nordShops,pinarShops,tomasShops,tomasSides,bayerShops,bayerSides} from './shopStyle.js'
import {shoreElevation} from './shoreShops.js'

// A handful of characteristic elevations do not fit a strip of shop windows.
// Draw them in their own 512 × 256 cells. Positions here and in the projecting
// fittings below use the same local coordinates, viewed from the pavement.
export function elevationArt(c,id){
 const paint=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const oval=(color,x,y,w,h=w)=>{
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()
 }
 const text=(s,x,y,max,font,color)=>{
   c.textAlign='center';c.textBaseline='middle'
   c.font=font;c.fillStyle=color;c.fillText(s,x,y,max)
 }
 const shade=(a,b,y=30,v=225)=>{
   const g=c.createLinearGradient(0,y,0,v)
   g.addColorStop(0,a);g.addColorStop(1,b);return g
 }
 const dark='#272522',latte='#c5a477',white='#f3eee1'
 function window(x,y,w,h){
   paint(shade('#121d22','#436069',y,y+h),x,y,w,h)
   paint('#dbebe918',x+w*.15,y,w*.18,h)
   paint('#f4dfa21f',x+w*.38,y,w*.07,h)
   // Alpha is only a glazing mask, just as on the other panes.
   c.globalCompositeOperation='destination-out'
   paint('#000000a6',x,y,w,h)
   c.globalCompositeOperation='source-over'
 }
 function arch(x,y,w,h,r){
   c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+r)
   c.bezierCurveTo(x+w*.16,y-r*.29,x+w*.84,y-r*.29,x+w,y+r)
   c.lineTo(x+w,y+h);c.closePath()
 }
 function plaque(x,y,w,h,bg,ink,s){
   paint('#171d2280',x+2,y+4,w,h);paint(bg,x,y,w,h)
   text(s,x+w/2,y+h*.54,w*.87,'bold '+Math.floor(h*.55)+'px Georgia',ink)
 }
 function framed(x,y,w,h,r,ink,paintInside){
   c.save();arch(x,y,w,h,r);c.clip();paint(ink,x,y,w,h)
   paintInside();c.restore()
 }
 function leaves(x,y){
   for(let j=0;j<20;j++){
     const a=j*2.83
     oval(j%2?'#4a6446':'#38583b',x+13*Math.cos(a),y-13-16*Math.sin(a),6,9)
   }
   paint('#b26643',x-11,y-11,23,17);paint('#d3926f',x-12,y-11,25,4)
 }
 // Several entrances have markedly different proportions
 // from a retail display. Ground-floor elevations keep their own scale.
 if(centreShops.includes(id)||Object.hasOwn(centreSides,id)||Object.hasOwn(centreStoreys,id)){
   centreElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(bayerShops.includes(id)||Object.hasOwn(bayerSides,id)){
   bayerElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(tomasShops.includes(id)||Object.hasOwn(tomasSides,id)){
   tomasElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(pinarShops.includes(id)){
   pinarElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(nordShops.includes(id)){
   nordElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(plazaShops.includes(id)){
   plazaElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(ribaltaShops.includes(id)){
   ribaltaElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(hotelShops.includes(id)){
   hotelElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(eurosolShops.includes(id)){
   eurosolElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(summerShops.includes(id)){
   summerElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(musicShops.includes(id)||id==='neutral-side'||id==='vicente-side'||id.endsWith('-upper')){
   musicElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(avenueShops.includes(id)||Object.hasOwn(avenueSides,id)||id==='dental-side'){
   avenueElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(townShops.includes(id)){
   townElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(shoreShops.includes(id)){
   shoreElevation(id,{c,paint,window,text,oval,shade,framed,leaves})
 }else if(id==='restaurante-azahar'){
   paint('#f4f4ed',0,0,512,256)
   for(let j=0;j<3;j++){
     const x=17+j*90
     paint('#555048',x,48,79,159)
     window(x+3,52,73,149)
     paint('#9c9788',x+3,95,73,4)
     paint('#858171',x+33,96,3,106)
     paint('#b3aa96',x-3,203,85,5)
   }
   framed(299,43,137,231,77,'#c9cac4',()=>{
     paint('#9b9e91',316,68,99,188)
     window(318,71,95,184)
     paint('#9d9581',319,111,92,3)
     paint('#c5bca3',362,113,3,144)
     paint('#6e6341',356,160,1.3,36)
   })
   plaque(451,106,43,35,'#54759b','#f4f0e2','BAR')
   text('AZAHAR',154,27,178,'bold 25px Georgia','#455c4c')
   paint('#a55f42',0,245,512,11)
 }else if(id==='intelier-bonaire'){
   paint('#b96549',0,0,512,256)
   paint('#8b4937',0,0,512,8)
   for(let i=0;i<5;i++){
     const x=13+i*100,d=i===2
     paint('#6b4032',x,58,87,d?205:184)
     window(x+3,61,81,d?194:178)
     paint('#443129',x+40,61,3,187)
     if(!d){
       for(const side of [0,1])for(let f=0;f<6;f++)
         paint(f%2?'#efdec7':'#cebea7',x+(side?81-f*2.7:4+f*2.7),62,2.7,175)
       paint('#95533b',x-2,234,91,9)
     }else{
       for(let j=0;j<2;j++)paint('#c5b994',x+35+j*13,145,2,47)
     }
   }
   text('INTELIER',256,18,119,'bold 12px Arial',white)
   text('Bonaire',256,39,158,'24px Georgia',white)
 }else if(id==='hotel-albades'){
   paint('#ded3bd',0,0,512,256)
   for(let y=0;y<252;y+=22)paint('#ad9d813f',0,y,512,1)
   paint('#37342e',212,55,275,201)
   window(216,59,266,197)
   for(const x of [271,326,381,436])paint('#4e493e',x,54,4,202)
   for(let i=0;i<53;i++)paint(i%3?'#ae9680':'#c3ac95',i*10,3,7,32)
   text('ALBADES',110,108,155,'31px Georgia','#484239')
   text('HOTEL & SPA',110,133,117,'13px Arial','#484239')
   for(const x of [70,97,124,151])leaves(x,238)
 }else if(id==='camping-florida'){
   paint('#f4f5ea',0,0,512,256)
   paint('#356453',122,51,268,205)
   window(128,56,256,199)
   paint('#64917a',128,80,256,5)
   for(const x of [193,255,318])paint('#ebe8d3',x,54,4,202)
   for(const x of [8,400])for(let j=0;j<9;j++)for(let i=0;i<9;i++){
     paint('#918c7c',x+12*i,127+j*12,8,8)
     paint('#435844',x+12*i,127+j*12,7,7)
   }
   for(const x of [28,73,410,461])leaves(x,134)
   text('CAMPING',256,15,114,'bold 14px Arial','#345440')
   text('Florida',256,35,147,'italic bold 27px Georgia','#284938')
 }else if(id==='servigroup-trinimar'){
   paint(white,0,0,512,256)
   paint('#d7d2c8',0,48,512,2)
   for(let j=0;j<7;j++){
     const x=12+j*70
     paint('#c6bcaa',x,70,68,183)
     window(x+1.5,73,64,178)
     paint('#f3f0e6',x,186,66,8)
     if(j===3)for(const d of [23,45])paint('#c0a682',x+d,129,2,49)
   }
   text('HOTEL SERVIGROUP',256,14,156,'bold 12px Arial','#b72a6e')
   text('TRINIMAR',256,35,207,'bold 27px Arial','#b91965')
   for(const x of [81,137,364,420])leaves(x,248)
 }else if(id==='hotel-sunna'){
   for(let j=0;j<12;j++){
     for(let i=-1;i<5;i++){
       const x=i*115+j%2*54,y=j*22
       paint(['#958575','#8c7c6e','#827467','#7b736d'][(i+j*3+1)%4],x,y,115,22)
       for(let k=0;k<6;k++)paint(k%2?'#ede7ca14':'#34243218',x+(k*17)%30,y+1+k*3,87,1)
       paint('#3c363332',x,y,1,22)
     }
     paint('#3c36332b',0,j*22,512,1)
   }
   paint('#efeee6',0,0,512,38)
   paint('#33281b',245,54,231,204);window(250,61,222,199)
   for(const x of [300,407])paint('#f3f0ed',x,58,5,199)
   paint('#e8e2d6',306,133,99,18)
   text('sunna',117,112,171,'bold 44px Arial','#fff8e4')
   text('BENICÀSSIM',117,142,163,'16px Arial','#fff5dc')
 }else if(id==='veintiseis'){
   const rose='#cc8f80'
   paint(rose,0,0,512,256)
   for(const x of [90,422]){
     oval('#844e42',x,148,63,70);oval('#e5b3a5',x,142,63,69);oval(rose,x,145,62,68);oval('#713932',x,145,54,60)
     c.save()
     c.beginPath();c.ellipse(x,145,48,54,0,0,Math.PI*2);c.clip()
     window(x-50,86,100,115)
     for(let q=0;q<7;q++){
       const u=x-45+q*13
       paint(['#ce865a','#cfb799','#354439','#655754'][q%4],u,115,12,80)
       paint('#1c242539',u,122,4,70)
     }
     paint('#0f1416a2',x-50,94,105,109)
     text('Veintiséis',x,150,81,'italic bold 16px Georgia',white)
     c.restore()
   }
   framed(188,41,136,224,33,'#704136',()=>{
     paint('#9f8560',194,67,124,201)
     for(const x of [201,260]){
       paint('#bdab80',x,76,51,190)
       paint('#675636',x,223,51,4)
     }
     paint(dark,220,155,10,9);paint('#cdad73',222,159,9,38)
     text('26',283,99,36,'italic bold 22px Georgia','#392c1b')
   })
   paint('#3b3937',160,200,23,17)
   paint('#e1c7b5',160,99,12,14)
   paint('#2b2725',464,8,35,35)
 }else if(id==='la-taverna'){
   const olive='#937953'
   paint('#f7f3e8',0,0,512,256);paint(olive,0,202,512,54)
   framed(54,58,136,179,17,'#aa9d7d',()=>{
     window(60,63,124,160)
     for(let i=0;i<8;i++)paint('#78634d',64+i*16,50,2.4,195)
     for(const y of [74,164,203,219])paint('#998767',58,y,128,3)
     leaves(125,171)
   })
   framed(290,29,157,251,24,'#716142',()=>{
     paint('#ab9267',295,49,149,211)
     paint('#5b4f35',304,85,131,171)
     paint('#a18d66',306,87,64,171)
     paint(dark,321,121,22,18)
     window(372,86,59,182)
     paint('#9b8362',402,93,15,166)
   })
   plaque(196,128,85,33,'#867252',white,'La Taverna')
   paint(olive,456,137,42,52);paint(white,459,139,36,47)
   for(let j=0;j<9;j++)paint('#796553',467,144+4*j,22-j%3*3,1.3)
   plaque(467,71,26,13,'#25415a',white,'31')
 }else if(id==='4-bis-bistro'){
   paint('#414044',0,0,512,256);paint('#6bc7c3',0,62,512,194)
   paint('#212d2f',58,52,396,207)
   window(69,70,202,181);window(278,70,167,181)
   for(let j=0;j<23;j++){
     paint('#0f2127aa',70,70+j*7.7,198,4.7)
     paint('#84bbb875',70,71+j*7.7,198,1.3)
   }
   for(let y=116;y<202;y+=33){
     for(let i=0;i<8;i++){
       paint(i%2?'#75423d':'#66543e',294+i*18,y-19,10,19)
       paint(latte,297+i*18,y-25,5,8);paint(white,295+i*18,y-12,8,6)
     }
     paint('#ae8b61',290,y,145,4)
   }
   text('4 BIS',252,29,300,'bold 38px Georgia',white)
   text('BISTRÓ',378,34,91,'17px Arial','#b4d7cf')
 }else if(id==='carmelitano'){
   paint('#e5d7b4',0,0,512,256)
   for(const x of [38,398]){
     paint('#fff5d9',x-7,71,92,138);window(x,79,78,124)
     for(let i=0;i<6;i++)paint(dark,x+5+13*i,79,2.3,124)
     for(const y of [100,166])paint(dark,x,y,78,2.1)
   }
   paint('#f6ecd4',0,214,512,42)
   framed(156,48,200,230,62,'#bc9f74',()=>{
     framed(170,62,172,211,55,'#463429',()=>{
       for(let j=0;j<14;j++)paint(j%2?'#6c422c':'#805038',172+12*j,66,11,190)
       for(let i=0;i<2;i++){
         paint('#211f1a',179+i*78,121,72,5)
         paint('#211f1a',179+i*78,221,72,5)
         oval(latte,245+i*23,177,6)
       }
       paint('#231e1b',254,56,4,208)
     })
   })
   text('CARMELITANO',256,34,244,'bold 25px Georgia','#6a3726')
   plaque(362,123,30,44,'#846644',white,'12')
 }else if(id==='la-vina'){
   const wine='#8c293a'
   paint(wine,0,0,512,256)
   window(55,57,394,195)
   for(let y=99;y<=230;y+=34){
     paint('#6c442a',62,y,376,6)
     for(let i=0;i<20;i++){
       const x=72+i*18
       paint(i%3?'#1e3226':'#552f28',x,y-20,12,20)
       paint('#b39457',x+3,y-28,6,9);paint(i%4?'#d7c892':'#b2484a',x+1,y-16,10,10)
     }
   }
   paint('#0d1d1b72',61,58,386,194)
   window(219,61,113,215);paint(dark,214,59,6,198);paint(white,307,142,4,32)
   for(const [i,name] of ['LICORES','VINOS','CAVAS','CERVEZAS'].entries())text(name,479,78+i*17,48,'10px Georgia',white)
   text('La Viña',208,32,237,'italic bold 44px Georgia',white)
   text('Bodega',366,39,112,'italic 23px Georgia',white)
   for(let j=0;j<5;j++)for(let k=0;k<5-j;k++)oval('#eac997',47+k*9+j*4,25+j*9,4)
 }else if(id==='antonio-mata'){
   paint('#464750',0,0,512,256)
   paint('#3c1420',38,55,436,206)
   window(47,61,418,198)
   for(const y of [156,187]){
     paint('#c5a69c',63,y,380,7)
     for(let j=0;j<20;j++)oval(j%2?'#bd705d':'#a75944',76+j*19,y-9,11,6)
   }
   paint('#66232a',52,191,401,42)
   window(188,66,119,189)
   for(const x of [182,307])paint('#60262c',x,58,6,203)
   text('Antonio Mata',256,26,310,'italic bold 37px Georgia','#f08786')
   text('LOS PLACERES DE LA MESA',256,47,251,'11px Georgia',white)
 }
 paint(shade('#170e0768','#1f140000',0,30),0,0,512,30)
 paint(shade('#28190e00','#211a1755',225,256),0,225,512,31)
}
