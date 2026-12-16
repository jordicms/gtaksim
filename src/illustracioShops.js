import {displayTrim} from './shopDraw.js'

const white='#fbfaf3',cream='#eee0c8',beige='#ddc7ad',concrete='#a19d97',steel='#bfc6c9',
 stone='#868483',iron='#363b44',coal='#23242b',slate='#414859',oak='#997157',red='#c73c3d',
 orange='#ee702d',wine='#793042',blue='#31589c',navy='#1c305a',teal='#348e96',green='#108359',
 lime='#9abc3f',gold='#ffd331',sky='#c7dce5',turquoise='#78ccc8'
const pair=[-1,1]

// Each drawing uses the full width of its bay. Keep the adjoining
// entrance attached to its own block even across a cadastral seam.
export const illustracioPanels={
 blazquez:vet,'illustracio-gate':gate,'farmacia-manuel-marti':chemists,celia:salon,'illustracio-drive':ramp,
 'metro-y-nivel':building,'tu-osteopata':therapy,'clinica-torre-san-vicente':dental,
 'centro-educativo-benicassim':school,'papeleria-aida':paper,'britannia-centro-de-idiomas':languages,
 visioelectric:lighting,'montse-vilar-abate':office,'san-miguel-e-hijos':corner,'magic-side':corner,
 'petinats-piluka':piluka,'bodolz-door':bodolz,'bodolz-window':blueBlind,
 nieves:beer,'nieves-window':beerWing,'nieves-blind':beerWing,
 fisiomats:sports,'sport-garage':garage,
 'autoescola-el-desert':driving,'desert-door':lobby,'pere-wall':utility,
 'gloria-leon':stylist,'postal-door':lobby,'oficina-de-correos':post,'postal-garage':letterbox,
 narsan:estate,'narsan-door':lobby,acoserbe:association,'pere-one':lobby
}

function grille({r},x,y,w,h,n=7,color=iron){
 r(color,x,y,w,h)
 for(let j=1;j<n;j++)r('#dbdbd780',x+2,y+j*h/n,w-4,1.35)
}
function number({r,write},x,y,n){
 r(navy,x-11,y-8,22,17);write(n,x,y+1,19,14,white)
}
function gate(o){
 const {wall,pane,r,frame}=o
 wall('#f3ece0');pane(9,53,138,197,iron,2)
 r(white,15,86,125,155);r(iron,75,84,5,157)
 number(o,161,75,'2')
 r('#37695d',178,31,195,222)
 for(let j=0;j<20;j++)r('#679484',183+j*9.39,34,2,217)
 frame('#284b44',177,30,197,224,6)
 r('#e5decd',383,61,129,100)
 for(let j=0;j<13;j++)r('#315447',386+j*10,53,4,91)
 for(const y of [55,79,141])r('#294d41',383,y,129,4)
}
function vet(o){
 const {wall,r,beam,doors,blind,write,oval,pane}=o
 wall('#28292e');beam(17,14,477,51,iron)
 r(orange,18,59,475,7)
 for(let j=0;j<4;j++)oval(orange,49+j*15,31-Math.sin(j)*6,6,8)
 oval(orange,72,48,17,10)
 write('Blázquez',213,39,208,37,orange,'Georgia','bold')
 write('CLÍNICA',399,32,144,14,white)
 write('VETERINARIA',399,48,150,15,white)
 pane(27,75,161,149,white)
 r('#9ebbbdb3',32,147,150,56)
 doors(194,75,183,181,white)
 r(orange,201,138,170,7)
 blind(387,74,101,149,steel,28)
 r(orange,30,229,157,6)
}
function chemists(o){
 const {r,wall,pane,doors,tile,bright,stock,write,beam}=o
 wall('#aaa39b');tile(0,0,512,256,61,27,'#655f5d47',false)
 beam(7,12,499,52,'#085d44')
 bright('FARMACIA',244,39,380,42,'#fff6ca','Georgia')
 for(const [w,h] of [[13,37],[36,13]])r('#9de39f',473-w/2,39-h/2,w,h)
 pane(24,73,137,156,steel);pane(344,73,144,156,steel)
 for(const x of [30,351])stock(x,94,129,128,[white,'#8dc7a8',cream,'#87a9b5',white])
 doors(164,74,177,181,white)
 r('#458161df',170,151,165,25)
 write('FARMÀCIA',252,163,148,15,white)
 r(green,20,232,140,9);r(green,345,232,147,9)
}
function salon(o){
 const {r,wall,pane,beam,write,line,frame}=o
 wall('#f8f6f1')
 pane(27,16,263,55,steel,3)
 pane(28,78,129,143,white)
 pane(163,78,129,177,steel)
 r('#c2d5d593',34,137,117,77);r('#c2d5d593',168,141,118,74)
 beam(46,102,90,37,white);write('Celia',91,121,84,27,wine,'Georgia','italic')
 r('#ddceba',313,0,199,256);r(wine,342,36,140,219)
 frame('#57323e',343,39,138,215,7)
 for(let k=0;k<2;k++){
   const x=352+k*62
   pane(x,48,58,194,wine)
   for(let j=0;j<4;j++)for(const d of pair)line(wine,x+29+d*24,54+46*j,x+29-d*24,96+46*j,4)
 }
 number(o,492,70,'4')
}
function ramp({r,wall,blind,shade}){
 wall(shade('#373237','#89817d',41,232))
 r('#d4c6b5',0,0,512,37)
 for(const x of [4,274])blind(x,61,222,186,'#74393c',24)
 r(iron,0,243,512,13)
 r('#c8bfb0',222,32,53,220)
 for(let i=0;i<5;i++)r('#ba4141',222,41+i*44,53,22)
 r('#34232c44',261,34,14,216)
}

function building(o){
 const {r,wall,pane,write,sign,beam,doors,frame,tile}=o
 wall('#272930')
 grille(o,18,10,89,17);grille(o,296,7,103,23)
 pane(19,108,222,125,iron)
 for(let i=0;i<3;i++){
   const x=27+i*69
   r([beige,steel,cream][i],x,165-8*i,62,54)
   frame('#978374',x+5,171-8*i,52,43,2)
   r(iron,x+42,192-8*i,8,2)
 }
 beam(272,44,114,42,white)
 write('METRO Y NIVEL',329,58,107,14,iron,'Georgia')
 write('Global Building',329,74,102,12,slate,'Georgia','normal')
 r(white,275,91,104,161)
 doors(283,102,89,145,steel);r(steel,285,197,85,40)
 sign('M · N',13,60,46,26,white,iron)
 r('#efe3cc',406,0,106,256);tile(406,0,106,256,39,37,'#b3a69361')
 r('#a6947d',424,66,79,190);pane(432,97,62,150,coal,2)
 number(o,413,97,'3')
}
function therapy(o){
 const {wall,r,pane,write,blind,diamond}=o
 wall(white)
 grille(o,19,14,211,53,14,'#5b343a')
 blind(16,87,224,168,'#9b9b96',29)
 diamond(19,87,218,162,'#323739b8',20)
 pane(258,80,221,173,coal,2);r('#e4ebe8ad',266,89,205,121)
 r('#31747d',265,159,206,6)
 write('Tu Osteópata',370,121,194,20,teal,'Georgia')
 write('3',496,112,21,24,iron)
}
function dental({r,wall,tile,pane,write,frame}){
 wall(white);tile(0,0,512,256,38,38,'#bfbeb848',false)
 for(const [x,y] of [[0,0],[114,0],[418,0],[456,214],[38,218]])r(iron,x,y,32,32)
 pane(62,71,383,179,coal,3);r('#dfecede1',70,84,365,136)
 frame('#344249',63,72,380,174,5)
 r(steel,186,79,6,162);r(steel,311,79,6,162)
 write('Torre San Vicente',257,140,285,22,slate,'Georgia')
 write('CLÍNICA DENTAL',257,161,229,13,teal)
}
function school({r,wall,pane,write,tile,beam,frame}){
 wall('#dfc0b9')
 r('#c5d2d3',12,51,194,173)
 tile(12,51,194,173,24,22,'#eff8f3cb',false)
 frame('#f1ece2',12,51,194,173)
 pane(219,61,161,194,turquoise)
 r(turquoise,223,174,152,76);r(turquoise,221,66,157,8)
 beam(200,24,197,33,'#f59644')
 write('Centro Educativo',300,41,185,18,white)
 r(cream,416,0,96,256)
}
function paper({wall,pane,blind,beam,write,r,frame}){
 wall(cream)
 pane(42,57,427,185,iron,2)
 blind(42,53,428,138,'#b9b9af',21)
 for(let j=0;j<15;j++){
   const x=59+j*26
   r([wine,'#385372',beige,teal][j%4],x,202+j%4*3,21,30-j%4*3)
   r(white,x,219,21,3)
 }
 beam(69,18,364,31,white);frame(iron,69,18,364,31)
 write('Papelería Aida',252,34,319,23,wine,'Georgia','italic')
}
function languages({r,wall,doors,write,beam,diamond,pane,tile}){
 wall('#76675d')
 tile(0,0,512,256,72,26,'#362a2648')
 write('BRITANNIA',255,32,389,39,white,'Georgia')
 write('C E N T R O   D E   I D I O M A S',257,56,353,13,white)
 pane(122,69,346,180,steel,3);doors(140,72,151,178,steel)
 for(const x of [122,349]){
   diamond(x,73,114,177,'#bebdc1',7)
   for(let k=0;k<7;k++)r('#b4b1a9',x+16*k,72,2,179)
 }
 beam(33,92,68,73,white);r(red,43,104,48,18);r(blue,43,127,48,8)
 write('English',67,149,57,12,navy)
}
function lighting(o){
 const {r,wall,pane,write,frame}=o
 wall('#97bf3a')
 pane(21,8,472,45,white,4)
 pane(25,65,461,186,white,3)
 r('#d8eddee2',31,69,449,53)
 write('visioelectric',255,96,362,38,'#396325')
 for(let j=0;j<4;j++){
   r('#e7ebea',170,133+j*24,306,20)
   write(['Electricidad','Telecomunicaciones','Climatización','Iluminación'][j],324,144+j*24,251,14,slate)
 }
 frame(white,26,65,129,184,6)
 r(white,33,157,106,8)
}
function office(o){
 const {r,wall,pane,sign,write,frame}=o
 wall(cream)
 r(coal,0,0,333,73)
 for(let i=0;i<35;i++)r('#4b4750',5+9.4*i,3,2,69)
 pane(19,78,290,173,coal,2);r('#798881a4',158,81,143,78)
 r(white,128,73,31,183)
 for(const [j,g] of ['N','º','7'].entries())write(g,144,98+j*25,22,19,iron)
 sign('Montse Vilar Abate',178,130,116,22,cream,iron,'Georgia')
 r('#bba790',381,79,105,177)
 frame('#dac5ad',369,71,128,184,9)
 pane(393,100,81,147,iron,2);number(o,354,100,'7')
}

function corner(o,id){
 const {wall,pane,write,tile,r,listings,beam,leaves}=o
 wall('#b9d1e2')
 r('#868d9b',0,188,512,68);tile(0,188,512,68,31,20,'#514f6757',false)
 if(id==='magic-side'){
   for(const x of [25,259]){
     pane(x,64,212,131,steel,2);listings(x+9,90,197,88,3,3)
     r(cream,x-3,196,217,5)
   }
   return
 }
 beam(27,18,255,42,white);beam(296,18,200,42,white)
 for(const [j,color] of [blue,lime,orange,teal].entries())r(color,48+j%2*9,28+Math.floor(j/2)*10,10,10)
 write('Sun Magic Home',172,39,192,24,iron,'Georgia','normal')
 write('San Miguel e Hijos',397,33,185,17,iron,'Georgia')
 write('Construcción  ·  Reformas',396,49,188,11,slate)
 pane(39,77,239,123,white);pane(39,78,79,176,white)
 r(white,44,83,70,20);write('San Miguel',79,94,67,11,teal)
 pane(304,77,172,123,white)
 listings(315,93,154,96,3,3)
 r(white,116,199,164,6);r(white,302,199,175,6)
 leaves(251,189)
}
// Four original ink silhouettes, in pairs beside the narrow white door.
function piluka(o){
 const {c,r,wall,oval,write,pane,beam,leaves,line}=o
 wall('#d8c6ae')
 r(iron,10,10,492,189);r('#eceae6',15,15,482,179)
 function head(x,y,w,g){
   c.save();c.beginPath();c.rect(x-w-2,y-58,2*w+4,144);c.clip()
   const long=g>=2
   oval('#25252b',x,y+86,w+8,48)
   if(long)oval('#181b24',x+2,y+22,w-3,74)
   r('#a3a2a3',x-11,y+20,22,32)
   oval('#f5f2ea',x,y,w*.55,34)
   if(g<2){
     // Black brush silhouettes, with the temples swept clear of the face.
     const brush=(x0,y0,points,color)=>{
       c.beginPath();c.moveTo(x+x0,y+y0)
       for(const [a,b,d,e,f,h] of points)c.bezierCurveTo(x+a,y+b,x+d,y+e,x+f,y+h)
       c.closePath();c.fillStyle=color;c.fill()
     }
     if(!g){
       brush(-21,4,[[-44,-48,-4,-57,23,-42],[44,-22,27,-15,21,3],[16,-6,19,-22,13,-21],
         [-2,-19,-5,-25,-14,-18],[-18,-9,-14,0,-21,4]],'#25252b')
       brush(-23,3,[[-11,25,11,26,22,3],[22,40,13,39,0,45],[-20,39,-24,26,-23,3]],'#292830')
       for(const k of pair)line(iron,x,y+15,x+13*k,y+19,4)
       for(let j=0;j<4;j++)line('#57565c',x-24+j*6,y-30-j*3,x-17+j*7,y-35-j*3,1.3)
     }else{
       brush(-21,3,[[-35,-21,-17,-52,11,-45],[19,-40,32,-40,32,-21],
         [30,-10,19,-4,20,7],[13,-13,23,-12,6,-24],[-20,-13,-13,-19,-21,3]],'#171b23')
       for(let j=0;j<3;j++)line('#58565d',x+7+j*3,y-38+j*2,x-14,y-19+j*3,1.7)
     }
   }else if(g===2){
     oval('#171922',x+19,y-27,19,17)
     for(let i=0;i<5;i++)line('#777680',x-27+i*3,y+1,x-10+i*3,y-38,1.3)
   }else{
     oval('#161823',x+14,y-7,20,48)
     for(let i=0;i<4;i++)line('#525263',x+13+i*3,y-33,x+8+i*4,y+43,1.4)
   }
   for(const k of pair){
     if(k>0&&g===3)continue
     line(coal,x+5*k,y-2,x+16*k,y-5,3)
     oval(iron,x+10*k,y+2,4,2)
   }
   if(long)oval('#9c2435',x-2,y+18,7,3)
   if(g===1){
     line(iron,x-7,y+16,x+7,y+16,2)
     line(iron,x-16,y+23,x,y+33,4);line(iron,x,y+33,x+16,y+23,4)
   }
   c.restore()
 }
 for(let i=0;i<4;i++)head([55,139,371,455][i],109-i%2*5,41,i)
 pane(180,71,152,183,white,2)
 r(white,182,203,72,48)
 for(let i=0;i<6;i++)r('#ede7dba4',186,94+i*18,64,8)
 r('#e9e9dcb6',260,88,67,96)
 beam(171,43,169,27,'#b13c58');r(white,173,63,164,4)
 write('Piluka',256,32,158,26,coal,'Georgia','italic')
 write('Piluka',294,147,62,18,iron,'Georgia','italic')
 leaves(39,240);leaves(471,240)
}
function bodolz({wall,r,pane,frame,blind,shade}){
 wall('#dfd1c2')
 for(const x of [18,284]){
   pane(x,14,170,54,white,4)
   for(let j=0;j<14;j++)r(white,x+6+j*12,15,2,52)
 }
 blind(20,103,159,86,'#e7e6df',19)
 r(white,193,101,57,152);frame(steel,200,115,43,112)
 r(shade('#25222b','#79746d'),277,78,176,177)
 blind(276,78,177,85,'#d7d4cb',17)
}
function blueBlind(o){
 const {r,wall,pane,blind}=o
 wall('#e5d6be')
 grille(o,18,23,48,35)
 pane(136,79,237,126,white,2)
 blind(144,90,221,107,'#52729e')
 pane(373,78,81,176,white);r('#cfc8ba',136,201,232,55)
}
function beer(o){
 const {r,wall,pane,sign,write,menu,oval,beam,doors,tile}=o
 wall('#f6f1eb');tile(0,0,512,256,512,12,'#b5aca449',false)
 sign('Cervecería Nieves',139,19,249,36,coal,white,'Georgia')
 for(const [x,col] of [[15,blue],[348,'#994547']]){
   pane(x,65,151,143,white,2)
   r(col,x+5,73,141,56)
   r('#f8ece356',x+6,137,139,14)
 }
 doors(167,62,161,193,white)
 r(white,324,57,43,173)
 for(let j=0;j<5;j++)for(let i=0;i<2;i++){
   oval('#a8a39c',337+i*17,82+j*26,8,11)
   oval([orange,oak,wine][(i+j)%3],337+i*17,81+j*26,6,7)
 }
 menu(377,166,63,82,'Tapas')
 beam(90,188,55,62,red);write('HIELO',117,212,51,13,white)
}
function beerWing(o,id){
 const {r,wall,pane,tile}=o
 wall('#f2f0e9');tile(0,0,512,256,512,12,'#b5aca449',false)
 const right=id==='nieves-window'
 const x=right?14:215
 pane(x,61,267,140,white,2)
 r(right?'#9c4447':blue,x+5,75,257,64)
 r('#d4cac54b',x+7,143,253,47)
 if(right){
   r(steel,349,68,144,188);pane(370,88,100,167,coal)
   grille(o,283,150,51,33)
 }else grille(o,60,158,96,29)
}
function sports(o){
 const {r,wall,pane,tile,write,oval,line,beam,frame}=o
 wall('#f7f7f4')
 r('#747473',0,190,512,66)
 for(let j=0;j<6;j++)for(let i=0;i<18;i++)r(['#928d86','#837d73','#5d6061','#716d6b'][(i*3+j)%4],i*32-j%2*16,190+j*11,31,10)
 r('#a3a29d',0,0,512,59)
 for(let j=0;j<9;j++)for(let i=0;i<14;i++)r('#5e5e5d',i*40-14*(j%3),2+j*6,10+(i*5+j*7)%27,3)
 r(white,15,85,57,169);frame(steel,18,91,50,157)
 pane(164,76,237,113,steel);r('#d6e4e0b3',170,81,225,102)
 oval('#829293',323,109,12,11)
 for(const k of pair)line('#708784',324,122,325+k*32,171,4)
 line('#708784',323,131,360,102,4)
 r('#787775',409,59,103,197);tile(409,59,103,197,31,11,'#e3dbcd69')
 pane(421,72,79,181,steel);r(steel,421,101,79,5)
 beam(169,8,238,47,slate)
 write('F I S I O M A T S',289,23,219,23,white)
 write('S P O R T',291,44,151,17,turquoise)
}
function garage(o){
 const {wall,r,blind,pane}=o
 wall('#e4d3bc')
 blind(24,103,224,153,steel,21)
 r('#995f4a',309,0,203,118)
 r('#e2cfbb',309,118,203,138)
 r('#79584a',348,67,137,189)
 pane(363,85,105,159,iron,2);r(iron,365,113,101,6)
 number(o,416,46,'10')
}

function driving(o){
 const {r,pane,line,wall,write,beam}=o
 wall('#f6f7ee')
 for(const [x,top] of [[42,28],[93,43],[127,79]]){
   line(lime,x-31,252,x,top,9);line(lime,x,top,x+31,252,4)
 }
 write('el',82,124,39,19,iron,'Georgia')
 write('DESERT',86,145,145,32,iron,'Georgia')
 r('#c2c7af',167,62,281,194)
 pane(182,73,182,155,white)
 r('#5f902283',188,78,171,147)
 pane(364,71,71,182,white);r(white,364,101,70,6)
 beam(170,16,280,42,'#1c1c23')
 line(lime,332,45,381,26,4);line(lime,381,26,437,45,4)
 write('AUTOESCOLA',257,40,161,22,white,'Arial','normal')
 write('el Desert',415,27,51,13,white,'Georgia','italic')
 for(let j=0;j<3;j++)r('#99ad52',197+55*j,185,10,69)
}
function lobby(o,id){
 const {wall,pane,r,tile,leaves}=o
 const one=id==='pere-one',numbers={'desert-door':'6','postal-door':'4','narsan-door':'2','pere-one':'1'}
 wall(one?'#bfbcb6':cream);tile(0,0,512,256,123,36,'#877a5e36',false)
 r('#a6907b',74,73,355,183)
 pane(125,94,252,155,coal,2);r(iron,131,117,242,5)
 number(o,258,64,numbers[id])
 if(id==='narsan-door'||one){
   const col=one?steel:iron
   for(let j=0;j<19;j++)r(col,82+19*j,147,4,109)
   r(col,78,144,357,6);r(col,78,231,357,9)
 }else leaves(371,241)
}
function utility(o){
 const {wall,r,frame,blind,pane}=o
 wall('#f4f3ef')
 pane(268,72,194,163,cream)
 blind(267,51,200,195,'#dbd7c9',28)
 r('#dedfdc',103,123,117,133)
 frame(steel,105,126,113,127)
 grille(o,66,34,40,25)
}
function stylist(o){
 const {r,pane,wall,write,beam,oval,line}=o
 wall('#2b282c')
 grille(o,422,13,75,71,18)
 beam(35,12,370,54,'#211d21')
 for(const y of [15,47])r('#ece5df',54,y,330,1.9)
 write('GLORIA LEÓN',221,32,329,32,white,'Georgia')
 write('e s t i l i s m o',218,58,224,16,white,'Arial','normal')
 pane(42,78,431,173,coal,3)
 oval('#a2a3a387',317,120,31,34);oval('#eec2a4',317,120,19,24)
 r('#c97981',286,203,174,34);r('#e3989d',287,201,170,7)
 for(let j=0;j<4;j++)oval('#f6d79a',121+j*61,107,6,6)
 for(let j=0;j<5;j++)line(j%2?red:blue,479,85+j*8,496,75+j*8,5)
 r(white,475,138,29,79)
}
function post(o){
 const {wall,r,pane,doors,tile,write,beam,oval,frame}=o
 wall('#abaaa2');tile(0,0,512,256,71,49,'#55555247',false)
 r('#605f5a',23,46,407,197);r('#948a7b',22,222,421,33)
 pane(249,59,173,167,'#888575',2);doors(80,61,163,164,'#726f66')
 r('#c7d4ccc4',255,125,159,61)
 beam(12,9,434,43,navy);r(gold,20,7,419,39)
 oval(navy,137,28,16,12);oval(gold,137,28,11,8)
 r(navy,122,16,38,5)
 write('CORREOS',270,29,213,28,navy)
 beam(448,80,40,101,white)
 for(let i=0;i<9;i++)r('#9c9b96',455,96+i*9,25,2)
 frame('#a0a6a4',278,159,141,72)
}
function letterbox(o){
 const {r,wall,frame,tile}=o
 wall('#b4b1a9');tile(0,0,512,256,54,49,'#605e5747',false)
 r('#9d988e',0,201,512,55)
 r('#a3b2b9',79,70,215,186)
 for(let i=0;i<27;i++)r('#72828e',87+i*7.48,79,2,170)
 frame('#929897',79,71,215,185)
 grille(o,79,14,215,55,14)
 r(gold,377,150,71,35);r('#836029',389,158,47,5)
}
function estate(o){
 const {r,pane,wall,listings,beam,write,frame}=o
 wall('#484950')
 grille(o,25,18,102,49,11);grille(o,394,13,49,20)
 pane(39,81,130,165,iron)
 pane(178,81,112,171,steel);pane(291,81,183,165,iron)
 listings(47,113,120,103,3,3);listings(301,108,168,105,3,3)
 write('NARSAN',235,147,92,17,white,'Georgia')
 beam(82,25,353,52,white);frame(wine,82,25,353,52)
 write('NARSAN',259,45,297,37,wine,'Georgia','italic')
 write('GRUPO INMOBILIARIO',260,67,252,12,wine)
}
function association(o){
 const {r,wall,pane,beam,write}=o
 wall(beige)
 r('#958673',25,58,335,200)
 pane(42,74,301,145,coal,3);r('#979f9c8b',47,149,288,64)
 for(let j=0;j<3;j++)r(['#bbad99','#d0bfa5','#e7d9be'][j],35-j*5,218+j*12,307+j*11,12)
 beam(7,15,497,44,navy)
 pane(388,78,109,147,navy);r('#adb0aa85',395,127,95,88)
 grille(o,376,13,126,62,14)
 write('ACOSERBE',427,166,72,12,white)
}


// Paint carries small hardware at distance. Only the deep reveals,
// frames and brackets need individual geometry near the camera.
export function illustracioTrim(id,b,depth,width,h){
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 const flag=(x,y,bg,trim=iron)=>{
   const d=Math.min(depth,.64),w=32/width
   if(d<.26)return
   b(trim,x,y-22,d*.53,w,4,d)
   b(trim,x,y,d*.61,w,44,d*.8)
   b(bg,x,y,d*.61,w*1.12,39,d*.711)
 }
 switch(id){
 case 'illustracio-gate':
   posts(iron,[13,144],58);posts('#315746',[178,371],31)
   header('#ece4d6',143,449,123,.18);break
 case 'blazquez':
   header(orange,64,256,477,.18);posts(white,[28,190,374,485],76,221)
   knob(277);knob(294);light([66,434]);break
 case 'farmacia-manuel-marti':
   header(green,63)
   if(depth>.58){
     b(iron,26,23,.39,6,6,.68)
     b(green,26,53,.62,8,55,.23);b(green,26,53,.62,8,19,.676)
     b('#7bf3a1',26,53,.62,10,49,.176);b('#7bf3a1',26,53,.62,10,12,.618)
   }
   posts(steel,[26,163,344,484],75,228);knob(250);break
 case 'celia':
   header(steel,73,158,266);flag(28,59,white,wine)
   posts(white,[29,160,287],80,222);posts(wine,[347,476],43);knob(265);break
 case 'illustracio-drive':
   posts(iron,[4,502],37)
   for(let j=0;j<10;j++)b(j%2?white:red,250,44+j*21,.135,38,21,.212)
   header(concrete,32);break
 case 'metro-y-nivel':
   posts(coal,[18,244],103,237,6);header(iron,95,330,116,.21)
   flag(29,63,white);posts(cream,[407,502],29);knob(326);break
 case 'tu-osteopata':
   header(steel,78,130,237,.25);posts(iron,[257,477],80);knob(360);break
 case 'clinica-torre-san-vicente':
   header(iron,68,256,394);posts(iron,[62,444],69);knob(295);break
 case 'centro-educativo-benicassim':
   header(white,56,293,211);posts(teal,[221,378],61);knob(243);break
 case 'papeleria-aida':
   header(iron,53,256,430);posts(steel,[42,467],56);break
 case 'britannia-centro-de-idiomas':
   header(white,64,294,358,.14);light([69,411]);posts(steel,[123,235,349,465],70);break
 case 'visioelectric':
   header(lime,58,254,472,.17);posts(white,[22,155,483],61)
   knob(139);break
 case 'montse-vilar-abate':
   header(coal,71,167,331,.21)
   for(let j=0;j<23;j++)b(iron,8+14*j,35,.105,3,68,.101)
   posts(white,[142],72,255,28);posts(cream,[379,486],75);break
 case 'san-miguel-e-hijos':
   header(white,59,156,255);header(white,59,397,198)
   posts(white,[40,117,277,304,475],81,200);knob(103);flag(25,49,teal);break
 case 'magic-side':
   posts(steel,[25,235,260,469],64,192);header(white,196,131,216);header(white,196,365,216);break
 case 'petinats-piluka':
   shade('#9d344f',49,.72,256,168,'#f3d9d4',.16);posts(white,[183,258,330],73)
   flag(478,53,white);knob(270)
   for(const u of [38,474]){
     b('#a7654b',u,235,.224,27,34,.337)
     for(const k of [-1,0,1])b(k?'#637e3d':'#3e5a3b',u+k*9,214+Math.abs(k)*4,.233,15,17,.24)
   }
   break
 case 'bodolz-door':
   header(cream,71,360,182);posts(beige,[265,465],77);knob(237);break
 case 'bodolz-window':
   header(white,79,296,319);posts(white,[137,373,456],81,203);break
 case 'nieves':
   header(iron,55,264,248,.18);posts(white,[16,166,327,494],63,207)
   knob(244);knob(257);light([150,371]);break
 case 'nieves-window':case 'nieves-blind':{
   const x=id==='nieves-window'?146:348
   header(white,201,x,268);posts(white,[x-132,x+132],66,203);break
 }
 case 'fisiomats':
   header(slate,57,289,242);posts(steel,[165,401],75,190)
   posts(stone,[410,505],59);knob(438);break
 case 'sport-garage':
   header('#995f4a',61,414,143);posts(steel,[25,250],101);break
 case 'autoescola-el-desert':
   header(iron,56,309,285);posts(white,[181,364,436],66);knob(380)
   for(let j=0;j<3;j++)b(lime,202+j*55,221,.271,8,64,.125)
   break
 case 'desert-door':case 'postal-door':case 'narsan-door':case 'pere-one':
   posts(id==='pere-one'?steel:cream,[70,434],72,255,19);header(beige,70,256,372);knob(269);break
 case 'pere-wall':
   header(white,52,367,211);posts(steel,[267,468],51);break
 case 'gloria-leon':
   posts(coal,[39,477],78,248,11);header(iron,67,221,384);flag(35,51,white)
   for(let j=0;j<6;j++)b([white,blue,white,red][j%4],488,72+j*8,.213,11,8,.112)
   knob(311);break
 case 'oficina-de-correos':
   header(navy,49,231,439,.239);posts(stone,[29,247,427],56,229);knob(154);knob(169)
   for(const u of [66,325]){
     b(steel,u,166,.37,116,3.8,.044)
     for(const k of pair)b(steel,u+k*56,210,.37,2.7,87,.045)
   }
   b(concrete,225,249,.245,405,14,.418);break
 case 'postal-garage':
   posts(steel,[77,295],73);header(gold,150,412,71,.124);break
 case 'narsan':
   header(wine,78,258,350);flag(88,56,white,wine)
   posts(iron,[41,172,289,473],83,248);knob(270);break
 case 'acoserbe':
   header(navy,57);posts(beige,[25,354,494],62,246,21)
   for(let i=0;i<3;i++)b(cream,190,221+i*12,.1+.068*i,322,11.8,.162+i*.132)
   break
 }
}

export function illustracioBalcony(store,slab,length,level,floor){
 const {id}=store,y=floor*level
 if(['blazquez','farmacia-manuel-marti','celia'].includes(id)){
   // Long granite edge with crossed burgundy rails. The two short
   // returns step back at the ends of the run.
   const n=Math.max(2,Math.round(length/2.5)),w=length/n
   for(let j=0;j<n;j++){
     const x=-length*.5+(j+.5)*w,end=j===0||j===n-1,d=end?.71:.93
     slab('#c2b9ae',x,y-.025,d*.5,w+.01,.242,d)
     slab('#a59788',x,y+.128,d-.051,w,.294,.099)
     for(const v of [.299,.996])slab(wine,x,y+v,d,w,.044,.058)
     for(const k of pair){
       slab(wine,x+k*w*.486,y+.641,d,.052,.728,.044)
       const dx=w*.95
       slab(wine,x,y+.647,d,.034,Math.hypot(dx,.666),.039,0,k*Math.atan2(dx,.666))
     }
     if(end)slab(wine,x+Math.sign(x)*w*.48,y+.996,d*.5,.054,.045,d)
   }
 }else if(id==='nieves'){
   const d=.45
   for(const u of pair){
     slab(blue,length*u*.476,y+level*.5,d*.5,.242,level,d)
   }
   slab(blue,0,y+.016,d*.5,length,.185,d)
 }else if(id==='petinats-piluka'){
   slab('#dfceb2',0,y+.094,.353,length,.221,.706)
   for(const u of pair){
     const x=u*length*.334
     slab(iron,x,y+.995,.767,length*.233,.047,.061)
     for(let i=0;i<=10;i++)slab(iron,x+length*.233*(i/10-.5),y+.595,.767,.029,.805,.034)
   }
 }else if(['autoescola-el-desert','san-miguel-e-hijos'].includes(id)){
   slab(white,0,y+.046,.394,length,.16,.805)
 }else if(['montse-vilar-abate','visioelectric','britannia-centro-de-idiomas','papeleria-aida',
   'centro-educativo-benicassim','clinica-torre-san-vicente','tu-osteopata','metro-y-nivel',
   'gloria-leon','narsan','oficina-de-correos'].includes(id)){
   // Above the shops the surveyed projecting bays already carry their
   // own windows. Keep the ledge between them clear of false balconies.
   slab('#e7d4be',0,y+.045,.051,length,.157,.147)
 }else return false
 return true
}
