import {displayTrim} from './shopDraw.js'

const white='#fbfaf3',cream='#f2e6d2',oat='#dec9aa',stone='#92877b',ash='#a7a5a0',steel='#c0c6c7',
 zinc='#787e83',iron='#363639',black='#1f2023',oak='#935d39',wood='#674131',brick='#b9593b',
 yellow='#ffdc59',gold='#e4bf70',red='#cb3129',wine='#822d30',blue='#114893',sky='#66a7be',
 night='#152641',olive='#686527',bottle='#1e5143',mint='#84b3a5'
const pair=[-1,1]
export const chornetPanels={
 'lumon-castellon':terraceGlass,'paquita-secretari-chornet':oven,'cristaleria-museros':cutGlass,
 carioca:beauty,koppo:cafe,ariber:oldSalon,'comercial-rebecca':supplies,
 'hostal-garamar':inn,'el-mercado':ginbar,
 benilex:law,'benilex-blind':shutter,'benilex-porch':lobby,'chornet-tobacco':tobacco,
 oxyform:gym,'oxyform-wall':gymReturn,'la-barberia-de-benicassim':barber
}

function terraceGlass({wall,r,pane,doors,beam,write,bright,line,oval,frame,shade}){
 wall(steel)
 pane(4,58,203,191,iron,2);doors(212,58,141,191,steel);pane(358,58,150,191,iron)
 for(let i=0;i<6;i++)r('#e4e6d454',10+i*32,66,29,176)
 // A small demonstration of folded panes behind the glass on the right.
 r(shade(sky,'#e5e2c5',96,210),370,94,126,126)
 r(mint,370,167,126,16);r('#e9dec9',370,178,126,42)
 for(let j=0;j<4;j++)r(white,380+j*31,95,3,118)
 line(white,371,129,494,106,5);frame(steel,368,93,129,128)
 r(white,214,171,139,8);r('#ede8d582',5,171,199,8)
 beam(0,0,512,56,'#e4e3df')
 write('Mejores Casas',75,30,130,13,blue)
 bright('LUMON',252,23,192,33,blue)
 oval(red,292,22,14,12);oval(white,292,22,6,6)
 line(red,159,43,346,43,4)
 write('Toldos · Cortinas de cristal',432,27,139,12,blue)
}

function oven({wall,r,pane,doors,frame,blind,diamond,beam,write,oval,sign,tile}){
 wall('#f0e2cd');tile(0,0,512,256,38,19,'#baa2848c',false)
 r(stone,0,198,512,58)
 pane(8,87,108,93,cream,2,true)
 for(let x=14;x<115;x+=9)r(iron,x,83,2,100)
 for(let y of [83,130,181])r(iron,10,y,106,3)
 pane(144,51,75,203,white)
 r(cream,148,103,67,148)
 for(let y of [110,187])frame('#bcb49f',155,y,54,56,2)
 oval(oak,158,174,3)
 r(white,137,47,90,8);r(ash,138,55,88,3)
 blind(256,67,146,183,'#d7cdb5',27)
 doors(403,72,93,178,white)
 diamond(257,77,234,170,'#fffdf5d9',14)
 beam(243,17,260,57,'#dfcb9f')
 for(let j=0;j<13;j++){
   oval('#cfb888',253+j*20,73,10,7)
   r(j%2?'#ffffff16':'#aa956323',244+j*20,21,19,51)
 }
 write('HORNO DE LEÑA',372,50,222,21,olive,'Georgia')
 for(const x of [235,477])sign('PAQUITA',x,6,34,13,white,wine)
}

function cutGlass({wall,r,beam,write,sign,tile,pane,line,frame,shade}){
 wall('#e5d7c8')
 r('#a89980',0,163,512,93);tile(0,163,512,68,11,'#ebd7b6')
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   const x=(i-(j%2)*.5)*68
   r([wood,stone,'#ded1b2',ash][(i+j*3)%4],x+1,164+11*j,65,8)
 }
 pane(48,53,233,165,steel,2);pane(281,53,158,199,steel,2)
 beam(37,13,418,38,white)
 write('CRISTALERÍA',124,30,147,13,blue)
 write('MUSEROS',317,31,195,26,blue)
 for(let i=0;i<5;i++){
   const x=58+24*i,y=88+13*i
   r(shade([sky,mint,ash,'#c8d6ca','#779398'][i],night,y,212),x,y,107,212-y)
   line('#ffffff99',x+6,y+22,x+28,y+4,3);frame(steel,x,y,107,212-y,2)
 }
 r(steel,48,193,393,5)
 sign('Museros',293,128,60,21,white,blue)
 r(cream,298,152,45,17);r('#dee6dc8f',285,60,148,11)
 for(let y of [131,148,175])r(steel,369,y,8,17)
}

// Rows of skincare products, with pumps and a bright strip on each shelf.
function flasks({r,oval},x,y,w,h,n,rows,colors){
 for(let j=0;j<rows;j++){
   const v=y+h*(j+1)/rows
   r('#bc925d',x,v-4,w,4);r('#ffe595',x,v-4,w,1.8)
   for(let i=0;i<n;i++){
     const a=x+(i+.5)*w/n,t=h/rows*(.46+.085*((i+j)%4)),u=w/n*.66
     const c=colors[(j*5+i)%colors.length]
     r(c,a-u*.5,v-t-5,u,t);oval(c,a,v-t-5,u*.5,3)
     r(cream,a-u*.31,v-t-11,u*.62,6);r('#d6bf95',a-u*.43,v-5-t*.66,u*.86,t*.25)
     r('#ffffff73',a-u*.31,v-4-t,1.5,t*.93)
   }
 }
}
function beauty(t){
 const {wall,pane,r,doors,beam,write,bright,menu,tile,shade}=t
 wall('#ebddcc');tile(0,0,512,256,86,33,'#907c5935',false)
 doors(4,59,114,194,wood);r('#48301dc2',10,94,101,150)
 pane(142,60,350,189,black)
 r(shade('#fdf1af','#9a6636',76,247),151,78,194,166)
 flasks(t,156,90,184,147,8,3,[white,'#a5e1c6',wine,'#e59291',cream,sky])
 pane(344,79,142,171,iron);r('#edb5625f',356,86,119,153)
 r(yellow,152,74,331,5)
 beam(127,7,378,55,night)
 bright('Carioca',311,29,257,34,gold,'Georgia','italic')
 write('P A R A F A R M A C I A',312,51,228,10,white)
 menu(103,173,56,71,'+')
}

function cafe({wall,r,pane,beam,write,menu,oval,tile,lamp,line}){
 wall('#e9cfaa');tile(0,0,512,256,102,34,'#c1a47d')
 beam(12,65,107,186,'#bc936e');pane(19,72,93,48,wood,3)
 for(let u of [26,67])beam(u,126,36,113,'#bb9668')
 oval(wood,98,165,4)
 pane(152,63,324,188,wood)
 r('#201b1a',162,90,302,157)
 for(let i=0;i<8;i++)r(i%2?oak:wood,241+i*28,152,27,70)
 r(oat,238,145,225,9)
 for(let i=0;i<7;i++){
   r(i%2?bottle:wine,259+i*29,119,12,23)
   r(cream,260+i*29,130,10,5)
 }
 for(let x of [258,372]){
   r(black,x-23,176,46,9);oval('#57514b',x,175,25,4)
   for(let k of pair)line(zinc,x+14*k,185,x+22*k,242,5)
   r(zinc,x-20,218,40,4)
 }
 menu(110,93,83,96,'Koppo')
 write('Café bar',207,37,97,16,iron,'Georgia','italic')
 write('Koppo',348,31,173,35,black,'Georgia','italic')
 lamp(488,73)
}

function oldSalon({wall,r,beam,oval,write,blind,diamond,frame,tile,line}){
 wall('#eae6df');tile(0,0,512,256,26,26,'#c4c0b9',false)
 r('#504844',0,183,512,73)
 for(let i=0;i<470;i++)r(i%3?'#a4887c':'#d7cabc',i*113%512,184+i*49%71,1.6,1.1)
 beam(14,32,144,221,'#593129')
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)frame('#90503c',22+i*44,41+49*j,39,45,4)
 r(wine,182,32,291,222)
 blind(187,37,280,214,'#b1aaa1',42)
 // Faded salon seat seen through the grille of the closed premises.
 oval('#8e433b',325,130,42,12);r('#8f473d',315,134,17,46);oval('#8b493e',323,183,39,6)
 line('#8d443a',350,129,370,79,9);line('#8d443a',297,132,281,86,9)
 diamond(190,40,275,208,'#e2d8c8a9',25)
 write('ARIBER',326,211,137,14,'#713830a6')
 oval(iron,171,49,12);oval(white,171,49,10)
}

function supplies(t){
 const {wall,pane,doors,r,line,write,beam,leaves,menu}=t
 wall('#d6a48b');r(stone,0,208,512,48)
 doors(409,63,90,189,oak)
 pane(14,62,362,175,iron)
 for(let x of [10,198]){
   beam(x,14,184,46,blue)
   write('ARTÍCULOS DE PELUQUERÍA',x+92,25,171,10,white)
   write('Y ESTÉTICA',x+92,36,140,9,white)
   write('Comercial REBECCA',x+92,48,171,13,yellow)
 }
 for(let k of pair){
   const x=k<0?22:253
   flasks(t,x,111,113,113,6,2,[wine,iron,black,blue,cream])
   line(steel,196+57*k,87,196+57*k,211,4)
   for(let v of [62,237])line(steel,196+77*k,v,196+57*k,v===62?87:211,4)
 }
 doors(139,87,113,156,steel)
 leaves(21,244);leaves(379,245)
 menu(307,186,44,58,'R')
}

function inn({wall,r,pane,doors,tile,write,beam,bright,oval,line}){
 wall('#cf7052');r('#ebd6b7',0,139,512,117)
 tile(0,139,512,117,43,22,'#ac8c68ad')
 for(const x of [22,121,232]){
   pane(x,190,67,48,white)
   for(let i=0;i<9;i++)r(white,x+4+i*7,191,2.4,47)
   r(white,x-3,236,73,4)
 }
 pane(18,37,175,104,white,3,true);pane(228,40,73,100,white,2,true)
 r(white,12,136,188,8);r(white,222,136,85,8)
 doors(343,63,145,185,black)
 for(let j=0;j<3;j++)r(ash,333-j*4,239+5*j,164+8*j,5)
 // Brushed metal canopy and small two-star plate.
 oval(zinc,414,53,92,24);oval(steel,414,50,91,23)
 beam(328,38,172,26,steel)
 for(let j=0;j<17;j++)line('#fbfbfb43',342+j*9,34,342+j*9,64)
 bright('GARAMAR',414,52,146,22,black)
 for(let u of [313,491]){
   r(blue,u,72,18,35);write('H',u+9,84,14,18,white);write('★★',u+9,98,15,9,white)
 }
}

function ginbar({wall,r,beam,blind,pane,write,tile,table,bright,oval}){
 wall('#bcad97');tile(0,0,512,256,61,24,'#84736148')
 for(let j=0;j<3;j++){
   const x=8+j*168
   pane(x,57,152,188,bottle)
   if(j===0)blind(x+4,65,144,177,'#c8c0aa',19)
   else{
     for(let k=0;k<8;k++){
       const u=x+10+k*16,v=108+k%3*4
       r(k%2?'#7b9b70':oak,u,v,10,29);r(oat,u+1,v+10,8,7)
       r(gold,u+2,v-4,5,4)
     }
     table(x+7,144,138,88,wood)
     r(bottle,x+71,69,4,171)
     if(j===2)blind(x+4,60,144,72,'#b3af9d',9)
   }
   beam(x-2,33,156,32,white)
   write('El Mercado',x+76,52,136,18,bottle,'Georgia','italic')
   r(bottle,x-2,65,156,5)
 }
 beam(164,1,183,34,'#c69360')
 for(let i=0;i<11;i++)r('#75421e69',166+i*16.5,2,1.3,31)
 bright('EL MERCADO',256,14,170,16,black,'Georgia')
 write('G I N B A R',256,27,100,9,black)
 for(let x of [18,157,353,489])oval(cream,x,17,4,5)
}

function law({wall,r,pane,doors,beam,bright,write,line,frame,oval,diamond}){
 wall(wood)
 for(let i=0;i<32;i++)r('#41271e',i*16,0,1.1,256)
 beam(14,10,483,46,'#593828');bright('A B O G A D O S',254,33,384,29,white)
 pane(18,62,285,182,steel,2);doors(306,62,188,182,steel)
 r('#e2e8e0de',23,98,468,94)
 for(let x of [90,235,405]){
   line(iron,x,111,x,143,3)
   line(iron,x-29,118,x+29,118,2)
   oval(iron,x,111,4);r(iron,x-10,143,20,3)
   for(let k of pair){
     for(let v of pair)line(iron,x+k*24,119,x+k*24+v*11,134,1.6)
     oval(iron,x+k*24,135,12,2.9)
   }
   write('BENILEX',x,160,119,17,night,'Georgia')
   write('ABOGADOS',x,175,86,8,wood)
 }
 for(let i=0;i<6;i++)frame(white,29+i*45,198,33,33,5)
 for(let x of [21,468])diamond(x,62,20,182,'#d7dad8c2',2)
}

function shutter({wall,r,pane,blind,diamond,tile}){
 wall('#cbad92');tile(0,0,512,256,65,26,'#99786766')
 pane(12,46,486,198,steel);blind(17,58,476,184,'#b7b4ab',29)
 diamond(18,59,471,182,'#fbfff4ae',27);r(cream,18,208,471,4)
}
function lobby({wall,pane,doors,write,beam,tile,diamond}){
 wall('#d4baa0');tile(0,0,512,256,52,24,'#9b79575e')
 doors(16,54,151,195,oak);beam(20,54,144,31,wood)
 write('2',92,70,50,21,cream)
 pane(201,56,299,178,steel,3)
 diamond(205,61,292,169,steel,15)
}
function tobacco({wall,pane,r,write,bright,beam,tile}){
 wall(oat);tile(0,0,512,256,54,29,'#8262433a')
 pane(15,76,478,162,iron,3,true)
 r(wine,16,19,478,52);bright('ESTANCO',248,44,277,28,yellow,'Georgia')
 for(let x of [52,450]){
   beam(x-18,24,36,39,yellow)
   write('T',x,43,29,32,wine,'Georgia')
 }
}

function gym({wall,r,beam,doors,pane,write,bright,line,tile}){
 wall('#303235');tile(0,0,512,256,38,21,'#19171884',false)
 for(let x of [12,309]){
   beam(x,51,190,190,black)
   pane(x+8,62,174,166,iron)
   r('#090d1184',x+12,68,165,155)
   for(let u of [x+30,x+136]){
     r(steel,u,122,4,94);r(steel,u-14,214,32,4)
     for(let j=0;j<3;j++)r(black,u-9,137+j*9,22,7)
   }
   r(zinc,x+23,141,137,3);r(black,x+42,71,4,152)
 }
 doors(205,62,101,186,black)
 beam(125,6,264,46,black)
 bright('EnergyFit',256,25,223,29,gold,'Arial','italic')
 write('B E N I C À S S I M',256,44,142,8,cream)
 for(let k of pair){
   const x=256+k*237
   line(zinc,x,60,x,236,2);r(black,x-12,65,24,111)
   for(let i=0;i<5;i++)write('E·FIT'[i],x,87+i*16,12,14,gold)
 }
}
function gymReturn({wall,r,pane,doors,tile,diamond,beam,write,line,oval}){
 wall('#bd9a7c');tile(0,0,512,256,54,27,'#99755875')
 doors(15,48,112,203,wood);r('#421f19b8',20,54,102,192)
 beam(18,48,107,26,wood);write('10',72,61,36,15,white)
 pane(164,47,334,199,steel,4)
 diamond(168,51,326,189,'#fffdf0ed',17)
 for(let j=0;j<7;j++){
   const x=170+j*46
   beam(x,119,44,56,j%3?iron:bottle)
   if(j%3){
     oval(oat,x+21,134,5,7)
     line(j%2?red:blue,x+22,142,x+20,167,11)
     line(steel,x+6,143,x+37,134,3)
   }else for(let i=0;i<6;i++)line('#72a256',x+19,167,x+3+i*8,126+i%2*13,5)
 }
}

function barber({wall,r,pane,doors,framed,write,bright,oval,frame,line}){
 wall('#f6f1e7');doors(56,83,400,168,black)
 pane(267,87,179,156,black)
 r('#eae4cfaa',67,161,377,33)
 oval(black,256,62,148,55)
 oval(gold,256,62,142,52)
 oval(black,256,63,134,50)
 r(black,13,39,486,53)
 frame(gold,19,42,474,46,2)
 r(black,139,37,234,10)
 bright('La Barbería',256,44,381,27,white,'Georgia')
 write('de Benicàssim',256,70,307,15,cream,'Georgia','italic')
 for(let x of [148,360]){
   oval(black,x,163,43,29);oval(gold,x,163,40,27);oval(black,x,163,37,25)
   write('B',x,165,43,33,cream,'Georgia','italic')
 }
 line(black,254,88,254,251,8)
}

export function chornetTrim(id,b,depth,width){
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 const blade=(x,y,bg,trim=iron,h=39,d=.57)=>{
   const w=30/width
   b(trim,x,y-h/2,d*.55,w,3,d)
   b(trim,x,y,d*.611,w,h,d*.843)
   b(bg,x,y,d*.611,w*1.14,h-4,d*.76)
 }
 switch(id){
 case 'lumon-castellon':
   header(steel,55);posts(iron,[7,208,355,505],59,247,4)
   knob(274,166);knob(290,166);break
 case 'paquita-secretari-chornet':
   header(white,48,182,89,.29)
   posts(white,[254,401,497],73)
   shade('#dcc394',18,1.08,373,256,'#d7be8f',.33)
   for(let j=0;j<13;j++)b('#d7be8f',253+j*20,42,1.075,15,7,.053)
   for(const x of [236,499])blade(x,28,white,wine,19,.49)
   knob(156);break
 case 'cristaleria-museros':
   header(steel,51,246,417);posts(steel,[51,165,280,360,438],55,246)
   knob(373,151);break
 case 'carioca':
   header(night,59,314,372,.252)
   posts(iron,[144,345,488],62,245)
   light([168,443],12);knob(368)
   b(wood,130,207,.21,61,72,.067,0,.13);b('#2e3733',130,205,.253,52,61,.03,0,.13);break
 case 'koppo':
   header(cream,61,313,327,.244)
   posts(wood,[152,472],64);knob(98)
   for(let x of [108,193])b(wood,x,141,.086,5,104,.065)
   for(let y of [92,191])b(wood,150,y,.086,91,5,.065)
   for(let j=0;j<2;j++)header(stone,241+6*j,312,319+j*25,.187+j*.109)
   break
 case 'ariber':
   header(stone,35,327,283,.173);posts(wood,[18,157],36);knob(140)
   b(white,170,49,.169,15,14,.187);break
 case 'comercial-rebecca':
   for(const x of [102,290])header(blue,59,x,184,.182)
   posts(steel,[15,137,254,376],65,234);posts(oak,[410,499],62)
   b(oak,328,215,.35,45,65,.054,0,.24)
   b(iron,328,215,.385,41,57,.036,0,.24)
   for(const x of [23,378]){
     b('#bd7543',x,229,.192,23,29,.26)
     b('#416145',x,204,.211,28,34,.264)
     b('#709048',x+5,189,.219,18,24,.189)
   }
   break
 case 'hostal-garamar':
   // Shorter ends with a rolled metal rim round the canopy.
   for(let i=-6;i<=6;i++){
     const d=1.19-.0153*i*i,x=414+13.54*i
     b(steel,x,36,d*.5,13.7,5,d)
     b(zinc,x,40,d,13.6,9,.05)
   }
   header(white,138,104,181);header(white,138,266,77)
   posts(black,[345,413,486],64,238)
   for(let j=0;j<3;j++)b(stone,415,238+j*5,.12+j*.077,164+j*8,6,.22+j*.14)
   for(const x of [55,154,265])header(white,188,x,69,.15)
   break
 case 'el-mercado':
   for(let j=0;j<3;j++){
     const x=84+168*j
     posts(bottle,[x-73,x+73],59,239,3)
     const d=j===1?.66:1.28
     b(white,x,51,.069,153,28,.02)
     for(const k of pair)b(steel,x+72*k,47,d*.5,2,2,d*.88,0,.26)
     header(bottle,68,x,155)
   }
   light([167,342],6);break
 case 'benilex':
   header(wood,57,256,488,.293);posts(steel,[19,158,305,401,491],64,239)
   knob(395);knob(409);break
 case 'chornet-tobacco':
   header(wine,72);posts(iron,[17,174,330,490],75,239);break
 case 'benilex-porch':
   header(wood,55,92,155);posts(wood,[16,165]);knob(86);break
 case 'benilex-blind':
   header(ash,54);posts(steel,[15,493]);break
 case 'oxyform':
   for(const x of [107,404]){
     header(black,52,x,190,.47)
     posts(black,[x-94,x+94],55,240,6)
     b(black,x,240,.12,196,7,.215)
   }
   for(const x of [18,493])blade(x,123,black,gold,112,.46)
   light([159,353]);knob(262);break
 case 'oxyform-wall':
   header(steel,50,327,331);posts(steel,[166,491],48)
   posts(wood,[17,126],47);knob(79);break
 case 'la-barberia-de-benicassim':
   header(black,88,258,477,.262);posts(black,[59,258,454],89,246,9)
   knob(224,167,gold);light([101,407],34);break
 }
}

export function chornetBalcony({id},slab,length,level,floor){
 const y=floor*level
 if(id==='paquita-secretari-chornet'){
   slab(cream,0,y,.371,length,.21,.748)
   for(const k of pair){
     const x=k*length*.266
     for(let j=-5;j<=5;j++){
       const u=x+j*.252,col=j%2?'#497348':white
       slab(col,u,y+2.42,.594,.258,.055,1.226,.39)
       slab(col,u,y+2.12,1.154,.258,.167,.046)
     }
     slab(iron,x,y+.94,.748,2.78,.057,.063)
     for(let j=-6;j<=6;j++)slab(iron,x+.222*j,y+.5,.748,.029,.877,.036)
   }
 }else if(id==='la-barberia-de-benicassim'){
   slab(cream,0,y+.021,.281,length*.921,.172,.56)
   for(let h of [.257,.95])slab(black,0,y+h,.558,length*.9,.061,.049)
   for(let i=-6;i<=6;i++){
     const x=i*length*.073
     slab(iron,x,y+.51,.554,.032,.88,.036)
     for(const k of pair)slab(black,x+k*.048,y+.63,.563,.028,.27,.03,0,k*.46)
   }
 }else if(id==='hostal-garamar'){
   slab(cream,0,y+.021,.547,length,.172,1.093)
   const n=Math.max(2,Math.round(length/3.2))
   for(let j=0;j<=n;j++){
     const x=(length-.1)*(j/n-.5)
     slab(white,x,y+.612,1.051,.045,1.09,.049)
     slab(white,x,y+1.29,.51,.077,2.58,1.006)
   }
   for(let h of [.3,.64,1.06])slab(white,0,y+h,1.071,length,.054,.047)
   const bars=Math.ceil(length/.199)
   for(let i=0;i<bars;i++)slab(white,length*((i+.5)/bars-.5),y+.666,1.065,.024,.771,.023)
 }else if(id==='lumon-castellon'){
   slab(cream,0,y+.034,.501,length,.138,1.03)
   for(let k of pair){
     const x=k*length*.246
     slab('#92a6aa',x,y+.534,.999,length*.476,.856,.036)
     slab(iron,x,y+.988,.999,length*.49,.043,.041)
     for(let v of pair)slab(iron,x+v*length*.238,y+.51,.999,.043,.961,.054)
   }
 }else if(id==='el-mercado'){
   slab(cream,0,y+.04,.421,length,.206,.84)
   slab(bottle,0,y+.113,.854,length,.043,.041)
   slab(white,0,y+1.062,.815,length,.06,.073)
   const n=Math.ceil(length/.226)
   for(let j=0;j<n;j++)slab(white,length*((j+.5)/n-.5),y+.552,.814,.029,.957,.037)
 }else if(id==='comercial-rebecca'||id==='benilex'||id==='oxyform'){
   slab(cream,0,y+.027,.346,length,.161,.692)
   if(id==='comercial-rebecca')slab(blue,0,y+.026,.697,length,.095,.044)
 }else return false
 return true
}
