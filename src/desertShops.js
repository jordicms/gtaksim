import {displayTrim,railing} from './shopDraw.js'

const white='#fbfaf3',cream='#f2e7d5',sand='#e2c6a2',clay='#ad6543',steel='#bbc1c0',
 ash='#949790',iron='#363635',black='#1c1c20',oak='#865235',wood='#5d412f',
 rust='#a04b35',sky='#88c7de',blue='#185693',sea='#2fa9bd',green='#537943',
 mint='#87a684',navy='#263953',red='#bb2c28',wine='#802628',gold='#deac65'
const pair=[-1,1]
export const desertPanels={
 kinesis:therapy,'kinesis-stone':stoneDoor,'cristaleria-benicasim':frames,
 'piscinas-interlagos':pools,'desert-tile':tileCorner,'pool-images':poolImages,
 'peluqueria-xaro':hairdresser,'desert-nine':salmon,'barbacoa-cafe':cafe,
 'inmuebles-benicasim':homes,'desert-garage':garage,
 'automecanica-jj':workshop,'jj-logo':steelWall
}

// Thin dark stone courses also continue past the glass door and into
// the apartment entrance. The shallow return uses narrower pieces.
function stone({wall,r},dx){
 wall('#4e4442')
 const colors=['#746255','#6f6155','#50433a','#87766a','#50453d','#958576','#655548']
 for(let j=0;j<39;j++)for(let i=0,x=-j*23%dx;x<512;x+=dx,i++){
   r(colors[(j*31+i*5+Math.floor(i*j/3))%7],x,j*6.6,dx-1,5.8)
   r('#f3f5dc14',x,j*6.6,dx-1,1.3)
 }
}
function therapy(t){
 const {r,pane,write,bright,oval,frame,shade,line}=t
 stone(t,43)
 pane(17,61,239,178,steel,2);pane(274,59,116,194,steel)
 r(shade('#d2ede6','#77b6c3',83,215),21,91,231,123)
 for(let j=0;j<3;j++){
   const x=38+j*76,y=127+j%2*34
   oval('#deb190',x+19,y,13,16)
   oval(wood,x+17,y-11,13,7)
   r(j===2?white:blue,x+5,y+15,30,44)
   line(white,x+7,y+16,x-7,y+36,7)
   line(blue,x+31,y+16,x+45,y-12,7)
 }
 r(white,21,197,231,38);write('Fisioterapia',137,215,181,20,blue,'Arial','normal')
 r(white,278,147,108,14);r(cream,300,108,42,29)
 for(let y=113;y<136;y+=6)r(blue,305,y,27,2)
 for(let i=0;i<5;i++)for(let j=0;j<12;j++){
   const x=404+16*i,y=60+15*j
   r('#c2d4d0',x,y,15,14);frame('#98b1ac',x+1,y+1,13,12,1.7)
   r('#e8f4e3',x+3,y+3,7,3)
 }
 r(black,0,6,512,46)
 write('FISIOTERAPIA',122,30,209,18,white)
 bright('KINESIS',365,28,234,35,white)
}
function stoneDoor(t){
 stone(t,24)
 t.pane(32,45,145,204,iron,3)
 t.r('#a2bac0b7',34,115,141,129)
 t.doors(224,49,102,203,steel)
 t.r(ash,198,120,21,37)
 for(let j=0;j<5;j++)t.r(black,202,124+j*6,14,3)
 t.pane(378,52,117,185,iron,2)
 t.r('#cfdcdab7',382,78,109,154)
 t.r(black,361,6,151,46);t.write('KINESIS',438,29,127,23,white)
}

function frames(t){
 const {wall,pane,r,write,line,frame,oval,bright}=t
 wall(white)
 pane(22,59,317,169,steel,2);pane(345,59,144,191,iron)
 r('#eee4d2',30,79,302,145)
 for(const x of [38,258])for(let i=0;i<3;i++)for(let j=0;j<8;j++){
   const c=[oak,wood,gold,iron,white,clay][(i+j)%6]
   const u=x+i*22,v=86+j*16
   line(c,u,v+10,u+9,v,4.2);line(c,u+9,v,u+18,v+10,4.2)
 }
 r('#a3ced3',114,113,134,74);r(sea,116,147,130,38)
 oval('#fce9a8',201,137,10);r('#f4d18c',115,172,131,12)
 for(let i=0;i<6;i++)line('#f8ebd3',117+i*18,164-i,152+i*18,164-i,1.4)
 for(let [c,g] of [[wood,0],[gold,5],[white,8]])frame(c,108+g,107+g,146-2*g,86-2*g,5)
 r('#9ba8a878',353,73,125,166);r(white,348,152,138,10)
 r(black,0,5,512,47)
 for(let j=0;j<3;j++){
   const x=230+j*22,c=j===1?sky:white
   for(let k of pair){
     line(c,x-18,29,x,29+k*14,2)
     line(c,x,29+k*14,x+18,29,2)
   }
 }
 write('CRISTALERÍA',112,28,184,19,white,'Arial','normal')
 bright('BENICÀSIM',392,29,172,22,white,'Arial','normal')
}
function mosaic({wall,tile}){
 wall('#939b99');tile(0,0,512,256,11,9,'#dae4dc5a',false)
}
function pools(t){
 const {r,pane,blind,write,oval,line}=t
 mosaic(t)
 pane(39,77,427,174,steel)
 blind(40,76,425,151,'#d7d4ca',24)
 r(cream,5,5,501,70)
 for(let [x,y,c] of [[44,43,red],[91,28,blue],[125,48,sea]]){
   oval(c,x,y,23,11);oval(cream,x+6,y-5,16,6)
   line(c,x-10,y+5,x-23,y-13,5)
 }
 write('piscinas',208,21,117,18,blue,'Arial','italic')
 write('interlagos',267,45,226,32,blue,'Georgia','italic')
 for(let [j,s] of ['Piscinas','Mantenimiento','Accesorios'].entries())write(s,446,19+j*18,105,11,navy)
 r(blue,6,70,499,4);r(ash,22,248,467,8)
}
function tileCorner(t){
 mosaic(t)
 t.r(white,42,14,416,58);t.frame(blue,49,17,402,52,4)
 t.write('CARRER DEL',250,34,205,15,blue,'Georgia')
 t.write('DESERT',250,53,220,19,blue,'Georgia')
 t.r(ash,0,232,512,24)
}
function poolImages(t){
 const {r,frame,oval,line}=t
 mosaic(t)
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   const x=21+119*i,y=46+j*77
   r(sky,x,y,110,68);r(i%2?green:sand,x,y+21,110,48)
   r(cream,x+56,y+8,43,21);r(clay,x+52,y+7,51,5)
   for(let k=0;k<4;k++)r(navy,x+59+k*10,y+16,6,11)
   oval(green,x+21,y+21,16,11)
   for(let [c,d] of [[cream,0],[i%2?sea:blue,4]]){
     if((i+j)%2)oval(c,x+55,y+46,46-d,16-d)
     else r(c,x+9+d,y+31+d,92-d*2,30-d*2)
   }
   for(let k=0;k<4;k++)line('#c9f3f3',x+32+k*7,y+41+k*3,x+44+k*7,y+41+k*3,1.7)
   frame(white,x,y,110,68)
 }
 r(blue,19,208,468,6)
}

function hairdresser(t){
 const {wall,r,frame,pane,oval,line,write}=t
 wall('#e6c576');r('#a77c51',0,208,512,48)
 for(let j=0;j<17;j++){
   const x=14+30*j
   for(let k of pair){
     line(oak,x-11,10,x,10+k*6);line(oak,x,10+k*6,x+11,10)
   }
 }
 pane(41,81,224,113,iron,2,true)
 for(let j=0;j<14;j++)r(black,46+j*16,80,3,111)
 for(let y of [87,110,173,187])r(black,41,y,224,3)
 r(cream,34,193,239,7)
 pane(333,66,125,186,wood,2);r(wood,334,152,124,99)
 for(let x of [343,399])frame('#41281c',x,159,49,81,4)
 r(blue,291,80,26,22);write('7',304,91,18,15,white)
 r(white,14,20,484,50);r('#dfc7a6',15,43,482,1)
 for(let k of pair){
   oval(oak,257,56+k*5,6,4);oval(cream,257,56+k*5,4,2)
   line(oak,261,56+k*4,283,56-k*5,1.7)
 }
 write('Peluquería',380,56,174,19,wood,'Georgia','italic')
}
function salmon(t){
 t.wall('#d68165');t.r('#aa6046',0,194,512,62)
 t.r(cream,16,45,161,211);t.doors(26,52,142,201,wood)
 t.r(cream,219,66,269,138);t.pane(229,76,249,117,wood,3,true)
 for(let x=232;x<475;x+=15)t.r(iron,x,78,3,116)
 t.sign('9',179,92,25,19,blue,white)
}
function cafe(t){
 const {wall,r,pane,doors,write,blind,lamp}=t
 wall(cream)
 pane(28,85,192,159,iron,2)
 doors(288,85,195,166,iron)
 for(let x of [28,288])blind(x,88,193,48,'#dcd9ce',9)
 r(wine,14,68,484,20);write('La Barbacoa',256,78,142,15,white,'Georgia','italic')
 r(white,4,13,504,55)
 write('CAFÉ',67,53,76,17,black,'Arial','normal')
 write('La Barbacoa',234,53,199,21,black,'Georgia')
 write('RESTAURANTE',426,53,141,15,black,'Arial','normal')
 for(let x of [125,350])r('#d5c9b9',x,14,2,53)
 lamp(252,132);t.menu(234,153,43,63,'Menú')
}
function homes(t){
 const {wall,r,pane,blind,diamond,write,bright}=t
 wall('#48535f')
 pane(19,72,172,180,sky)
 t.listings(33,101,149,100,2,2)
 diamond(20,73,170,174,'#dadcd7',8)
 pane(209,72,284,156,sky,2)
 blind(212,74,278,52,steel,13);t.listings(224,128,255,86,4,2)
 for(let y=126;y<226;y+=4)r('#dedbd55e',212,y,278,1.6)
 r('#405065',0,0,512,64)
 write('m',79,28,98,51,white,'Georgia','italic')
 write('inmuebles',219,26,177,22,white,'Arial','normal')
 bright('benicasim',345,45,213,26,white,'Georgia','italic')
 r(sky,5,60,502,3)
}
function garage(t){
 const {wall,tile,pane,r,frame,oval}=t
 wall('#954838');tile(0,0,512,256,29,9,'#e7ccab70')
 r('#617682',17,58,320,197)
 for(let i=0;i<29;i++)r('#3f4e58',18+i*11,63,2,187)
 frame(iron,17,58,320,197,6)
 pane(368,52,119,204,iron)
 for(let i=0;i<8;i++)r(black,376+i*14,56,4,193)
 r(black,369,153,116,98);oval(steel,389,164,4,3)
}

function corrugated({r,wall,tile}){
 wall('#898f92')
 for(let j=0;j<90;j++){
   r('#a3a6a4',j*5.7,0,1.9,184)
   r('#636a6f',j*5.7+2,0,1.6,184)
 }
 r('#a3a5a0',0,184,512,72)
 tile(0,184,512,72,16,8,'#52595b64')
 r('#747a7c',0,239,512,17)
 for(let x=3;x<512;x+=84)r(red,x,0,5,256)
}
function steelWall(t){
 corrugated(t)
 const points=[[81,140],[106,116],[147,109],[178,75],[225,57],[310,57],[382,98],[416,114],[438,141]]
 for(let j=1;j<points.length;j++)t.line(white,...points[j-1],...points[j],7)
 t.line(white,194,100,352,100,6)
 t.line(white,228,74,201,101,4);t.line(white,295,71,301,100,4)
 for(let x of [156,369]){
   t.oval(white,x,140,24,28);t.oval('#777e83',x,140,17,21)
 }
 t.line(white,186,141,338,141,5)
}
function workshop(t){
 const {r,pane,write,frame,shade,oval}=t
 corrugated(t)
 r(red,145,73,212,182);r(black,152,80,198,174)
 pane(159,96,184,152,iron)
 r(shade('#17191c','#4f5556',109,249),162,102,178,150)
 for(let x of [174,206,290,319])r('#dbded3',x,119,15,3)
 for(let x of [190,308])r('#265698',x,142,6,91)
 r('#768488',209,187,78,32);r(navy,216,190,64,19)
 r('#9ba8a9',202,209,94,23)
 for(let x of [204,278]){
   r(black,x,230,15,12);oval(red,x+7,213,8,4)
 }
 r(iron,221,223,56,4)
 r('#bbbdb6',150,76,203,21);for(let y of [83,89,95])r(ash,150,y,203,2)
 pane(86,159,36,95,white)
 r(white,89,182,30,69);r(iron,91,210,6,3)
 pane(383,147,72,50,white,3)
 frame(white,380,145,78,54)
 r('#152e51',128,16,248,53);r(red,129,60,247,9)
 write('AUTOMECÁNICA',227,38,179,22,white,'Arial','italic bold')
 write('JJ',346,37,43,38,white,'Arial','italic bold')
 write('B E N I C À S S I M',240,54,104,8,white)
}

export function desertTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'kinesis':
   header(black,52,256,512,.216);posts(steel,[18,137,255],61,240)
   posts(steel,[274,391],59);light([73,388],4);knob(289)
   b(ash,444,242,.128,90,6,.178);break
 case 'kinesis-stone':
   posts(iron,[32,177,379,494],46,238,3)
   header(ash,46,275,117,.277);knob(247)
   break
 case 'cristaleria-benicasim':
   header(black,52,256,512,.216)
   posts(white,[23,339],58,229,8);posts(iron,[346,489],58)
   b(white,180,231,.125,326,8,.197)
   light([87,400],4);knob(362);break
 case 'piscinas-interlagos':
   header(blue,73,256,501,.233)
   posts(steel,[42,467],78,251,8);b(ash,255,225,.09,421,5,.083)
   light([84,410],6);break
 case 'desert-tile':
   header(white,15,250,421);header(ash,232,256,509,.071)
   break
 case 'pool-images':
   for(let x of [19,136,255,374,493])posts(white,[x],46,194,3)
   for(let y of [43,121,194])header(white,y,256,479,.085)
   break
 case 'peluqueria-xaro':
   header(cream,3,256,512,.231);header(cream,18,256,512,.204)
   for(const x of [18,490])b(iron,x,42,.49,4,3,.933,0,.291)
   for(let j=0;j<14;j++)b(black,47+j*16,136,.117,2,111,.038)
   header(cream,195,154,236,.159)
   posts(wood,[333,458],70);knob(391,167,gold)
   break
 case 'desert-nine':
   posts(cream,[20,172],44);header(cream,45,97,163);knob(82,154)
   header(cream,199,354,273,.176);break
 case 'barbacoa-cafe':
   for(let x of [10,499]){
     b(white,x,148,1.476,8,216,.086)
     b(white,x,36,.779,7,5,1.457,0,.185)
   }
   header(wine,88,256,488);posts(white,[29,220,287,483],87)
   knob(372);break
 case 'inmuebles-benicasim':
   header(sky,62);posts(sky,[18,192],68,255,6)
   posts(sky,[209,494],68,229,7);header(sky,229,351,291,.156)
   light([93,419],4);knob(175);break
 case 'desert-garage':
   posts(iron,[18,336,369,488],53,255)
   header(iron,58,178,325,.142);knob(386);break
 case 'automecanica-jj':
   header(iron,74,253,234,Math.min(1.38,depth))
   header(red,68,252,252,.31)
   posts(red,[148,353],76,255,6);posts(white,[86,122],159,254,2)
   header(white,201,418,84,.189)
   for(let x of [148,354])b(iron,x,93,.572,2,3,1.193,0,.486)
   break
 case 'jj-logo':
   for(let x=5;x<512;x+=84)b(red,x,128,.095,3,256,.082)
   header(steel,4,256,512,.183);break
 }
}

export function desertBalcony({id,panel},slab,length,level,floor){
 const y=level*floor
 if(id==='kinesis'||id==='cristaleria-benicasim'){
   slab(white,0,y+.021,.547,length,.219,1.094)
   for(let k of pair){
     const x=k*length*.25,w=length*.5
     slab(k===1?mint:'#e9d3a9',x,y+.473,1.059,w-.025,.817,.108)
     slab(white,x,y+.902,1.067,w,.078,.147)
     slab(cream,x,y+1.092,1.075,w,.05,.058)
     for(let q of pair)slab(white,x+q*(w/2-.039),y+.572,1.083,.078,1.13,.119)
     const deployed=(floor+(k===1?1:0)+(panel?1:0))%3===0
     if(deployed){
       const n=Math.max(9,Math.ceil(w/.297)),step=w/n
       for(let j=0;j<n;j++){
         const u=x+(j+.5-n/2)*step,c=j%2?'#497841':white
         slab(c,u,y+2.431,.722,step+.003,.061,1.431,.356)
         slab(c,u,y+2.113,1.391,step+.002,.18,.032)
       }
     }
     if(floor%2||k===1){
       const u=x+k*w*.192
       slab(clay,u,y+1.013,1.04,.93,.169,.223)
       slab(green,u,y+1.155,1.057,.875,.23,.265)
     }
   }
 }else if(id==='piscinas-interlagos'){
   slab(clay,0,y+.016,.446,length,.241,.88)
   for(let a of [.205,1.017])slab(iron,0,y+a,.88,length,.045,.052)
   const n=Math.ceil(length/.509),step=length/n
   for(let j=0;j<n;j++){
     const x=step*(j+.5)-length/2
     for(let k of pair)slab(iron,x,y+.607,.88,.028,Math.hypot(step,.795),.028,0,k*Math.atan(step/.795))
   }
 }else if(panel==='desert-nine'){
   railing(slab,length,y,.676,black,cream,.151)
 }else if(id==='inmuebles-benicasim'){
   slab(cream,0,y+.04,.121,length,.182,.238)
   slab(wood,0,y+.143,.124,length,.068,.25)
 }else if(id==='barbacoa-cafe')railing(slab,length,y,.673,black,white)
 else return false
 return true
}
