import {displayTrim,railing} from './shopDraw.js'
import {bicycle} from './albenizShops.js'

const white='#fbfaf4',ivory='#f4ead8',stone='#d2c2a0',honey='#efd59b',sand='#d6b37b',clay='#ad6140',
 oak='#935b35',cedar='#74482f',umber='#51392c',iron='#363433',ink='#17171b',ash='#646460',
 steel='#a6aeae',glass='#b5cccf',olive='#576c34',leaf='#82a545',carmine='#ab2521',wine='#681627',
 navy='#25385c',blue='#2a5676',sky='#88b1c6',gold='#e4bb6f'
const pair=[-1,1]
export const alberedaPanels={
 'aluminios-torguel':workshop,'torguel-canto':corner,'torguel-reja':workWindow,
 alumibe:studio,'alameda-cinco':landing,'alameda-buzon':box,
 benigraphic:printer,
 'salvador-anticuarios':antiques,'anticuario-reja':patina,'anticuario-muro':rear,'mercat-1901':top,
 solet:cafe,'solet-bandas':stripes,'solet-esquina':cornerMenu,'solet-luz':sconce,'solet-vuelta':sconce,'solet-bayer':windowSeat,
 ochentaynueve:night,'ochenta-celosia':reeds,'ochenta-lateral':doorway,'ochenta-cortina':curtains
}

// A continuous dark diamond dado and a white sign turn the corner.
function dado(t,step){
 const {wall,r,diamond}=t
 wall('#d9cdb7');r('#48464b',0,181,512,75)
 diamond(0,181,512,75,'#dfdad46e',step)
 r('#88847e',0,180,512,3)
 r('#a79a87',0,29,512,4);r('#f1f0e7',0,6,512,24)
}
function barred({r,pane,frame},x,y,w,h,n){
 pane(x,y,w,h,ash)
 r('#4e5e607c',x+6,y+5,w-12,h-10)
 for(let j=0;j<n;j++)r(white,x+4+j*(w-10)/(n-1),y+3,2.4,h-6)
 for(let k of [.06,.56,.91])r(white,x+2,y+k*h,w-4,2.6)
 frame(ivory,x-1,y-2,w+2,h+4,3.8)
}
function workshop(t){
 const {r,write,pane,blind,frame,line}=t
 dado(t,36)
 r(umber,9,83,50,169);pane(15,86,38,164,ink);r('#8f775fb8',21,89,27,159)
 barred(t,74,67,62,81,8);barred(t,156,67,87,81,12)
 pane(264,53,208,198,ash)
 for(let i=0;i<17;i++)r('#e6e8df',267+i*12.3,52,4.2,96)
 r(steel,264,139,209,111)
 for(let i=0;i<4;i++)blind(264+52*i,141,52,105,'#bfc4be',18)
 r('#e9ebe3',264,136,208,8);frame(white,261,53,212,198,5)
 r(steel,258,37,219,16);r(white,258,39,219,8)
 r('#b6d59e',74,150,62,30);frame(white,75,149,62,32)
 for(let j=0;j<3;j++)line(olive,81,156+j*7,122,156+j*7,1.8)
 r(white,478,116,29,37)
 for(const [text,x,w,size,col] of [['CERRAMIENTOS',47,85,11,blue],['ALUMINIOS',125,62,12,blue],
   ['TORGUEL',196,68,17,carmine],['ACRISTALAMIENTOS',301,129,14,blue],['ALUMINIOS',402,67,12,blue],['TORGUEL',474,67,16,carmine]])
   write(text,x,18,w,size,col,'Arial',col===carmine?'bold':'normal')
}
function corner(t){
 dado(t,3);t.write('ALUMINIOS',256,18,441,13,blue)
}
function workWindow(t){
 const {write,r,frame}=t
 dado(t,13);barred(t,102,75,298,94,12)
 r(steel,275,172,111,40);frame(ash,276,173,110,38)
 r(iron,294,181,74,3)
 write('TORGUEL',256,18,259,18,carmine)
 write('7',452,86,38,16,iron)
}
function marble({wall,r,tile},n=9){
 wall('#af9675');tile(0,0,512,256,512/n,7,'#ebd7b943')
 for(let j=0;j<36;j++)for(let k=0;k<n;k++){
   const u=(k+.5*(j%2))*512/n
   if((j+3*k)%4===0)r((j+k)%3?'#7e674756':'#f3d9b056',u,7*j+1,512/n-1,5)
 }
}
function studio(t){
 const {r,pane,blind,frame,write,diamond,oval}=t
 marble(t);pane(20,41,474,209,white)
 r('#73817f96',25,46,463,198)
 r('#41382f',160,93,42,37)
 for(let i=0;i<3;i++){
   oval('#e3daca81',123+68*i,184,22,17)
   r('#a697864e',107+i*68,197,31,9)
 }
 r('#e2e8deca',25,113,459,51)
 write('ALUMIBE',207,137,123,12,'#617476','Arial','normal')
 frame(white,24,44,460,205,5)
 r(white,88,44,8,207)
 blind(366,44,120,40,'#e1dfd5',12)
 r('#e5e0d9c7',368,85,121,165)
 diamond(368,85,121,165,'#ffffffcd',10)
 r(white,363,43,9,207)
 r('#e9e9de',0,21,512,23);r('#bab7a6',1,41,511,2)
 r(ash,0,250,512,7)
}
function landing(t){
 const {r,pane,frame,write}=t
 marble(t,5);r(umber,23,39,472,217);r('#99765a',31,53,451,202)
 frame('#533e32',31,54,451,201,10)
 for(const x of [44,263]){
   frame(cedar,x,62,206,188,11)
   pane(x+41,79,118,74,umber,2)
   for(let j=0;j<3;j++)r(steel,x+65+j*32,87,3,61)
   frame(cedar,x+31,166,135,72,8)
 }
 write('5',254,28,51,17,white)
 r(steel,220,165,11,30);r(ash,34,247,446,9)
}
function box(t){
 marble(t,3)
 const {r,frame,write}=t
 r('#eadfc7',69,114,327,38);frame(steel,69,114,327,38,5)
 r(ash,92,120,289,6);write('5',379,89,64,17,white)
}

function printer(t){
 const {r,oval,wall,write,bright,pane,line,frame}=t
 wall('#595555')
 r('#f2f0e9',0,0,512,34);r('#aca8a0',0,32,512,5)
 pane(222,94,180,157,ash,2)
 r('#25242a99',229,101,166,144)
 r('#1a181e',219,85,184,14)
 write('IMPRIMIMOS TUS IDEAS',310,92,149,8,honey)
 bright('Benigraphic',269,62,273,32,white)
 write('IMPRESIÓN',65,51,99,10,white)
 for(const [i,s] of ['DIGITAL','OFFSET','GRAN FORMATO','TEXTIL'].entries())
   write(s,62,64+i*12,98,11,white)
 for(const [i,s] of ['FOTOCOPIAS','CON PLANOS','VINILOS','IMPRESIÓN','CARTELERÍA','CAMISETAS','ROTULACIÓN','ADHESIVOS','LONAS','TARJETAS','FOLLETOS'].entries())
   write(s,265,118+i*11,68,i===8?12:8,i===8?'#ffd4be':white)
 for(const [i,l] of [...'IMPRENTA'].entries())write(l,351,231-i*15,43,15,white)
 const planet=(x,y,w,h,col)=>{
   oval(col,x,y,w,h);oval('#72665a',x,y,w*.83,h*.8)
   line(col,x-w*1.5,y+5,x+w*1.5,y-5,2)
 }
 planet(104,129,19,10,'#b1cecc');planet(40,117,13,7,'#d58092')
 for(let j=0;j<30;j++)oval('#e6dfc9',9+(j*47%191),98+(j*31%93),1.6,1)
 // A one-eyed mascot with an outstretched arm. The little stars on
 // both sides read as a single white silhouette on the distant sheet.
 for(const k of pair){
   line(white,134+k*26,210,134+k*37,232,5);line(white,134+k*37,232,134+k*24,239,5)
   line(white,134+k*45,195,134+k*80,k===1?150:177,5)
 }
 oval(white,134,193,58,33);oval(ink,134,193,45,24)
 oval(ivory,134,193,39,21);oval('#b59b56',134,193,24,17)
 oval(ink,134,193,17,12);oval(white,142,188,6,4)
 for(let j=0;j<6;j++){
   const x=457+(j%2?7:-7),y=93+16*j
   line(ivory,x-37,y+4,x+37,y-6,5)
   line(ash,x-31,y+4,x+24,y-5,1.3)
 }
 oval('#d5a071',453,216,28,22);oval(ash,453,213,19,13)
 for(const k of pair)oval(white,453+k*7,212,5,4)
 r('#403738',61,245,391,11);frame('#c8c0af',220,97,181,151,3)
}

// The painted tile strips follow the actual, much narrower corner.
// Keep the wood grain on both leaves when the gallery texture is reduced.
function shutters({r,frame,line},x,y,w,h){
 r('#845239',x,y,w,h)
 for(let j=0;j<13;j++){
   const u=x+w*(j+.5)/13
   r(j%2?'#f0ab6d1b':'#3e2f257a',u,y,w*.026,h)
   line('#d4a97654',u-1,y+h*.17,u+2,y+h*.62,1.3)
 }
 frame(umber,x,y,w,h,4)
 for(const k of [.043,.528])frame(cedar,x+w*.112,y+h*k,w*.776,h*.409,5)
}
function antiques(t){
 const {r,wall,oval,frame,pane,write,tile,line}=t
 wall('#e5c494')
 r('#cdb792',0,208,512,48)
 oval(ivory,255,68,227,49);r(ivory,28,66,454,183)
 oval(umber,255,68,151,35);r(umber,104,66,302,181)
 pane(131,60,249,181,ink)
 r('#281f1aa6',137,65,235,166)
 r('#f2dcaf',182,78,143,4);r(oak,164,151,182,5)
 for(let i=0;i<5;i++){
   oval(i%2?sand:'#c0b49a',192+i*33,143,13,9)
   r(honey,186+i*33,127,11,12)
 }
 for(const x of [100,332])shutters(t,x,53,79,185)
 for(const [x,txt] of [[56,'MERCAT de VELL'],[453,'ANTIGÜEDADES']]){
   r(white,x-31,39,62,171);frame('#c6bc9e',x-31,39,62,171,2)
   tile(x-30,39,60,171,61,14,'#897d6238',false)
   const letters=txt.replace(' de ','·').split('')
   for(const [i,l] of letters.entries())write(l==='·'?'de':l,x,47+i*14,40,13,navy,'Georgia')
 }
 r('#aaa797',63,240,386,16);r(white,71,240,365,3)
 oval(oak,132,228,54,10);r('#b38251',78,202,108,27);oval(cedar,132,202,54,9)
 for(let j=0;j<7;j++)line(sand,80,209+3*j,183,209+3*j,1.2)
 oval('#a9ad84',131,198,41,7);oval(ivory,127,193,35,5)
 oval(umber,381,187,45,24);oval(steel,381,187,39,20);oval('#e1d7bc',385,188,30,17)
 r(oak,333,211,91,9);for(const x of [344,404])r(umber,x,220,9,23)
}
function top(t){
 const {r,wall,frame,write,oval,line}=t
 wall('#eaca91')
 r('#b58d60',0,4,512,6)
 for(const [x,s] of [[120,'ANY'],[398,'1901']]){
   r(white,x-67,33,134,25);frame('#b1925a',x-67,33,134,25,2)
   write(s,x,46,124,20,navy,'Georgia')
 }
 r('#b5895b',221,29,71,34)
 for(let j=0;j<8;j++){
   const a=j*Math.PI/4
   oval('#69442e',256+21*Math.cos(a),46+10*Math.sin(a),6,4)
 }
 oval(honey,256,46,6,4);r(ivory,0,66,512,6)
 oval(ivory,256,110,124,27);r(ivory,132,110,248,144)
 oval(cedar,256,109,107,17)
 for(const x of [148,256])shutters(t,x,106,108,145)
 r(oak,249,106,6,48)
 // Reuse the bike from the shop on Albéniz at the scale of this balcony.
 t.c.save();t.c.translate(247,214);t.c.scale(1.48,.623)
 bicycle(t,0,0,61,'#30403b');t.c.restore()
 for(const k of pair)line(ash,256+k*170,107,256+k*163,203,1.7)
}
function patina(t){
 const {wall,r,frame,tile}=t
 wall('#dec29a');tile(0,0,512,256,122,52,'#ae8b6038')
 r('#bea77f',0,235,512,21)
 barred(t,97,96,81,69,7)
 r(umber,369,106,39,36);frame(ash,367,104,43,40,2)
 r(steel,456,0,4,254)
}
function rear(t){
 const {r,wall,blind,write}=t
 wall('#dec29a');r('#b99f77',0,233,512,23)
 blind(59,70,139,177,'#826550',22);barred(t,386,112,53,54,7)
 r(ash,301,117,6,129);r('#f1e7bb',252,51,59,29)
 write('1',282,66,28,18,navy,'Georgia')
}

// On Correus the blue stripes run behind the stools and round two
// short returns. The doors in the photos are less blue than the paint.
function stripeWall({r,wall,tile},n=28){
 wall(white)
 for(let j=0;j<n;j++)r(sky,j*512/n,0,256/n,198)
 r(ivory,0,198,512,58)
 tile(0,198,512,58,296/n,5,'#9b91815c')
 r('#eee4d0',0,197,512,3)
}
function sun(t,x,y,w,h){
 const {oval,r,write,line}=t
 oval(white,x,y,w,h);oval(blue,x,y,w*.94,h*.94)
 for(let i=0;i<21;i++){
   const a=Math.PI*i/20
   line(ivory,x+w*.31*Math.cos(a),y-h*.12-h*.25*Math.sin(a),
     x+w*.8*Math.cos(a),y-h*.12-h*.71*Math.sin(a),1.2)
 }
 r(honey,x-w*.73,y-h*.09,w*1.46,2)
 write('EL SOLET',x,y+h*.211,w*1.7,Math.max(7,h*.46),white,'Georgia')
}
function garden(t,x,y){
 const {r,oval}=t
 r('#c59c69',x-11,y+17,22,22);r(umber,x-1,y-17,2,35)
 for(let j=0;j<16;j++)oval(j%2?olive:leaf,x+Math.sin(j*2.7)*11,y+Math.cos(j*2.1)*12,6,9)
}
function cafe(t){
 const {r,pane,frame,oval,write,line}=t
 stripeWall(t)
 pane(105,44,74,201,white)
 r('#674431a7',109,49,66,190)
 r(sand,100,33,84,11);write('1',141,38,19,9,ink)
 pane(250,46,238,141,white,3)
 r('#49341b74',255,50,229,132)
 r('#998863',277,142,180,27)
 for(let k=0;k<8;k++)r('#ebd784',279+k*22,143,8,24)
 for(const x of [287,356,447]){
   line(ash,x,50,x,83,1.42);oval('#fff7d1',x,86,8,5);oval(white,x,84,9,4)
 }
 sun(t,369,119,32,28)
 r('#f1e6ce',245,9,253,35);r('#ffe8a6',245,24,253,19)
 write('E L   S O L E T',371,33,147,11,umber,'Georgia')
 frame(white,249,45,240,143)
 garden(t,149,191);r(honey,191,85,31,43)
 for(let i=0;i<7;i++)r('#feefce',194,90+5*i,24,1.3)
 for(const x of [78,207])oval(white,x,70,7,9)
}
function stripes(t){stripeWall(t,10);t.r('#f7f0dd',0,0,10,252)}
function cornerMenu(t){
 stripeWall(t,4)
 t.r('#e3cda4',118,78,276,88)
 sun(t,256,120,115,31)
}
function sconce(t){
 stripeWall(t,4)
 t.oval(white,256,69,52,15)
 t.oval('#ffebb9',256,77,43,5)
}
function windowSeat(t){
 const {r,pane,frame,oval,line}=t
 stripeWall(t,7)
 pane(44,40,427,153,white,2)
 r('#45545da4',49,44,417,144)
 for(let j=0;j<9;j++){
   const x=74+j*38
   line(honey,x,53,x,134,1.3)
   for(let k=0;k<6;k++)oval('#dbcba963',x+(k%2?7:-7),63+11*k,11,4)
 }
 for(let j=0;j<3;j++){
   const x=55+j*135
   r('#f0d484',x,133,126,56)
   for(let k=1;k<15;k++)r('#fff8dc',x+8*k,134,3,51)
 }
 sun(t,256,112,83,33)
 frame(white,43,40,429,153,6);r('#eee3ce',30,193,451,6)
}

// The pale wall and woven screen are visible from the street. Warm
// openings in the curtain pick up the palette of the music room.
function drapes({r,pane,shade,oval},x,y,w,h,n){
 pane(x,y,w,h,ink,n)
 r(shade('#290a12c4','#9a3729c7',y,y+h),x+4,y+4,w-8,h-8)
 for(let j=0;j<n*4;j++){
   const k=x+j*w/(n*4),d=w/(n*4)
   if(j%7===4){oval('#ffcd774d',k+d*.5,y+h*.51,d*.442,h*.38);continue}
   r(j%2?'#580e18':'#771722',k+4,y+4,d*.82,h-8)
   r('#ec765352',k+4,y+4,d*.24,h-8)
 }
}
function cane({r,line,oval},start,width,n){
 r('#ae784a',start,94,width,85)
 for(let j=0;j<n*7;j++){
   const x=start+j*width/(7*n)
   r([sand,'#c69663',oak,'#e1ba7a'][j%4],x,94,width/(n*9),85)
   r(ash,x,110+(j%8)*6,width/(n*9),1)
 }
 r(white,start,169,width,87)
 for(const y of [114,122,167])r(white,start,y,width,3)
 for(let j=0;j<n;j++){
   const x=start+j*width/n,w=width/n
   for(const k of pair)line(ivory,x+w*(.5+k*.5),124,x+w*(.5-k*.5),169,1.8)
   oval(white,x+w*.5,146,2.2,3.8)
   r(white,x,116,2.6,55)
 }
}
function night(t){
 const {r,wall,bright,oval,line,write}=t
 wall('#f1eadb')
 drapes(t,10,24,492,162,5)
 r(ink,0,15,512,13);r('#dc8e62',0,26,512,2)
 r(white,0,78,512,6)
 for(const x of [8,183,321,498])r(white,x,31,6,155)
 cane(t,0,194,8);cane(t,320,192,8)
 for(const x of [0,184,317,495])r('#f4f1de',x,102,17,148)
 // Recessed entrance. The full frontage at Barcelona 4 is independent.
 r('#231f21',200,40,118,216)
 oval(wine,259,129,42,52);r(wine,217,129,84,124)
 drapes(t,219,129,79,117,2)
 for(let j=0;j<20;j++){
   const a=j*Math.PI/19
   line('#d79576',259+43*Math.cos(a),128-54*Math.sin(a),259+43*Math.cos(a+.134),128-54*Math.sin(a+.134),1.85)
 }
 bright('OCHENTAYNUEVE',258,57,112,17,ivory,'Arial','bold')
 write('8 9',258,100,47,19,'#ffb077','Georgia')
 r('#544139',205,248,112,8)
}
function reeds(t){
 t.wall(white);drapes(t,5,26,501,158,4)
 t.r('#3d3431',0,12,512,14);t.r(white,0,73,512,5)
 cane(t,0,512,12)
 for(const x of [0,248,490])t.r(white,x,108,22,148)
}
function doorway(t){
 const {wall,pane,r,write}=t
 wall(ivory);pane(42,43,427,205,ink,3)
 r('#4c1017ad',47,48,419,196)
 write('31',255,116,91,36,gold,'Georgia')
 r(ink,0,14,512,16)
}
function curtains(t){
 drapes(t,0,0,512,256,5);cane(t,0,512,12)
 t.r(ink,0,14,512,16);t.r(white,0,71,512,4)
}

export function alberedaTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'aluminios-torguel':
   posts(white,[262,368,470],53,249,3.3)
   header(white,39,368,221,.155)
   header(ash,31,256,511,.135)
   for(const [x,w] of [[74,62],[156,87]]){
     header(ivory,148,x+w/2,w+2,.117)
     for(let j=4;j<w-2;j+=7)b(white,x+j,107,.103,1.4,79,.057)
   }
   knob(363);break
 case 'torguel-canto':
   header(ash,31,256,511,.135);break
 case 'torguel-reja':
   header(ash,31,256,511,.135);header(ivory,169,251,307)
   for(let j=0;j<12;j++)b(white,106+j*26.2,122,.103,3,92,.065)
   b(steel,332,200,.133,109,18,.163);break
 case 'alumibe':
   header(white,22,256,511,.201)
   posts(white,[22,92,367,491],43,249,6)
   for(let j=0;j<8;j++)b('#f4f1e9',376+j*14,166,.103,2,162,.053)
   knob(95,163);break
 case 'alameda-cinco':
   posts(cedar,[36,254,478],55,248,10)
   header(umber,39,255,454,.155);knob(220,178);break
 case 'alameda-buzon':
   header(steel,114,232,339,.133);posts(steel,[68,396],115,151,10);break
 case 'benigraphic':
   posts(ash,[220,309,401],97,244,4.6)
   header(ink,86,310,191,.174)
   header(white,31,256,511,.19)
   knob(322);light([94,246,403],24)
   for(let j=0;j<23;j++)
     b(j%2?olive:leaf,495+9*Math.sin(1.7*j),22+9.3*j,.14+j%4*.043,19+j%5,23,.131,j*.81)
   break
 case 'salvador-anticuarios':
   for(const x of [23,91,419,491])b(ivory,x,124,.089,6,176,.082)
   for(const x of [101,175,334,411])b(cedar,x,144,.127,8,189,.121)
   for(let j=0;j<17;j++){
     const a=(j+.5)*Math.PI/17
     b(ivory,256+170*Math.cos(a),62-35*Math.sin(a),.118,35,7,.161,Math.PI*.5-a)
   }
   for(const x of [102,135,168])b(oak,x,224,.216,34,21,.334)
   b(sand,135,212,.218,109,6,.35)
   b(ivory,126,207,.21,73,6,.297)
   for(const x of [344,404])b(cedar,x,229,.286,8,27,.089)
   b(cedar,377,214,.215,104,8,.35)
   header(stone,241,256,389,.439);break
 case 'anticuario-reja':
   header(stone,165,138,88,.156)
   posts(iron,[102,115,128,141,154,167],97,165,1.65);break
 case 'anticuario-muro':
   header(cedar,71,128,146,.119);header(stone,166,414,59,.145);break
 case 'solet':
   posts(white,[106,177],44,245,2.5)
   posts(white,[251,329,408,486],45,185,2.6)
   header(ivory,186,369,247,.232)
   header(white,10,373,256,.156)
   for(const x of [78,207]){
     b(white,x,70,.155,12,18,.165);b('#ffeeba',x,78,.171,10,4,.162)
   }
   b(oak,147,225,.207,18,33,.268);b(olive,147,193,.199,22,32,.312)
   break
 case 'solet-bandas':
 case 'solet-esquina':
   header(ivory,195,256,509,.097);break
 case 'solet-vuelta':case 'solet-luz':
   b(white,256,68,.133,93,26,.136)
   b('#ffe7a7',256,78,.186,87,5,.183);break
 case 'solet-bayer':
   posts(white,[49,461],41,195,12)
   header(ivory,193,253,445,.222);header(sky,35,255,455,.198);break
 case 'ochentaynueve':
   posts(ink,[205,312],41,251,9)
   header(ink,40,259,119,.243)
   header(ink,71,259,119,.186)
   for(const [x,w] of [[96,191],[415,188]]){
     header(white,166,x,w,.166)
     header(white,114,x,w,.126)
     for(let k=0;k<8;k++)for(const a of pair)
       b(ivory,x+w*((k+.5)/8-.5),145,.169,1.7,62,.045,a*.764)
   }
   header(ash,249,257,103,.217);break
 case 'ochenta-lateral':
   posts(ink,[44,184,324,467],46,249,6);header(ink,28);knob(308);break
 case 'ochenta-cortina':
 case 'ochenta-celosia':
   for(const y of [77,114,167])header(white,y,256,511,.153)
   posts(white,[9,257,501],106,252,17);break
 }
}

export function alberedaBalcony({id,panel},slab,length,level,floor){
 const y=level*floor
 if(id==='salvador-anticuarios'){
   if(!panel){
     railing(slab,length*.802,y,.67,iron,sand,.114)
     for(const k of pair){
       slab(iron,k*length*.389,y+.72,.323,.039,.037,.66,.08)
       slab(iron,k*.88,y-.134,.301,.104,.116,.642,-.26)
     }
     slab(umber,0,y+level-.081,.16,length,.075,.33)
   }else if(panel==='anticuario-reja'){
     railing(slab,1.887,y,.516,olive,ivory,.152)
     for(const k of pair)slab(clay,k*.521,y+.12,.413,.563,.192,.191)
   }
 }else if(id==='alumibe'){
   slab('#b49870',0,y+.391,.104,length,.83,.249)
   slab(ivory,0,y+.858,.152,length,.093,.31)
   slab(umber,0,y+1.062,.232,length,.054,.056)
 }else if(id==='aluminios-torguel'){
   slab(ivory,0,y+.078,.161,length,.153,.326)
   slab('#b6a896',0,y+.51,.124,length,.73,.254)
   slab(white,0,y+.896,.167,length,.085,.342)
 }else if(id==='solet'){
   slab(white,0,y+.076,.111,length,.182,.239)
   if(panel&&panel!=='solet-bandas'){
     slab('#a67a59',0,y+.509,.126,length,.855,.26)
     slab(ivory,0,y+.953,.151,length,.035,.311)
   }
 }else return false
 return true
}
