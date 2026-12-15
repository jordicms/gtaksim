import {frontTools} from './frontTools.js'

const white='#fbfaf3',cream='#eee6d4',sand='#d6b48c',brick='#b47955',brass='#a28254'
const bark='#6d4a3b',moss='#546434',green='#23795b',sage='#88a595',blue='#254985',red='#b73735'
const charcoal='#282b31',iron='#484644',inox='#aeaead',gold='#ecb14c',berry='#b33466',coral='#dc815e'
const produce=[red,gold,green,coral,cream,berry,moss]

// The narrow units share a low canopy. On the other pavement small
// changes of hue and grille patterns separate the dining rooms.
export function pinarElevation(id,tools){
 const {c,r,write,beam,wall,bright,pane,doors,lamp,stock,glass,oval,leaves}=frontTools(tools)
 const line=(color,x1,y1,x2,y2,weight=2)=>{
   c.strokeStyle=color;c.lineWidth=weight;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
 }
 const frame=(color,x,y,w,h,t=3)=>{
   r(color,x,y,t,h);r(color,x+w-t,y,t,h);r(color,x,y,w,t);r(color,x,y+h-t,w,t)
 }
 const blind=(x,y,w,h,tint)=>{
   r(tint,x,y,w,h)
   for(let dy=0;dy+4<h;dy+=6){r('#1b1b224d',x,y+dy,w,1.3);r('#fffde72f',x,y+dy+1.6,w,2)}
   frame(iron,x,y,w,h)
 }
 const half=(x,y,w,h,col=white,n=5)=>{
   pane(x,y,w,h,col,n);r(col,x,y+h*.454,w,3)
   r('#fbfac615',x+3,y+3,w-6,h*.24)
 }
 const menu=(x,y,w,h)=>{
   r(bark,x-3,y-3,w+6,h+6);r('#30383a',x,y,w,h)
   write('Menú',x+w*.5,y+h*.239,w*.769,13,cream,'Georgia','italic')
   for(let i=0;i<5;i++){
     r('#b7c3bd',x+5,y+h*(.37+.11*i),w*(.36+i%3*.081),1.2)
     r('#d4c082',x+w*.746,y+h*(.37+.11*i),w*.129,1.2)
   }
 }
 const shop=(x,y,w,h,kind)=>{
   half(x,y,w,h,cream,4);stock(x+6,y+h*.285,w-12,h*.657,kind)
   r('#abdedf26',x+5,y+7,w-10,h-14)
   for(let j=1;j<=3;j++)r(inox,x+w*j/4-1,y,2,h)
 }
 const rack=(x,y,w,h)=>{
   r(brass,x,y,w,3)
   for(let j=0;j<6;j++){
     let u=x+6+j*(w-12)/6
     line(brass,u+4,y-2,u+4,y+12)
     line(cream,u-4,y+16,u+4,y+12);line(cream,u+4,y+12,u+13,y+16)
     r([cream,'#df9f9e','#9f9879',blue,brick,sage][j],u-6,y+17,w/6+1,h*(.78+(j%3)*.07))
   }
 }
 const logo=(s,x,y,color)=>{
   oval(color,x,y,23,23)
   write(s,x,y+1,36,19,white)
 }
 const lamps=xs=>{for(let x of xs)lamp(x,43)}
 const sill=(col,y,h=7)=>beam(0,y,512,h,col)
 const cross=(x,y,size,color)=>{
   r(color,x-size/2,y-size/6,size,size/3)
   r(color,x-size/6,y-size/2,size/3,size)
 }
 switch(id){
 case 'super-princi':
   wall('#b49571');sill('#6e7848',0,54);sill('#493939',214,42)
   for(let i=0;i<5;i++){
     let x=4+101*i
     if(i===0||i===4)doors(x,99,99,157,cream)
     else shop(x,96,98,118,produce)
     const label=['SUPERMERCADO','CARNICERÍA','VERDULERÍA','PAN DE PUEBLO','BOLLERÍA'][i]
     r(i%2?'#e1ddc2':cream,x,57,99,24)
     for(let j=0;j<9;j++)oval(cream,x+6+j*10.8,81,5.9,5.8)
     write(label,x+49,71,94,12,moss)
   }
   beam(12,9,311,35,'#9b3030')
   bright('SUPERMERCADO   PRINCICASIM',168,27,291,21,cream)
   for(let j=0;j<7;j++){
     const x=30+j*13
     r('#bd874b',x,221,13,14);oval(produce[j],x+6,218,6,6)
   }
   break
 case 'la-casa-del-arroz':
   wall('#f2e7d4')
   sill('#2359af',0,55)
   for(let x of [13,460])for(let i=0;i<10;i++){
     let y=61+i*19
     r(white,x,y,36,18);oval(blue,x+17,y+9,13,7);oval(white,x+17,y+9,5)
   }
   pane(51,66,409,188,blue,1)
   blind(52,60,408,31,'#1d4283')
   r(cream,59,157,292,79);r(blue,58,150,295,12)
   for(let x of [127,237]){
     oval(charcoal,x,146,52,10);oval('#e5a041',x,143,45,7)
     for(let j=0;j<9;j++)oval(j%2?red:green,x-36+j*9,141+Math.cos(j)*3,3,2)
   }
   menu(365,104,75,92)
   bright('La Casa del Arroz',256,29,442,41,white,'Georgia')
   write('P A E L L A S   P O R   E N C A R G O',205,188,262,14,blue)
   break
 case 'vive-saludable':
   wall('#4e7367')
   doors(26,67,156,189,white);pane(182,67,304,139,white,2)
   beam(37,8,388,50,cream)
   write('Vive',125,33,133,41,'#8ba647','Georgia','italic bold')
   write('SALUDABLE',290,34,156,18,green)
   r('#c5d6c6d6',188,84,290,96)
   for(const [j,l] of ['Bienestar','Salud y belleza','Cuerpo y mente'].entries())write(l,329,107+j*25,243,19,'#405549','Georgia')
   beam(173,190,325,9,white);leaves(436,192);leaves(43,246)
   break
 case 'entre-sol-y-luna':
   wall('#d39674');sill('#d8b898',188,68)
   pane(202,48,105,207,bark,1,true)
   oval(gold,132,119,30);oval('#efe6c8',376,116,29);oval('#d39674',385,108,27)
   r('#eddcc3',313,136,51,28);write('sol y luna',339,150,43,9,bark,'Georgia')
   lamps([256])
   break
 case 'india-bisbe':
   wall('#526844');sill('#5d743f',0,45)
   blind(207,53,99,201,'#35352f')
   r('#3a432c',188,102,137,37)
   write('Secretos de India',255,121,125,16,'#bbb086','Georgia','italic')
   for(let x of [66,442])r('#777758',x,228,23,9)
   break
 case 'kassimrent':{
   wall('#c0497a');sill('#98938b',0,47);sill(charcoal,238,18)
   for(let x of [4,278]){
     pane(x,65,229,188,charcoal)
     blind(x,67,229,181,'#7f7069')
   }
   beam(162,6,344,33,'#44403f')
   write('KASSIMRENT',250,25,142,23,white)
   write('MOTOS Y BICICLETAS',418,22,146,14,white)
   for(let x of [26,334,412]){
     for(let off of [0,36]){oval(charcoal,x+off,225,13);oval('#9c665f',x+off,225,9)}
     for(const [a,b,u,v] of [[0,0,9,-19],[9,-19,20,0],[20,0,0,0],[9,-19,29,-18],[29,-18,20,0],[26,-26,36,0],[24,-26,31,-26],[4,-23,14,-23]])line(charcoal,x+a,225+b,x+u,225+v,3)
   }
   r(cream,238,82,35,27);write('K',256,95,22,17,berry)
   break
 }
 case 'angelo-bisbe-serra':
   wall(white)
   for(let x of [24,268]){
     pane(x,84,217,168,'#806d5d',2)
     blind(x,79,216,20,'#a9968a')
     r('#decab5',x+6,187,203,62)
     r('#b1d5d478',x+7,146,204,44)
     for(let j=0;j<7;j++)oval(produce[j],x+22+j*28,181,13,8)
   }
   for(let x of [68,217,291,439]){
     oval('#dcc4a1',x,65,17,12);oval(berry,x-5,63,6);oval('#eecc83',x+4,62,7)
   }
   bright('H e l a d e r í a',251,28,402,30,blue)
   write('E L A B O R A C I Ó N   P R O P I A',258,47,205,10,blue)
   write('Ángelo',129,219,129,23,blue,'Georgia','italic')
   write('Gelato',378,218,118,22,berry,'Georgia','italic')
   break
 case 'meson-del-pollo':
   wall('#d5895d')
   for(let x of [38,198,359]){
     half(x,54,114,106,white,4)
     for(let j=0;j<11;j++)line(white,x+6+9.9*j,54,x+6+9.9*j,158,3)
   }
   r('#f2cf99',0,169,512,87)
   doors(195,83,130,173,bark)
   bright('MESÓN  DEL  POLLO',256,27,416,28,white)
   menu(355,172,54,73);leaves(77,244)
   break
 case 'bierzo-galicia':
   wall(white);sill('#e9e5d7',0,62)
   for(let i=0;i<9;i++){
     const u=4+56*i
     if([2,6].includes(i))doors(u,68,55,188,cream)
     else{
       pane(u,69,55,162,cream,3)
       for(let j=0;j<6;j++)r(cream,u,84+24*j,55,2)
       if(i%2===0)leaves(u+28,241)
     }
   }
   for(const x of [23,488])logo('P',x,31,blue)
   write('Princicasim',95,32,104,21,blue)
   write('Bar · Restaurante   DEL BIERZO Y GALICIA',310,32,299,23,blue)
   break
 case 'pinarlandia':
   wall('#f1e7d4')
   pane(4,58,309,197,'#bfac8e',10)
   doors(320,56,118,199,cream)
   for(let x of [345,416,487])leaves(x,227)
   beam(2,4,508,47,'#e1d8c6')
   for(let x=6;x<502;x+=28){
     r('#435456',x,9,23,36)
     r('#224249',x+3,11,18,28)
   }
   write('Pinarlandia',161,167,168,21,cream,'Georgia','italic')
   menu(452,94,47,91)
   break
 case 'la-clandestina':
   wall('#394440');sill('#882c39',0,49)
   for(let i=0;i<4;i++){
     const x=5+i*126
     if(i===1)doors(x,65,123,190,charcoal)
     else pane(x,67,121,164,charcoal,4)
   }
   bright('La Clandestina',258,24,316,37,white,'Georgia','italic')
   for(let j=0;j<14;j++){
     const x=14+j*37,y=55+11*Math.sin(Math.PI*(j%7)/7)
     line(charcoal,x,45,x,y)
     oval('#ffe1a3',x,y,4.2)
   }
   menu(412,99,60,96);leaves(359,244)
   break
 case 'pizzeria-pinarlandia':
   wall('#a47753')
   half(11,54,173,143,bark,3);doors(184,52,137,203,white);half(322,54,181,143,bark,3)
   beam(12,6,489,48,'#eedfc8')
   write('CAFETERÍA · CHURRERÍA',256,28,432,26,bark,'Georgia')
   write('B E N I C A S I M',256,45,203,11,bark)
   menu(80,115,74,108)
   oval(cream,416,133,44);oval(coral,416,133,39);oval(gold,416,133,32)
   for(let j=0;j<6;j++)oval(red,416+Math.cos(j)*21,133+Math.sin(j)*20,5)
   write('PIZZAS PARA LLEVAR',413,217,178,15,cream)
   break
 case 'farmacia-irene-edo':
   wall('#f6f5eb');sill('#ded9ca',6,52)
   for(let x of [3,349])shop(x,74,158,142,[sage,green,'#7dbace',white])
   doors(159,72,194,184,'#92be89')
   bright('F A R M A C I A',258,34,398,39,green,'Georgia')
   for(let x of [31,480])cross(x,34,36,green)
   for(let x of [207,304])oval('#f5efd2d0',x,165,27)
   for(let x of [207,304])cross(x,165,31,green)
   break
 case 'ricas-paellas':
   wall('#f3ece0')
   for(let i=0;i<4;i++){
     const x=6+125*i
     if(i===2)doors(x,71,122,185,cream)
     else{half(x,70,122,161,bark,3);r('#813839',x+3,72,116,29)}
   }
   write('B A R    R I C A S    P A E L L A S',258,39,449,31,'#894437','Georgia','500')
   menu(22,99,59,101);leaves(447,239)
   for(let x of [91,211,329]){line(bark,x,68,x,116);oval('#eec576',x,112,12,10)}
   break
 case 'consultorio-vilamar':
   wall('#f4f3ea')
   for(let x of [10,101,319,407]){
     pane(x,74,87,104,white,2,true)
     for(let j=0;j<10;j++)r('#bbb8a9',x+j*8.6,73,2,106)
   }
   pane(193,63,122,192,iron)
   blind(194,64,120,190,'#b3babb')
   beam(111,13,299,38,'#316577')
   write('CONSULTORIO  VILAMAR',261,32,271,21,white)
   r(cream,233,121,48,30);write('CERRADO',257,136,42,10,iron)
   break
 case 'iplg':
   wall('#cda993')
   glass(68,43,360,211);blind(65,40,368,216,'#97938d')
   for(let j=0;j<4;j++)r(inox,68,87+j*43,362,3)
   r('#957962',436,51,66,177)
   r(cream,440,64,57,51);write('12',469,89,44,31,iron)
   for(let i=0;i<14;i++){
     let x=9+i*38
     oval(i%3?'#5d692d':'#677d37',x,9+i%4*3,24,12)
   }
   leaves(38,208);leaves(469,224)
   break
 case 'finca-los-pinos':
   wall(white)
   beam(85,31,344,224,'#ddd2bb')
   doors(132,50,248,203,bark)
   for(let x of [138,261]){
     r('#b97e5e',x,52,111,203)
     for(let j=0;j<4;j++)frame('#90503b',x+11,65+j*44,90,35)
   }
   frame(white,91,36,325,218,10)
   for(let x of [67,439])lamp(x,80)
   r('#bfa679',211,16,92,17);write('Finca Los Pinos',256,25,81,12,iron,'Georgia')
   break
 case 'hotel-vista-alegre':
   wall('#fbf3e4')
   pane(19,63,475,193,'#873f2a',6)
   doors(146,64,215,192,'#b8653c')
   r('#d4c098bd',26,150,459,13)
   beam(80,5,353,58,'#268763')
   bright('hotel',257,19,152,24,white,'Arial','400')
   write('v i s t a   a l e g r e',257,47,277,19,white)
   lamps([42,468])
   break
 case 'selma-junior':
   wall('#c5a17e');sill('#e3d5bb',0,48)
   pane(6,54,500,186,white,14);doors(211,52,91,204,white)
   for(let j=0;j<7;j++){
     let x=41+j*72
     if(j===3)continue
     r('#f3efdf',x-24,165,46,43)
     r('#e1d8ce',x-29,163,56,7);r('#e1ddc6',x-2,145,4,19)
     oval(berry,x,144,5)
     r('#1a18182e',x-23,184,9,25)
   }
   bright('SELMA  JUNIOR',256,23,236,27,'#373732','Georgia')
   r(brass,91,22,43,2);r(brass,376,22,44,2)
   break
 case 'lavalu':
   wall('#e6dfce')
   for(let i=0;i<3;i++){
     let x=i*168+6
     glass(x+6,53,154,199)
     r('#ddd6c9',x,98,165,154);r('#b9b8b2',x,221,160,29)
     r('#797c75',x+4,75,142,5)
     c.strokeStyle=charcoal;c.lineWidth=3;c.beginPath();c.moveTo(x+88,75)
     c.bezierCurveTo(x+189,81,x+99,221,x+46,172);c.stroke()
     line(inox,x+34,114,x+65,187,6)
     beam(x+5,118,22,69,white);r(red,x+9,124,14,20)
   }
   sill('#b42f29',1,49)
   bright('LAVALU',259,25,159,27,white,'Arial','italic bold')
   for(let j=0;j<3;j++)write(String(j+1),52+j*178,34,23,14,cream)
   break
 case 'mercadona-av-de-barcelona':
   wall('#aba69f')
   for(let j=0;j<5;j++){
     const x=102*j
     pane(x,5,101,86,inox)
     r('#f5efdda8',x+8,26,85,3);r('#f5efdda8',x+8,43,85,2)
     if(j!==2)half(x,98,101,111,inox,2)
   }
   r('#232628',184,98,147,158);doors(190,130,136,126,charcoal)
   bright('MERCADONA',257,115,131,18,'#70c990')
   for(let i=0;i<6;i++)r('#e9e9d2ad',224,208+i*7,66+i*6,2)
   r(gold,200,172,13,21)
   write('9 · 21:30',388,173,56,13,white)
   break
 case 'bonterra-resort':
   wall('#ded3bc')
   for(let x of [15,373])half(x,70,127,116,white,2)
   doors(152,63,214,193,white)
   r('#6c99a6ba',155,146,209,26)
   beam(71,11,373,40,'#389784')
   bright('BONTERRA RESORT',260,32,343,29,white)
   write('R E C E P C I Ó N',260,157,184,16,white)
   r('#cfb78e',8,194,133,17)
   leaves(424,236)
   break
 case 'restaurante-bonterra':
   wall('#edd7b8')
   pane(4,51,505,197,white,9);doors(203,53,108,203,green)
   beam(12,5,491,42,green)
   write('BONTERRA',130,27,184,22,cream)
   write('Bar · Restaurante',367,27,204,25,white,'Georgia','italic')
   menu(391,95,79,103)
   for(const x of [56,133,350,480]){line(bark,x,52,x,101);oval(sand,x,105,14,10)}
   for(let x of [40,141,174,327,479])leaves(x,232)
   break
 case 'azalea':
   wall('#eee7d9')
   glass(46,45,414,206)
   blind(46,46,415,206,'#544949')
   for(let x=58;x<460;x+=14)r(iron,x,56,2,192)
   for(let x of [5,476])for(let i=0;i<24;i++)oval(i%3?moss:'#7d8447',x+Math.sin(i*2.7)*16,25+i*9,13,15)
   r('#e9e3ce',15,85,83,56)
   write('41',57,114,42,30,bark,'Georgia')
   break
 case 'burger-king':
   wall('#b89170')
   for(let i=0;i<19;i++){
     let v=i*14
     r('#7b573a55',0,v,510,1.5)
     for(let x=-31+(i%2)*16;x<514;x+=32)r('#66453755',x,v,1.5,14)
   }
   pane(206,65,302,183,charcoal,8);doors(268,71,77,185,charcoal)
   pane(16,123,128,78,charcoal,4)
   beam(202,48,309,14,white)
   for(let x of [265,349,442]){line(iron,x,68,x,99);oval(gold,x,97,9)}
   oval('#271d18',104,73,65,52);oval('#f8ebbb',104,73,58,47)
   oval('#e89d37',104,74,47,43);r('#fff0c8',45,47,117,54)
   bright('BURGER',105,61,97,21,red)
   bright('KING',105,86,80,24,red)
   break
 case 'lidl':
   wall('#e1e2e4')
   for(let i=0;i<9;i++)r('#b6bfc7',0,i*8,512,1)
   pane(6,79,501,174,'#4c5561',14);doors(138,86,121,170,'#8e949c')
   r('#fbfaf596',6,161,497,9)
   beam(3,60,508,17,'#485062')
   beam(155,4,86,81,'#184596');oval('#fae355',198,44,38);frame(red,158,6,80,77,2)
   bright('LIDL',198,46,62,24,'#1d4571');oval(red,192,36,4)
   for(let x of [75,343,434]){
     r(white,x-21,126,42,65);r(red,x-21,126,42,12);oval(gold,x,155,15)
     write('OFERTA',x,178,38,10,blue)
   }
   break
 case 'merca-euro-av-de-barcelona':
   wall('#c0b1a3')
   pane(4,49,502,204,white,6);doors(178,82,191,174,white)
   for(let i=0;i<2;i++)stock(12+i*378,97,102,127,produce)
   beam(4,3,504,48,'#bd3624');bright('HOGAR   Y   BAZAR',181,28,338,27,white)
   for(let i=0;i<5;i++){
     const x=359+29*i
     r([berry,blue,green,'#e38939',blue][i],x,13,27,29)
     write(['✿','⚽','★','☼','♫'][i],x+13,27,19,16,white)
   }
   break
 default:throw Error('Missing shop in Pinarlandia '+id)
 }
}

export function pinarTrim({id},b,depth){
 const beam=(color,y,z,d,t=5,x=256,len=510)=>b(color,x,y,z,len,t,d)
 const posts=(color,top,end,xs,w=5,d=.145)=>{
   for(const x of xs)b(color,x,(top+end)/2,d*.5+.023,w,end-top,d)
 }
 const ledge=(color,y,d=.345,x=256,len=510)=>beam(color,y,.029+d/2,d,6,x,len)
 const canopy=(color,y,d,fall=.095)=>{
   d=Math.min(depth,d)
   if(d<.145)return
   beam(iron,y-3,.12,.166)
   b(color,256,y,d*.5,511,5,d,0,fall)
   beam(color,y+7,d-.022,.061,11)
 }
 if(['super-princi','la-casa-del-arroz','vive-saludable','entre-sol-y-luna','india-bisbe','kassimrent','angelo-bisbe-serra'].includes(id)){
   const band=({'super-princi':'#666b44','la-casa-del-arroz':blue,'vive-saludable':'#5f7768','entre-sol-y-luna':'#c7826c','india-bisbe':'#586b39','kassimrent':'#948d80'})[id]||white
   ledge(band,1,.103)
   ledge(band,53,.212)
   posts(band,4,50,[3,509],4,.303)
   if(id==='super-princi'){
     posts(cream,84,252,[4,104,205,306,407,507],3)
     for(let j=0;j<5;j++)b(cream,53+101*j,81,.267,98,5,.583,0,.098)
   }else if(id==='la-casa-del-arroz')posts(blue,73,253,[50,463])
   else if(id==='kassimrent')posts(charcoal,65,249,[12,224,288,495])
   else if(id==='vive-saludable')ledge(white,194,.37,333,318)
   else if(id==='angelo-bisbe-serra')posts(white,77,256,[12,255,503],14,.241)
   else posts(iron,56,253,[203,308])
   return
 }
 switch(id){
 case 'pinarlandia':posts(cream,58,251,[4,315,438,508]);ledge(cream,2);break
 case 'la-clandestina':posts(charcoal,43,251,[4,128,255,379,507]);canopy('#892d32',51,.95);break
 case 'pizzeria-pinarlandia':posts(white,52,256,[12,186,320,503]);ledge(cream,2,.556);break
 case 'bierzo-galicia':posts(white,63,255,[5,60,117,173,228,284,339,395,450,506],3,.123);ledge(white,4,.648);break
 case 'meson-del-pollo':posts(white,54,164,[36,151,195,313,357,475]);ledge(white,164,.275);break
 case 'consultorio-vilamar':ledge(white,4,.443);posts(white,61,250,[189,319]);break
 case 'farmacia-irene-edo':posts(sage,71,255,[8,161,352,505]);ledge(white,63,.37);break
 case 'ricas-paellas':posts(cream,63,251,[5,131,255,381,507],6,.251);ledge(white,6,.414);break
 case 'iplg':posts('#a17e61',44,253,[55,440],10);ledge(brick,38,.51);break
 case 'finca-los-pinos':posts(white,0,250,[87,424],16,.398);ledge(white,18,.439);break
 case 'hotel-vista-alegre':posts('#aa6c54',64,251,[19,145,364,489],6);ledge(cream,3,.54);break
 case 'selma-junior':posts(white,53,249,[5,110,211,301,402,504]);ledge(white,50,.577);break
 case 'lavalu':posts('#dfdfd7',43,249,[7,167,337,502],8);ledge(red,4,.34);ledge(red,46,.34);break
 case 'mercadona-av-de-barcelona':posts(inox,1,214,[3,104,184,331,406,508],3);ledge(inox,94,.171);beam(inox,212,.084,.173);break
 case 'bonterra-resort':posts(white,58,255,[9,154,351,507]);ledge(cream,3,.532);break
 case 'restaurante-bonterra':posts(white,46,255,[4,115,202,312,404,507]);canopy(cream,54,.96);break
 case 'azalea':posts('#e9e9de',36,253,[43,467],10,.27);ledge(brick,38,.32);break
 case 'burger-king':posts(white,61,251,[206,345,508]);ledge(white,54,.539,357,308);break
 case 'lidl':posts(iron,78,251,[8,137,261,385,504]);ledge('#465361',74,.558);break
 case 'merca-euro-av-de-barcelona':posts(white,51,255,[6,179,379,506]);ledge(red,3,.367);break
 default:throw Error('Missing trim in Pinarlandia '+id)
 }
}
