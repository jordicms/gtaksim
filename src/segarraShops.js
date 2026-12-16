import {displayTrim,grille,lobby,railing} from './shopDraw.js'

const ivory='#fbf7ea',brick='#c76d44',clay='#9c5137',pink='#904378',violet='#673d70',
 night='#202127',iron='#363536',silk='#dfdcd2',gold='#e6ac50',grey='#87827f',
 bronze='#62534b',ash='#a39889',slate='#414444',blue='#1163a2',wine='#9d2d2e'

export const segarraPanels={
 noviembre:books,'meson-doma':doma,adam:barber,roger:estate,'clam-zapateros':shoes,
 'segarra-six':p=>lobby(p,'6','#78716c','#aa9e8d'),
 'segarra-eight':p=>lobby(p,'8','#c9a88a','#605b53'),
 'segarra-gates':gates,'segarra-corner':side
}

// The vertical violet sign, brick pier and portal share the same wall.
function books({wall,r,tile,frame,pane,doors,write,bright,oval,line,beam,menu,leaves}){
 wall('#df8154')
 r('#92503d',0,238,512,18)
 r('#83432c',8,20,71,235);doors(19,40,52,209,night)
 for(let x=19;x<73;x+=6)r(iron,x,44,2,199)
 r('#322621',14,30,62,14)
 write('3',46,37,11,10,ivory,'Georgia')
 const covers=['#c56545','#d4c896','#57868c','#944662','#ef963d','#576b33',ivory,'#53648a']
 for(const [x,w] of [[86,159],[348,139]]){
   pane(x,47,w,188,night)
   r('#cc915d6b',x+4,54,w-8,168)
   for(let j=0;j<4;j++){
     const y=95+40*j
     beam(x+4,y,w-8,4,bronze)
     let u=x+6
     for(let i=0;u<x+w-16;i++){
       const t=19+((7*i+11*j)%14),a=i%5===j?14:4+i%3
       r(covers[(j*3+i)%8],u,y-t,a,t)
       r('#ffffffaf',u+1,y-t+3,a-2,1.9)
       if(a>10){
         r('#f8df98',u+2,y-t*.69,a-4,t*.46)
         oval('#9e5457',u+7,y-t*.45,3,5)
       }
       u+=a+1
     }
   }
   line('#d9ece62f',x+11,54,x+w-53,226,11)
   frame('#603d2c',x,48,w,188,3)
 }
 doors(267,47,80,204,iron)
 for(let j=0;j<5;j++)r('#dbb884',277,82+j*23,24,3)
 r(brick,244,2,25,253);tile(244,2,25,252,11,6,'#efcea779')
 r(violet,242,65,29,79)
 for(const [i,t] of ['NOV','IEM','BRE'].entries())bright(t,256,80+19*i,25,13,ivory)
 r(violet,484,49,21,185)
 for(const [i,t] of [...'NOVIEMBRE'].entries())write(t,494,69+i*17,13,13,ivory,'Georgia')
 r('#f7f0d969',91,53,149,10)
 beam(82,5,426,35,'#e3ceab')
 write('Librería Noviembre',289,23,191,22,violet,'Georgia','italic')
 menu(107,158,43,76,'Libros')
 leaves(470,217)
}

function doma({wall,r,beam,bright,write,pane,doors,oval,line,blind,table,menu}){
 wall(iron)
 // Three shutters retract independently in the deep black frame.
 for(const [x,w,h] of [[12,139,82],[175,133,61],[355,147,55]]){
   pane(x,16,w,235,night)
   r('#8f592e70',x+6,63,w-12,166)
   for(let i=0;i<3;i++){
     const a=x+w*(.17+.33*i)
     r(iron,a,32,1,71)
     oval('#f09b51',a,106,7,5);oval('#ffeeaa',a,107,4,3)
   }
   if(x<350){
     for(let j=0;j<2;j++){
       const y=131+j*19
       r(bronze,x+9,y,w-18,4)
       for(let i=0;i<12;i++){
         const u=x+11+9*i
         r([wine,'#6a782f','#d49142'][i%3],u,y-12,6,12)
         r(ivory,u+1,y-9,4,4);r('#ddcab0',u+2,y-16,2,5)
       }
     }
     table(x+7,155,w-14,73,'#80442d')
     for(let i=0;i<4;i++){
       const u=x+18+30*i
       oval('#ffeecd',u,154,12,4)
       oval(i%2?gold:wine,u,150,9,4)
     }
   }else doors(381,57,105,193,iron)
   blind(x+1,11,w-2,h,'#343334',14)
 }
 for(const x of [154,326]){
   beam(x-2,19,23,234,night)
   oval('#e3d4b8',x+9,91,9,13)
   oval(night,x+9,88,6,12);r(night,x+3,72,12,10)
   line(gold,x+3,118,x+10,134,3);line(gold,x+10,134,x+16,118,3)
 }
 // A light pier carries the geometric wordmark.
 r(ivory,302,4,49,250)
 write('DOM',322,87,31,15,night)
 line(gold,338,82,342,94,2.1);line(gold,342,94,347,82,2.1)
 beam(165,4,148,42,night)
 bright('D O M A',239,22,121,22,ivory)
 write('MESÓN   BODEGA',238,38,100,8,gold)
 menu(29,171,36,71,'Tapas')
}

function barber({r,wall,write,bright,pane,oval,line,blind,tile,frame}){
 wall('#f6f1dc')
 r('#ae845d',0,159,512,97)
 tile(0,157,512,99,51,13,'#edc79d')
 for(const x of [6,438])for(let i=0;i<5;i++)
   r(i%2?'#b89c7c':'#d7bd99',x+6*(i%2),166+i*16,50,12)
 pane(64,46,367,203,iron,4)
 r('#7b948b46',71,77,354,154)
 for(const x of [106,354]){
   oval('#dac7a6',x,123,27,42);oval('#9ba6a2',x,122,22,37)
   r('#333033',x-24,172,48,31);r('#93826b',x-10,203,20,17)
 }
 r('#fbfaf1bd',67,134,359,30)
 for(let i=0;i<4;i++)write('ADAM',110+i*91,149,60,14,iron,'Georgia')
 frame('#bab4a8',63,44,370,208,5)
 blind(65,49,365,31,'#9b9792',8)
 r(night,23,4,456,40)
 bright('ADAM',124,24,151,35,ivory,'Georgia')
 write('Peluquería de Caballeros',305,26,197,18,ivory,'Georgia','italic')
 // Comb and beard on the right, crossed scissors beside the glass.
 oval(ivory,438,21,13,15);r(night,428,23,20,3)
 r(ivory,455,14,7,21)
 for(let i=0;i<5;i++)r(ivory,458,14+4*i,9,1.4)
 for(const k of [-1,1]){
   line(iron,35+11*k,116,35-14*k,91,2.4)
   oval(iron,35+11*k,119,6);oval(ivory,35+11*k,119,3.8)
 }
}

function estate({wall,pane,r,listings,doors,bright,write,tile,beam,line}){
 wall('#8b8886');tile(0,0,512,256,9,6,'#473f3f54',false)
 pane(12,65,256,179,slate)
 r(blue,19,69,67,170);r('#104676',19,188,67,49)
 write('ROGER',52,123,59,15,ivory,'Georgia')
 listings(94,77,169,155,3,4,blue)
 r('#efe7d3',279,61,195,192)
 doors(288,64,178,188,silk)
 r('#eae8dbb5',295,71,164,162)
 r('#d4cec1',308,167,119,39)
 beam(307,163,122,5,bronze)
 for(const x of [304,435])r('#fffbea',x,74,19,5)
 for(let i=0;i<6;i++)r(silk,481,108+i*9,21,6)
 bright('ROGER',217,28,186,35,ivory,'Georgia')
 write('real estate',371,33,112,19,ivory,'Georgia','italic')
 line(ivory,99,47,437,47,2)
 write('desde 2012',259,55,89,10,ivory,'Georgia')
}

function shoes(t){
 const {wall,pane,r,write,doors,frame,line,oval}=t
 wall('#f4f3e8');r('#242529',0,188,512,68)
 doors(28,66,182,187,ivory)
 r('#ecebdcc9',33,74,172,169)
 for(const x of [39,123])for(let j=0;j<14;j++)r('#b9b8af',x,85+11*j,77,2.2)
 pane(235,65,253,135,night)
 for(let j=0;j<3;j++){
   const y=116+34*j
   for(let i=0;i<5;i++){
     const x=249+46*i
     r([bronze,'#9f5236',gold][(i+j)%3],x,y-16,17,14)
     oval('#73432d',x+14,y-5,17,5);r(iron,x-2,y,34,2)
   }
   r('#95704e',241,y+2,239,3)
 }
 r('#9c8b7b',59,7,403,53)
 for(let y=10;y<60;y+=9)line('#62544b70',62,y,456,y)
 frame(bronze,58,4,405,56)
 for(const x of [80,109]){
   r(iron,x,16,19,21);oval(iron,x+14,37,17,6)
   line(gold,x+4,18,x+11,26);line(gold,x+11,26,x+16,18)
 }
 write('CLAM',209,26,118,26,wine,'Georgia')
 write('ZAPATEROS',346,26,158,20,night,'Georgia')
 write('REPARACIÓN DE CALZADO',291,46,235,13,night)
}
function gates(t){
 const {wall,r,blind,tile}=t
 wall('#e5d6be')
 tile(0,0,512,256,35,12,'#b19b7c58')
 r(ash,0,207,512,49)
 for(const x of [18,268]){
   grille(t,x,8,224,29)
   blind(x,54,224,198,'#d4d0c4',25)
 }
}
function side({wall,r,blind,pane,frame}){
 wall('#efe7d6')
 r(slate,0,217,512,39)
 blind(55,43,268,211,'#e5e3d5',24)
 pane(370,66,121,114,slate,2,true)
 frame('#a9957b',365,61,130,124,5)
 r(wine,29,8,321,25)
}

export function segarraTrim(id,b,depth){
 const {header,shade,posts,knob,light}=displayTrim(b,depth)
 switch(id){
 case 'noviembre':
   posts(iron,[13,78,87,239,272,346,485],43)
   for(const [y,h] of [[48,24],[197,103]])b(brick,256,y,.116,22,h,.113)
   // Keep the letters visible in the recess between the two rails.
   posts(pink,[243,269],63,146,2)
   shade('#e6d4b0',3,1.1,295,426,'#dec89e',.093)
   header('#cc9765',240,162,150);header('#cc9765',240,417,127)
   knob(303);knob(312)
   break
 case 'meson-doma':{
   const d=Math.min(depth,1.44)
   for(const x of [5,157,349,506])b(night,x,151,d,3.6,209,.078)
   b(iron,255,42,d,508,6,.098)
   for(const x of [5,158,348,505])b(iron,x,34,d/2,4.2,7,d,0,.12)
   for(let j=0;j<6;j++){
     b(iron,255,31+j*1.6,(j+.46)*d/6,503,3,.037)
     b(j%2?silk:ivory,255,28+j*1.6,(j+.5)*d/6,498,3,d/6+.01,0,j%2?.164:-.164)
   }
   for(const x of [6,151,178,300,354,505])posts(iron,[x],66,254,3)
   header(bronze,156,79,128)
   break
 }
 case 'adam':
   posts(iron,[65,154,247,340,431],78,253,4)
   header(night,43,254,458);knob(258);light([76,256,432],4)
   break
 case 'roger':
   posts(silk,[13,269,282,466],65)
   header(ash,61);knob(373);knob(387)
   break
 case 'clam-zapateros':
   header(bronze,60,259,407)
   posts(ivory,[30,207],63);posts(night,[239,487],65,200)
   b(night,364,203,.13,258,8,.239)
   break
 case 'segarra-six':case 'segarra-eight':
   posts(ash,[93,421],37,254,8);header(bronze,37,256,339);knob(247)
   break
 case 'segarra-gates':
   posts(ash,[13,248,263,496],50)
   header(ash,48)
   break
 case 'segarra-corner':
   header(ivory,43,189,279);posts(silk,[52,324],44);header(night,183,429,137)
 }
}

export function segarraBalcony({id},slab,length,level,floor){
 if(id==='noviembre'||id==='meson-doma'){
   const y=floor*level,d=id==='noviembre'?.47:.76
   railing(slab,length,y,d,iron,id==='noviembre'?clay:'#d6af87',.197)
   for(const k of [-1,1]){
     const x=length*.237*k
     slab('#905139',x,y+.32,d-.144,.952,.295,.221)
     for(let j=0;j<5;j++)slab(j%2?'#697937':'#526236',x+(j-2)*.166,y+.48+.041*(j%3),d-.129,.22,.176,.215)
   }
   return true
 }
 if(['adam','roger','clam-zapateros'].includes(id)){
   const y=floor*level,w=length/8
   slab('#dfbd9e',0,y+.031,.291,length,.164,.574)
   for(let j=0;j<8;j++){
     const x=(j-3.5)*w
     slab(iron,x,y+.976,.579,w-.22,.056,.061)
     for(let i=0;i<15;i++)slab(iron,x+(i-7)*(w-.31)/14,y+.54,.563,.027,.875,.033)
   }
   return true
 }
 return false
}
