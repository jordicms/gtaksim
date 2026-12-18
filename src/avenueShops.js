import {southRow,paintSouthRow,trimSouthRow} from './avenueSouth.js'
import {marketRow,paintMarketRow,marketTrim} from './avenueMarket.js'
import {crossroads,paintCrossroads,trimCrossroads} from './crossingShops.js'

// The same 512 × 256 pavement view describes both the glass mask in the
// atlas and the dimensions of the projecting fittings in avenueTrim.
// Sources and observed dates are listed by shop in COMERCIOS.md.
const milk='#f8f6ea',ivory='#eaddc4',ink='#242628',metal='#38404a',steel='#aeb5b0'
const brass='#e3b15b',rust='#a65a42',cola='#482831',clay='#ba724b',sky='#30759c'
const ruby='#c03935',leaf='#718436',aqua='#62cac9',violet='#664885'
const toys=['#cb5760','#5388af','#f3c052','#86a65c','#ee9a5c','#d2ade2']
const goods=['#b14533','#ba8528','#658657','#984845','#fabb4c','#dcd382']
export function avenueElevation(id,tools){
 if(Object.hasOwn(southRow,id))return paintSouthRow(id,tools)
 if(Object.hasOwn(marketRow,id))return paintMarketRow(id,tools)
 if(Object.hasOwn(crossroads,id))return paintCrossroads(id,tools)
 const {c,paint,window,text,oval,shade,framed,leaves}=tools
 const bg=color=>paint(color,0,0,512,256)
 const stroke=(color,w,...v)=>{
   c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(v[0],v[1])
   for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
   c.stroke()
 }
 const bay=(x,y,w,h,frame=ink,k=5)=>{
   paint(frame,x,y,w,h);window(x+k,y+k,w-2*k,h-2*k)
   paint('#dbedf31f',x+k,y+k,w-2*k,7)
 }
 const pull=(x,y=150,color=steel)=>{
   paint(ink,x-1,y-2,5,39);paint(color,x,y,3,33)
 }
 const letters=(s,x,y,w,size,color=milk,font='bold',face='Arial')=>text(s,x,y,w,font+' '+size+'px '+face,color)
 const stripe=(color,y,h=4,x=0,w=512)=>paint(color,x,y,w,h)
 const slats=(color,x,y,w,h,pitch=6)=>{
   paint(color,x,y,w,h)
   for(let u=y+2;u<y+h-2;u+=pitch){
     paint('#22212561',x,u,w,1.3);paint('#ffffff49',x,u+1.6,w,1.3)
   }
 }
 const joint=(x,y,w,h,cx=58,cy=27)=>{
   for(let i=0;i<Math.floor(h/cy);i++){
     const top=y+i*cy
     paint('#442d2229',x,top,w,1.25)
     paint('#fceedd49',x,top+1,w,.7)
     for(let j=x+(i%2?.5:1)*cx;j<x+w-2;j+=cx)paint('#2a160c22',j,top,1,cy)
   }
 }
 const books=(x,y,n,pitch,colors=toys)=>{
   for(let i=0;i<n;i++){
     const h=14+(i*19+Math.round(y))%12,t=x+i*pitch
     paint(colors[i%colors.length],t,y-h,pitch-1,h)
     paint(whiteTint,t+1,y-h+2,pitch-3,3)
     if(i%2)oval(ivory,t+.44*pitch,y-6,Math.min(4,pitch*.2))
   }
   paint('#bc965d',x-3,y,n*pitch+4,4)
 }
 const whiteTint='#fbf7dfb0'
 const spot=(x,y)=>{
   paint(ink,x-9,y,18,4);paint('#ffdf9a',x-6,y+4,12,2)
 }
 const flowers=(x,y)=>{
   leaves(x,y)
   for(let k=0;k<8;k++)oval(k%3?'#d15351':ivory,x+Math.sin(k*2)*16,y-14-(k*11)%21,4,3)
 }
 const balcony=(x,w)=>{
   stripe(ink,224,6,x,w)
   for(let k=x+5;k<x+w;k+=10)stripe(metal,199,26,k,2)
   stripe(ink,199,4,x,w)
 }
 if(id==='bessones-patch'){
   bg(milk);stripe('#c59b89',59,2)
   const title='Bessones'
   for(let i=0;i<8;i++){
     const x=106+i*43
     oval('#4a3230',x,32,20,19)
     letters(title[i],x,33,30,26,ivory,'italic bold','Georgia')
     oval('#d7b6a4',x-9,20,1.5)
   }
   letters('patch',458,36,77,21,'#aa6568','italic','Georgia')
   bay(15,77,283,150,milk,7);bay(311,71,117,185,ivory);bay(428,71,72,185,milk)
   for(const x of [20,95,170,245])for(let i=0;i<5;i++){
     const y=114+i*19
     paint(toys[(i+Math.floor(x/23))%6],x+6,y,42,16)
     for(let j=0;j<4;j++)oval(ivory,x+10+j*10,y+6,2)
   }
   for(const x of [79,150,221])paint(whiteTint,x,83,4,135)
   for(const x of [85,220,371,465])spot(x,69)
   stripe('#d9a1a1',181,18,22,269);letters('TELAS   ·   TALLERES',157,191,224,12,milk)
   pull(416);flowers(319,245)
 }else if(id==='dental-side'||id==='clinica-dental'){
   const side=id==='dental-side'
   bg('#f4f4f1')
   stripe('#87838b',220,36);joint(0,221,512,35,side?136:68,16)
   const x=side?0:15,w=side?512:482
   bay(x,69,w,side?151:186,'#cbd1d7',side?1:6)
   paint(shade('#a4c7d7ac','#efefebcc',105,209),x,101,w,114)
   stripe(violet,98,8);stripe(violet,192,14);stripe('#8c729a',212,3)
   if(!side){
     letters('CLÍNICA DENTAL',256,29,443,32,violet)
     letters('B E N I C À S S I M',256,51,328,14,metal)
     for(const a of [142,373])paint(milk,a,69,7,187)
     pull(160,139,metal)
     oval(milk,266,143,39,33)
     for(const k of [-1,1])oval(violet,266+k*10,139,15,12)
     for(const k of [-1,1])stroke(violet,9,266+16*k,140,266+13*k,156,266+10*k,160)
   }
 }else if(id==='casagencia-inmobiliaria'){
   bg('#151819')
   letters('CASAGENCIA',256,30,430,33)
   letters('i n m o b i l i a r i a',322,53,285,15,aqua)
   stripe(aqua,62,3);stripe('#463f39',236,19)
   for(const x of [12,329]){
     bay(x,74,172,166,'#565b5b')
     for(let i=0;i<2;i++)for(let j=0;j<3;j++){
       const u=x+9+i*77,y=87+49*j
       paint(milk,u,y,70,43);paint(j===1?'#739fba':'#7ba3ad',u+3,y+3,64,26)
       paint(i===1?'#d6b788':'#e5e2c6',u+14,y+11,41,17)
       for(let k=0;k<4;k++)paint('#455763',u+17+9*k,y+16,6,9)
       paint(j===2?aqua:ink,u+6,y+32,35,4);paint(steel,u+48,y+32,16,5)
     }
   }
   bay(183,71,146,185,metal);pull(199)
   stripe('#14171da3',145,20,207,112)
   letters('CASAGENCIA',262,156,102,12)
   for(const x of [39,472])spot(x,69)
 }else if(id==='mama-bio-av-castello-56'){
   bg('#b6a54b');stripe('#607446',60,6)
   letters('Mamá Bio',244,35,368,45,'#29482f','bold italic','Georgia')
   for(const k of [-1,1])oval('#647941',426+k*10,34-k*4,11,7)
   bay(152,72,194,182,'#4e6339')
   for(const x of [13,350]){
     bay(x,73,146,164,'#4e6339')
     for(let i=0;i<3;i++)books(x+10,143+35*i,7,18,goods)
   }
   for(const x of [165,332])pull(x,157,brass)
   stripe('#e9deba9f',135,15,159,179)
   leaves(45,241);leaves(468,244)
 }else if(id==='abella'){
   bg('#c5bcb0');joint(0,0,512,224,97,32)
   letters('a b e l l a',233,36,215,34,ink,'400')
   letters('café i pastes',391,43,86,13,'#504134','italic','Georgia')
   bay(8,68,178,180,'#443531');bay(186,65,112,191,'#413933')
   bay(298,65,204,182,'#403637')
   for(const x of [26,76,121,168,325,382,439]){
     stroke('#d8bf841f',2,x,70,x,106);oval('#eec78d',x,109,6,4)
   }
   for(let i=0;i<3;i++){
     const y=152+i*24
     for(let j=0;j<10;j++)oval(['#a2683a','#cd8544','#dba969'][i],23+j*16,y-6,8,5)
     paint(steel,14,y,163,3)
   }
   stripe('#baa07e',203,32,13,170);pull(280,144)
   letters('abella',386,151,108,19,ivory,'400');leaves(470,232)
 }else if(id==='portal-castello-62'){
   bg('#d9cab0');joint(0,0,512,244,99,39)
   paint(shade('#776047','#978369'),51,37,406,218)
   bay(108,75,296,180,ink,13);stripe(ink,112,7,112,289)
   for(const x of [185,253,317])paint(ink,x,115,8,140)
   stripe(ink,175,10,109,294);pull(241,147,brass)
   paint('#96785b',224,10,65,28);letters('62',256,25,48,21,ivory)
   paint(metal,60,130,38,53)
   for(let i=0;i<6;i++)paint(steel,65,137+i*7,26,3)
   balcony(66,120)
 }else if(id==='telepizza'){
   bg('#ac252e');stripe('#ce2835',0,62)
   letters('Telepizza',209,35,280,39,milk,'bold italic')
   letters('PEDIDOS',416,34,98,14)
   stripe('#e8d0b1',59,7)
   bay(15,70,183,187,metal);bay(211,69,288,104,ink)
   for(const x of [257,355,454]){
     oval('#ba6f2e',x,120,40,36);oval('#eda855',x,119,35,31)
     for(let i=0;i<10;i++)oval(i%3?'#a23a27':'#54691f',x+23*Math.sin(i*1.35),119+21*Math.cos(i*1.7),5,4)
   }
   slats(metal,210,174,291,80,10)
   stripe('#ac252e',142,33,25,168);letters('PARA LLEVAR',106,160,146,15)
   pull(184,115)
 }else if(id==='oii-sushi'){
   bg(ink)
   for(let i=0;i<57;i++){
     const x=i*9
     paint(['#ae7646','#b77d49','#c08d5b','#d1985f'][i%4],x,0,8.8,i<7||i>49?158+i*23%42:65)
   }
   paint('#26282b',64,10,384,50)
   letters('Oii',145,35,84,38);letters('SUSHI',259,36,135,32);letters('Bar',368,39,63,22)
   bay(68,65,376,171,ink,4)
   for(const x of [88,172,266,323,405]){
     stroke('#373330',2,x,68,x,91);oval('#cb9a5d',x,94,10,7)
   }
   for(let i=0;i<8;i++)books(91+i*41,193,2,14,goods)
   for(const x of [164,248,348])paint(metal,x,68,4,179)
   window(253,73,91,181);pull(261)
   for(const x of [0,447]){
     paint(milk,x,218,65,38)
     for(let j=0;j<4;j++)for(let k=0;k<2;k++){
       const a=x+j*16+8,b=227+k*16
       stroke(ink,3,a-6,b,a,b-6,a+6,b,a,b+6,a-6,b)
     }
   }
 }else if(id==='mercadona-av-de-castello'){
   bg('#d0bfa5');joint(0,0,512,256,33,42);stripe('#efdbc2',211,45)
   const green='#196038'
   letters('MERCADONA',174,105,279,79,'#886e56','900')
   letters('MERCADONA',173,102,279,79,green,'900')
   oval(milk,356,92,16,39);oval(green,356,92,14,36);oval(ivory,356,92,13,33)
   for(const x of [351,357,362])oval(x===357?'#7b9631':'#ef9e30',x,91,4,11)
   stripe('#d0802c',101,12,347,19)
   bay(401,39,106,217,steel,4)
   stripe(green,26,28,394,118);letters('MERCADONA',452,41,99,19)
   for(const x of [423,450,476])paint(steel,x,54,2,201)
   stripe('#a6b858',154,8,404,103)
 }else if(id==='centeco-coop-v'){
   bg('#6b6b68');stripe('#aca8a0',0,62)
   letters('CENTECO',256,29,312,29,'#253441')
   letters('COOPERATIVA',257,48,179,12,metal)
   slats('#868887',14,68,124,187)
   bay(144,68,347,187,'#969fa0')
   for(const x of [259,375])paint(steel,x,68,5,186)
   stripe('#d5dad6b1',123,61,150,336)
   letters('centeco',373,149,154,21,metal)
   pull(247);leaves(407,239);leaves(476,246)
 }else if(id==='reber'){
   bg('#202324');stripe('#383737',0,63)
   letters('reber',243,32,211,42,milk,'bold');oval('#ad9b7a',326,43,5)
   stripe('#a6a6a2',62,3);stripe('#666564',237,19)
   bay(10,71,329,171);bay(344,68,154,189,metal,4)
   for(let j=0;j<2;j++)for(let i=0;i<2;i++){
     const x=29+i*148,y=97+j*68
     paint('#ccc9c1',x,y,132,44);stripe('#5d6260',y+33,7,x+5,122)
     for(let k=0;k<8;k++)paint('#877d6a',x+8,y+k*3+9,104,1)
     oval('#80b88a',x+121,y+13,3)
   }
   letters('climatización',420,116,122,13);pull(361)
   for(const x of [44,307,461])spot(x,68)
 }else if(id==='alimentacion-siomara'){
   bg('#c2b9ae');joint(0,0,512,256,59,25)
   paint('#b4312d',19,14,474,46)
   letters('ALIMENTACIÓN',140,37,223,23);letters('SIOMARA',372,38,190,27,ivory,'900')
   slats('#92928e',17,70,95,185);slats('#959691',381,70,115,185)
   bay(116,66,262,189,'#e5e3d6',7)
   for(const x of [131,282])for(let i=0;i<3;i++)books(x,133+39*i,8,11,goods)
   for(const x of [223,272])paint(steel,x,80,5,170)
   stripe(ruby,154,9,119,259)
   stripe('#777b7d',211,43,128,91);stripe('#777b7d',211,43,282,89)
 }else if(id==='b-travel'){
   const blue='#103898'
   bg('#f4f4f3');stripe(blue,0,74)
   c.save();c.scale(1.86,1)
   letters('B',60,38,53,49,milk,'900');oval('#a9c92e',85,52,7)
   letters('travel',166,41,134,41,milk,'600')
   c.restore()
   bay(16,75,480,182,milk,9)
   paint('#d7d1bc',200,168,250,59)
   paint(blue,200,170,250,7);letters('B travel',316,197,144,21,blue)
   for(const x of [192,339])paint(ivory,x,74,7,181)
   for(const x of [217,346]){
     paint(milk,x,94,105,63);paint('#7fcde0',x+6,99,93,43)
     oval('#fae2ad',x+68,129,30,8);oval('#eec875',x+26,109,9)
     stroke('#f6f5ee',3,x+37,111,x+68,107,x+73,102)
   }
   pull(171);leaves(420,232)
 }else if(id==='casa-juan'){
   bg('#d4be9e');joint(0,0,512,256,85,29)
   paint('#272623',145,4,223,55)
   letters('Casa Juan',257,36,191,34,milk,'italic bold','Georgia')
   for(let i=0;i<5;i++){
     const x=i*100+6
     bay(x,69,101,186,ivory,4)
     for(const y of [114,159])stripe('#d6d7ce',y,3,x,98)
     for(const u of [26,68]){
       paint('#856752',x+u-6,176,7,59);paint('#815d49',x+u-7,179,29,6)
       paint('#b0845e',x+u-10,203,32,6)
     }
     stripe('#eef1ea42',77,158,x+8,82)
   }
   window(211,77,91,178)
   stripe(milk,62,13);stripe(milk,223,28,8,189);stripe(milk,223,28,317,187)
 }else if(id==='nanos'){
   const lime='#b8c55d'
   bg('#f4f1ec');stripe('#bab3a4',68,188);joint(0,68,512,188,51,34)
   letters('Nanos',293,38,159,44,'#94a235','bold italic','Georgia')
   for(const x of [109,209,269,399]){
     paint(milk,x,70,32,21);slats('#67645d',x+1,71,30,18,4)
   }
   bay(40,91,99,165,lime,8);pull(119,158,ivory);leaves(128,179)
   paint('#56a3bb',141,121,34,53);letters('Nanos',158,136,32,10)
   for(const [x,w] of [[181,167],[380,119]]){
     bay(x,92,w,143,milk,4);stripe(lime,233,22,x,w)
     paint('#be9c76',x+6,201,w-11,6)
     paint('#6c4938',x+11,207,5,21);paint('#6c4938',x+w-16,207,5,21)
   }
   for(const k of [-1,1]){
     oval('#945435',232+k*11,151,7,8)
     oval('#c78b4b',232+k*13,185,7,13)
   }
   oval('#c78b4b',232,186,16,15);oval('#cd9d62',232,163,15,16)
   oval('#ffe6bb',232,168,10,7);oval(ink,232,165,3)
   for(const k of [-1,1])oval(ink,232+k*7,160,1.9)
   books(272,197,5,12);books(395,197,7,13);books(395,165,7,13)
   paint('#7eb9d1',451,13,57,51)
   for(let i=0;i<3;i++)oval(toys[(i+2)%6],472+i*7,31,9-i,13)
   paint(cola,474,45,10,8)
   for(const x of [48,194,408])spot(x,47)
 }else if(id==='orbe'){
   bg('#edece7');stripe('#7f6d63',227,29)
   letters('ORBE',254,28,193,35,metal)
   letters('P O D O L O G Í A',257,51,185,15,'#527c5c')
   oval('#609765',118,33,24);oval('#ecf3e7',124,30,11,16)
   for(const x of [13,313]){
     const w=x===13?299:186
     bay(x,72,w,183,steel)
     paint('#d9eeeb9e',x+5,114,w-10,118)
     stripe('#69945e',128,5,x+5,w-10)
   }
   letters('orbe',151,174,144,38,metal,'400')
   pull(328);leaves(267,231)
 }else if(id==='casa-celia'){
   bg('#e2e0d9')
   paint('#88705e',0,0,120,255);joint(0,0,120,256,41,37)
   bay(15,70,92,188,'#843b43');stripe('#843b43',116,6,17,85)
   paint('#843b43',56,70,6,186);letters('51',62,52,36,19,milk)
   for(let j=0;j<5;j++)stripe(steel,92+15*j,7,129,22)
   const maroon='#742b25'
   paint(maroon,157,48,230,9);bay(167,60,209,196,metal)
   slats('#9d9a8f',171,63,200,32)
   stripe('#999da0',159,63,184,105)
   stripe('#bd9c86',155,5,184,105)
   for(let i=0;i<4;i++)oval(goods[i],201+i*23,148,8,7)
   for(let i=0;i<4;i++)paint(ivory,320+i*11,185,4,33)
   paint(ink,383,82,69,104)
   letters('BRASERÍA',418,92,62,10);letters('Casa Celia',418,106,65,13)
   for(let i=0;i<5;i++){
     stripe(milk,118+10*i,2,389,24-i%2*4);oval(goods[i],431,119+10*i,9,5)
   }
   paint(ink,254,13,181,31);letters('CASA CELIA',345,29,170,24)
   for(let i=0;i<19;i++)oval(i%2?ruby:brass,385+i*3.5,179-i%5,2,6)
 }else if(id==='nomadas-kids'){
   bg('#d2a274');joint(0,0,512,256,26,8)
   paint(milk,97,9,331,53)
   const name='NÓMADAS'
   for(let i=0;i<name.length;i++)letters(name[i],154+i*29,31,29,27,toys[i%3])
   stroke('#cf6b70',3,139,49,191,46,228,48,284,43,335,45)
   letters('Kids',372,44,51,17,sky,'400')
   bay(101,65,323,192,'#cec8b6')
   slats(steel,106,65,313,22)
   for(const x of [112,304])for(const y of [152,183,215])books(x,y,7,15)
   for(const x of [224,296])paint(ivory,x,86,5,170)
   paint('#c37840',317,104,82,21);letters('juegos',356,116,78,15,milk)
   pull(238);leaves(79,233)
 }else if(id==='la-gaira'){
   bg('#723d2a');paint('#b5a689',0,0,159,255)
   for(let i=0;i<27;i++)paint('#342f2b',i*6,0,2.1,255)
   for(const x of [188,230,272,314]){
     bay(x,89,16,114,'#49302a',2)
   }
   slats('#292629',358,67,133,190);stripe(ink,4,62,224,288)
   const sand='#dec091'
   letters('LA GAIRA',372,44,235,34,sand)
   letters('PUB',369,20,45,13,sand)
   stripe(sand,18,3,259,73);stripe(sand,18,3,401,68)
   stroke(sand,4,458,13,470,19,458,25)
   stripe(ivory,53,21,0,226);stripe('#9d9c8b',73,5,0,225)
 }else if(id==='de-luxe-estilistas'){
   bg('#e6e3df');stripe('#716e6b',216,40)
   letters('DE LUXE',151,36,232,33,ink,'bold','Georgia')
   letters('ESTILISTAS',389,37,175,25,ink,'bold','Georgia')
   for(const x of [36,249,461])spot(x,12)
   for(const x of [19,322]){
     bay(x,67,171,153,milk)
     paint('#9b9e935f',x+23,77,92,93);oval('#282627',x+76,152,29,31)
     paint('#b6aca2',x+71,177,6,28);paint(ink,x+39,198,70,8)
     stripe(whiteTint,139,32,x+6,159);letters('DE LUXE',x+84,155,128,22,ink,'400','Georgia')
   }
   bay(206,65,102,192,metal);pull(291)
   oval(metal,255,124,6);oval(metal,270,124,6)
   stroke(metal,3,255,124,273,98);stroke(metal,3,270,124,251,98)
 }else if(id==='tic-toc'){
   bg('#9a9080');stripe(ink,0,66);letters('Tic Toc',255,32,214,44,ivory,'italic','Georgia')
   letters('BAR',81,31,86,17);letters('RESTAURANTE',411,32,132,14)
   for(const [x,w] of [[12,258],[320,174]]){
     bay(x,69,w,186,metal)
     slats('#464544',x+2,71,w-4,38)
     for(const u of [x+22,x+w-24])oval('#f5bb78',u,122,6,8)
   }
   for(let j=0;j<2;j++)books(22,146+29*j,10,14,goods)
   stripe('#863d24',178,40,20,236)
   stripe(milk,64,14)
   letters('Tic Toc',399,164,103,23,ivory,'italic','Georgia')
   pull(344);flowers(296,238)
 }else if(id==='el-corralet'){
   bg('#c5ad8f')
   // Broken joints in the exposed stone, larger blocks around the arch.
   for(let i=0;i<18;i++)for(let j=0;j<15;j++){
     const x=j*39+(i%2?18:0)-24,y=i*15
     paint(['#d0bfa5','#ad9683','#bfa689','#c9b390','#ddc9aa'][(j*31+i*7)%5],x,y,37,14)
     paint('#72463561',x,y+13,38,2)
     paint('#fff1daad',x+4,y,31,1.3)
   }
   framed(30,53,156,204,67,'#b48869',()=>{
     framed(46,66,119,189,49,ink,()=>window(46,65,123,190))
   })
   bay(221,86,112,157,ivory);bay(361,86,110,157,ivory)
   for(const x of [259,404]){oval('#eec680',x,127,11,7);spot(x,62)}
   paint('#41342b',172,16,284,32)
   letters('EL CORRALET',318,32,260,20,ivory,'bold','Georgia')
   pull(139);leaves(209,235)
 }else if(id==='lucio'){
   bg('#f1ece2')
   slats('#c0bdb7',51,71,411,187)
   letters('Tasca',113,31,96,23,ink,'italic','Georgia')
   letters('LUCIO',283,32,216,39,ink)
   for(let i=0;i<5;i++)oval('#667851',431+17*Math.sin(i),20+i*6,10,4)
   stripe('#ada294',66,5,45,426)
 }else if(id==='elvetia'){
   bg('#aea49b');joint(0,0,512,256,80,40)
   stripe('#6b6059',0,58)
   letters('Elvetia',252,35,232,46,ink,'italic bold','Georgia')
   letters('Elvetia',250,32,232,46,milk,'italic bold','Georgia')
   stripe('#524c49',222,35)
   bay(37,76,290,146,'#dcd7d0');bay(328,74,112,182,ink)
   for(let i=0;i<4;i++){
     paint('#f4dec6',67+i*59,123,47,63)
     oval(i%2?'#976c4d':'#4c3733',90+i*59,147,17,20)
     oval('#c1976d',92+i*59,150,12,16)
   }
   stripe('#c0b2a1',188,6,43,278)
   for(const x of [40,327,435])paint('#a09384',x,74,6,167)
   pull(418)
   paint(metal,52,55,26,17);letters('6',65,64,16,12)
 }else if(id==='bar-malaje'){
   bg('#523424');stripe('#291f22',0,62)
   letters('BAR MALAJE',256,33,270,39,milk,'900')
   for(const x of [83,428]){
     oval(milk,x,32,24,19);oval(ink,x,32,21,17)
     letters('22',x,32,33,18,milk,'bold italic','Georgia')
   }
   for(const y of [6,59])stripe(ivory,y,2)
   for(const x of [6,305]){
     bay(x,64,201,192,'#b34139',7)
     for(const u of [x+18,x+183])paint('#cf9b6b',u,72,5,183)
     for(const u of [x+50,x+105,x+152])oval('#e2a353',u,114,11,6)
   }
   books(35,149,10,14,goods);stripe('#815133',157,35,24,174)
   paint('#251e1d',209,63,94,192)
   for(const x of [216,296])paint(ivory,x,74,2,172)
   for(const [s,y] of [['DE TASCAS',91],['Y MALAJE',109],['TAPAS',163],['CERVEZAS',186]])letters(s,258,y,71,14)
   stripe(milk,130,2,224,65);pull(332,145,brass)
 }else if(id==='electricidad-fuentes'){
   bg('#d4a687');stripe('#b5866c',226,30)
   bay(24,56,143,199,'#d0b99a')
   for(let j=0;j<5;j++)paint(metal,34+25*j,60,4,190)
   slats('#c6997b',196,94,52,33,5);paint('#d7d4be',185,149,73,106)
   paint(milk,252,31,213,101)
   oval('#cfb45e',297,70,29);oval(milk,297,70,23)
   letters('F',297,70,34,32,'#c7a746','900')
   letters('INSTALACIONES',386,53,131,14,ink)
   letters('ELÉCTRICAS',386,70,131,14,ink)
   letters('Fuentes',359,107,186,30,ink,'bold italic')
   for(const x of [257,460])for(const y of [35,126])oval(steel,x,y,2.4)
   pull(140)
 }else if(id==='muebles-bellido'){
   bg('#d5bba0');stripe('#e2d4bd',97,120)
   stripe('#c2ac98',215,41);stripe('#917e66',52,6)
   slats('#d1c4ab',25,83,159,165,5)
   paint('#b6a48a',300,124,111,41)
   for(let i=0;i<8;i++)paint(metal,303+i*14,123,4,43)
   paint('#ede0cb',48,18,324,33)
   letters('MUEBLES BELLIDO',210,35,304,27,'#684d36','bold','Georgia')
   stripe('#63584c',69,3,7,475)
 }else if(id==='caravanas-tauro'||id==='carpinteria-lopez'||id==='heliodoro'||id==='sport-salut'||id==='cooperativa-san-antonio'){
   // Wide, single-storey sheds in Isaac Peral and Mas dels Frares.
   const garage=(x,w,y=94,color='#969a94')=>{
     paint(metal,x,y,w,256-y)
     for(let u=x+2;u<x+w-4;u+=4){
       paint(color,u,y+4,3.8,253-y);paint('#ffffff59',u,y+4,.56,248-y)
     }
     stripe('#22272a44',y+77,187-y,x+2,w-5)
   }
   const daylight=(x,w,y=91)=>{
     bay(x,y,w,59,steel,3)
     for(let u=x+6;u<x+w-1;u+=7)paint('#6e7879',u,y+3,1,55)
     stripe('#7b8184',y+24,2,x,w)
   }
   const corrugated=(x,y,w,h)=>{
     paint('#e6e3d8',x,y,w,h)
     for(let u=x+1;u<x+w-1;u+=4){
       paint('#afada9',u,y,.8,h);paint(milk,u+1,y,.8,h)
     }
   }
   if(id==='caravanas-tauro'){
     bg('#cb8962')
     corrugated(0,8,512,61);stripe('#9b523a',0,7);stripe('#94503a',69,5)
     letters('Caravanes',98,39,159,48,rust,'400','Georgia')
     letters('Tauro',253,39,112,53,rust,'italic bold','Georgia')
     bay(62,157,65,100,milk,4)
     for(const x of [75,95,115])paint(ivory,x,160,1.7,95)
     stripe(milk,177,3,63,63)
     daylight(150,66);daylight(229,68)
     garage(328,120,87,'#d6d2c8');stripe('#a47354',242,12,2,54)
   }else if(id==='carpinteria-lopez'){
     bg('#e6e7dc');stripe('#4d87bc',187,70)
     corrugated(0,0,512,62)
     letters('JOSÉ RAMÓN LÓPEZ',256,41,390,32,'#436180')
     letters('CARPINTERÍA   ·   MOBILIARIO DE COCINA',256,82,475,29,'#315a89')
     daylight(44,76,108);daylight(153,76,108)
     letters('PUERTAS',318,122,115,21,sky)
     letters('DE INTERIOR',318,146,112,17,sky)
     bay(403,116,69,139,ivory,5);pull(418,180)
   }else if(id==='heliodoro'){
     bg('#cf8e66');corrugated(0,5,512,79)
     stripe(rust,0,5);stripe(rust,84,5)
     letters('CERRAJERÍA',112,43,184,30,ink,'400')
     letters('Heliodoro',347,26,183,25,ink,'italic')
     letters('Ballesteros',353,52,203,26,ink,'italic')
     daylight(35,66,112);daylight(134,82,112)
     garage(264,210,91,'#b9b09b')
     bay(332,192,50,62,metal,4)
   }else if(id==='sport-salut'){
     bg('#3a3b3e');corrugated(0,3,512,58)
     for(let i=0;i<4;i++)slats('#282a2d',258+i*60,69,36,32,4)
     letters('ESPORT SALUT',217,28,318,33,'#43444b','900')
     letters('FITNESS CENTER',217,48,183,12,rust)
     bay(11,97,278,162,ink,6)
     for(let i=0;i<4;i++){
       const x=54+i*61
       stroke('#8a8b81',4,x,136,x-15,210,x+35,210,x+18,125)
       paint('#aaa192',x-11,157,39,2)
       for(const y of [159,181])for(const u of [x-7,x+23])oval(ink,u,y,8,11)
     }
     bay(346,116,102,140,ink);stripe(steel,205,5,353,88)
   }else{
     bg('#d5cca2')
     for(let i=0;i<170;i++)paint('#f5ebd154',i*3,0,.8,222)
     stripe('#708059',194,62)
     letters('COOPERATIVA SAN ANTONIO',244,49,323,38,'#534e3f','bold')
     for(const x of [92,295]){
       bay(x,91,92,165,metal,3);slats('#bbba9d',x+2,93,88,41,7)
       for(let i=0;i<4;i++)books(x+7,230-i*24,9,9,goods)
       stripe('#afa68b',80,8,x-9,108)
     }
     garage(409,56,85,'#d4d0b4');bay(232,141,25,115,ivory,2)
   }
 }else if(id==='minim'){
   bg('#dfc396');joint(0,0,512,255,140,65)
   paint('#b72d29',35,11,411,53)
   letters('CAFETERÍA',164,34,206,25)
   letters('MÍNIM',342,34,158,31)
   letters('PAELLAS    ·    PLATOS COMBINADOS',235,54,232,10)
   bay(28,78,298,174,steel);slats('#bcb7aa',35,84,285,45)
   for(let i=0;i<3;i++)books(52,176+i*25,16,13,goods)
   bay(330,76,103,182,metal)
   for(const x of [83,219,388])oval(brass,x,137,8,6)
   pull(348);leaves(468,202)
   stripe('#8b6954',226,30,449,63)
 }else if(id==='optica-ana-marti'){
   bg('#c1a17f');joint(0,0,512,256,77,32)
   letters('CENTRO ÓPTICO BENICÀSSIM',255,32,465,28,metal,'bold','Georgia')
   bay(41,62,430,195,'#63544a')
   for(const x of [77,144,211,277,350,429])spot(x,75)
   for(let j=0;j<3;j++){
     for(let i=0;i<4;i++){
       const x=78+63*i,y=143+31*j
       const color=[ivory,brass,aqua,steel][(i+j)%4]
       for(const u of [-12,12]){
         oval(color,x+u,y,11,9);oval('#344453',x+u,y,8,6)
       }
       paint(color,x-5,y-2,10,2)
     }
     stripe(steel,155+31*j,3,50,256)
   }
   stripe('#a36b40',219,38,45,266)
   paint(steel,318,61,5,195);pull(344)
 }else if(id==='templat'){
   // The blue, glazed serving side looks towards the play area.
   bg('#497fa0');joint(0,0,512,256,69,46)
   paint('#5495ba',9,7,494,55);stripe('#266686',59,6)
   letters('templat',257,33,275,50,milk,'bold','Georgia')
   bay(15,69,482,187,metal,7)
   for(const x of [105,192,318,403])paint(metal,x,73,6,181)
   for(const x of [25,329]){
     paint('#826246',x,170,155,78);stripe(steel,162,9,x-3,161)
     for(let j=0;j<12;j++)paint('#b69468',x+3+j*13,174,6,71)
     for(let j=0;j<9;j++){
       const u=x+10+j*16
       paint(goods[j%6],u,143,10,19);paint(goods[j%6],u+3,137,5,8)
       paint(milk,u+2,147,6,6)
     }
     stripe(steel,124,3,x,152)
     for(let j=0;j<3;j++){
       const u=x+25+j*51
       paint(ink,u,74,2,23);oval('#eaca91',u,98,12,6);oval(milk,u,102,5,4)
     }
   }
   for(const x of [207,292])pull(x,145)
   stripe(ivory,133,4,201,109)
 }else if(id==='centre-de-salut'){
   bg('#f4f3f0');joint(0,0,512,256,32,12)
   for(const x of [26,378])for(let i=0;i<8;i++)for(let j=0;j<3;j++)paint(metal,x+i*11,16+11*j,4,5)
   paint('#f4f7f6',127,9,231,45)
   letters('CENTRE DE SALUT',240,26,217,21,'#2d4d62','bold')
   letters('B E N I C À S S I M',240,44,138,10,'#357e9d','400')
   bay(58,70,394,186,ink,8)
   for(const x of [68,162,253,343,440])paint(ink,x,74,6,182)
   for(const x of [78,353])for(let n=0;n<4;n++){
     paint(n%2?ivory:milk,x+36*(n%2),104+29*(n>>1),30,25)
     for(let j=0;j<4;j++)paint('#728894',x+3+36*(n%2),107+29*(n>>1)+j*5,j?17:23,2)
   }
   stripe('#bd2926',161,5,69,370);stripe(ink,85,5,59,391)
   paint('#66abca',11,77,32,74)
   for(let j=0;j<6;j++)paint(milk,15,85+j*8,23,2)
   for(const x of [179,314])pull(x,167)
 }else if(id==='hotel-bosquemar'){
   bg(milk);stripe('#917f72',146,110);joint(0,146,512,110,49,29)
   // The stacked sign is high on the brick pier. Enter beside La Manduca.
   bay(29,60,55,196,ink,4);pull(71,154)
   paint('#1b507e',86,135,12,17);letters('H',92,144,10,12)
   for(const [x,w] of [[108,97],[223,96],[336,148]]){
     bay(x,25,w,121,ink,4)
     for(let j=1;j<Math.round(w/48);j++)paint(ink,x+Math.round(w*j/Math.round(w/48)),26,2,118)
     stripe(ink,116,3,x,w);stripe(ink,127,2,x,w)
     bay(x+5,185,w-24,46,metal,3)
     for(let j=9;j<w-21;j+=5)paint(ink,x+j,186,1.4,44)
   }
 }
}

export function avenueTrim(store,at,depth,width,h){
 const {id,corner}=store
 if(Object.hasOwn(southRow,id))return trimSouthRow(store,at,depth)
 if(Object.hasOwn(marketRow,id))return marketTrim(store,at,depth)
 if(Object.hasOwn(crossroads,id))return trimCrossroads(store,at,depth)
 const lintel=(y,color=metal,x=256,w=502)=>at(color,x,y,.109,w,4,.141)
 const posts=(xs,color=metal,from=69,to=253,thickness=4)=>{
   for(const x of xs)at(color,x,(from+to)/2,.095,thickness,to-from,.102)
 }
 const shade=(x,w,y,aim,color)=>{
   const d=Math.min(aim,depth)
   if(d<.32)return
   const dy=d*.213,drop=dy/h*256
   at(color,x,y+drop/2,d*.5+.036,w,3.8,Math.hypot(d,dy),0,.211)
   at(color,x,y+drop+6,d,w,13,.042)
   for(const u of [x-w*.44,x+w*.44])at(metal,u,y+drop*.68,d*.5,2.4,2.7,d,0,.159)
 }
 const lamps=xs=>{
   for(const x of xs){
     at(metal,x,8,.198,2.5,2,.316)
     at(ink,x,10,.344,14,6,.086)
     at('#fad687',x,13,.344,12,1,.067)
   }
 }
 const handle=(x,y=165)=>at(steel,x,y,.166,2.7,31,.073)
 if(id==='bessones-patch'){
   posts([17,299,413,490],milk,67,228,7);lintel(64,milk)
   at('#c5a998',157,228,.16,287,8,.25)
   lamps([53,465])
 }else if(id==='clinica-dental'){
   at(violet,256,102,.078,512,7,.051)
   at(violet,256,198,.078,512,12,.051)
   if(corner){
     posts([4],steel,65,215,7)
     at('#acaaa8',256,236,.091,512,33,.089)
   }else{
     handle(162);posts([13,145,375,495],milk)
     lintel(65,milk)
   }
 }else if(id==='casagencia-inmobiliaria'){
   posts([12,181,327,493],ink);lintel(65,aqua);lamps([38,475]);handle(198)
   for(const x of [98,411])at(ink,x,237,.143,165,5,.193)
 }else if(id==='mama-bio-av-castello-56'){
   posts([14,154,347,491],leaf,62,254,10);lintel(64,leaf)
   handle(166);handle(333)
 }else if(id==='abella'){
   posts([9,185,300,499],ink,69,252,4)
   lintel(59,metal);shade(254,494,62,1.14,ivory)
   at('#c69e75',98,233,.133,173,9,.212);handle(278)
 }else if(id==='portal-castello-62'){
   posts([32,480],ivory,0,254,37)
   at('#b4a089',256,39,.154,412,5,.192)
   at(metal,78,158,.118,36,55,.099);handle(241)
 }else if(id==='telepizza'){
   posts([9,201,504],ruby,61,254,12);lintel(61,ruby)
   shade(355,301,65,.66,ivory);handle(182)
   at(metal,355,173,.14,288,6,.2)
 }else if(id==='oii-sushi'){
   posts([68,164,248,348,447],ink,67,254,4);lintel(62,ink,256,385)
   at(ink,257,11,.106,386,5,.136)
   for(const side of [0,450])for(let i=0;i<7;i++){
     const x=side+4+i*9
     const t=155+((side+i)*13)%41
     at(i%2?'#b47a45':'#c8905b',x,t*.5,.087,7,t,.064)
   }
   handle(261)
 }else if(id==='mercadona-av-de-castello'){
   at(ivory,199,224,.123,394,6,.172)
   posts([401,451,506],steel,54,254,1.7)
   at('#12623b',451,27,.279,120,7,.5)
   shade(452,109,54,1.27,'#347246')
 }else if(id==='centeco-coop-v'||id==='reber'||id==='alimentacion-siomara'||id==='b-travel'){
   const [xs,y,color,pull]={
     'centeco-coop-v':[[14,142,258,375,491],64,steel,246],
     reber:[[11,339,498],62,ink,359],
     'alimentacion-siomara':[[13,114,381,500],63,milk,222],
     'b-travel':[[15,192,339,494],74,milk,171]
   }[id]
   posts(xs,color,y,253,5);lintel(y,color);handle(pull)
   if(id==='reber')lamps([32,474])
 }else if(id==='casa-juan'){
   lintel(65,milk);shade(255,502,60,1.46,ivory)
   if(depth>1.18){
     for(const x of [9,108,207,306,405,503])at(milk,x,168,depth-.08,3,170,.061)
     for(const y of [125,213])at(milk,256,y,depth-.08,498,3,.064)
     for(const x of [111,404])at('#e6dfcb',x,237,depth-.08,194,35,.052)
   }
   // The narrow projecting board is also visible when approaching along the kerb.
   at(ink,479,28,.32,5,39,.55)
   for(let j=0;j<3;j++)at(ivory,481,22+j*6,.342,2,2,.35-j*.048)
 }else if(id==='nanos'){
   posts([41,136,182,345,380,498],milk,92,233,3)
   at('#b2c069',131,170,.141,21,155,.201)
   for(const x of [260,439])at(milk,x,233,.131,x===260?170:123,4,.204)
   at('#80bbcd',498,36,.309,4,43,.514);lamps([45,401])
 }else if(id==='orbe'){
   lintel(65,milk);handle(329);posts([10,314,497],steel)
   at(milk,155,228,.147,302,5,.216)
 }else if(id==='casa-celia'){
   posts([165,377],'#d3d5d3',58,254,6)
   lintel(57,rust,271,229);shade(270,222,58,.68,ivory)
   at(ink,443,53,.28,4,43,.44)
   for(let j=0;j<7;j++)at(j%2?ruby:brass,443,72-j%3,.12+j*.056,5,6+j%3,.055)
   for(let j=0;j<5;j++)at(steel,140,96+j*15,.109,22,4,.098)
 }else if(id==='nomadas-kids'){
   lintel(63,milk,262,337);posts([103,225,296,420],ivory,66,253,5);handle(239)
 }else if(id==='la-gaira'){
   for(let i=0;i<22;i++)at('#b2a288',6+i*7,164,.106,3.3,178,.108)
   lintel(66,ink,368,288);posts([359,490],cola)
   shade(122,221,68,1.27,ivory)
 }else if(id==='de-luxe-estilistas'){
   posts([15,194,310,497],milk,60,222,8)
   lamps([36,253,463]);handle(289)
 }else if(id==='tic-toc'){
   lintel(63,ink);shade(257,497,62,.93,ivory)
   posts([11,272,320,497],metal,77,254,5);handle(344)
 }else if(id==='el-corralet'){
   lintel(58,milk);shade(257,496,56,1.01,ivory)
   posts([224,332,359,471],ivory,85,243,5)
   for(let j=0;j<14;j++){
     const angle=(j+.5)*Math.PI/14
     const roll=Math.atan2(h*96*Math.cos(angle),width*78*Math.sin(angle)/2)
     at(j%3?'#ac8667':'#ba9475',107+67*Math.cos(angle),108-48*Math.sin(angle),.112,14,13,.123,roll)
   }
   handle(139)
 }else if(id==='lucio'||id==='muebles-bellido'){
   const closed=id==='lucio'
   lintel(closed?62:68,steel);posts(closed?[47,462]:[21,184],steel,75,254)
   if(!closed)at('#d9c8ac',256,12,.25,511,14,.432)
 }else if(id==='elvetia'){
   lintel(57,'#75716a')
   posts([37,327,442],steel,72,232,6);handle(418)
   at('#8b8276',183,222,.138,286,13,.187)
 }else if(id==='bar-malaje'){
   posts([7,204,306,504],ruby,62,255,7)
   lintel(62,ruby);handle(331)
 }else if(id==='electricidad-fuentes'){
   at('#d1c5ad',219,202,.13,74,108,.157)
   posts([23,166],ivory,54,255);handle(140)
   lintel(10,metal,247,471)
 }else if(id==='caravanas-tauro'||id==='heliodoro'||id==='carpinteria-lopez'){
   const [y,frames,sill]=id==='caravanas-tauro'?[72,[61,127,326,450],[183,262]]:
     id==='heliodoro'?[84,[261,479],[66,176]]:[63,[400,475],[83,188]]
   lintel(y,id==='carpinteria-lopez'?milk:rust)
   posts(frames,id==='carpinteria-lopez'?milk:steel,id==='caravanas-tauro'?99:108,254,2)
   for(const x of sill)at(steel,x,y===63?167:150,.131,70,4,.192)
 }else if(id==='sport-salut'){
   lintel(60,metal);posts([11,292,345,451],ink,103,251,6)
   at(ink,149,101,.151,282,5,.21)
 }else if(id==='cooperativa-san-antonio'){
   lintel(6,ivory)
   for(const x of [139,339]){
     shade(x,107,79,1.28,'#b4ab96')
     for(const k of [-1,1])at(metal,x+46*k,168,.123,2,165,.161)
   }
 }else if(id==='minim'){
   lintel(66,steel);shade(251,435,66,1.46,ivory)
   posts([26,329,439],steel,78,254,6);handle(348)
   if(depth>.79){
     for(const x of [31,443])at(steel,x,170,depth-.12,4,163,.076)
     for(const x of [149,414]){
       for(const y of [179,202])at('#713f37',x,y,depth-.087,x===149?237:149,4,.057)
       for(let j=0;j<10;j++)at('#713f37',x+(j-4.5)*(x===149?24:15),217,depth-.087,1.8,75,.045)
     }
   }
 }else if(id==='optica-ana-marti'){
   lintel(58,metal);posts([39,320,474],steel,65,252,5);handle(344)
   for(const a of [24,57]){
     for(let j=0;j<14;j++){
       const angle=j/7*Math.PI
       at(sky,a+13*Math.cos(angle),60+11*Math.sin(angle),.19,7,6,.101)
     }
   }
   at(metal,41,60,.19,11,3,.101)
 }else if(id==='templat'){
   lintel(65,metal);posts([16,105,192,318,403,493],metal,73)
   for(const x of [102,405])at(steel,x,166,.228,161,5,.329)
   for(const x of [207,292])handle(x)
   for(const x of [64,447])at(milk,x,63,.32,6,4,.55)
 }else if(id==='centre-de-salut'){
   // Dark automatic doors and a pair of white screen panels.
   posts([60,162,253,343,451],ink,74,253,5)
   at(ink,256,66,.315,413,17,.523)
   if(depth>.6){
     const d=depth-.05
     at(steel,256,51,d/2,397,3,d,0,.098)
     for(let j=0;j<=7;j++)at(milk,58+j*56,48,d/2,2.4,6,d,0,.098)
     at(ink,256,56,d,407,6,.05)
   }
   at(milk,27,146,.118,36,3,.134)
 }else if(id==='hotel-bosquemar'){
   for(const [x,w] of [[156,97],[271,96],[410,148]]){
     at(milk,x,146,.115,w,5,.16)
     at(ink,x,116,.173,w,3,.046)
     at(metal,x-5,183,.084,w-17,4,.095)
   }
   handle(71)
 }
}
