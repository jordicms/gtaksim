import {displayTrim} from './shopDraw.js'

const white='#fbfaf4',cream='#eee0c8',vellum='#e7d4be',stone='#928d84',silver='#c5cbcd',
 zinc='#767a7b',iron='#363639',black='#1c1c1e',wood='#754426',oak='#9c643f',clay='#b86544',
 yellow='#ffc631',gold='#e5c27b',red='#d42229',wine='#822d30',blue='#105cb0',sky='#81c6da',
 night='#152759',cobalt='#004899',olive='#5d7044',jade='#438574',teal='#168284',coral='#dc6956'
const pair=[-1,1]
export const sequiotaPanels={
 'marhhe-side':electric,'marhhe-return':corner,'seguros-ocaso':insurance,valero:appliances,
 'etre-jolie':stylist,'limpiezas-benicasim':eleven,'sequiota11-grille':grille,'sequiota11-garage':garage,
 'as-alba-soler':alba,'sequiota4-garage':garage,'sequiota4-pier':pier,
 'fils-i-llanes':yarn,'la-suculenta':kitchen,
 kofu:coffee,portal15:portal,pizarro:press,'como-en-casa':home,'sequiota-iron':bars,
 'el-raconet':meson,'el-lavadero':wash
}

function banner({beam,r,bright,write},long){
 beam(0,0,512,48,cobalt)
 r(sky,0,46,512,13);r('#bedde9',0,50,512,2)
 bright('hh',long?48:102,22,long?54:118,31,white,'Arial','italic')
 bright('marhhe',long?139:309,21,long?125:272,26,white,'Arial','italic')
 if(long)write('electric lifestyle shop',355,24,237,17,white,'Arial','normal')
}
function corner(t){
 const {wall,pane,r,sign,write,beam}=t
 wall(blue);pane(9,53,494,189,silver,3)
 for(let i=0;i<5;i++){
   const x=22+94*i,y=146+(i%2)*18
   r(i%2?iron:night,x+4,y,77,228-y)
   r(black,x+8,y-5,69,9);r(silver,x+26,y-28,5,21);r(silver,x+53,y-28,5,21)
   r(silver,x+26,y-29,29,4)
 }
 beam(33,74,114,71,'#eb7027')
 write('Fibra',90,91,92,16,white)
 write('+ móvil',90,113,99,15,white)
 sign('24 h',381,95,93,33,night,yellow)
 banner(t,false)
}
function electric(t){
 const {wall,r,pane,line,oval,frame,write,sign,beam,stock}=t
 wall('#efebe1');pane(3,57,398,183,silver,4)
 for(let j=0;j<2;j++){
   const x=31+110*j
   for(let i=0;i<2;i++){
     const a=x+i*53
     oval(iron,a,195,21,32);oval(silver,a,195,18,27);oval(night,a,195,16,24)
     for(let k=0;k<8;k++)line(zinc,a,195,a+15*Math.cos(k*.785),195+23*Math.sin(k*.785),1)
   }
   for(const [a,b,u,v] of [[0,195,28,187],[28,187,17,146],[17,146,0,195],[17,146,44,141],[44,141,28,187],[53,195,41,125]])line(j?red:yellow,x+a,b,x+u,v,4)
   line(black,x+12,143,x+23,143,6);line(silver,x+34,125,x+47,125,4)
   oval(black,x+27,187,6,9)
 }
 for(let j=0;j<3;j++){
   const y=114+j*50
   r(zinc,224,y+10,68,6)
   for(let i=0;i<2;i++){
     const x=239+i*34
     oval([yellow,iron,red,sky,white,zinc][i+2*j],x,y-3,13,16)
     r(black,x+2,y-9,11,12);r('#b7c8bd',x+3,y-9,8,2)
   }
 }
 for(let i=0;i<3;i++){
   const x=306+i*29
   r([red,blue,olive][i],x,139,27,84)
   r(black,x+6,115,3,24);r(black,x+20,115,3,24)
   r(silver,x+5,114,18,4)
   for(let u of [6,12,18])r('#fffef848',x+u,148,2,64)
 }
 beam(401,57,110,191,night)
 sign('AUTOSERVICIO',404,62,104,22,yellow,black)
 for(let i=0;i<2;i++){
   const u=409+50*i
   frame(yellow,u,92,43,117,3)
   stock(u+3,98,36,99,[coral,cream,jade,yellow,red])
   r(black,u+3,192,37,8)
 }
 write('24 h',454,225,78,22,yellow)
 banner(t,true)
}

function insurance({wall,r,pane,doors,bright,beam,line,oval,write}){
 wall(white);doors(20,69,275,177,silver)
 pane(297,67,199,177,white)
 r('#e9e9d880',27,153,264,27);r(yellow,309,101,171,122)
 r(blue,309,179,171,44)
 beam(7,6,499,53,cobalt)
 bright('OCASO',299,33,345,37,white,'Georgia')
 for(let j=0;j<13;j++){
   const a=j*Math.PI/12
   line(yellow,93,39,93+60*Math.cos(a),39-26*Math.sin(a),4)
 }
 oval(yellow,93,38,31,15);r(cobalt,32,39,124,15)
 write('SEGUROS',394,199,132,15,white)
 write('OCASO',394,135,150,22,cobalt,'Georgia')
}

function appliances({wall,r,pane,doors,beam,bright,write,oval,line,frame,shade}){
 wall(blue)
 for(let i=0;i<2;i++){
   const u=i?291:6
   pane(u,67,213,158,white,2)
   for(let j=0;j<4;j++){
     const x=u+9+49*j
     if((j+2*i)%3){
       r('#e5e9e3',x,148,45,71);r(white,x,148,45,13)
       oval(iron,x+22,188,17,24);oval(zinc,x+22,188,13,20)
       r(iron,x+21,152,17,5)
     }else{
       r(shade(silver,white,96,217),x,96,45,123)
       r(zinc,x,132,45,2);r(iron,x+36,143,2,27)
     }
     r(yellow,x+3,154,10,7)
   }
   for(const x of [u,u+108,u+209])r(white,x,66,4,162)
   beam(u,10,214,44,white);r(cream,u,54,213,13)
   const x=u+(i?148:106)
   bright('TIEN',x-(i?15:32),33,i?65:116,i?17:31,blue)
   write('21',x+(i?34:55),33,i?31:47,i?20:34,red)
   if(i){
     write('Electro',u+50,23,80,13,iron,'Arial','italic')
     write('Valero',u+54,40,89,20,blue,'Arial','italic')
   }
 }
 doors(223,46,64,204,wood);r('#442819b8',227,51,55,195)
 frame(oak,226,78,58,161);line(silver,229,169,282,169,3)
}

function stylist({wall,r,pane,blind,write,beam,frame,leaves}){
 wall('#f3f0e9')
 blind(9,53,332,200,'#e1ded7',36)
 pane(366,55,123,195,white,2)
 r('#eee5dae1',372,109,111,133)
 beam(369,79,118,30,cream)
 write('Être Jolie',428,95,107,15,wood,'Georgia','italic')
 frame(vellum,370,125,116,110);leaves(355,243)
}
function eleven({wall,r,pane,beam,write,frame}){
 wall('#bbbaba');r('#a7a5a2',0,192,512,64)
 for(const x of [51,365])pane(x,x===51?44:32,107,57,white,3)
 r('#6c6d6c',178,40,161,210)
 pane(195,56,131,190,white,2)
 for(let i=0;i<3;i++)r(white,198,168+i*25,124,3)
 beam(182,241,165,10,silver)
 beam(343,118,28,40,white);write('A1',357,132,22,10,iron)
 for(let i=0;i<3;i++)r(zinc,347,140+i*5,18,2)
 beam(199,37,44,15,'#2f5176');write('11',221,45,33,12,white)
}
function garage({wall,r,beam,blind,pane,frame},id){
 const wide=id==='sequiota11-garage'
 wall(wide?'#bbbaba':'#f2e7dc')
 const x=wide?77:14,w=wide?419:338
 blind(x,37,w,210,'#a4a4a2',32)
 r(zinc,x+2,235,w-4,9)
 beam(x-3,35,w+6,7,stone)
 if(!wide){
   pane(371,45,128,203,wood,2);r('#281b14af',381,80,107,164)
   frame(oak,376,85,118,157)
 }else r('#a7a5a2',0,192,76,64)
}
function grille({wall,r,pane}){
 wall('#bbbaba')
 pane(11,51,433,59,silver)
 for(let i=0;i<13;i++)r(white,13+i*35,50,5,62)
 r('#a7a5a2',0,192,512,64)
}
function pier({wall,r}){
 wall('#ece3d5');r(stone,0,211,512,45);r('#bab0a6',367,1,24,252)
}
function alba({wall,r,pane,write,beam,leaves,tile,frame}){
 wall('#f7efe0');pane(19,54,297,172,black)
 r('#e8e4d3e8',25,58,284,165)
 write('A',141,119,127,99,iron,'Georgia','normal')
 write('S',193,135,81,91,black,'Georgia','italic')
 write('A L B A   S O L E R',165,188,234,17,black,'Georgia','normal')
 pane(335,53,156,194,black)
 r('#10131678',346,85,137,156)
 for(let j=0;j<20;j++)r(black,338+j*7.7,55,3,28)
 frame(black,339,55,145,30,4);r(silver,356,132,3,63)
 r('#d4b8a0',9,229,310,27);tile(9,229,310,27,42,13,'#937960',false)
 beam(318,246,183,6,stone)
 leaves(303,224)
}
function yarn({wall,r,blind,pane,beam,write,oval,line}){
 wall('#e5d7c6');r(stone,0,172,512,84)
 blind(9,32,315,218,'#dbdbd6',35)
 pane(338,41,160,197,white)
 beam(341,68,154,29,cream)
 write('Fils i Llanes',417,83,147,15,wine,'Georgia','italic')
 for(let j=0;j<3;j++){
   const y=147+35*j
   for(let i=0;i<4;i++){
     const x=360+i*37
     oval([sky,clay,white,olive,coral][(i+j)%5],x,y-14,17,11)
     line('#fff0cb',x-11,y-22,x+6,y-5,2);line('#fff0cb',x-5,y-23,x+10,y-7,1)
   }
   r(oak,343,y,150,4)
 }
}

function kitchen({wall,r,pane,beam,write,doors,frame,tile}){
 wall('#f2f0e6')
 r('#ddd8ce',0,183,512,73);tile(0,183,512,73,53,22,'#ac988544',false)
 for(let j=0;j<3;j++){
   const x=17+j*72
   pane(x,77,54,61,silver,2)
   for(let i=0;i<6;i++)r(white,x+5+9*i,76,2,63)
   beam(x-3,139,60,4,stone)
 }
 r(iron,249,50,132,189)
 doors(253,53,124,173,black)
 for(let i=0;i<5;i++){
   const h=136+19*i
   r('#878480',256-i*2,h,118+i*4,11)
   r(cream,256-i*2,h,118+i*4,3)
 }
 for(let x of [227,383])for(let i=0;i<22;i++)r(silver,x,64+i*6,16,3)
 const name='LA SUCULENTA'
 for(let i=0;i<name.length;i++){
   const u=i-(name.length-1)/2
   write(name[i],314+u*12,24+u*u*.56,11,17,red)
 }
 pane(419,55,84,185,white)
 for(let i=0;i<16;i++)r(silver,420+5.25*i,56,1.9,184)
 frame(white,420,54,83,98)
 for(let j=0;j<2;j++)r(stone,235-j*6,232+j*7,163+j*12,6)
}

function coffee({wall,r,pane,beam,write,menu,doors,oval,lamp,table,stock,bright,tile}){
 wall('#f7f5eb');r(black,0,189,512,67)
 tile(0,189,512,67,46,16,'#3c3a39',false)
 doors(23,65,112,185,black)
 r('#31261e99',29,86,99,158)
 // The new serving hatches are wider than the old grille and barber pole.
 for(const x of [156,333]){
   pane(x,75,154,103,black)
   r('#2a1c17',x+6,82,141,81)
   stock(x+67,103,77,61,[cream,oak,zinc,white,iron])
   table(x+7,146,139,25,oak)
   for(let j=0;j<3;j++){
     r(cream,x+14+j*16,135,13,11);oval(white,x+20+j*16,134,7,2)
   }
   beam(x-2,66,158,12,vellum)
   beam(x-5,172,164,9,black)
 }
 for(const x of [144,321,498])lamp(x,59)
 bright('köfu',109,28,162,36,black,'Arial')
 write('C O F F E E   &   K I T C H E N',108,52,159,9,black)
 oval(black,252,31,16,26);write('ö',252,29,24,27,white)
 menu(102,170,41,72,'köfu')
}

function portal({wall,r,pane,doors,oval,line,write,frame,blind,beam,tile}){
 wall('#f1e5d2');tile(0,0,512,256,57,24,'#85765c42')
 blind(13,62,185,184,'#b8b2a7',29)
 pane(360,65,144,157,iron,2,true)
 r(stone,209,46,138,209)
 doors(222,88,109,161,black)
 pane(220,51,115,41,black)
 for(let j=0;j<6;j++){
   const x=232+18*j
   oval(black,x,71,9,15);oval('#acb1a3',x,71,7,11)
   line(black,x,70,x-5,77,2)
 }
 frame(iron,218,49,119,49)
 beam(254,22,43,23,white);write('15',275,33,35,18,iron,'Georgia')
 for(let k of pair)r(silver,274+k*8,147,3,35)
}

function magazines({r,oval},x,y,w,h,cols,rows){
 const colors=[coral,yellow,red,sky,olive,white,'#8a345a',teal]
 const u=w/cols,v=h/rows
 for(let j=0;j<rows;j++){
   for(let i=0;i<cols;i++){
     const a=x+i*u,b=y+j*v,c=colors[(i*3+j*5)%8]
     r(c,a,b,u-1.6,v-1);r('#fff6de',a+1,b+1,u-4,2.4)
     oval(vellum,a+u*.44,b+v*.45,u*.19,v*.18)
     r(colors[(i*5+j*3+2)%8],a+u*.2,b+v*.57,u*.52,v*.33)
     r('#182532',a+u*.56,b+v*.65,u*.29,v*.1)
   }
   r(silver,x-1,y+v*(j+1)-2,w+1,2.5)
 }
}
function press(t){
 const {wall,pane,r,write,beam,doors,frame,stock,sign,tile}=t
 wall('#c7b9a8');tile(0,0,512,256,57,24,'#83725f61')
 for(const [x,w,s] of [[6,217,'Prensa y Revistas Pizarro'],[237,173,'Quiosco Pizarro']]){
   pane(x,66,w,173,white)
   beam(x-1,12,w+2,57,red)
   write('¡HOLA!',x+w*.5,32,w*.64,23,white,'Georgia')
   write(s,x+w*.5,56,w-14,12,white,'Arial','italic')
   r(wine,x-1,66,w+2,5)
   for(let j=0;j<12;j++)r('#f575602a',x+w*(j+.5)/12,13,2,52)
 }
 magazines(t,13,91,117,131,7,6)
 magazines(t,242,86,163,136,9,6)
 doors(135,76,84,171,white)
 r('#11151885',140,86,74,156)
 for(let i=0;i<2;i++){
   const x=95+i*133
   frame(zinc,x,172,46,74,4)
   magazines(t,x+3,175,40,67,3,3)
 }
 beam(421,33,86,213,red)
 sign('QUIOSCO',424,39,80,19,red,white);write('PIZARRO',463,67,73,14,white)
 r(black,428,82,72,129)
 stock(432,82,64,99,[coral,cream,jade,yellow,red,sky])
 r(white,438,180,51,10);r(zinc,437,195,53,9)
 r(white,444,225,38,5)
}

function home({wall,r,pane,blind,beam,write,tile}){
 wall('#413f3c')
 tile(0,0,512,256,56,28,'#17191aad')
 blind(23,66,294,173,'#e5e3d8',22)
 pane(352,59,135,192,cream,2,true)
 beam(362,123,115,31,cream)
 write('Como en Casa',419,139,106,13,iron,'Georgia','italic')
}
function bars({wall,r,pane,beam,blind}){
 wall(white);blind(208,51,303,197,'#a4a19e',32)
 pane(15,76,168,127,sky,2)
 for(let i=0;i<11;i++)r('#245479',17+i*16,75,4,125)
 for(let y of [83,176])r(blue,14,y,171,4)
 beam(10,203,178,5,stone)
}
function meson({wall,r,pane,line,doors,write,beam,frame,lamp,shade}){
 wall(shade('#534740','#393331'))
 for(let j=0;j<3;j++){
   const x=[15,264,390][j]
   pane(x,71,102,115,wood,2)
   r('#58383177',x+5,76,92,102)
   for(let i=0;i<11;i++)r(black,x+4+i*9.5,65,2.5,124)
   for(let y of [69,113,152,184])r(black,x-2,y,106,4)
   beam(x-3,189,108,5,wood)
 }
 doors(151,57,72,194,oak);r('#160d08c2',154,62,66,180)
 for(let i=0;i<4;i++)r('#a36741',158+i*15,71,1.3,146)
 beam(142,31,91,22,black)
 write('El Raconet',187,41,85,13,white,'Georgia','italic')
 for(let x of [133,244])lamp(x,80)
 line('#131214',0,12,262,23);line('#131214',262,23,512,8)
}

// Two painted shutters. The figures share the same cold highlights and
// tyre outlines, with separate body shapes, reflections and backgrounds.
function pickup(t,x,y,bus){
 const {r,line,oval,frame}=t
 const paint=bus?'#56b383':'#47c0c5',low=bus?'#18675d':'#12526d',high=bus?'#bce3ba':'#acf1ef'
 const dark='#142d39',glass='#244861'
 const at=(u,v)=>[x+(bus?-u:u),y+v]
 const bar=(c,u,v,w,h)=>r(c,...at(bus?u+w:u,v),w,h)
 const dot=(c,u,v,a,b)=>oval(c,...at(u,v),a,b)
 const draw=(c,u,v,s,h,w)=>line(c,...at(u,v),...at(s,h),w)
 dot('#2d252e83',0,50,53,8)
 if(bus){
   bar(dark,-48,-38,95,78)
   dot(dark,0,-36,47,14);dot(cream,0,-35,45,11)
   bar(cream,-45,-36,89,36)
   for(let i=0;i<4;i++){
     const u=-42+22*i
     bar(glass,u,-31,19,26);bar('#659dba',u+1,-30,17,6)
     draw('#b3e4db',u+1,-9,u+14,-26,2)
   }
   bar(paint,-46,1,92,37)
   for(let j=0;j<5;j++)bar(low,33,6+j*4,9,1.8)
   draw(cream,-46,1,-29,26,4);draw(cream,-29,26,-13,1,4)
   dot(white,-30,11,4.4,6);dot(teal,-30,11,2.8,4)
   dot(white,-41,24,3.8,6);dot(white,-17,24,3.8,6)
 }else{
   // Open bed and the rounded bonnet of a short-wheelbase truck.
   bar(dark,7,-4,43,42);bar(paint,9,0,39,32)
   bar(high,8,-2,42,4);bar(low,12,21,34,7)
   dot(dark,-5,-25,23,14)
   bar(dark,-29,-26,45,54)
   dot(paint,-5,-24,20,10);bar(paint,-25,-25,38,50)
   bar(glass,-21,-23,27,22);draw(sky,-16,-4,-9,-20,3)
   bar(cream,-7,-24,2,24);draw(high,-24,-23,-30,2,4)
   dot(dark,-27,16,27,20);bar(dark,-51,14,69,25)
   dot(paint,-27,16,25,17);bar(paint,-49,14,59,19)
   draw(high,-43,5,-18,5,4);bar(low,-5,9,12,3)
   dot(cream,-44,16,6.1,10);dot(yellow,-44,16,3.8,6)
   for(let j=0;j<4;j++)bar(white,-52,26+3*j,12,1.5)
 }
 bar(silver,-52,37,103,5)
 for(let u of [-24,31]){
   dot(low,u,40,13,21);dot(dark,u,42,10,17)
   dot(silver,u,42,6,10);dot(iron,u,42,3,5)
   dot(white,u-2,39,1.4,2.6)
 }
}

function wash(t){
 const {wall,r,beam,write,pane,blind,tile,frame,oval,line,sign}=t
 wall('#d9c29c');tile(0,0,512,256,40,27,'#85674872',false)
 r('#a28a69',0,222,512,34)
 pane(18,55,73,193,iron,2)
 for(let i=0;i<9;i++){
   r(black,19+8.5*i,55,2,191)
   oval(black,23+8.5*i,102,3,12)
 }
 for(let y of [68,125,205])r(black,18,y,75,4)
 for(let x of [118,342]){
   blind(x,54,132,195,'#c7c5b7',34)
   beam(x-3,47,139,10,'#958262')
 }
 for(let i=0;i<25;i++){
   const x=126+(i*43)%116,y=106+(i*31)%122,a=2+i%4
   oval(teal,x,y,a,1.67*a);oval('#b8e4de',x,y,a*.78,1.31*a)
   oval(white,x-a*.21,y-a*.62,a*.32,a*.55)
 }
 write('LAVADERO',184,89,116,22,night,'Arial','italic')
 pickup(t,184,171,false)
 const sunset=['#e95179','#e9615f','#fa9054','#ffab52','#f2ca59','#f5d686']
 for(let j=0;j<6;j++){
   const w=Math.sqrt(1-((j-3)/3.3)**2)*55
   r(sunset[j],409-w,71+j*14,2*w,12.4)
 }
 line(night,446,177,451,91,4)
 for(let i=0;i<9;i++){
   const a=3.48+i*.324
   line(night,451,92,451+16*Math.cos(a),96+24*Math.sin(a),3)
   line(night,451+16*Math.cos(a),96+24*Math.sin(a),451+19*Math.cos(a),105+26*Math.sin(a),2)
 }
 pickup(t,409,174,true)
 for(let x of [118,342])for(let i=0;i<30;i++)r('#231e161e',x+2,60+i*6.2,128,1)
 beam(269,82,55,85,white);frame(blue,269,82,55,85,1.5)
 write('El Lavadero',297,97,51,10,teal,'Arial','italic')
 write('de BORJA',297,112,49,12,night)
 for(let j=0;j<4;j++)r(iron,277,125+j*8,39-j%2*13,1.7)
}

export function sequiotaTrim(id,b,depth,width){
 const {posts,header,shade,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'marhhe-side':
 case 'marhhe-return':
   header(cobalt,45)
   shade('#82c4e6',47,1.08,256,504,'#97d1ed',.29)
   if(id==='marhhe-side'){
     posts(silver,[4,103,202,301,399],62,240,3)
     posts(night,[402,507],59,249,4)
     header(yellow,86,456,106,.19)
     b(night,455,225,.153,106,38,.22)
   }else posts(silver,[12,171,333,498],62,241,6)
   break
 case 'seguros-ocaso':
   header(cobalt,58);posts(white,[22,155,294,493],65,245,8)
   knob(133);knob(178);break
 case 'valero':
   for(const u of [6,291]){
     header(blue,54,u+106,214,.233)
     shade(cream,54,.548,u+106,214,cream,.32)
     posts(white,[u+2,u+110,u+208],67,225,3)
     header(blue,226,u+106,216,.137)
   }
   knob(261);break
 case 'etre-jolie':
   header(silver,53,174,339);posts(white,[368,429,488],57);knob(440)
   break
 case 'limpiezas-benicasim':
   posts(white,[196,261,324],56,241,4)
   header(white,56,260,131);knob(246)
   for(const x of [104,417])header(silver,x===104?101:89,x,109,.123)
   b(stone,264,246,.209,166,10,.337);break
 case 'sequiota11-grille':
   header(silver,110,229,434);break
 case 'sequiota11-garage':
   header(zinc,38,287,421);posts(silver,[77,493],44);break
 case 'sequiota4-garage':
   header(zinc,38,184,338);posts(wood,[373,495],45);knob(422);break
 case 'sequiota4-pier':
   posts(stone,[389],3,252,31);break
 case 'as-alba-soler':
   posts(black,[22,313,339,488],57,225)
   header(black,54,257,474);header(vellum,229,169,318)
   b(zinc,356,165,.206,4,65,.048)
   for(let y of [134,193])b(iron,356,y,.139,4,4,.146)
   b(clay,303,221,.247,44,32,.346)
   for(let j=0;j<5;j++)b(j%2?olive:jade,305+(j-2)*7,190,.25,9,47,.125,(j-2)*.23)
   b(stone,409,249,.284,179,8,.53);break
 case 'fils-i-llanes':
   header(silver,34,168,323);posts(white,[342,491],44,238)
   header(white,238,417,163);break
 case 'la-suculenta':
   for(let i=0;i<3;i++)header(white,140,44+72*i,57,.179)
   posts(black,[250,378],51,240,3);posts(white,[418,502],55,237,3)
   header(stone,52,314,137,.29)
   for(let i=0;i<3;i++)b(stone,316,231+i*7,.184+i*.109,148+i*8,7,.35+i*.208)
   break
 case 'kofu':
   for(let x of [233,410]){
     posts(black,[x-76,x+76],78,177,3)
     header(cream,69,x,161,.28);header(black,176,x,165,.38)
   }
   light([144,321,498],54,black)
   posts(black,[25,131],65);knob(70)
   // Square pins inset in the circular blade keep the silhouette slim.
   b(black,16,33,.371,2,3,.656)
   for(let i=-5;i<=5;i++){
     const w=Math.sqrt(1-i*i/31)
     b(black,16,54+i*4,.514,4,4.14,.554*w)
     if(Math.abs(i)<5)b(white,16,54+i*4,.514,4.25,4.08,.46*w)
   }
   b(black,16,54,.514,4.49,11,.145)
   break
 case 'portal15':
   header(iron,51,277,125);posts(iron,[219,335],53)
   header(stone,60,106,190);knob(282);knob(269);break
 case 'pizarro':
   for(const [x,w] of [[114,218],[323,173]]){
     b(red,x,41,.069,w,51,.02)
     for(const k of pair)b(silver,x+(w*.5-5)*k,31,.64,2,2,1.24,0,.278)
     header(red,68,x,w)
     posts(white,[x-w*.5+3,x+w*.5-3],70,239,3)
   }
   posts(white,[136,218],78);knob(178)
   for(const x of [119,251]){
     posts(zinc,[x-21,x+21],175,252,3)
     for(let j=0;j<3;j++)b(silver,x,194+j*22,.25,48,3,.36)
   }
   posts(red,[422,506],34,244)
   header(red,35,464,88,.353);header(white,197,464,64,.15)
   break
 case 'como-en-casa':
   header(cream,66,169,298);posts(cream,[354,487],58);knob(433);break
 case 'sequiota-iron':
   header('#235785',83,97,171);posts('#235785',[20,179],81,200,4)
   header(silver,52,355,298);break
 case 'el-raconet':
   header(wood,15)
   for(const x of [66,315,441]){
     posts(black,Array.from({length:11},(_,i)=>x-47+i*9.5),66,189,1.36)
     for(let j of [69,113,152,184])header(black,j,x,104,.107)
     header(wood,190,x,109,.164)
   }
   posts(oak,[153,222],59);header(black,55,188,77,.233);knob(180,172,gold)
   break
 case 'el-lavadero':
   for(const x of [184,408]){
     header('#998360',51,x,139,.23)
     posts(zinc,[x-66,x+66],56,248,3)
     header(zinc,242,x,132,.156)
   }
   posts(iron,[18,55,91],56,245,2.4)
   light([105,271,482],28)
   header(white,83,297,57,.137);knob(50);break
 }
}

export function sequiotaBalcony({id,panel},slab,length,level,floor){
 const y=floor*level
 if(id==='el-raconet'){
   // An exposed upper party wall replaces the regular apartment windows.
   slab('#827461',0,y+level*.5,.087,length,level,.165)
   const colors=['#b49377','#a58a69','#947a61','#c1a68d','#a98b71']
   const h=level/12
   for(let j=0;j<12;j++){
     let u=-length*.5
     for(let i=0;u<length*.5-.041;i++){
       const k=(i*391+j*71+i*j*113)%101
       const w=Math.min(.325+.0049*k,length*.5-u),v=(k%3)*.008
       slab(colors[k%5],u+w*.5,y+h*(j+.5)+v,.176,w-.016,h-.014-v,.058+v)
       u+=w
     }
   }
   for(let j=0;j<36;j++){
     const x=length*((j+.5)/36-.5)
     slab('#503e35',x,y+.32-.133*Math.cos(x*.94),.247,length/35,.03,.046)
   }
   slab(iron,0,y+.045,.186,length,.04,.038)
 }else if(id==='valero'||id==='marhhe'&&panel||id==='seguros-ocaso'||id==='etre-jolie'){
   const n=Math.max(1,Math.round(length/3.07)),span=length/n
   for(let i=0;i<n;i++){
     const u=span*((i+.5)-n*.5),w=span*.71
     slab(white,u,y+.066,.317,w,.158,.634)
     slab(clay,u,y+.116,.64,w,.059,.055)
     for(let h of [.31,1.058])slab(iron,u,y+h,.639,w,.04,.049)
     for(let j=-4;j<=4;j++)slab(iron,u+j*w*.121,y+.647,.643,.03,.815,.027)
     for(let k of pair)slab(iron,u+k*w*.486,y+1.05,.319,.051,.056,.644)
   }
 }else if(id==='limpiezas-benicasim'){
   slab(white,0,y+.023,.41,length,.175,.835)
   for(const k of pair){
     const x=length*.262*k,w=length*.24
     slab(white,x,y+.31,.791,w,.588,.11)
     slab('#92a4a6',x,y+level*.526,.714,w,level*.618,.134)
     slab(white,x,y+level*.886,.747,w,.265,.182)
     for(let j=-2;j<=2;j++)slab(white,x+j*w*.245,y+level*.536,.829,.093,level*.662,.072)
   }
 }else if(['kofu','pizarro','el-lavadero','as-alba-soler','la-suculenta','fils-i-llanes'].includes(id)){
   const d=id==='el-lavadero'?.75:.55
   slab(white,0,y+.029,d*.5,length,.183,d)
   slab(id==='la-suculenta'?wine:clay,0,y+.101,d,length,.082,.041)
 }else return false
 return true
}
