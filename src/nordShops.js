import {frontTools} from './frontTools.js'

const milk='#fcfaf2',sand='#e2c6a9',ochre='#a27b65',brass='#a38151',teal='#477c7c'
const dusk='#3a4040',navy='#1b3d60',azure='#3d7ab4',ruby='#c84133',leaf='#557432',lemon='#edb237'
const brown='#735242',pine='#305643',mint='#99afa2',slate='#6d7376',pink='#b24a69'

export function nordElevation(id,tools){
 const {c,r,write,beam,wall,bright,pane,doors,lamp,stock,glass,oval,leaves}=frontTools(tools)
 const sorbet=[ruby,lemon,mint,pink,milk,azure,leaf]
 function fan(x,y,w){
   for(let j=-4;j<=4;j++){
     c.save();c.translate(x,y);c.rotate(j*.24)
     oval(j%2?teal:'#72aeab',0,-w*.58,w*.121,w*.49);c.restore()
   }
 }
 function papers(x,y,w,h,cols){
   for(let j=0;j<3;j++)for(let i=0;i<cols;i++){
     const u=x+i*w/cols,v=y+h*j/3,dx=w/cols-2,dy=h/3-2
     const color=sorbet[(i*3+j)%7]
     r(i%2?milk:sand,u,v,dx,dy)
     r(color,u+1,v+2,dx-2,dy*.192)
     r(i%3?slate:teal,u+2,v+dy*.286,dx-4,dy*.42)
     r(dusk,u+2,v+dy*.73,dx-5,2)
     r(brass,u+2,v+dy*.85,dx*.7,1)
   }
 }
 if(id==='jimena'){
   wall('#efe3c6')
   pane(11,53,490,197,brown,6)
   for(let j=0;j<26;j++)r(brass,17+j*18.6,163,9,92)
   doors(203,64,104,192,pine)
   for(const x of [100,409]){
     beam(x-78,169,156,78,'#b99561')
     for(let j=-7;j<=7;j++)r('#73503877',x+j*10,175,3,68)
     r(milk,x-82,159,164,9)
     for(let j=-1;j<=1;j++){
       const u=x+j*44
       r(brown,u-1,51,2,47)
       oval(sand,u,99,15,12);oval('#ffeeac',u,105,6,6)
     }
   }
   beam(0,0,512,49,'#f3e7d2')
   bright('J I M E N A',256,22,280,33,'#513821','Georgia','500')
   write('VILLA DÁVALOS',256,41,151,9,brass)
   for(const x of [44,105,406,470])leaves(x,159,23)
 }else if(id==='jota-s'){
   wall(ochre)
   for(let i=0;i<32;i++)r(i%3?'#8f634c':'#977057',0,i*8,512,2)
   pane(128,49,375,123,brown,3)
   stock(280,76,185,79,[sand,teal,pine,ruby])
   r(milk,101,156,409,12)
   for(let j=0;j<27;j++)r('#50382c',112+j*15,171,2,85)
   r(sand,0,9,512,6)
   c.beginPath();c.moveTo(16,123);c.bezierCurveTo(45,99,70,145,111,118)
   c.strokeStyle=milk;c.lineWidth=3;c.stroke()
   write('MAR',58,148,63,12,sand)
   r(dusk,19,38,76,30);glass(22,41,70,24)
 }else if(id==='kiosco-pizarro-playa'||id==='gelats-villa-maria'){
   const print=id==='kiosco-pizarro-playa'
   wall(milk)
   for(let i=0;i<=18;i+=2)r(i%4?navy:'#31547a',i*27,0,27,256)
   pane(23,43,466,147,navy,2)
   beam(14,183,484,11,milk)
   beam(12,5,488,38,print?navy:ruby)
   for(let j=0;j<20;j++)r(milk,14+j*24,9,13,28)
   if(print){
     papers(34,66,182,114,6);papers(311,75,169,104,6)
     beam(207,110,108,13,milk)
     write('REVISTAS',264,116,91,11,navy)
     for(let j=0;j<7;j++)r(j%2?sand:milk,206,176-j*3,96,2)
   }else{
     for(let i=0;i<10;i++){
       const u=47+i*46
       r('#9f7f5a',u-4,116,8,32)
       oval(sorbet[i%7],u,105,17,28)
       oval('#ffffff8c',u-5,96,3,11)
       r(milk,u-15,154,30,7)
     }
     beam(138,196,236,48,ruby)
     write('HELADOS',256,220,217,33,milk)
   }
 }else if(id==='camping-azahar'){
   wall(milk)
   r('#ddd5bd',155,20,273,236)
   pane(21,62,99,116,teal,2,true)
   pane(167,57,99,120,brown,2)
   doors(275,36,93,217,brown)
   pane(372,62,48,116,brown)
   beam(28,13,105,38,azure)
   write('AZAHAR',80,32,93,20,milk,'Georgia')
   beam(226,8,146,24,teal)
   r('#a3bcab',236,19,128,2)
   r(brass,439,64,54,102)
   for(let j=0;j<2;j++)for(let k=0;k<3;k++){
     r(milk,443+j*25,72+k*31,21,26)
     r(k?azure:leaf,446+j*25,78+k*31,16,8)
   }
   leaves(189,223,27);leaves(407,225,38)
 }else if(id==='club-palasiet'){
   wall('#b08b75')
   pane(379,67,103,43,milk)
   r(sand,0,0,512,14)
   fan(202,61,36)
   write('CLUB PALASIET',205,79,306,25,'#4e4e49','Georgia')
   write('R E S T A U R A N T E',203,99,206,11,milk)
   // Painted branches extend below the small metallic shell.
   for(const [x,y,a,n] of [[266,240,-.36,5],[247,164,-1.34,8],[254,187,1.1,8],[345,144,.89,3]]){
     c.save();c.translate(x,y);c.rotate(a)
     r(sand,-1,-15*n,2.4,15*n)
     for(let i=1;i<=n;i++)for(const k of [-1,1]){
       c.save();c.translate(0,-i*14);c.rotate(k*.87)
       oval(i%3?milk:sand,0,-12,4.2,15);c.restore()
     }
     c.restore()
   }
   lamp(29,66);leaves(48,229,48)
 }else if(id==='el-palasiet'){
   wall('#cca98c')
   pane(15,76,482,173,brass,4)
   doors(175,77,164,177,brown)
   beam(3,0,506,75,'#dfc8a9')
   fan(255,33,26)
   bright('P A L A S I E T',256,51,350,28,dusk,'Georgia','500')
   write('WELLNESS  CLINIC  &  THALASSO',256,67,269,10,teal)
   lamp(49,39);lamp(462,39)
 }else if(id==='natural'){
   wall('#d6ae90')
   pane(7,46,499,209,milk,9)
   doors(215,51,83,205,brass)
   beam(0,0,512,46,'#e7d6ba')
   r(milk,0,5,512,26)
   write('RESTAURANTE',256,38,217,14,pine,'Georgia')
   for(const x of [61,164,351,452]){
     r(brown,x-1,47,2,49);oval('#edcd93',x,94,12,16)
     r(milk,x-28,171,56,41);r(sand,x-35,170,70,8)
   }
   r('#fbefc45c',10,57,492,110)
 }else if(id==='clinica-estetica'){
   wall('#e5d6be')
   pane(21,61,473,177,milk,5)
   r('#afcec8',27,114,460,79)
   doors(193,62,126,194,milk)
   r('#b7d7cf',199,114,114,79)
   fan(71,52,36)
   bright('CLÍNICA PALASIET',286,32,308,23,'#285653','Georgia')
   write('MEDICINA  ESTÉTICA',284,47,223,13,dusk,'Arial','400')
   for(const x of [66,144,370,449])fan(x,163,17)
 }
}

export function nordTrim({id},b,depth){
 const canopy=(color,y,len,drop=.083)=>{
   const d=Math.min(depth,len)
   if(d<.17)return
   b(color,256,y,d*.5,510,6,d,0,drop)
   b(color,256,y+6,d,510,10,.072)
   for(const x of [18,493])b(milk,x,y+2,d*.48,4,5,d,0,drop)
 }
 const posts=(color,top,bottom,xs,span=5)=>{
   for(const x of xs)b(color,x,(top+bottom)/2,.083,span,bottom-top,.139)
 }
 if(id==='jimena'){
   b('#f0e2c5',256,4,.214,512,7,.504)
   posts(pine,52,254,[12,203,307,498])
   for(const x of [100,410])b(milk,x,161,.156,164,7,.402)
 }else if(id==='jota-s'){
   canopy('#e2d3b7',40,1.156)
   posts(brown,45,256,[10,116,502])
   b(sand,304,162,.198,402,7,.458)
   for(let i=0;i<10;i++)b(brown,57,85+i*8,.043,88,2,.079)
 }else if(id==='kiosco-pizarro-playa'||id==='gelats-villa-maria'){
   canopy(milk,43,1.06,.02)
   b(milk,256,186,.161,489,6,.34)
   posts(navy,44,184,[22,256,489])
 }else if(id==='club-palasiet'){
   b(milk,256,7,.172,512,6,.351)
   for(const y of [65,110])b(milk,431,y,.071,111,5,.159)
   for(const x of [14,498])b(ochre,x,135,.112,23,243,.272)
 }else if(id==='camping-azahar'){
   canopy(milk,8,1.39)
   posts(milk,8,256,[151,426],12)
   for(let i=0;i<3;i++)b('#bd674b',286,234+i*8,.828-i*.158,244,6,.324)
 }else{
   const hotel=id==='el-palasiet',natural=id==='natural'
   canopy(natural?sand:milk,2,natural?1.373:hotel?.544:.347)
   posts(hotel?brass:milk,natural?46:68,250,hotel?[13,174,340,498]:natural?[10,215,298,500]:[20,194,319,489],6)
   if(!natural)for(const x of [178,337])b(brass,x,157,.12,3,34,.139)
 }
}
