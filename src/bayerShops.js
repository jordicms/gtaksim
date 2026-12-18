import {frontage,paintFront,trimFront} from './dolorsShops.js'
import {displayTools,displayTrim} from './shopDraw.js'
const white='#fffdf2',milk='#efe8d8',sand='#d6b48c',brick='#ac6141',brass='#a28254'
const bark='#624332',moss='#637144',green='#23795b',sage='#88a595',blue='#24477c',red='#bc3537'
const coal='#222329',iron='#4a4b4d',inox='#afafa9',gold='#ecb14c',berry='#b33466',coral='#dc815e'
const sea='#178494',slate='#3c576a',rose='#e89bb6',copper='#914b32',plum='#732c3f',sky='#438dbd'
const linen=[milk,brick,bark,blue,rose,green],food=[red,gold,green,coral,milk,berry,moss]

export function bayerElevation(id,tools){
 if(Object.hasOwn(frontage,id))return paintFront(id,tools)
 const {r,write,beam,wall,bright,pane,doors,lamp,stock,glass,oval,leaves,
   framed,line,frame,blind,menu,rack,table,listings,pastries,tile,diamond,sign}=displayTools(tools)
 const caption=(s,y,color=coal,h=12)=>write(s,256,y,466,h,color)
 const arch=(x,y,w,h,tint,inside)=>framed(x,y,w,h,Math.min(w*.28,42),tint,inside)
 const bars=(x,y,w,h,n=6,col=coal)=>{
   for(let j=1;j<=n;j++)r(col,x+w*j/(n+1)-1.4,y,2.8,h)
   for(let u of [.1,.79])r(col,x,y+h*u,w,3)
 }
 const card=(x,y,w,h,color,ink=iron)=>{
   beam(x,y,w,h,color)
   r(ink,x+4,y+6,w-8,4)
   for(let j=0;j<5;j++)r(ink,x+4,y+14+j*(h-17)/5,(w-8)*(.74+j%2*.25),1.2)
 }
 const pepper=(x,y,s=1)=>{
   for(let [dx,dy,size,color]of [[-8,-4,4,rose],[-2,7,6,berry],[6,-8,7,'#e5648c'],[9,7,2.6,rose]]){
     oval('#19041255',x+dx*s+2,y+dy*s+2,size*s)
     oval(color,x+dx*s,y+dy*s,size*s)
     oval('#fff1e0a1',x+(dx-size*.28)*s,y+(dy-size*.32)*s,size*s*.34)
   }
 }
 const sun=(x,y,a)=>{
   for(let j=0;j<24;j++){
     let t=j*Math.PI/12
     line(coal,x,y,x+Math.cos(t)*a,y+Math.sin(t)*a,1.9)
   }
   oval(coal,x,y,a*.255)
 }
 const woodDoor=(x,y,w,h,bg=bark)=>{
   beam(x,y,w,h,'#34271f')
   for(let j=0;j<8;j++){
     const v=x+4+j*(w-8)/8
     r(bg,v,y+5,(w-8)/8-1,h-10)
     r('#f3dda332',v+2,y+6,1.5,h-12)
   }
   r('#311e195e',x+w*.49,y+4,3,h-9);oval(brass,x+w*.44,y+h*.54,3.8)
 }
 const stone=()=>{
   wall('#b1936d')
   const shades=['#c8af87','#bea481','#d8b98a','#af916a','#e1c393']
   for(let j=0;j<11;j++)for(let k=0;k<15;k++){
     const x=k*39-(j%2?17:0),y=j*25+(k%3)*1.5
     r(shades[(j+3*k)%5],x,y,37,23)
     r('#eee5ce48',x+3,y+1,28,2)
     r('#72533236',x+20,y+17,10,3)
   }
 }
 if(id==='also-restaurant'){
   wall('#953638');tile(0,0,512,256,26,12,'#e8cdb090')
   r('#454040',0,241,512,15);r('#ece6dc',0,0,512,10)
   pane(39,70,105,107,coal);pane(160,70,104,107,coal)
   frame(iron,36,68,230,112);r(milk,34,177,236,4)
   doors(317,60,158,190,coal);menu(273,98,36,69,'ALSO')
   beam(290,10,205,45,'#e8e1cf');sun(315,32,18)
   bright('A L S O',407,28,125,27,coal,'Arial','normal')
   write('R E S T A U R A N T',406,46,123,9,coal);lamp(302,76)
 }else if(id==='velvet-coffee'){
   wall('#4e4b4d');tile(0,0,512,256,76,43,'#dacfc53f',false)
   r(white,0,0,512,55)
   beam(131,12,250,36,'#dad6c8');bright('V E L V E T',256,31,224,29,coal)
   for(let x of [141,369])for(let y of [16,44])oval(iron,x,y,2)
   pane(54,58,239,180,coal);pastries(79,142,188,77,5)
   write('Velvet',175,111,135,32,white,'Georgia','italic')
   r('#7ccbc7',30,60,23,176);pane(293,58,165,190,coal)
   r(coal,296,197,158,49);frame(brass,301,201,146,40)
   for(let [x,col]of [[90,green],[166,'#e6ceca'],[240,moss]]){
     r(coal,x-22,219,3,33);r(coal,x+19,219,3,33)
     r(col,x-24,212,48,7)
   }
   card(466,99,29,45,white)
 }else if(id==='pepe-vallejo'){
   wall('#f3f2ec')
   beam(12,5,488,49,'#b7b6b3');r(coal,12,5,101,49)
   write('S',66,25,60,32,white,'Georgia')
   line(white,36,15,67,48,3);line(white,67,48,95,13,3)
   bright('Seguros Vallejo',301,31,338,34,white)
   beam(25,58,462,42,'#d7d4ca');write('helvetia',224,80,224,31,iron)
   line(sea,349,86,387,86,10);line('#d34c37',375,66,388,90,10)
   for(let x of [59,450])write('SV',x,80,34,16,coal)
   pane(49,101,410,151,inox,5);r(inox,49,166,410,4)
   card(140,126,60,37,white);card(320,173,46,58,white)
   r(iron,47,242,413,12);r('#dddace',30,248,450,5)
 }else if(id==='la-pimienta-rosa'){
   stone()
   beam(2,0,508,52,'#565057');pepper(58,26,1.3);pepper(457,28,1.2)
   bright('la pimienta rosa',253,25,346,35,white)
   blind(14,60,94,189,'#e3dbcf',27)
   pane(152,64,138,186,bark,2);r('#2218199b',156,68,130,178)
   menu(115,89,32,55,'Arroz');lamp(309,82)
   pane(353,82,129,111,bark);bars(354,82,127,111,9)
   beam(346,190,143,6,bark);r('#865e38',150,247,143,9)
   card(307,139,34,42,white)
 }else if(id==='meson-estafeta'){
   wall('#e4d7ba');r('#d6c6a9',0,217,512,39)
   woodDoor(149,64,213,181,'#723919')
   for(let [a,b]of [[42,119],[389,473]]){
     pane(a,83,b-a,111,bark);bars(a,83,b-a,111,6)
     beam(a-4,193,b-a+8,6,bark)
   }
   for(let x of [4,138,364,500])for(let y=33;y<233;y+=38){
     r('#725037',x-3,y,10,5);oval('#563727',x+6,y+2,4,3)
   }
   bright('MESÓN  ESTAFETA',256,28,341,29,'#442d21','Georgia')
   write('A R R O C E R Í A',256,50,194,12,coal)
   lamp(71,57);lamp(436,57);r('#674538',138,245,236,11)
 }else if(id==='rebost-dels-roures'){
   wall('#e6c489');r('#b07a39',0,206,512,50)
   r('#eadfc5',22,63,198,193);woodDoor(31,68,180,185,'#5d4434')
   pane(280,87,180,106,bark);bars(280,87,180,106,10)
   beam(272,191,197,7,white);menu(221,114,49,72,'Rebost')
   beam(43,10,421,47,'#41362a')
   bright('Rebost de Roures',257,33,395,36,white,'Georgia')
   lamp(475,75)
 }else if(id==='ruben-abargues'){
   wall('#705549');tile(0,0,512,256,95,49,'#c7bcb15c',false)
   r(white,0,0,512,19)
   pane(30,25,52,224,coal);write('77',113,73,28,15,white)
   doors(146,24,124,224,coal);pane(371,24,114,215,coal)
   r('#c2b9a734',376,163,104,71)
   beam(276,44,86,145,coal)
   write('PELUQUERÍA',319,62,75,15,white);write('RUBÉN',319,92,72,23,white)
   write('ABARGUES',319,113,77,22,white)
   for(let j=0;j<5;j++)r(milk,286,136+j*9,55+j%2*9,1.6)
   r('#715543',141,243,349,12)
 }else if(id==='ciento-2'){
   wall('#c9b698');tile(0,0,512,256,95,51,'#66543e58',false)
   r('#a69072',0,209,512,47)
   pane(56,73,152,125,bark);r('#e4dfc8c0',61,83,142,107)
   beam(49,196,168,7,'#a49478')
   write('CieNto 2',274,84,125,23,'#603728','Georgia')
   write('T A B E R N A',274,106,108,11,coal)
   doors(342,48,127,204,bark)
   for(let y of [100,169,223])r(bark,342,y,127,7)
   r('#845031',343,218,122,32);lamp(492,58);menu(234,146,78,59)
   for(let x of [115,200,371])leaves(x,15)
 }else if(id==='el-patio-de-la-masia'){
   wall('#e6c6ab');r('#ad977f',0,193,512,63)
   for(let y=21;y<190;y+=39)r(milk,0,y,512,2)
   for(let [x,w,h]of [[27,85,191],[178,145,203],[371,108,144]]){
     const y=h===144?49:255-h
     arch(x,y,w,h,white,()=>{pane(x+5,y+5,w-10,h-8,bark,2);bars(x+4,y+6,w-8,h-12,w>120?8:6)})
   }
   card(123,112,43,70,bark,white)
   beam(19,5,131,58,coal);r(white,22,8,125,52)
   write('EL PATIO',84,26,118,22,coal,'Georgia');write('de la Masía',84,46,116,16,coal)
   lamp(340,70);write('59',337,125,19,14,coal)
   for(let x of [122,203,272,411])r(white,x,0,16,14)
 }else if(id==='pimienta-side'){
   wall('#737075');r('#343039',0,245,512,11)
   arch(49,49,116,210,iron,()=>doors(53,53,105,203,coal))
   arch(370,64,101,171,coal,()=>{pane(373,69,94,163,bark);bars(372,65,99,166,6)})
   for(let j=0;j<5;j++){
     let t=j*Math.PI*.4
     oval('#282328',256+Math.cos(t)*48,135+Math.sin(t)*41,62,41)
   }
   write('Atrás',246,90,178,48,white,'Georgia','italic')
   write('de la',250,122,73,15,white)
   bright('pimienta',257,152,181,31,white);bright('rosa',272,178,109,29,white)
   for(let [x,y,t]of [[49,28,1],[148,19,1],[208,38,1.43],[329,25,1.49],[354,53,.81],[470,44,1],[478,195,1.53],[489,231,.84],[203,214,1.2]])pepper(x,y,t)
   r('#605f5d',326,202,36,26);lamp(23,105)
 }else if(id==='juanjo-bellido'){
   wall('#bfb7a8');r('#82796e',0,236,512,20);r(milk,0,0,512,11)
   pane(47,77,423,174,'#cbc7ba',3);diamond(50,81,417,166,white,16)
   r('#fff9ec',250,77,8,176)
   beam(69,12,323,55,'#efeee7');write('JUANJO BELLIDO',228,30,310,24,'#376283')
   write('FONTANERÍA  ·  CALEFACCIÓN',229,52,301,13,iron)
   line(sky,412,27,412,54,6);line(sky,412,29,441,29,6);oval(sky,443,42,5,8)
   write('53',483,71,29,14,coal)
 }else if(id==='viatges-taina'){
   wall('#7d6a5e');r(white,0,0,512,74)
   beam(75,14,350,63,'#c0362d')
   oval(milk,110,46,26);oval('#b2322a',110,46,23)
   line(white,96,60,122,33,4);line(white,105,41,121,43,3)
   write('VIATGES TAINA',274,38,273,30,white)
   write('GRUPO CLICK VIAJA',245,60,212,15,white)
   pane(114,77,232,174,'#a9987d',2);r('#7c694bab',118,81,224,166)
   card(153,144,61,32,'#f1cc59');listings(241,107,88,103,2,2)
   r('#c56640',453,113,22,35);r(milk,2,242,504,4)
 }else if(id==='dulcemelo'){
   wall('#cf548b');r('#a63766',0,0,512,22)
   pane(51,60,357,190,white,3)
   stock(68,101,110,142,food);stock(310,93,82,149,food)
   r('#23152e68',181,67,110,179);r(milk,188,234,103,11)
   beam(23,6,348,49,milk)
   for(let x of [33,345]){oval('#e48ba9',x+6,30,9,13);r('#d5979f',x+4,15,3,31)}
   bright('Dulcemelo',197,29,283,36,'#9b285b','Georgia','italic')
   write('49',461,49,38,18,white);r('#8f3155',414,232,51,24)
   oval(rose,439,232,25,4);leaves(23,241)
 }else if(id==='prensa-adela'){
   wall('#e1c89d');r('#9c8260',0,203,512,53)
   beam(4,29,504,38,'#b52f31')
   bright('Prensa Adela',229,47,322,27,white);write('¡HOLA!',459,47,84,19,white)
   pane(59,80,136,172,coal);stock(66,90,105,152,linen)
   pane(237,81,214,122,inox);listings(243,96,201,101,5,4,red);r('#d8eff52b',240,85,208,114)
   for(let x of [10,171,443]){
     beam(x,137,62,105,iron);listings(x+4,142,58,96,2,4,blue)
   }
   r('#e5dfcb',233,199,221,6);write('64',45,92,25,14,iron)
 }else if(id==='llanos'){
   wall('#eee7df')
   r('#3a3127',0,0,512,14);r('#ded3bc',0,235,512,21)
   pane(110,63,131,189,coal);doors(240,63,169,189,coal)
   stock(118,116,110,107,[bark,red,gold,copper]);r('#d6a3693d',116,70,119,164)
   frame(coal,106,60,306,193,6);card(40,100,51,69,coal,white)
   write('CARNICERÍA  ·  CHARCUTERÍA',256,22,317,12,iron)
   bright('LLANOS',255,44,255,28,coal,'Georgia');leaves(453,224);r('#ae8b68',429,216,49,40)
 }else if(id==='jose-maria'){
   wall('#302f30');tile(0,0,512,256,70,10,'#b9b8ae47',false)
   pane(23,80,149,168,bark,2);r('#692e2075',27,86,142,158)
   for(let j=0;j<9;j++)r(white,22,j*7,151,3)
   for(let x of [24,71,116,168])r(white,x,0,3,64)
   r(white,23,63,150,28);write('OBRADOR',72,77,87,20,red);write('Forn de',145,70,55,11,coal,'Georgia','italic')
   write('Sant Antoni',145,82,60,13,coal,'Georgia','italic')
   pane(194,47,138,197,iron);pastries(201,124,125,99,5)
   doors(334,47,82,204,iron);pane(420,47,78,197,iron,2)
   for(let x of [212,271,460])table(x,194,44,45)
   beam(192,2,307,42,'#eee8dc');bright('José María',345,22,196,32,red,'Georgia','italic')
   write('62',183,106,17,14,milk)
 }else if(id==='alameda-55'){
   wall('#eee0c8');r('#a28f7e',0,209,512,47)
   pane(32,59,157,126,bark,3);r('#e6c19a75',36,62,149,51)
   beam(26,186,169,6,'#ac8c68')
   doors(222,56,216,195,iron);r('#c0ab8e',221,104,219,5)
   menu(445,88,49,66,'Menú');table(49,151,117,33)
   beam(110,9,301,41,'#e5d7bb');bright('ALAMEDA 55',262,29,270,29,coal,'Georgia')
   lamp(49,36);lamp(456,36)
 }else if(id==='mare-nostrum'){
   wall('#c4b099');tile(0,0,512,256,115,53,'#75494647',false)
   beam(0,10,512,52,coal)
   bright('Mare Nostrum',250,30,392,30,'#ddc997','Georgia','italic')
   write('T A T T O O   S T U D I O',249,51,260,11,'#8dc6e4')
   for(let x of [38,472]){oval(milk,x,36,13,16);r(coal,x-6,32,12,4)}
   pane(39,70,152,182,coal);pane(269,63,205,186,coal)
   r('#a3b8bda8',43,78,144,167);r('#849da07f',274,109,195,131)
   write('35',232,89,47,22,iron);card(6,72,28,40,milk,red)
 }else if(id==='privato'){
   wall('#dddeda')
   beam(57,61,304,193,white);doors(77,66,270,184,white)
   rack(86,94,243,154,6);r('#ebe5d31c',87,78,243,161)
   beam(354,52,42,110,white)
   for(let i=0;i<7;i++)write('Privato'[i],375,63+i*14,28,17,iron,'Georgia','italic')
   write('Privato',203,35,263,37,coal,'Georgia','italic');r(white,409,58,87,198)
   for(let j=0;j<4;j++)r('#393839',430,86+j*35,44,21)
   write('33',389,44,28,17,bark)
   for(let x of [45,366]){leaves(x,232);r(inox,x-14,227,29,28)}
 }else if(id==='adrian-fernandez'){
   wall('#af8760');tile(0,0,512,256,45,13,'#fff5d880')
   beam(27,8,458,57,'#876d4e');bright('CARPINTERÍA',254,24,380,27,white)
   write('ALUMINIO  ·  PVC',256,52,362,26,white)
   sign('ADRIÁN FERNÁNDEZ',28,67,458,28,milk,bark)
   doors(38,97,436,157,white);blind(42,99,428,28,'#ccc5b7',4)
   card(308,169,118,69,white,iron);r('#e7eee537',46,132,425,114)
   write('52',19,109,22,12,coal)
 }else if(id==='bonita-mia'){
   wall('#92833e')
   r(white,55,61,404,193);pane(64,62,387,188,iron,4)
   rack(76,125,124,111,3)
   r('#efe3ba',344,111,24,31);oval('#e6caa7',356,105,14,18)
   r('#e5d8c1',319,124,74,47);r('#514955',326,168,61,68)
   r('#dae3df43',71,64,376,178)
   beam(273,0,182,56,'#846b5c');bright('bonita mía',365,28,165,23,white,'Georgia','italic')
   r(coal,106,0,5,45);r(coal,16,24,220,4);bars(19,0,215,41,11)
   write('44',27,86,33,16,milk)
 }else if(id==='denny-s-bar'){
   wall('#d7a734')
   r('#d4c8b8',0,80,512,176);beam(192,2,293,57,coal)
   bright("DENNY’S BAR",336,26,268,29,milk,'Georgia')
   write('FOOD & DRINKS',337,47,177,11,'#f4cb85')
   bars(62,0,94,54,6);r(coal,54,50,111,5)
   frame('#968877',35,131,111,124)
   doors(173,94,300,160,coal);r('#a0b7af7b',177,97,139,145)
   for(let j=0;j<9;j++)r(iron,178,130+j*11,141,2)
   for(let x of [74,487])lamp(x,106)
   beam(14,79,482,12,'#333136')
 }else if(id==='chandra'){
   wall('#255370');r('#465955',17,12,478,68)
   for(let x of [54,459]){
     for(let j=0;j<10;j++){let t=Math.PI*.2*j;oval('#8ca8a3',x+Math.cos(t)*18,46+Math.sin(t)*18,6,6)}
     oval(milk,x,46,6)
   }
   bright('Chandra',256,46,325,41,milk,'Georgia','italic')
   pane(41,84,420,168,coal,2);rack(62,130,367,110,7)
   r('#b68d63',235,79,45,177);tile(235,78,45,178,41,11,'#e8c494')
   for(let x of [85,317,416]){line(brass,x,89,x,113);oval('#ffce65',x,118,13,18);oval('#ffe9a7',x,119,8,12)}
   for(let x of [48,391])diamond(x,88,64,160,'#c7c9c4a4',4)
 }else if(id==='el-campanar'){
   wall('#dec891');r('#222329',19,70,475,186)
   beam(11,10,488,62,'#87afcf')
   bright('el campanar',263,40,397,42,'#17202b')
   write('CERVECERÍA',398,62,123,12,coal)
   pane(88,80,259,171,coal);table(96,166,221,85,'#a27146')
   tile(98,173,212,69,33,14,'#73868d')
   r('#85502b',352,94,87,156);pane(368,102,67,143,coal)
   card(36,105,35,71,milk);lamp(474,94)
 }else if(id==='calzados-herjovi'){
   wall('#af9c83');tile(0,0,512,256,107,55,'#693e3047',false)
   pane(14,84,334,166,white);pane(366,71,122,184,white)
   for(let j=0;j<4;j++)for(let k=0;k<5;k++){
     const x=41+k*66,y=118+35*j
     beam(x-24,y+3,64,3,milk);oval(linen[(k+j)%6],x,y-4,21,6)
     r(iron,x-15,y-12,9,10);r('#e7c686',x-21,y,42,3)
   }
   beam(3,27,499,52,white);bright('HERJOVI',251,58,308,34,green,'Georgia')
   write('C A L Z A D O S',254,38,227,14,green);write('21',451,19,27,14,coal)
 }else if(id==='dos-puertas'){
   wall('#e5d7c3');r('#d6c6b5',0,106,512,58);r('#928e85',0,216,512,40)
   beam(0,82,512,5,'#aa8d73');woodDoor(42,61,132,194)
   beam(191,83,43,48,'#235b9a');write('P',212,104,34,37,white,'Georgia','normal');oval(white,214,124,2)
   pane(328,66,91,157,bark);blind(332,69,83,148,'#63402d',16)
   bars(324,61,99,169,7);r('#eeeeeb',316,224,116,7)
   write('PENSIÓN  DOS PUERTAS',228,32,370,23,bark,'Georgia')
   write('22',192,60,24,13,iron)
 }else if(id==='dual-estilistas'){
   wall('#d8b595');r('#c5a685',0,177,512,79);r(white,0,6,512,7)
   pane(42,69,210,183,coal);pane(252,69,109,185,iron)
   r('#66342f',89,217,129,20);frame(iron,93,106,102,72,5)
   r('#b1d5e22e',98,111,92,62)
   woodDoor(411,70,71,183,'#4e3530');write('16',443,49,26,16,coal)
   bright('dual',187,39,204,49,white,'Arial','normal');write('ESTILISTAS',314,52,85,11,iron)
   for(let t of [302,320]){oval(iron,t,28,7);oval(milk,t,28,4)}
   line(iron,305,34,330,43);line(iron,317,34,295,45)
   for(let x of [34,374]){leaves(x,214);r('#893027',x-16,223,32,32)}
 }else if(id==='el-mejillon'){
   wall('#eeeae1');r('#d6d1c4',0,225,512,31)
   r('#382a24',0,0,512,42)
   for(let i=0;i<20;i++)r('#5e4940',0,i*2,512,1)
   pane(39,77,105,177,bark);pane(315,79,79,174,bark)
   r('#402b2339',43,82,96,164);r('#5b33238f',321,84,66,156)
   r(coal,152,138,69,7);r('#c8c0ab',158,155,28,12)
   for(let [x,y]of [[245,16],[205,73],[443,58]])lamp(x,y)
   beam(365,10,140,51,coal)
   bright('el mejillón',431,41,123,20,white,'Georgia')
   for(let j=0;j<7;j++)oval('#e48c49',422+j*4,24+Math.sin(j*.8)*5,3.8,4)
   sign('CARRER BAYER',10,46,99,23,white,blue)
   for(let x of [142,473]){leaves(x,202);r('#3e3b39',x-11,208,23,48)}
 }else if(id==='mejillon-side'){
   wall('#eeeae2');r('#40302b',0,0,512,45);r('#d0c3ae',0,237,512,19)
   for(let j=0;j<13;j++)r('#5d4435',0,3+j*3,512,1)
   pane(46,77,69,176,bark);r('#bb9d7990',51,81,59,164)
   pane(336,74,114,179,iron,2);r('#82604049',340,84,105,160)
   write('T A S C A',219,85,87,14,bark);bright('el mejillón',213,111,163,26,coal,'Georgia')
   for(let x of [61,208,389])lamp(x,43)
   for(let x of [123,278,445]){beam(x-26,153,52,5,bark);r(coal,x-22,158,3,84);r(coal,x+19,158,3,84)}
 }else if(id==='clementina'){
   wall('#f9efea')
   pane(19,63,152,188,white);doors(172,63,149,187,white);pane(321,63,169,188,white)
   rack(29,93,127,148,5);rack(332,96,145,145,6)
   r('#efe9ed39',24,68,461,175)
   beam(30,4,451,56,'#fffcf6');bright('Clementina',257,31,297,42,'#b0607b','Georgia','italic')
   for(let x of [52,450]){
     line(moss,x-12,9,x+19,51)
     for(let j=0;j<4;j++){
       oval(j%2?'#b3b991':rose,x-5+j*7,14+j*8,9,6)
       oval(white,x-5+j*7,12+j*8,4,3)
     }
   }
 }else if(id==='la-guindilla'){
   wall('#e8dece');tile(0,0,512,256,25,11,'#7f706164')
   r('#2c2627',0,232,512,24);tile(0,232,512,24,18,11,'#fff5dc5e',false)
   for(let x of [18,231,324,417]){
     pane(x,77,74,154,coal,3);r(iron,x,111,74,3);r(iron,x,185,74,3)
     table(x+12,165,44,55,'#ac825b');r('#e1c59b34',x+2,79,69,148)
     beam(x+30,52,15,12,iron);oval('#fff3c9',x+37,47,7,10)
   }
   doors(123,76,80,178,coal)
   beam(120,27,85,43,'#322727')
   bright('La Guindilla',163,43,78,22,milk,'Georgia')
   write('G A S T R O T A S C A',163,61,72,8,milk)
   r('#63696c',0,2,512,18)
   for(let x of [8,107,216,315,409,499]){line(coal,x,19,x,73);line(iron,x,43,x+9,20)}
   for(let j=0;j<49;j++)r(iron,j*11,18,1,11)
 }else if(id==='lola'){
   wall('#faf2dd');r('#d8cbba',0,217,512,39)
   for(let j=0;j<8;j++)for(let k=0;k<5;k++)oval('#c63933',21+j*67+(k%2?25:0),26+k*49,12,14)
   beam(100,14,308,46,white);bright('Tasca LOLA',251,35,281,34,red,'Georgia')
   pane(46,82,130,143,iron,2);table(53,174,116,43,bark)
   doors(204,70,130,183,bark);menu(362,98,88,113,'Tapas')
   lamp(179,75);lamp(339,72)
   for(let y of [212,231]){beam(370,y,69,18,red);write('TURIA',404,y+9,56,11,milk)}
 }else if(id==='la-pescaderia'){
   wall('#78b7b6')
   tile(0,0,512,256,38,19,'#ebffff69')
   pane(11,60,205,191,white);doors(215,60,120,190,white)
   pane(336,60,165,176,white)
   for(let i=0;i<32;i++)for(let j of [102,124,145]){
     line('#fffefa9e',15+i*6,j+Math.cos(i*.72)*5,21+i*6,j+Math.cos((i+1)*.72)*5,2)
   }
   table(41,166,135,80,'#dab174')
   r('#e1d8c1',339,155,159,74);tile(339,155,159,74,28,13,'#635b4c68')
   beam(334,150,166,6,brass)
   for(let x of [61,159,369,407,461]){r(bark,x,61,2,34);oval(blue,x,97,13,9);oval('#ffedb9',x,102,12,4)}
   beam(13,5,486,47,'#244761');bright('La Pescadería de Sergio',255,29,443,32,milk,'Georgia')
 }else if(id==='ernesto'){
   wall('#dbc79e');r('#574238',0,217,512,39);tile(0,0,512,256,53,24,'#89774b52',false)
   for(let x of [19,357]){
     pane(x,80,134,144,bark,3);table(x+9,177,114,37);blind(x+4,84,125,49,'#eadcbb',8)
     leaves(x+13,211)
   }
   doors(171,59,166,194,bark);r(bark,179,184,147,6)
   beam(72,6,370,45,'#46362a')
   bright('ERNESTO',194,28,198,29,milk,'Georgia');write('LA OFICINA',371,30,116,17,sand)
   for(let x of [44,159,352,477]){r(brass,x,48,2,21);oval('#fff0b4',x,71,7,9)}
   menu(294,115,31,49,'Menú')
 }else if(id==='la-favorita'){
   wall('#e8ddc0');tile(0,0,512,256,28,12,'#8f79584d')
   bright('La Favorita',118,93,197,35,coal,'Georgia','italic')
   write('T A S C A',120,124,123,14,iron)
   pane(232,58,98,195,iron);pane(341,65,161,114,inox)
   beam(336,166,169,88,'#b2844f');tile(337,169,164,85,33,23,'#735d4156')
   beam(334,164,173,9,white);lamp(208,50)
   for(let x=22;x<495;x+=49){leaves(x,17);oval(x%2?rose:berry,x+6,10,5)}
   menu(42,153,61,67,'Tapas')
 }else if(id==='pinturas-benicassim'){
   wall('#bfb7ad');r('#797873',0,226,512,30)
   blind(26,52,448,196,'#a8a39c',32)
   beam(26,12,448,40,'#dcd7cd')
   for(let j=0;j<4;j++)r([blue,sea,gold,copper][j],38+j*12,18,11,26)
   write('Pinturas Benicàssim',269,32,331,25,'#4e5864')
   r(iron,97,163,319,2);r(iron,239,235,14,9)
   write('10',492,63,23,16,coal)
 }else if(id==='solea-house'){
   wall('#fffefa')
   tile(0,51,512,205,27,7,'#baa79086',true)
   r('#d4cbb7',0,233,512,23);r('#222d33',0,3,512,46)
   doors(31,58,98,195,'#18303e')
   r(white,31,76,98,4)
   write('16',79,69,27,13,white)
   pane(309,79,118,78,white,3)
   r(white,310,105,117,4);r(white,310,131,117,4)
   beam(304,158,128,4,white)
   bright('Soléa House Hotel',256,28,305,28,white,'Georgia','italic')
   sign('H',162,84,29,33,blue,white,'Georgia')
   beam(221,173,59,59,'#beb79c')
   for(const x of [231,266])r(coal,x,181,7,9)
   for(const x of [200,461]){
     lamp(x,103);leaves(x,131);oval(bark,x,135,13,6)
   }
 }else if(id==='taberna-la-nina'){
   wall('#cf913e');tile(0,0,512,256,22,22,'#73431f92',false)
   for(let i=0;i<24;i++)for(let j=0;j<12;j++){
     let x=11+i*22,y=11+j*22
     oval('#a95e29',x,y,5,8);oval('#eec485',x,y,6,3)
   }
   r('#664830',0,213,512,43)
   for(let [x,w]of [[9,168],[202,119],[345,152]]){
     pane(x,81,w,171,coal,2);r('#5e362357',x+4,86,w-8,161)
     if(x!==202){table(x+6,166,w-12,80);r('#d9aa62',x+6,166,w-12,6)}
   }
   oval(coal,254,45,129,42);oval('#e2aa5d',254,45,124,39);oval('#322626',254,45,118,36)
   write('T A B E R N A',257,24,107,11,milk,'Georgia')
   bright('La Niña',257,46,183,33,'#f3bf72','Georgia','italic')
   write('TAPAS Y BRASAS',256,68,124,10,milk)
   menu(127,114,42,61,'Tapas');lamp(188,82);lamp(332,82)
 }else if(id==='la-dispensa'){
   wall('#d3c3a9');beam(12,6,488,83,'#4b3225')
   for(let [x,y,t]of [[35,33,gold],[54,59,berry],[129,42,red],[169,66,sky],[411,22,red],[471,47,sea],[383,69,gold]]){
     line(moss,x+14,y+32,x,y)
     for(let i=0;i<8;i++){const a=i*Math.PI/4;oval(t,x+Math.cos(a)*11,y+Math.sin(a)*9,6,6)}
     oval('#ebc56c',x,y,4,4)
   }
   bright('La Dispensa',281,34,222,31,white,'Georgia','italic')
   write('V I N O   B A R',282,62,132,11,sand)
   pane(34,103,166,146,coal);doors(202,103,137,150,bark);pane(341,103,127,146,coal)
   stock(46,114,138,119,[plum,bark,moss]);table(351,168,106,65)
   for(let x=28;x<500;x+=35)oval('#fff2b7',x,92,4)
   menu(4,117,28,47,'Vinos')
 }else if(id==='che-fame-da-lupi'){
   wall('#474f5b');r('#e4cea3',0,194,512,62);tile(0,197,512,59,18,61,'#78513071',false)
   beam(16,6,476,57,'#2d3235');bright('CHE FAME DA LUPI!',229,30,394,29,milk)
   write('P I Z Z E R I A',228,53,162,12,'#ffc177')
   oval(milk,453,32,22);oval('#2f3744',453,32,19);write('MP',453,32,33,16,milk)
   pane(18,73,170,181,coal,2);pane(211,74,278,120,'#353430',2)
   beam(204,187,292,11,'#cc9c60')
   for(let x of [257,350,448]){line(brass,x,74,x,112);oval(coal,x,119,19,12);oval('#ffe9ad',x,124,17,5)}
   menu(398,132,71,48,'Pizza');card(32,117,49,71,milk)
 }else if(id==='mala-pecora'){
   wall('#65605c');tile(0,0,512,256,62,48,'#29282d5a',false)
   r('#424142',0,219,512,37)
   beam(23,9,465,52,'#2b2829');write('GASTRONOMIA ITALIANA',308,46,307,13,sand)
   bright('Mala Pécora',295,26,308,31,white,'Georgia','italic')
   oval(white,84,34,24);oval(coal,84,34,20);write('MP',84,34,34,14,white)
   doors(31,71,129,183,bark);pane(179,75,300,142,iron,3)
   r('#e2c47a',185,183,288,31);pastries(193,129,271,65,6);stock(216,83,225,42,food)
   r('#e9d8b526',185,80,288,130);r('#725130',171,212,316,7)
 }else if(id==='susana'){
   wall('#eee9dc');r('#87a1af',0,205,512,51)
   beam(63,80,206,117,'#8596a7');pane(70,87,192,103,white)
   bars(69,87,193,103,13,milk)
   r('#cccbbe',73,41,94,15);for(let i=0;i<4;i++)r('#938879',74,42+i*3,92,1)
   woodDoor(342,77,104,178,'#3b2b21');bars(342,77,104,178,7)
   write('29',401,59,19,12,coal)
   sign('Susana',278,108,54,24,milk,'#486073','Georgia','italic')
   write('ARREGLOS',305,143,54,9,iron)
 }else if(id==='homo-panis'){
   wall(white);tile(0,0,512,256,118,36,'#aa948431',false)
   r('#922f36',0,0,512,9);r('#953739',0,0,9,256);r('#953739',503,0,9,256)
   pane(40,54,199,198,'#95693c',2);doors(291,54,174,197,'#986d46')
   pastries(49,138,170,95,5);r('#b7c8ba42',49,62,181,167)
   write('HOMO PANIS',141,104,162,17,white,'Georgia')
   r('#d6d7ce85',298,138,161,106)
   for(let j=0;j<13;j++)line(white,378,218,302+12*j,166+Math.sin(j*.47)*29,2.4)
   bright('HOMO PANIS',255,27,341,32,coal,'Georgia')
   card(247,131,37,44,white);lamp(29,43);lamp(474,43)
 }else if(id==='lerele-tasca'){
   // The sign is newer than the two surveyed views. The white render
   // and high barred window continue into the courtyard on Quatre Camins.
   wall('#f8f6f1')
   beam(61,16,363,36,'#302925');frame('#cca867',66,20,353,28,2)
   bright('L E R E L E',208,34,217,23,white,'Georgia')
   write('TASCA',361,34,78,13,gold)
   woodDoor(43,65,161,190,'#613c2c');bars(43,65,161,182,7,iron)
   pane(301,86,157,120,iron,2);bars(301,86,157,120,8,white)
   beam(296,205,167,6,'#dad8cd')
   menu(218,128,63,69,'Tasca')
   for(let x of [24,478])lamp(x,63)
 }else if(id==='monxo-s-burger'){
   wall('#323236')
   for(let k=0;k<8;k++)for(let j=0;j<6+Math.floor(k*.6);j++){
     const x=j*49,y=k*32
     r(['#997045','#bd925f','#b98350','#b79364'][(j*3+k)%4],x,y,48,31)
     r('#f6e5bb3e',x+1,y+1,47,2)
   }
   pane(42,41,211,214,'#211d21',2)
   r('#16131aba',45,43,205,209)
   frame(coal,41,39,212,214,5)
   for(let [x,y,size]of [[148,132,57],[374,79,49]]){
     for(let j=0;j<48;j++){
       const t=j*Math.PI/24
       if(Math.abs(Math.sin(t))<.42)continue
       line(milk,x+Math.cos(t)*size,y+Math.sin(t)*size,x+Math.cos(t+.139)*size,y+Math.sin(t+.139)*size,2.5)
     }
     bright('Monxo’s',x,y,2.57*size,.52*size,white,'Georgia','italic')
   }
   lamp(296,32);menu(324,168,77,76,'Burger')
 }else if(id==='beni-sport'){
   wall('#41434b');woodDoor(19,98,61,156,'#45474b')
   r('#95b337',122,12,298,244)
   bright('Beni',204,44,130,43,white,'Arial','normal');bright('Sport',324,44,125,42,coal,'Georgia')
   doors(155,76,191,179,white);r('#504d414f',159,79,182,170)
   for(let [i,s]of [...'DEPORTE'].entries())write(s,390,95+i*19,20,16,white)
   r(white,159,113,184,6)
   write('Beni Sport',254,153,132,20,'#b0d242')
   card(429,96,61,78,white);write('124',100,96,32,16,milk)
 }else if(id==='adara'){
   wall('#6f6460');tile(0,0,512,256,103,28,'#aba19a69',false)
   pane(20,83,111,172,inox);r('#3d312ca6',29,86,96,159);write('140',71,70,40,16,milk)
   card(140,126,56,70,milk)
   beam(195,28,288,48,'#ede7d7');bright('Adara',340,47,212,29,bark,'Georgia','italic')
   write('P E L U Q U E R Í A',344,67,189,12,iron)
   pane(206,78,193,170,white);pane(400,78,86,171,iron)
   for(let x of [223,299]){frame(iron,x,96,65,77);r('#c4ccd590',x+3,99,59,72);r(coal,x+9,172,46,40);r(inox,x+28,211,6,27)}
   r('#e4e6d82c',209,81,184,161)
 }else if(id==='natura'){
   wall('#b29580');r('#8f715d',0,216,512,40)
   beam(39,12,408,52,white);bright('Paola Sánchez',240,31,302,29,'#474345','Georgia','italic')
   write('B E A U T Y   L A B',239,52,214,12,'#ab925b')
   pane(44,69,123,185,white);r('#312c2e69',47,77,115,171)
   pane(168,68,266,180,white)
   for(let i=0;i<5;i++)r('#ebede890',172,117+23*i,258,14)
   card(448,103,59,92,white);write('142',472,79,31,14,iron)
   blind(16,69,23,186,white,13)
 }else if(id==='pipes-i-carasses'){
   wall('#eee1c5');r('#a9866c',0,208,512,48)
   r('#604231',0,207,512,6)
   beam(20,8,472,56,'#63342b')
   write('M E S Ó N',256,22,167,13,sand)
   bright('Pipes i Carasses',257,44,432,31,white,'Georgia')
   doors(37,71,146,182,bark);pane(202,77,280,132,bark,3)
   for(let x of [214,343]){
     table(x,168,113,35,'#b56387');r('#e792b8',x+3,171,106,17)
     for(let j=0;j<2;j++){oval(milk,x+25+j*54,163,11,5);oval(iron,x+25+j*54,163,5,3)}
   }
   card(9,113,25,48,milk);menu(410,92,55,69,'Menú')
   lamp(195,83);write('73',492,72,21,13,iron)
 }
}

// Independent fittings keep each frame, light and retractable canopy in relief.
const fittings={
 'also-restaurant':[coal,58,[40,142,163,262,318,395,472],[385,407]],
 'velvet-coffee':[coal,56,[53,291,457],[318]],
 'pepe-vallejo':[inox,100,[50,131,212,294,376,457],[271]],
 'la-pimienta-rosa':[bark,54,[15,107,151,291,352,482],[212,232]],
 'meson-estafeta':[bark,62,[42,118,149,362,391,475],[248,263]],
 'rebost-dels-roures':[bark,64,[31,209,279,462],[115,128]],
 'ruben-abargues':[coal,23,[31,82,147,269,371,485],[199,216]],
 'ciento-2':[brass,48,[53,211,344,469],[398,411],bark],
 'el-patio-de-la-masia':[milk,5,[28,111,179,321,371,479],[242,257],white],
 'pimienta-side':[iron,9,[48,165,371,471],[99,114],coal],
 'juanjo-bellido':[milk,75,[47,250,469],[239,266]],
 'viatges-taina':[milk,75,[113,229,345],[215,239],brass],
 'dulcemelo':[white,58,[50,174,303,409],[199]],
 'prensa-adela':[red,67,[59,193,237,450],[184],iron],
 'llanos':[coal,61,[107,240,325,409],[314,335]],
 'jose-maria':[coal,45,[22,172,195,333,416,496],[368,382]],
 'alameda-55':[brass,54,[32,188,221,331,440],[315,345],iron],
 'mare-nostrum':[coal,61,[38,190,268,473],[179]],
 'privato':[white,58,[65,211,353,406,497],[195,227]],
 'adrian-fernandez':[white,94,[40,256,472],[235,277]],
 'bonita-mia':[white,59,[64,161,256,450],[151,173],iron],
 'denny-s-bar':[iron,85,[172,323,472],[304,341],coal],
 'chandra':[slate,81,[39,235,280,465],[184],coal],
 'el-campanar':[coal,74,[20,84,346,441,493],[389]],
 'calzados-herjovi':[milk,78,[15,345,365,487],[389],white],
 'dos-puertas':[sand,60,[42,174,327,420],[108],bark],
 'dual-estilistas':[milk,66,[41,253,360,411,482],[275],iron],
 'el-mejillon':[bark,42,[40,142,315,395],[119,374],iron],
 'mejillon-side':[bark,47,[45,113,333,449],[88,397]],
 'clementina':[white,61,[19,169,247,321,489],[227,265]],
 'la-guindilla':[iron,19,[18,92,122,203,231,304,324,398,417,491],[156,169],coal],
 'lola':[milk,65,[44,175,205,335],[259,278],bark],
 'la-pescaderia':[white,54,[11,213,336,499],[269,282]],
 'ernesto':[bark,55,[19,153,171,336,358,489],[244,265]],
 'la-favorita':[milk,49,[232,328,339,499],[307],iron],
 'pinturas-benicassim':[inox,52,[27,474]],
 'solea-house':[milk,52,[30,131],[103],white],
 'taberna-la-nina':[coal,81,[10,177,200,321,344,498],[252,273]],
 'la-dispensa':[bark,97,[36,199,271,339,466],[262,282],coal],
 'che-fame-da-lupi':[coal,66,[18,105,187,210,487],[94,118]],
 'mala-pecora':[coal,69,[32,160,179,478],[84,107],iron],
 'susana':[milk,10,[338,446],[],bark],
 'homo-panis':[bark,48,[39,138,238,291,378,465],[363,394],brass],
 'lerele-tasca':[milk,57,[41,204],[111,128],milk],
 'monxo-s-burger':[coal,8,[39,253]],
 'beni-sport':['#96b929',69,[125,155,250,344,419],[237,263],white],
 'adara':[inox,76,[18,130,205,400,485],[417]],
 'natura':[white,66,[42,167,433],[144]],
 'pipes-i-carasses':[bark,68,[38,182,200,481],[99,120]]
}

export function bayerTrim(store,b,depth){
 const id=store.panel||store.id
 if(Object.hasOwn(frontage,id))return trimFront(id,b,depth)
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 const [tint,y,xs,handles=[],edge=tint]=fittings[id]
 header(tint,y)
 posts(edge,xs,y+1,254)
 for(const x of handles)knob(x)
 if(id==='also-restaurant'){
   light([80,237,325,457]);header(inox,181,154,238,.138)
 }else if(id==='velvet-coffee'){
   light([159,350],3);header(brass,197,375,164,.072)
 }else if(id==='pepe-vallejo'){
   header(coal,54);header(iron,243,256,437,.18)
 }else if(id==='la-pimienta-rosa'){
   header('#ccb28a',193,416,141);light([66,227,451])
 }else if(id==='meson-estafeta'){
   header(iron,244,256,242,.21);for(let x of [81,431])header(bark,190,x,86,.15)
 }else if(id==='rebost-dels-roures'){
   header(milk,193,371,201);light([75,417])
 }else if(id==='ruben-abargues'){
   header(bark,242,322,366,.17);light([176,330,439],4)
 }else if(id==='ciento-2'){
   shade('#ded1ae',3,1.05,400,202,milk,.31);header(brass,197,125,178,.17)
 }else if(id==='el-patio-de-la-masia'){
   header(milk,193,423,124);light([66,344])
 }else if(id==='pimienta-side'){
   shade('#7c828c',53,.57,107,131,'#4c515d',.25)
   for(let i=0;i<9;i++)b('#938e91',51+i*14,52,.28,5,5,.47,0,.25)
 }else if(id==='juanjo-bellido'){
   header(inox,248);light([137,326],6)
 }else if(id==='viatges-taina'){
   header('#ae9177',253,231,247,.11)
 }else if(id==='dulcemelo'){
   header(rose,3);light([119,341])
 }else if(id==='prensa-adela'){
   header(milk,201,342,229,.182)
   for(let x of [39,202,471])for(let y of [158,184,210,238])header(inox,y,x,62,.104)
 }else if(id==='llanos'){
   light([58,241,453]);header('#bba38e',248,248,316,.147)
 }else if(id==='jose-maria'){
   header(milk,89,97,154);light([223,347,480],1)
 }else if(id==='alameda-55'){
   light([125,391],2);header('#b89a7a',187,111,172)
 }else if(id==='mare-nostrum'){
   light([37,478],2);header(iron,249,369,217,.079)
 }else if(id==='privato'){
   light([189]);header(milk,249,220,281,.11)
 }else if(id==='adrian-fernandez'){
   header(inox,127,254,436,.101)
 }else if(id==='bonita-mia'){
   light([148,380],49);header(inox,249,259,385,.08)
 }else if(id==='denny-s-bar'){
   shade('#484343',70,.65,254,479,coal,.14);light([66,457],73)
 }else if(id==='chandra'){
   header(iron,11,255,488,.24);light([80,426],1)
 }else if(id==='el-campanar'){
   light([45,462],6);header('#a27146',167,202,223,.184)
 }else if(id==='calzados-herjovi'){
   shade('#f7f3e7',9,1.19,253,497,milk,.31);header(white,248,176,345,.1)
 }else if(id==='dos-puertas'){
   for(let x of [331,352,375,398,417])b(coal,x,147,.105,3,155,.076)
   header(iron,229,372,116,.15)
 }else if(id==='dual-estilistas'){
   light([168,361],7);header(iron,251,197,330,.106)
 }else if(id==='el-mejillon'){
   light([65,238,440],38);header(bark,5,256,512,.396)
 }else if(id==='mejillon-side'){
   header(coal,3,256,510,.265);light([66,210,393],42)
 }else if(id==='clementina'){
   shade(milk,4,.5,254,475,'#edc3cb',.12);light([49,421],5)
 }else if(id==='la-guindilla'){
   shade('#747a7c',2,.71,256,510,'#4e5556',.08)
   for(let x of [55,268,361,454])b('#fff3c6',x,48,.121,11,12,.181)
 }else if(id==='lola'){
   light([124,367],5);header('#885f48',174,117,131,.124)
 }else if(id==='la-pescaderia'){
   shade('#78a7b3',3,.63,256,503,blue,.12);header(brass,152,418,167,.18)
 }else if(id==='ernesto'){
   shade('#ede2c6',0,.76,255,503,sand,.176);light([36,485],48)
 }else if(id==='la-favorita'){
   header(white,166,415,174,.22);light([68,172,433])
 }else if(id==='pinturas-benicassim'){
   header(iron,244,249,458,.125)
 }else if(id==='solea-house'){
   shade('#fffbef',56,1.732,291,403,white,.247)
   posts(white,[308,427],79,157)
   header(white,159,368,129,.204)
   light([200,461],92)
 }else if(id==='taberna-la-nina'){
   for(let x of [92,419])header(bark,167,x,156,.21)
   light([132,379])
 }else if(id==='la-dispensa'){
   shade('#584137',91,.64,254,470,milk,.14);light([66,234,411],84)
 }else if(id==='che-fame-da-lupi'){
   header('#be955e',190,352,293,.225);light([58,447],3)
 }else if(id==='mala-pecora'){
   header(brass,214,330,315,.162);light([89,277,443])
 }else if(id==='susana'){
   header('#8099ac',195,169,208,.155)
 }else if(id==='homo-panis'){
   header(milk,241,142,200,.137);light([41,477])
 }else if(id==='lerele-tasca'){
   header(milk,206,379,166,.139);light([24,478],5)
 }else if(id==='monxo-s-burger'){
   light([113,304,465]);header(coal,41,148,218,.135)
 }else if(id==='beni-sport'){
   header('#92b539',13,270,300,.245);light([171,367])
 }else if(id==='adara'){
   header(white,246,306,200,.1);light([231,455],14)
 }else if(id==='natura'){
   header(milk,249,247,417,.195);light([74,387])
 }else if(id==='pipes-i-carasses'){
   shade(milk,4,.83,254,496,'#81443d',.25);header(bark,212,340,297,.175)
 }
}
