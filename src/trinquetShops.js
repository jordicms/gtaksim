import {displayTrim,railing} from './shopDraw.js'

const white='#fbfaf3',cream='#eadabc',ash='#a39889',slate='#414345',iron='#232722',
  red='#aa272e',wine='#822635',ink='#272c31',blue='#224d88',oak='#955833',cedar='#5e3320',
  bark='#482820',gold='#e2b569',terra='#b75f3e',grass='#587345'
const pair=[-1,1]
export const trinquetPanels={
 'papeleria-vallejo':vallejo,'trinquet-3':landing,'taina-corner':agency,
 'cristaleria-el-canario':canario,'canario-mirador':mirador,
 'latelier-de-clara':atelier,'oliver-6':blindSix,'oliver-lattice':wallEnd,
 'servitrama-sl':servitrama,'oliver-16':planters
}
const paints=['#ce254a','#ec7e39','#f7be31','#70a856','#39a6ac','#4373c5','#a75591']
function plaque({sign},n,x,y){
 sign(n,x,y,21,19,white,blue,'Georgia')
}
function handles({r},x,y){
 r('#443c35',x-1,y,4,26);r('#e4dfcc',x-1,y,2,23)
}
function vallejo(t){
 const {r,c,wall,tile,pane,write,frame,oval,diamond,line}=t
 wall('#dac9ba')
 tile(0,0,512,256,61,24,'#927d724a',false)
 r('#aa8883',0,173,512,83)
 tile(0,173,512,83,49,21,'#ead2c35a',false)
 // Stationery, cards, folders and the two matching sets of square shelves.
 for(const x of [18,191]){
   pane(x,59,157,120,white)
   for(let j=0;j<20;j++){
     const a=x+7+j*7.1,y=109-(j*5%14)
     r(paints[(j*3)%7],a,y,5,129-y);r(white,a+1,y+4,3,3)
   }
   for(let j=0;j<4;j++){
     const a=x+8+j*36.1
     r('#fbf3d9',a,71,31,24)
     r(paints[(j+x)%7],a+2,74,27,12)
     oval(gold,a+11,80,5,5)
     r(ink,a+3,88,18,1.3);r(ink,a+3,91,14,1.2)
     r(paints[(j+x+2)%7],a,142-j%2*4,32,31)
     r('#f8ebce',a+3,148-j%2*4,26,10)
     for(let q=0;q<2;q++){
       const y=181+q*30
       r('#faf6ec',a-4,y,37,29)
       r('#ac9992',a-1,y+3,31,21)
       for(let p=0;p<4;p++)r(paints[(p+q*3+j)%7],a+2,y+7+4*p,22+(p*5+j)%5,3.8)
     }
   }
   r('#faf5e8',x+2,130,153,4)
   for(let j=0;j<3;j++)line('#f2ffff45',x+28+j*54,65,x+9+j*53,170,7)
   frame(white,x,59,157,120,5)
 }
 pane(366,59,124,187,white,2)
 r(white,366,93,124,5)
 r(cream,366,235,124,10)
 for(const x of [371,468])diamond(x,98,17,136,white,3)
 r('#f9efce',436,116,24,32);r(red,440,121,16,6)
 for(let j=0;j<3;j++)r(ink,440,131+j*4,14,1)
 handles(t,424,154)
 r('#9f8c81',0,48,512,8)
 r(white,0,0,512,51)
 write('PAPELERÍA',127,28,209,29,wine,'Georgia')
 c.save();c.translate(361,25);c.rotate(-.05)
 write('Vallejo',0,3,178,42,'#472430','Georgia','italic bold');c.restore()
 r(red,475,3,33,51);frame(white,478,6,27,44,2)
 write('V',491,27,24,27,white,'Georgia','italic bold')
}
function landing(t){
 const {r,wall,pane,frame,tile}=t
 wall('#d6c6b7');tile(0,0,512,256,70,26,'#baa69766',false)
 r('#88796e',39,13,436,242);r('#5d5750',73,28,366,224)
 pane(89,41,330,197,ash,3)
 r(ash,89,87,330,5);frame(cream,192,87,125,155,4)
 r('#949089',99,171,83,59);r('#938e82',323,172,87,58)
 for(let i=0;i<5;i++)r('#5f524a',110,178+10*i,62,2)
 r(cream,47,238,416,11);r('#ada08e',26,248,460,8)
 plaque(t,'3',245,15)
 handles(t,287,156)
}
function agency({r,wall,frame,tile,pane,write,listings,line}){
 wall('#dfd1c3');tile(0,0,512,256,68,31,'#af9f8d72',false)
 pane(23,66,464,150,white,3)
 for(let j=0;j<3;j++){
   const x=37+j*153
   listings(x,107,135,97,3,2,red)
   frame('#dddcd4',x,102,135,101,2)
   r(red,x-6,90,144,6)
 }
 r(red,0,7,512,47)
 write('VIATGES',136,31,151,23,white,'Arial','normal')
 write('TAINA',322,30,190,36,white)
 line(white,412,39,457,22,3);line(white,434,30,413,19,4)
 r(white,0,54,512,5)
}

function coffer({r,frame},x,y,w,h){
 r(cedar,x,y,w,h);frame('#c78b4b',x+2,y+2,w-4,h-4,2)
 r(bark,x+5,y+5,w-10,h-10)
 r(oak,x+7,y+7,w-14,h-14)
 r('#b47845',x+8,y+7,w-16,2)
}
function canario(t){
 const {wall,pane,r,tile,write,frame}=t
 wall('#dda345')
 r('#c49350',0,206,512,50);tile(0,206,512,50,53,25,'#835f3188',false)
 r('#d4aa6b',16,51,169,205);r(cedar,23,56,155,194)
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)coffer(t,30+i*47,61+j*44,46,43)
 r('#dda046',29,238,144,7);r(cream,20,248,165,8)
 handles(t,153,156)
 pane(210,59,279,180,white,2)
 r(white,210,101,279,5)
 for(let x of [216,353]){
   r('#bdd7ce88',x,117,129,111)
   frame('#c4b995',x+9,138,84,66,3)
   frame(white,x+25,128,95,88,3)
 }
 r(white,210,229,279,15)
 r(white,210,151,279,3)
 plaque(t,'13',182,78)
 write('CRISTALERÍA EL CANARIO',286,29,400,29,blue,'Arial')
 r(white,5,8,66,42);frame(blue,5,8,66,42,3)
 write('EL',38,21,41,11,blue);write('CANARIO',38,35,58,14,blue)
}
function mirador(t){
 const {r,pane,wall,line}=t
 wall(cedar)
 r('#341f1b',0,0,512,18)
 for(const x of [13,263]){
   pane(x,28,235,146,bark)
   for(let i=0;i<7;i++){
     r(i%2?'#82a19850':'#a7cddf49',x+5+32.5*i,32,30,136)
     line('#d0e3e647',x+28+i*32.5,35,x+8+i*32.5,165,4)
   }
   for(let j=1;j<7;j++)r(cedar,x+2+j*32.5,28,4,146)
   for(let j=1;j<4;j++)r(bark,x+1,30+35*j,232,4)
   for(let j=0;j<6;j++)for(let k=0;k<2;k++)coffer(t,x+1+j*39,180+k*32,38,31)
 }
 for(let y of [20,174,245]){r(oak,0,y,512,6);r('#ba7e47',0,y,512,2)}
 for(let x of [5,250,499])r(oak,x,11,8,239)
}

function artwork({r,frame,oval,line},x,y,w,h,i){
 frame('#fdeed5',x-3,y-3,w+6,h+6,3)
 r(['#83b0ba','#e3ad75','#508982'][i%3],x,y,w,h)
 oval(i%2?'#b74951':'#ffce5b',x+w*.64,y+h*.32,w*.193,h*.19)
 for(let j=0;j<11;j++){
   const q=x+w*j/11,level=h*(.47+.29*Math.abs(Math.sin(j*.36+i)))
   r(i%3?'#a75238':'#416177',q,y+level,w/11+.37,h-level)
 }
 line('#f1c170',x+2,y+h*.81,x+w*.79,y+h*.86,2.1)
}
function atelier(t){
 const {r,c,wall,pane,frame,write,oval,line}=t
 wall('#e99875')
 r('#c1634b',0,199,512,57)
 r('#49352b',25,58,326,193)
 pane(30,59,310,188,white,3)
 r('#ffe1a847',34,64,302,179)
 for(let j=0;j<4;j++){
   const x=65+77*j
   oval('#fff1aa',x,73,11,4)
   for(let z=0;z<3;z++)r(paints[(z+j*3)%7],x-19,202+z*9,39,7)
   r(cream,x-24,231,52,4)
 }
 for(let j=0;j<3;j++)artwork(t,53+j*96,91+8*(j%2),52,38+j*4,j)
 r(white,31,144,307,4)
 for(let u of [81,287]){
   for(let k of pair)line(oak,u,152,u+31*k,240,4)
   artwork(t,u-26,163,52,52,u%3)
 }
 frame(white,31,58,309,190,6)
 for(let x of [135,231])r(white,x,60,6,184)
 handles(t,222,159)
 r('#faf6ee',18,12,342,43);frame('#e9e2d5',18,12,342,43,1.6)
 const letters='L’ATELIER DE CLARA'
 for(let i=0;i<letters.length;i++){
   c.save();c.translate(42+i*16.88,33+1.6*Math.sin(i));c.rotate(.12*Math.sin(1.7*i))
   write(letters[i],0,0,17,23,paints[i%7],'Comic Sans MS, Arial')
   c.restore()
 }
 oval('#f66b36',344,34,11,10)
 for(let j=0;j<7;j++)oval('#fb7637',344+12*Math.sin(j),32+13*Math.cos(j),2.6,3)
 r('#6c493b',211,1,112,10)
 for(let j=0;j<18;j++)r(ash,213+j*6,1,2.5,10)
 r('#a85940',372,31,130,225);r('#e6dfd0',383,47,111,198)
 pane(390,55,96,60,white,3)
 frame(white,390,119,96,113,6)
 for(let i=0;i<7;i++)r(ash,397+12*i,125,2,105)
 r(cream,378,243,120,11);plaque(t,'4',429,22)
}
function blindSix(t){
 const {r,pane,wall,blind,frame,tile}=t
 wall('#e6c997');tile(0,0,512,252,116,51,'#d7b88966')
 blind(20,46,331,202,'#c7ab7b',34);frame('#f6e3c1',15,40,341,212,7)
 pane(381,57,104,181,cedar,2,true)
 r('#613828',385,129,97,112);frame(oak,390,138,87,92,5)
 r(white,369,240,129,11);plaque(t,'6',423,25)
}
function wallEnd({r,wall,frame}){
 // Only the cabinet is flush with the shop return. The perforated panel
 // stands along the outer wall of the adjacent light well (plot 5842).
 wall('#fbfaf4')
 r('#beb5a4',352,108,116,91);frame('#9a907f',352,108,116,91,3)
 r('#dbd5c9',356,112,108,84)
 for(let j=0;j<5;j++)r(ash,373,117+j*4,72,2)
 r('#c9c1ae',0,228,512,28)
}
// The white bars of number 14 also appear on the narrow leaf of 16.
// The jamb and the colour change along the plinth separate the two.
function barredDoor({r,pane},x,w,y,foot,c){
 r('#716963',x-4,y-6,w+8,foot+6-y)
 pane(x,y,w,foot-y,c,1)
 for(let j=1;j<4;j++)r(c,x+w*j/4-2,y+22,4,foot-y-35)
 r(c,x,y+18,w,7)
 r(c,x,foot-21,w,21)
}
function servitrama(t){
 const {r,wall,pane,write,frame}=t
 wall('#f3e7d9')
 r('#ab735f',0,188,512,68)
 barredDoor(t,71,82,60,243,white)
 r('#cac7bd',195,128,62,95)
 frame(ash,195,128,62,95,2)
 for(let j=0;j<3;j++)r('#5e5a56',202+j*19,143,10,9)
 r('#f3dfb9',271,87,68,31)
 write('SERVITRAMA',305,105,63,8,'#2c3956')
 r('#a3735e',271,124,68,28)
 for(let j=0;j<4;j++)r(bark,279,128+5*j,51,2)
 r('#998a78',354,30,139,220)
 pane(368,56,88,174,white,2)
 pane(456,54,30,176,cream,1)
 r('#ece3d1',355,228,138,26)
 handles(t,413,136)
 plaque(t,'14',411,17)
}
function planters(t){
 const {r,wall,pane,frame}=t
 wall('#d9d4da')
 r('#bcb7b0',0,186,512,70)
 pane(115,94,58,102,slate,1)
 frame('#a0a4a5',111,89,66,110,4)
 for(let i=0;i<5;i++)r('#a5a9aa',119+12*i,92,3,106)
 frame('#ccd1d0',127,101,33,86,2)
 r('#706861',287,53,91,201)
 for(let i=0;i<18;i++)r('#423832',292+4.5*i,59,3,188)
 barredDoor(t,420,65,56,244,'#bebab0')
 plaque(t,'16',332,38)
}

export function trinquetTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'papeleria-vallejo':
   header(white,52);header(ash,245)
   // Cover the flat copy of the red blade while its projecting face is present.
   b(white,491,26,.093,36,51,.047)
   posts(white,[20,174,193,346,367,427,489],57,235,4.4)
   for(let x of [98,269]){
     header(white,179,x,159,.142)
     b(white,x,131,.076,153,4,.038)
     for(let k of [-1,0,1])b(white,x+k*36,209,.078,3,58,.045)
   }
   for(let x of [373,379,469,475])b(white,x,166,.139,2.1,136,.064)
   knob(424);light([66,229,407])
   break
 case 'trinquet-3':
   posts(cream,[53,460],15,245,21);posts(ash,[92,196,315,415],42,232,5)
   header(ash,238,257,413,.214);header(cream,250,257,474,.361);knob(289)
   break
 case 'taina-corner':
   posts(cream,[22,177,331,487],65,222,4.5)
   header(red,7);header(white,54);header(white,217,256,477,.16)
   break
 case 'cristaleria-el-canario':
   posts(cedar,[23,178],54,248,5.1)
   header(cedar,56,100,158,.118);knob(154,154,gold)
   for(let j=0;j<5;j++)b(oak,101,60+44*j,.095,143,3.8,.079)
   posts(white,[212,350,487],59,244,5.2)
   for(let y of [62,102,151,234])b(white,350,y,.114,279,5,.106)
   light([128,303,436])
   break
 case 'latelier-de-clara':
   header(white,54,190,342,.132);light([56,182,325])
   posts(white,[30,136,232,339],58,246,5)
   header(cream,246,187,317,.194);knob(222)
   for(let x of [82,287]){
     b(oak,x,218,.209,65,4,.278)
     for(let k of pair)b(oak,x+k*22,199,.203,3,92,.064,k*.155)
   }
   posts(white,[385,490],48,246,6)
   header(cream,247,435,122,.274)
   break
 case 'oliver-6':
   header(cream,42,186,346,.136)
   posts(cream,[18,352,383,482],44,245,6);knob(416)
   break
 case 'oliver-lattice':
   posts(ash,[353,466],107,201,4)
   header(ash,107,409,115,.105)
   break
 case 'servitrama-sl':
   posts(white,[71,153],60,243,4)
   posts(cream,[356,492],29,236,4)
   header(ash,235,422,143,.175);header(cream,248,422,147,.343)
   knob(414,147,slate)
   break
 case 'oliver-16':
   header('#c1bdb7',197,144,74,.124)
   posts('#afb0ad',[115,173],92,197,3.8)
   posts('#aaa39b',[287,377,419,486],56,243,5)
   header(cream,247,455,81,.131)
   break
 }
}

export function trinquetBalcony({id,panel},slab,length,level,floor){
 const y=level*floor
 const pot=(x,z,c)=>{
   slab(c,x,y+1.092,z,.573,.206,.224)
   slab('#e6ad71',x,y+1.182,z,.593,.042,.241)
   for(let j=0;j<3;j++){
     slab(j===0?'#364e2a':grass,x-.19+.185*j,y+1.21+j*.038,z+.022,.242,.196,.222)
     slab(j%2?white:'#be333a',x-.17+.19*j,y+1.313+j*.038,z+.083,.09,.078,.109)
   }
 }
 if(id==='cristaleria-el-canario'){
   // Muntins and carved panelling sit in front of the projecting glass
   // plane, with two matching bays sharing the central upright.
   const beam=(color,x,h,z,w,t,d)=>slab(color,(x/512-.5)*length,y+(1-h/256)*level,z,w*length/512,t*level/256,d)
   for(let x of [5,250,505])beam(cedar,x,133,.454,10,242,.128)
   for(let h of [25,174,244])beam(h===174?oak:cedar,256,h,.466,512,7,.139)
   for(let x of [13,263]){
     for(let j=1;j<7;j++)beam(cedar,x+4+j*32.5,102,.451,3.9,147,.049)
     for(let j=1;j<4;j++)beam(bark,x+116,32+35*j,.457,231,3.8,.053)
     for(let j=0;j<6;j++)for(let q=0;q<2;q++){
       beam(oak,x+20+j*39,196+32*q,.439,24,16,.037)
       beam('#b8804a',x+20+j*39,190+32*q,.455,23,1.9,.033)
     }
   }
   beam(cedar,256,251,.23,511,9,.483)
   beam(terra,256,2,.361,511,8,.759)
   beam(bark,256,11,.306,511,8,.636)
   for(let j=0;j<5;j++)beam(cedar,27+j*114,17,.396,11,11,.79)
   for(let i=0;i<28;i++)beam(i%2?'#be6740':'#cf794a',9+i*18.15,-1,.694,11,7,.164)
 }else if(panel==='oliver-lattice'){
   slab(cream,0,y+.031,.085,length,.094,.182)
 }else if(panel==='oliver-6'){
   railing(slab,length*.53,y,.397,iron,cream,.147)
 }else if(id==='latelier-de-clara'){
   for(let k of pair){
     const x=k*length*.25
     railing((c,u,...args)=>slab(c,u+x,...args),length*.362,y,.474,iron,cream,.131)
     slab(iron,x,y+.976,.481,length*.362,.027,.037)
   }
 }else if(id==='servitrama-sl'){
   const over=panel==='oliver-16',z=over?.746:.586
   railing(slab,length*.941,y,z,white,cream,.146)
   for(let j=0;j<4;j++)pot((j-1.5)*length*.213,z+.021,j%2?'#af4432':'#cd7c42')
   if(over){
     for(let j=0;j<3;j++)slab(cream,(j-1)*length*.456,y+level*.53,.19,.175,level,.378)
   }else{
     slab(terra,0,y+level-.065,.266,length,.114,.535)
     for(let j=0;j<18;j++)slab('#97442d',length*((j+.5)/18-.5),y+level-.091,.463,.144,.082,.201)
   }
 }else if(id==='papeleria-vallejo'){
   slab(cream,0,y+.01,.267,length,.211,.547)
   railing(slab,length-.21,y,.541,slate,cream,.185)
   if(floor===1)for(let k of pair)pot(k*length*.34,.57,terra)
 }else return false
 return true
}
