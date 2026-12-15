import {displayTools,displayTrim} from './shopDraw.js'
const white='#fffdf2',milk='#eee6d4',sand='#d6b48c',brick='#ae6743',brass='#a28254'
const bark='#624332',moss='#637144',green='#23795b',sage='#88a595',blue='#24477c',red='#bb3533'
const coal='#222329',iron='#4a4b4d',inox='#afafa9',gold='#ecb14c',berry='#b33466',coral='#dc815e'
const sea='#178494',slate='#3c576a',rose='#e89bb6',copper='#914b32',plum='#732c3f',sky='#438dbd'
const linen=[milk,brick,bark,blue,rose,green],food=[red,gold,green,coral,milk,berry,moss]

// Small doors share a building number in this street. Each strip keeps
// the number, fascia, display and glazing in the same coordinate system.
export function tomasElevation(id,tools){
 const {c,r,write,beam,wall,bright,pane,doors,lamp,stock,glass,oval,leaves,
   framed,line,frame,blind,menu,rack,table,listings,cashier,pastries,tile,diamond,sign}=displayTools(tools)
 const bulbs=(xs,y=8)=>{for(const x of xs){r(iron,x-5,y-3,10,5);r('#ffe8a3',x-4,y+2,8,2)}}
 const caption=(s,y,color=coal,h=12)=>write(s,256,y,466,h,color)
 const arch=(x,y,w,h,tint,inside)=>framed(x,y,w,h,Math.min(w*.28,42),tint,inside)
 const disk=(letter,x,y,color,size=17)=>{
   oval(color,x,y,size,size)
   write(letter,x,y+1,size*1.6,size*1.42,white)
 }
 const ad=(x,y,w,ink,t='API')=>{
   r(white,x,y,w,52);r(ink,x+4,y+3,w-8,8)
   write(t,x+w/2,y+24,w-7,18,ink)
   for(let j=0;j<3;j++)r(iron,x+4,y+36+j*4,w-9,1.3)
 }
 if(id==='aedas-homes'){
   wall('#aba69f')
   for(let j=0;j<14;j++)r('#7068615a',j*38,36,1,199)
   for(let y=55;y<250;y+=51)r('#dedad66a',1,y,510,1)
   beam(0,0,512,43,coal)
   write('AEDAS HOMES',84,21,145,22,white,'Arial','normal')
   write('aedashomes.com',293,21,137,19,white,'Arial','normal')
   for(const x of [26,101,186,273]){
     pane(x,51,60,178,iron,3)
     r('#ddded8',x+3,56,54,46)
   }
   doors(368,51,49,204,iron)
   blind(429,52,32,203,iron,24)
   r(inox,350,77,14,24);write('146',357,88,13,11,coal)
   r(milk,278,168,51,9);r(white,289,177,30,39)
   for(let i=0;i<5;i++){
     const y=154-(i%3)*8,x=281+i*9
     r(white,x,y,8,168-y)
     for(let v=y+2;v<162;v+=5)r(slate,x,v,7,1.7)
   }
 }else if(id==='santa-lucia'||id==='seguros-side'){
   const side=id==='seguros-side'
   wall('#efe6d4');r('#a29384',0,199,512,57)
   beam(0,0,512,51,blue)
   for(const x of (side?[159]:[103,296])){
     write('santalucía',x,18,side?219:125,27,white,'Georgia')
     write('SEGUROS',x,39,58,10,white)
     for(const s of [-1,1])for(let j=0;j<4;j++)r(sky,x+s*(37+j*8),37,5,5)
   }
   for(const [x,w] of (side?[[24,139]]:[[26,139],[235,87],[376,85]])){
     pane(x,87,w,104,blue,4)
     for(let i=0;i<3;i++){
       let u=x+6+i*(w-12)/3
       r([coral,sky,green][i],u,105,(w-12)/3,64)
       r(milk,u+2,107,(w-12)/3-4,24);oval(bark,u+(w-12)/6,116,4,5)
       for(let j=0;j<3;j++)r(white,u+4,139+j*7,(w-12)/3-9,1.5)
     }
   }
   if(side){doors(176,65,136,190,blue);blind(337,59,162,197,bark,19);write('119',325,80,22,14,coal)}
   else blind(356,4,107,42,blue,8)
 }else if(id==='hostal-beni'){
   wall('#423a3b');tile(0,0,512,256,86,42,'#e5e1d83b',false)
   beam(32,14,449,43,milk);bright('H O S T A L   B E N I',256,35,393,30,coal)
   for(const x of [92,262]){
     pane(x,67,156,187,white)
     for(let q=x+10;q<x+149;q+=12)r('#deddd2',q,72,5,170)
     r(white,x+8,207,139,14)
   }
   sign('H',21,84,53,60,blue,white)
   r(blue,21,140,53,9);write('HOSTAL',48,144,46,8,white)
   ad(432,124,39,green,'147')
 }else if(id==='yoga-beyond'){
   wall('#f6f1e7');pane(18,15,279,214,milk,2,true);doors(307,17,185,238,white)
   for(let k=-2;k<=2;k++){
     const x=153+k*14
     line(moss,153,95,x,67+Math.abs(k)*6,3)
     oval(sage,x,63+Math.abs(k)*6,7,10)
   }
   write('YOGA',155,119,229,37,green,'Georgia','normal')
   write('& BEYOND',155,147,207,19,green,'Arial','normal');leaves(269,221)
 }else if(id==='gina-peluqueria'){
   wall('#eee0d5')
   beam(10,6,365,45,rose);write('Gina',193,25,281,36,plum,'Georgia','italic')
   write('P E L U Q U E R Í A',193,43,188,11,white)
   pane(11,58,208,181,white);doors(224,58,144,196,white)
   oval(milk,114,124,29,39);oval('#eec5bb',104,127,18,26)
   oval(milk,120,143,18,30);oval(milk,109,102,25,15)
   write('Gina',114,189,147,33,white,'Georgia','italic')
   pane(388,37,112,219,iron,4);diamond(391,42,106,108,white,5)
   for(let x of [31,348]){leaves(x,232);r('#835788',x-13,222,26,18)}
 }else if(id==='madre-superiora'){
   wall('#6d675f')
   for(let y=3;y<255;y+=9){r('#abaa99',0,y,512,7);r('#7c807a',0,y+4,512,3)}
   pane(17,61,285,182,coal,3);doors(305,61,184,194,coal)
   r('#34312d',19,13,474,29);bright('MADRE SUPERIORA',254,28,454,30,white)
   caption('S P E C I A L T Y   C O F F E E   R O A S T E R S',50,milk,9)
   for(const x of [57,135,210,365]){lamp(x,85);r(brass,x-1,62,2,21)}
   table(22,180,270,57,bark)
   for(let x of [45,80,209,249]){r(milk,x,159,21,21);r(copper,x+3,163,15,9)}
   menu(120,113,53,60,'Café');leaves(283,230)
   r(brass,494,114,16,34);write('131',502,129,15,11,milk)
 }else if(id==='guringure'){
   wall('#dbcabb');tile(0,0,512,256,32,12,'#fff6',true)
   arch(63,28,370,224,bark,()=>{
     pane(65,30,366,219,bark,4);blind(64,57,367,193,'#7c3e42',28)
     r(plum,64,15,368,57);write('Gurínguré',249,51,254,31,'#e2bba0','Georgia','italic')
   })
   ad(448,123,42,iron,'129')
 }else if(id==='beninatura'){
   wall('#f3f4e7');pane(14,79,213,167,white);doors(232,78,265,176,white)
   for(let k=0;k<8;k++)line(k%2?green:sea,64,51,30+k*10,12+k%2*4,5)
   write('Beninatura',287,39,378,47,green,'Georgia','italic')
   r(sea,6,68,500,6);stock(25,112,190,117,[moss,milk,green,brass])
   disk('B',362,155,green,23);leaves(44,236)
 }else if(id==='pata-de-elefante'){
   wall('#dddcd6');beam(4,8,503,31,coal);write('Pata de Elefante',133,23,229,22,white,'Arial','normal')
   disk('P',258,24,iron,13);write('P L A T A     ·     C U E R O     ·     A C E R O',387,24,210,13,milk)
   r(inox,5,41,502,19);caption('PATA DE ELEFANTE        PLATA · CUERO · ACERO',51,coal,16)
   pane(9,65,278,178,white);doors(344,63,157,191,white)
   for(let j=0;j<6;j++)for(let k=0;k<(j<4?2:j-1);k++){
     const x=16+j*44,y=201-38*k
     frame(white,x,y,45,39,4);oval('#181717',x+21,y+21,13,13)
     line(j%2?gold:inox,x+14,y+16,x+21,y+25);line(j%2?gold:inox,x+28,y+16,x+21,y+25)
   }
   for(let y=102;y<230;y+=24)for(let x=352;x<411;x+=11)oval(y%3?inox:brass,x,y,2,3)
 }else if(id==='carmona'){
   wall('#ece8df');beam(4,8,504,39,'#b52f38')
   for(let i=0;i<3;i++){r(white,15+i*11,33-i*5,9,10+i*5);r(white,12+i*11,30-i*5,14,2)}
   bright('comprarcasa  carmona 1952.',286,28,396,28,white,'Arial','normal')
   pane(6,54,297,175,white,2);pane(308,54,70,175,white);doors(382,54,122,201,white)
   listings(12,65,288,158,3,2,red);listings(313,65,65,159,1,3,green)
   r('#37804e',317,191,54,21);write('SEGUROS',344,202,52,10,white)
 }else if(id==='larbequina-alimentacio'){
   wall('#848252');sign('L’Arbequina',15,8,481,54,'#576338',white,'Georgia','italic')
   caption('A L I M E N T A C I Ó',71,milk,12)
   pane(18,87,224,156,green);stock(26,104,210,133,food);doors(253,82,243,173,milk)
   for(let y of [168,200,231])r(bark,20,y,223,6)
   leaves(478,240);lamp(464,92)
 }else if(id==='la-boutique'){
   wall('#c9b9a2');tile(0,0,512,256,76,45,'#9b8876',false)
   pane(15,76,263,164,bark);doors(286,75,208,180,bark)
   beam(12,7,488,60,'#fbedd5')
   write('La Boutique',241,28,348,34,plum,'Georgia','italic');caption('D E  L O S  A R R E G L O S',55,plum)
   rack(29,114,231,124,7)
   for(let s of [-1,1]){oval(plum,428+s*11,25,9,8);line(plum,428+s*11,25,428-s*21,48,3)}
 }else if(id==='benicassim-consultors'){
   wall(milk);beam(6,8,500,58,slate);bright('BENICÀSSIM',257,29,418,34,white)
   caption('C O N S U L T O R S',54,milk,15)
   doors(41,76,433,180,inox);r('#d4e5e7db',48,121,419,72);r(sea,48,180,419,6)
   write('Assessoria',252,152,355,35,slate,'Georgia','italic');ad(414,84,44,slate,'117')
 }else if(id==='merca-euro-sant-tomas'){
   wall('#cebca9');pane(3,56,141,190,red);doors(146,56,191,200,iron);pane(340,56,169,190,red)
   stock(9,91,129,145,linen);stock(344,69,159,167,food)
   beam(0,3,512,50,'#8e292c');bright('MERCA EUROS',248,27,376,37,'#ffecac')
   disk('€',34,28,gold);disk('€',474,28,gold)
   for(let x of [54,368,430]){r(milk,x-2,152,4,91);oval(coral,x,134,25,23);oval(gold,x,134,11,9)}
   write('BAZAR',243,96,156,23,white)
 }else if(id==='banco-sabadell'){
   wall('#b4c6cf');pane(11,51,202,183,'#b1b5b9',2);doors(222,50,279,205,inox)
   beam(0,0,512,44,'#257dba');bright('Sabadell',265,22,409,34,white)
   r('#a3d8e6ab',13,125,198,66);cashier(24,92,162,150,'#257dba');r(blue,232,161,256,7)
 }else if(id==='bbva'){
   wall('#e5dfce');pane(16,54,213,181,slate);doors(234,54,129,201,slate);pane(367,54,126,180,slate)
   beam(0,0,512,47,'#173c73');bright('BBVA',259,25,206,36,white)
   r('#6ba6c7ad',21,122,203,65);r('#346db6',24,153,202,9)
   cashier(376,96,109,148,blue);disk('B',301,138,blue,15)
 }else if(id==='banco-santander'){
   wall('#938e8b');tile(0,0,512,256,84,38,'#746e6b',false)
   r('#df1d23',9,4,491,42);bright('Santander',304,25,279,34,white,'Georgia','normal')
   for(let j=0;j<3;j++)line(white,121+j*8,34,108+j*8,13,6)
   cashier(12,65,136,177,'#c71d24');doors(158,55,155,201,inox);pane(319,56,182,194,inox,2)
   r('#e8e9da9b',322,108,175,59);r(red,322,137,175,8)
 }else if(id==='telamarinera'){
   wall('#f6f2e9');r(blue,0,0,512,5);write('telamarinera',254,28,472,45,blue,'Georgia','italic')
   pane(11,57,284,184,milk);doors(303,55,198,199,white);rack(17,91,254,144)
   for(let j=0;j<6;j++)r(j%2?white:blue,38,190+j*8,90,8)
   r('#dcad87',7,241,295,15)
 }else if(id==='jose-maria-sant-tomas-103'){
   wall('#e0c58f');pane(13,57,270,169,bark);doors(291,56,202,199,bark)
   beam(2,2,508,51,'#aa2c30');bright('José María',256,27,373,42,white,'Georgia','italic')
   pastries(21,135,256,89,6);caption('PANADERÍA  ·  CAFETERÍA',91,milk,15)
   menu(29,63,69,68,'Café');leaves(483,237)
 }else if(id==='fotoestudi-marti'){
   wall('#c9b596');tile(0,0,512,256,23,9,'#f3d9b677')
   pane(20,63,335,168,coal,3);doors(370,68,124,187,bark)
   beam(12,4,351,55,'#e1ddc2')
   for(let j=0;j<3;j++){
     const x=45+j*8,y=25
     c.strokeStyle=[green,sea,blue][j];c.lineWidth=3.6
     c.beginPath();c.arc(x,y,13,2.52,5.98);c.stroke()
   }
   write('F O T O E S T U D I',153,42,235,20,coal)
   write('martí',313,40,83,27,red,'Georgia','italic')
   write('Fotografía · Laboratorio',225,17,195,13,iron)
   for(let j=0;j<4;j++){
     let x=34+79*j,y=91+(j%2)*32
     r(white,x,y,66,79);r([blue,bark,brick,moss][j],x+4,y+4,58,66)
     oval(sand,x+33,y+26,13,16);r(milk,x+16,y+45,34,25)
   }
   r('#eff6f123',25,70,321,153);r('#1c2429',19,226,340,9)
 }else if(id==='los-jijonencos-sant-tomas-88'){
   wall('#b6aa94');pane(8,19,397,204,white,3);r('#645f57',408,7,99,249)
   r(milk,419,62,81,192);for(let y=87;y<234;y+=26)r(iron,458,y,18,14)
   blind(409,12,95,43,iron,9)
   beam(4,4,401,51,milk);bright('Los Jijonencos',199,25,363,33,red,'Georgia','italic')
   write('HELADOS    ·    HORCHATA',202,46,242,11,copper)
   for(let j=0;j<9;j++){
     const x=34+j*42
     r(inox,x-19,167,40,37)
     oval([milk,rose,bark,gold,green][j%5],x,173,16,12)
   }
   r('#bfeaf458',15,142,384,64);r(milk,10,205,391,45);write('HELADERÍA',203,225,279,24,red)
 }else if(id==='marvic'||id==='futur-cas'){
   const api=id==='marvic',tone=api?'#278252':'#60584e',ink=api?white:coal
   wall(milk);beam(5,5,502,47,api?tone:milk)
   write(api?'marvic':'F U T U R - C A S',237,24,364,31,ink,'Arial',api?'bold':'normal')
   write(api?'GESTIÓN INMOBILIARIA':'Servicios Inmobiliarios',229,45,319,11,ink)
   pane(34,58,433,180,iron,3);listings(42,72,416,147,5,4,tone)
   if(api){r(tone,0,55,48,201);ad(376,10,86,iron);r(tone,460,55,52,201)}
   r('#e5ecf226',39,65,416,157)
 }else if(id==='femavi'){
   wall('#c99e56');pane(21,12,470,235,white)
   blind(22,9,465,28,'#b1997e',6);sign('Calzados  FEMAVI',17,39,478,38,'#e5d6be','#9c3d36','Georgia','italic',.78)
   for(let k=0;k<4;k++){
     const y=116+36*k
     beam(39,y,263,4,sand)
     for(let j=0;j<3;j++){
       const x=76+86*j,tint=linen[(k+j)%linen.length]
       oval(tint,x,y-8,32,8);r(tint,x+5,y-20,21,16)
       r(milk,x-31,y-3,63,3);r(brick,x+4,y+4,17,3)
     }
   }
   r(inox,310,78,6,168);leaves(458,228)
 }else if(id==='sweet-tasty'){
   wall('#f3e8d4');beam(4,4,504,49,white)
   bright('Sweet & Tasty',253,25,409,39,'#de526a','Georgia','italic')
   r(blue,10,58,65,189);doors(76,57,131,199,white);pane(223,58,264,172,white)
   beam(219,144,274,7,white);pastries(231,155,248,69)
   for(const x of [32,209,471]){
     r(white,x-19,58,39,192)
     for(let j=0;j<8;j++){
       oval([rose,red,berry,gold,sky][j%5],x+(j%2?6:-5),84+20*j,11,9)
       line(brick,x-3,90+20*j,x+1,99+20*j,3)
     }
   }
   write('100%',207,72,36,14,coal);write('CRÊPES',342,95,131,21,white)
 }else if(id==='oro-benicasim'){
   wall('#ece8dd');pane(23,51,465,196,coal,3);beam(0,1,512,48,'#292224')
   bright('ORO BENICASIM',254,24,466,36,'#edc56b','Georgia','normal')
   r(coal,25,126,458,41);write('COMPRA   ·   VENTA',254,146,416,27,'#f5d894')
   for(let x of [85,203,321,430]){
     oval(gold,x,201,32,16);oval(coal,x,201,23,10)
   }
   diamond(22,54,466,186,'#eddfb079',19)
 }else if(id==='orange'){
   wall('#323236');pane(6,56,281,184,coal,2);doors(294,55,205,198,iron)
   r('#ed6900',22,7,43,41);bright('Orange',263,27,237,33,'#ff7600')
   r('#ed6900',27,84,118,132);write('fibra',86,134,103,30,white)
   write('+ móvil',86,165,104,26,white)
   for(let x of [174,229]){r(milk,x,134,31,63);r(blue,x+2,138,27,47);r('#fe7900',x+5,146,19,5)}
   beam(162,198,115,13,white)
 }else if(id==='fundacion-pintor-joan-simo'){
   wall('#c7b9a2');r('#45605c',0,2,512,7)
   pane(16,49,285,191,iron);doors(308,48,190,207,bark)
   beam(53,17,412,45,'#ad3930')
   bright('Fundación Pintor Joan Simó',256,40,389,28,white,'Georgia','italic')
   for(let j=0;j<2;j++){
     const x=40+125*j
     r(white,x,81,113,133);r(j?blue:sand,x+7,88,99,118)
     for(let i=0;i<6;i++)oval([moss,coral,gold,slate,red,milk][(i+j)%6],x+36+Math.sin(j*3+i*8)*19+i*7,120+i*12,18+i*2,15)
   }
   ad(452,112,42,plum,'87')
 }else if(id==='mogano'){
   wall('#eee9dd');pane(8,51,250,184,coal);doors(263,52,239,202,coal)
   beam(0,4,512,52,'#25272a');bright('Café  MOGANO',269,31,396,36,white,'Georgia','italic')
   for(let y of [81,138,190])r('#dbd9cc82',17,y,470,2.5)
   for(let x of [41,236,461])lamp(x,80)
   menu(51,99,112,107,'Café');leaves(237,229)
 }else if(id==='druni-sant-tomas'){
   wall('#b3b0aa');r('#e22b86',93,54,419,191)
   pane(3,56,76,200,inox,2);pane(98,61,237,175,iron);doors(337,60,163,195,iron)
   stock(108,76,219,144,[rose,milk,berry,blue,brass])
   bright('DRUNI',303,28,262,36,white,'Arial','normal');bulbs([142,268,436])
   r('#dc2486',96,229,242,20);write('PERFUMERÍA',216,238,156,15,white)
 }else if(id==='caixabank'){
   wall('#e6ded0');tile(0,0,512,256,92,37,'#897b6948',false)
   doors(19,63,146,193,coal);pane(198,65,124,160,coal);pane(357,65,123,160,coal)
   for(let x of [258,416]){
     r('#b79c84',x-49,95,98,97);oval(milk,x,126,19,22);r(slate,x-31,148,62,43)
   }
   bright('CaixaBank',290,31,289,34,coal,'Georgia')
   for(let j=0;j<5;j++)line('#1686c1',87,30,87+Math.sin(j*1.257)*24,30-Math.cos(j*1.257)*23,6)
   oval(red,79,44,5);oval(gold,70,34,3)
 }else if(id==='mamma-luisa'){
   wall('#211e21')
   pane(35,67,140,183,inox,4);doors(209,75,92,180,milk);pane(362,65,118,184,inox,3)
   bright('mamma',201,32,141,34,'#eb597f')
   bright('luisa',316,32,86,34,white);write('®',371,26,10,13,white)
   pastries(366,144,109,65)
   for(let x of [19,188,340,491])r(iron,x,66,3,179)
   menu(311,101,39,58,'Gelati');disk('m',106,128,berry,26)
 }else if(id==='el-sol-sant-tomas-60'){
   wall('#b67c5c');tile(0,0,512,256,22,10,'#f3d9b677')
   sign('El Sol',0,3,226,48,'#292523',white,'Georgia','normal',.84)
   write('✺',38,28,47,37,gold)
   pane(6,56,218,191,bark);doors(240,60,106,196,coal)
   pane(362,75,126,126,iron,4,true)
   for(let j=0;j<4;j++)for(let k=0;k<3;k++){
     let x=38+51*j,y=98+52*k,col=[brass,sand,coral,milk,iron][(j+2*k)%5]
     oval(col,x,y,23,11);oval(col,x,y-9,15,14);r(bark,x-14,y-6,29,5)
   }
   for(let x=252;x<347;x+=17)r(iron,x,60,2,193)
 }else if(id==='ta-casa'){
   wall('#716d68');pane(39,70,437,177,iron,3)
   bright('TA CASA',257,34,207,42,milk,'Georgia','normal')
   for(let x of [51,182,323,454]){r(iron,x-2,0,4,13);r(white,x-6,7,12,10)}
   diamond(44,76,427,165,'#e4d8c988',19);menu(370,113,70,87,'Menú')
   r(milk,482,124,23,31)
 }else if(id==='cajamar'){
   wall('#ece7dc');tile(0,0,512,256,75,34,'#5f5e592e',false)
   r(iron,0,239,512,17)
   for(const x of [14,127,253,380]){
     pane(x,53,102,183,iron,2)
     r('#b6cd2a',x+11,97,81,62)
     write('Cajamar',x+51,116,67,13,blue)
     r(white,x+25,132,50,5)
   }
   doors(126,54,104,202,inox)
   beam(2,1,508,44,'#257b8b')
   for(let x of [91,392]){
     bright('cajamar',x,25,98,27,white);disk('C',x-63,23,sea,13)
   }
   cashier(5,79,71,159,sea);r(white,488,39,10,205)
 }else if(id==='decor-y-reformas'){
   wall('#afa59c');tile(0,0,512,256,79,69,'#e2dacd55',false)
   pane(108,64,126,178,iron,2);doors(244,64,156,191,iron)
   beam(0,4,512,58,white)
   for(let j=0;j<4;j++)r('#cd7134',24+j*16,33-j*2,5,21)
   line('#cd7134',17,29,72,17,5);line('#cd7134',72,17,112,25,5)
   write('Decor y Reformas',289,31,353,34,'#ca6933','Arial','normal')
   write('Interiorismo',375,52,157,12,iron,'Georgia','italic')
   bulbs([32,177,330,466],10)
   r(milk,415,78,79,103);write('Cocinas',454,93,67,13,red)
   for(let i=0;i<8;i++)r(i%3?iron:sea,423,108+8*i,62-i%3*8,3)
 }else if(id==='clinica-aparici'){
   wall('#c79870');tile(0,0,512,256,30,13,'#fff6')
   pane(13,66,286,178,milk,3);r('#e7f2eb85',20,121,272,73)
   pane(343,42,146,214,bark,3)
   for(let i=0;i<6;i++)r(bark,349,55+29*i,134,3)
   r(milk,304,91,36,53);write('48',324,112,32,14,iron)
   sign('Dr. Aparici Simón',23,20,272,39,slate,milk,'Georgia')
   write('CLÍNICA DENTAL',159,154,255,19,slate);write('3º',322,129,33,12,blue)
 }else if(id==='la-reserva-benicassim'){
   wall('#b59068');tile(0,0,512,256,56,18,'#ece1d86b')
   pane(14,62,143,166,coal,3);doors(177,61,155,194,coal);pane(347,62,148,167,coal,3)
   beam(8,3,496,53,'#552431')
   bright('La Reserva',253,27,337,39,milk,'Georgia','italic');caption('B E N I C À S S I M',47,gold,10)
   menu(47,108,76,87,'Tapas');menu(375,106,82,91,'Vinos')
   for(let x of [58,259,455])lamp(x,80)
 }else if(id==='opticaudio'){
   wall('#49474a')
   pane(15,61,170,165,inox,2);doors(195,58,117,198,coal);pane(321,61,176,165,coal)
   beam(0,4,512,49,'#236780')
   bright('OpticAudio',230,26,310,36,white,'Arial','normal')
   caption('Ó P T I C A     Y     A U D I O L O G Í A',44,milk,10)
   for(let x of [48,97,145,355,403,451])for(let y of [114,157,198]){
     for(let k of [-1,1]){
       oval(y===114?gold:milk,x+k*9,y,8,7)
       oval(x%2?blue:coal,x+k*9,y,6,5)
     }
     r(inox,x-3,y-1,6,2);r('#e9e9d8a9',x-23,y+13,46,3)
   }
   for(let i=0;i<3;i++)line(milk,408+i*13,18,408+i*13,33+i*4,4)
 }else if(id==='mone-co'){
   wall(milk);beam(12,5,479,43,'#e9dfcd')
   for(let i=0;i<2;i++)oval('#604636',69+i*19,24,14,13)
   line('#604636',69,25,78,39,12);line('#604636',89,25,78,39,12)
   write('MONE & CO',266,27,289,34,bark,'Georgia')
   for(let [x,w] of [[15,266],[306,188]])arch(x,57,w,198,iron,()=>pane(x,58,w,192,milk,2))
   pastries(19,128,255,99);stock(328,147,144,74,food);leaves(301,242)
   caption('PAN · DULCES · ENCURTIDOS',97,white,16)
 }else if(id==='minis'){
   wall('#f6dbdf');pane(10,57,246,171,white,2);doors(267,56,228,199,white)
   bright('Mini’s',252,24,299,45,'#a43560','Georgia','italic')
   caption('C O F F E E   B A K E R Y',47,plum)
   pastries(15,146,233,80);menu(116,76,69,67,'Coffee')
   for(let j=0;j<4;j++){
     let x=52+58*j
     r(rose,x,179,25,34);r(milk,x-2,176,29,6)
     oval(berry,x+12,194,6);line(berry,x+12,174,x+20,153,3)
   }
   lamp(363,85);leaves(472,229)
 }else if(id==='lagarto-lagarto'){
   wall('#89a89a');beam(4,4,503,49,'#255451')
   bright('lagarto lagarto',252,26,394,37,white,'Georgia','italic')
   pane(13,58,259,174,white);doors(285,58,208,197,white);rack(26,101,224,145)
   oval('#acc66a',454,29,20,6);oval('#adcf6a',474,23,7,6)
   for(const x of [440,459])for(let k of [-1,1])line('#acc66a',x,28,x-8,28+k*11)
   leaves(253,227);leaves(465,237)
 }else if(id==='taj-mahal'){
   wall('#cebd99');tile(0,0,512,256,59,28,'#6d594646')
   pane(9,53,239,177,iron,3);doors(261,53,233,202,iron)
   beam(0,1,512,55,'#ac272b')
   bright('TAJ  MAHAL',243,25,310,35,white,'Georgia')
   caption('BAR   ·   RESTAURANTE',46,milk,13)
   for(let x of [53,442]){r(milk,x-17,28,34,17);oval(milk,x,24,11,11);line(white,x,23,x,8,2)}
   menu(27,81,88,121,'Carta');menu(140,81,89,121,'Menú')
   for(let x of [323,431])lamp(x,84)
 }else if(id==='carniceria-26'){
   wall('#f6eee0');pane(7,61,305,172,green,2);doors(319,56,183,199,green)
   bright('Carnicería y Alimentación',249,27,445,29,'#9b2f35','Georgia','italic')
   r('#37804e',0,47,512,6)
   for(let j=0;j<3;j++){
     beam(12,154+33*j,286,8,green)
     for(let k=0;k<16;k++)oval(food[(k%4<2?j:5-j)],23+k*17,145+33*j+(k%2)*2,9,10)
   }
 }else if(id==='pons'){
   wall('#efeae0');pane(18,72,221,167,iron,2);doors(246,62,247,193,iron)
   beam(15,13,477,47,white);bright('Cafetería   Pons',238,35,376,35,coal,'Georgia','italic')
   disk('3',457,36,'#215a9f');pastries(27,141,200,94);lamp(147,92);lamp(365,92)
 }else if(id==='restaurante-asiatico'){
   wall('#dfd9cf')
   arch(24,56,132,169,slate,()=>pane(25,57,130,165,slate,5,true))
   pane(189,35,297,216,bark);doors(252,60,147,196,bark)
   arch(179,3,319,56,milk,()=>write('RESTAURANTE ASIÁTICO',340,37,299,22,'#89392e','Georgia'))
   for(const x of [214,454]){
     line(coal,x,33,x,68);oval(red,x,72,19,21);r(gold,x-15,52,30,4);r(gold,x-15,89,30,4)
     for(let j=-1;j<2;j++)r('#e3ab6d',x+7*j,56,2,31)
     line(berry,x,92,x,107)
   }
   menu(406,121,59,78,'Menú')
 }else if(id==='isabel'){
   wall('#f7efe5')
   for(const x of [135,371]){oval('#7193a0',x,40,30,14);oval('#99b7be',x,39,14,12)}
   pane(12,48,246,168,'#7699aa');doors(288,49,187,207,slate)
   beam(9,44,251,8,slate);beam(281,44,202,8,slate)
   write('Isabel',362,25,178,32,slate,'Georgia','italic')
   r('#eee4dba4',17,63,236,147)
   for(let x of [71,116,179]){leaves(x,196);for(let t of [0,1,2])oval([milk,rose,sky][t],x+13*t-10,150+t*6,7)}
   r(milk,9,211,255,9);menu(409,129,51,78,'Estética')
 }else if(id==='chalco'){
   wall('#d8c6ae');pane(19,63,255,177,bark,3);doors(280,62,220,192,bark)
   stock(26,99,235,130,[brass,milk,blue,red,green])
   beam(2,0,508,53,'#f1e7d8')
   for(let j=0;j<20;j++)oval('#f1e7d8',14+25*j,52,13,6)
   oval(brass,258,26,125,23);oval('#3e4c45',258,26,121,21)
   write('CHALCO',258,27,222,31,white,'Georgia')
   write('Regalos',70,30,106,17,bark,'Georgia','italic')
   write('Bazar',445,30,106,17,bark,'Georgia','italic')
 }else if(id==='isabel-sant-tomas-19'){
   wall('#f6ecd9');pane(18,71,292,159,green);doors(325,62,170,193,green)
   bright('Isabel',250,24,229,39,'#814023','Georgia','italic')
   caption('M E N J A R S    P R E P A R A T S',51,green,15)
   menu(29,91,89,112,'Cuina');pastries(123,135,176,81,4)
   for(let x of [165,211,255]){oval(inox,x,197,18,8);oval(gold,x,195,14,6)}
   leaves(470,241)
 }else if(id==='ferreteria-isabel'){
   wall('#8b8985');tile(0,0,512,256,55,47,'#ffffff3b',false)
   doors(52,68,155,188,white);pane(218,66,273,164,white)
   beam(43,13,451,51,'#e1ddc8');write('Ferretería',252,25,142,15,iron,'Georgia','italic')
   bright('Isabel',251,44,154,31,coal);stock(223,95,257,123,[coal,gold,iron,red,green])
   r(coal,65,35,111,12)
   for(let x of [72,163]){oval(coal,x,41,20);oval('#e1ddc8',x+(x<100?-9:9),41,14)}
   r(blue,349,38,120,7);oval(blue,355,41,14);oval(milk,355,41,8)
   r(white,222,227,264,19);ad(9,115,37,iron,'12')
 }else if(id==='coral'){
   wall('#b4a694');tile(0,0,512,256,92,55,'#8a806b64',false)
   pane(11,54,112,202,bark,1);pane(151,61,340,175,iron,3,true)
   beam(126,8,384,51,milk)
   bright('CORAL',312,27,307,31,'#9b2932')
   write('CORTINAS  ·  DECORACIÓN',312,49,305,15,copper)
   diamond(155,67,329,158,'#6d69638f',16)
   r(iron,127,244,385,10);write('11',82,43,33,16,coal)
 }else if(id==='melchor-zapata'){
   wall('#905035')
   for(let j=0;j<16;j++)r(j%2?'#e592541e':'#54271924',32*j,0,32,256)
   for(let y of [59,203])r('#36251f63',0,y,512,2)
   for(let j=0;j<4;j++)r('#5e3526',128*j,62,2,193)
   write('CENTRE CULTURAL',145,33,212,18,'#251e1a','Arial','normal')
   bright('Melchor Zapata',374,36,231,26,milk,'Georgia','italic')
   pane(286,62,209,194,iron,4);r(inox,287,156,207,4)
   for(let x of [291,318,344,374,406,433,464,490])r('#8f8980',x,64,2,188)
   r(white,18,88,58,98);r(plum,18,113,58,37);oval('#fa7841',45,121,18,15)
   write('ART',47,100,47,18,coal);write('SALA',47,174,44,11,coal)
   for(let j=0;j<5;j++)r('#513431',32+j*115,217,3,3)
 }else if(id==='el-charquito'){
   wall('#f4ebd8');r('#a64d37',0,190,512,66)
   pane(15,57,264,128,iron,2);doors(293,50,146,205,bark)
   r('#eddabc',30,65,234,91);write('Charquito',151,105,217,42,coal,'Georgia','italic')
   caption('TASCA   EL CHARQUITO',29,coal,26);lamp(470,71)
   menu(189,128,66,78,'Tapas')
 }else if(id==='amsale'){
   wall('#343235');pane(79,75,84,172,white)
   for(let i=0;i<5;i++)r('#252326',86+i*16,80,7,163)
   doors(193,76,237,177,white);r('#d7d4ca90',198,157,221,29)
   beam(46,27,454,44,iron);bright('AMSALE',214,47,231,34,milk,'Arial','normal')
   write('PELUQUEROS',419,54,140,17,milk,'Arial','normal')
   for(let x of [175,459]){
     c.save();c.translate(x,165);c.rotate(-Math.PI/2)
     write(x===175?'CABALLEROS':'SEÑORAS',0,0,160,20,white,'Arial','normal');c.restore()
   }
   for(let j=0;j<6;j++)r(j%2?white:j%4?red:blue,481,7+j*7,19,7)
 }else if(id==='marhhe'){
   wall('#a65440');pane(5,68,167,188,coal,5);write('2',86,53,22,18,milk)
   pane(194,59,314,158,coal,2);beam(190,8,322,51,'#30304f')
   bright('marhhe',364,24,176,23,white,'Arial','italic')
   write('Móvil    Fibra    Energía',350,47,275,14,gold)
   r('#e9b92f',195,202,313,22);write('AHORRA',352,212,141,16,coal)
   ad(204,88,107,gold,'TU MÓVIL');r(milk,204,229,123,24);write('Lobster',269,241,114,15,red)
 }else if(id==='mamma-side'){
   wall('#211e21');pane(13,54,486,197,inox,5);r(berry,15,171,478,8)
   for(let x of [65,155,245,335,426])lamp(x,80)
 }else if(id==='bazar-side'){
   wall('#c7ad98');pane(10,55,490,190,iron,3);stock(20,80,471,156,linen)
   beam(0,3,512,49,'#942c34');caption('REGALOS    ·    HOGAR',27,milk,24)
 }else if(id==='sabadell-side'){
   wall('#e6ded5');pane(2,53,279,190,slate,3);r('#b9dae3ca',7,103,269,79)
   beam(0,0,296,44,'#257dba')
   pane(324,24,174,232,bark,4);r(inox,328,163,165,5);r(iron,315,2,10,254)
 }else if(id==='charquito-side'){
   wall('#fff3e1');r('#a64d37',0,190,512,66);pane(33,59,440,187,bark,5)
   blind(39,66,427,88,milk,16);r(inox,37,149,431,5)
   caption('T A S C A',31,coal,25)
 }
}

// Paint and relief are drawn separately so that the shadows, lamp brackets,
// glass and cornices survive the change to the cheaper street mesh.
const fittings={
 'hostal-beni':[milk,59,[92,249,262,418], [209,288]],
 'yoga-beyond':[milk,13,[16,295,307,491],[393]],
 'gina-peluqueria':[rose,49,[12,219,225,368,388,499],[287]],
 'madre-superiora':['#9c978a',56,[19,113,209,302,489],[385]],
 guringure:[bark,63,[64,431]],
 beninatura:[sea,72,[16,227,233,497],[352]],
 'pata-de-elefante':[inox,60,[9,289,342,501],[411]],
 carmona:[red,46,[5,155,304,378,505],[444]],
 'larbequina-alimentacio':[moss,62,[18,244,253,497],[366]],
 'la-boutique':[milk,66,[16,274,286,496],[388]],
 'benicassim-consultors':[slate,66,[39,477],[248]],
 'merca-euro-sant-tomas':[plum,51,[5,143,337,506]],
 'banco-sabadell':[blue,45,[13,211,222,500],[364]],
 'sabadell-side':[milk,50,[5,278,320,499]],
 bbva:[blue,48,[19,229,363,496],[298]],
 'banco-santander':[red,45,[10,144,157,313,499],[239]],
 telamarinera:[milk,51,[11,289,300,499],[394]],
 'jose-maria-sant-tomas-103':[red,52,[14,282,296,492],[388]],
 'fotoestudi-marti':[sand,58,[19,358,368,494],[426]],
 'los-jijonencos-sant-tomas-88':[milk,53,[9,143,273,404,492]],
 marvic:[green,49,[35,472]],
 'futur-cas':[inox,49,[23,482]],
 femavi:[sand,77,[19,317,490],[399]],
 'sweet-tasty':[white,52,[13,78,206,468,499],[137]],
 'oro-benicasim':[brass,48,[21,489]],
 orange:[coal,51,[8,284,295,498],[379]],
 'fundacion-pintor-joan-simo':[red,62,[17,302,496],[403]],
 mogano:[coal,51,[12,251,264,501],[373]],
 'druni-sant-tomas':[berry,57,[92,335,500],[410]],
 caixabank:[milk,53,[20,165,196,322,357,477],[81]],
 'mamma-luisa':[coal,59,[36,111,174,207,301,362,478],[245]],
 'mamma-side':[coal,50,[13,111,207,304,402,497]],
 'el-sol-sant-tomas-60':[bark,49,[11,226,240,345,363,486]],
 'ta-casa':['#736c64',67,[33,477]],
 cajamar:[sea,43,[11,115,126,229,254,354,380,491],[171]],
 'decor-y-reformas':[white,60,[110,231,245,402],[312]],
 'clinica-aparici':[bark,60,[14,299,341,491],[393]],
 'la-reserva-benicassim':[plum,53,[16,157,177,331,346,496],[246]],
 opticaudio:[sea,51,[15,184,197,311,322,496],[248]],
 'mone-co':[milk,50,[14,283,303,497]],
 minis:[rose,54,[11,254,267,496],[372]],
 'lagarto-lagarto':[green,51,[13,271,282,495],[382]],
 'taj-mahal':[red,54,[7,249,260,497],[366]],
 'carniceria-26':[green,53,[9,307,323,500]],
 pons:[white,58,[15,237,247,495],[367]],
 'restaurante-asiatico':[milk,51,[22,158,188,481],[311]],
 isabel:[slate,44,[13,257,286,476],[371]],
 chalco:[sand,54,[21,274,282,496],[388]],
 'isabel-sant-tomas-19':[moss,56,[18,311,321,498],[406]],
 'ferreteria-isabel':[milk,61,[50,207,216,490],[123]],
 coral:[sand,58,[12,121,153,491]],
 'aedas-homes':[coal,43,[11,93,170,255,353,422,481],[392]],
 'santa-lucia':[blue,51,[23,165,233,324,374,461]],
 'seguros-side':[blue,51,[23,164,176,312,337,499],[244]],
 'melchor-zapata':['#7f442b',58,[18,137,284,490],[382]],
 'el-charquito':[brick,51,[14,281,294,436],[358]],
 'charquito-side':[milk,49,[29,474]],
 'bazar-side':[plum,51,[11,172,341,499]],
 amsale:[coal,69,[79,165,189,429],[302]],
 marhhe:[blue,56,[8,168,195,505]]
}
export function tomasTrim(store,b,depth){
 const id=store.panel||store.id
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 const [tint,y,xs,handles=[]]=fittings[id]
 const frame=['carmona','fotoestudi-marti','marhhe','amsale','sweet-tasty','druni-sant-tomas','jose-maria-sant-tomas-103','los-jijonencos-sant-tomas-88'].includes(id)?white:
   ['banco-santander','decor-y-reformas','opticaudio','orange','caixabank','cajamar'].includes(id)?iron:tint
 header(tint,y)
 posts(frame,xs,y+1,254,id==='cajamar'?3:5)
 for(let x of handles)knob(x)
 if(id==='aedas-homes')header(iron,230,184,333,.118)
 else if(id==='santa-lucia'||id==='seguros-side')header('#a79683',199,159,316,.133)
 else if(id==='hostal-beni'){
   shade(milk,1,.75,256,499,milk,.115);b(blue,46,87,.182,44,6,.24)
 }else if(id==='gina-peluqueria'){
   shade(rose,2,1.08,193,371,rose,.15)
   for(let x of [51,317])b(milk,x,237,.107,81,6,.169)
 }else if(id==='madre-superiora'){
   for(let y of [2,10,42])header('#adac9b',y,256,504,.027)
   light([43,181,325,461],2)
 }else if(id==='guringure'){
   for(let j=1;j<11;j++)header('#834349',67+j*16,249,355,.031)
 }else if(id==='beninatura')shade(white,8,.95,252,486,white,.16)
 else if(id==='pata-de-elefante'){
   header(inox,40,256,507,.14);header(white,241,147,274,.24)
   light([36,237,466],2)
 }else if(id==='carmona'){
   light([26,177,332,477]);header(milk,228,190,374,.158)
 }else if(id==='merca-euro-sant-tomas'||id==='bazar-side')shade('#85313d',3,1.18,256,501,'#992d34')
 else if(id==='banco-sabadell'||id==='bbva'||id==='cajamar'||id==='banco-santander'){
   let [x,w]=id==='banco-sabadell'?[105,162]:id==='bbva'?[431,108]:id==='cajamar'?[40,71]:[79,136]
   b(iron,x,171,.165,w*.59,5,.207)
   header(tint,88,x,w,.31)
   light([63,245,462],3)
 }else if(id==='telamarinera')header('#e2c6a9',241,152,282,.235)
 else if(id==='jose-maria-sant-tomas-103')shade('#a22f2e',1,1.17,256,495,red,.13)
 else if(id==='fotoestudi-marti')header(iron,222,185,334,.23)
 else if(id==='los-jijonencos-sant-tomas-88'){
   header(white,205,204,389,.255);shade(milk,6,1.37,203,395,white,.1)
 }else if(id==='femavi')shade('#e8d8c0',9,1.31,255,488,'#d7c6a3',.29)
 else if(id==='sweet-tasty'){
   header(white,146,347,247,.309);shade(white,3,1.14,244,472,rose)
 }else if(id==='fundacion-pintor-joan-simo')light([89,419],7)
 else if(id==='mogano')shade(milk,4,1.09,255,492,coal,.19)
 else if(id==='druni-sant-tomas'){
   light([141,265,448]);header(berry,225,216,228,.138)
 }else if(id==='el-sol-sant-tomas-60')header('#eedfc2',237,118,215,.27)
 else if(id==='ta-casa')light([51,182,323,454],4,'#e5e1d8')
 else if(id==='decor-y-reformas')light([32,177,330,466],6)
 else if(id==='clinica-aparici'){
   for(let x=352;x<490;x+=23)b(iron,x,149,.119,3,194,.068)
 }else if(id==='la-reserva-benicassim')light([56,239,449])
 else if(id==='opticaudio')header(coal,222,254,502,.115)
 else if(id==='mone-co'||id==='minis')shade(id==='minis'?'#f8e5eb':milk,5,1.15,256,498,id==='minis'?rose:moss)
 else if(id==='restaurante-asiatico')header(red,57,334,315,.12)
 else if(id==='isabel')header(slate,211,133,244,.237)
 else if(id==='chalco'||id==='coral')shade('#e7dec9',3,1.16,id==='chalco'?256:316,id==='chalco'?508:376)
 else if(id==='melchor-zapata'){
   posts('#7e3c2b',[4,128,255,508],7,250,3)
   posts(iron,[318,344,374,406,433,464],68,253,2)
 }else if(id==='amsale'){
   for(let i=0;i<6;i++)b(i%2?white:i%4?red:blue,490,11+i*7,.24,16,7,.131)
 }else if(id==='marhhe')header(gold,220,350,312,.145)
 else light([66,436],4)
}
