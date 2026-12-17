import {chornetPanels,chornetTrim,chornetBalcony} from './chornetShops.js'
import {sequiotaPanels,sequiotaTrim,sequiotaBalcony} from './sequiotaShops.js'
import {segarraPanels,segarraTrim,segarraBalcony} from './segarraShops.js'
import {colonPanels,colonTrim,colonBalcony} from './colonShops.js'
import {albenizPanels,albenizTrim,albenizBalcony} from './albenizShops.js'
import {desertPanels,desertTrim,desertBalcony} from './desertShops.js'
import {tarregaPanels,tarregaTrim,tarregaBalcony} from './tarregaShops.js'
import {cubellsPanels,cubellsTrim,cubellsBalcony} from './cubellsShops.js'
import {oliveresPanels,oliveresTrim,oliveresBalcony} from './oliveresShops.js'
import {caminsPanels,caminsTrim,caminsBalcony} from './caminsShops.js'
import {sanguesaPanels,sanguesaTrim,sanguesaBalcony} from './sanguesaShops.js'
import {creusPanels,creusTrim,creusBalcony} from './creusShops.js'
import {trinquetPanels,trinquetTrim,trinquetBalcony} from './trinquetShops.js'
import {salinesPanels,salinesTrim} from './salinesShops.js'
import {campingsPanels,campingsTrim} from './campingsShops.js'
import {alberedaPanels,alberedaTrim,alberedaBalcony} from './alberedaShops.js'
import {santAntoniPanels,santAntoniTrim,santAntoniBalcony} from './santAntoniShops.js'
import {clotPanels,clotTrim,clotBalcony} from './clotShops.js'
import {aquaticPanels,aquaticTrim,aquaticBalcony} from './aquaticShops.js'
import {gualPanels,gualTrim,gualBalcony} from './gualShops.js'
import {bodolzPanels,bodolzTrim,bodolzBalcony} from './bodolzShops.js'
import {torresPanels,torresTrim,torresBalcony} from './torresShops.js'
import {navesPanels,navesTrim,navesBalcony} from './navesShops.js'
import {ocioPanels,ocioTrim,ocioBalcony} from './ocioShops.js'
import {kartPanels,kartTrim,kartBalcony} from './kartShops.js'
import {salaPanels,salaTrim,salaBalcony} from './salaShops.js'
import {parquePanels,parqueTrim,parqueBalcony} from './parqueShops.js'
import {montornesPanels,montornesTrim} from './montornesShops.js'
import {miradorPanels,miradorTrim,miradorBalcony} from './miradorShops.js'
import {illustracioPanels,illustracioTrim,illustracioBalcony} from './illustracioShops.js'
import {displayTools,displayTrim} from './shopDraw.js'

const white='#fbfaf3',cream='#ecdcc6',ochre='#d99a43',stone='#ada698',zinc='#8b9196',silver='#c5c6c1',
 iron='#343337',coal='#202225',oak='#875237',brick='#ac6445',clay='#ca8157',gold='#eac760',
 navy='#203149',wine='#79373a',red='#bb2c28',green='#32744a',olive='#5d7648',blue='#215789'
const pair=[-1,1]
export const centrePanels={
 ...chornetPanels,
 ...sequiotaPanels,
 ...segarraPanels,
 ...colonPanels,
 ...albenizPanels,
 ...desertPanels,
 ...tarregaPanels,
 ...cubellsPanels,
 ...oliveresPanels,
 ...caminsPanels,
 ...sanguesaPanels,
 ...creusPanels,
 ...trinquetPanels,
 ...salinesPanels,
 ...campingsPanels,
 ...alberedaPanels,
 ...santAntoniPanels,
 ...clotPanels,
 ...aquaticPanels,
 ...gualPanels,
 ...bodolzPanels,
 ...torresPanels,
 ...navesPanels,
 ...ocioPanels,
 ...kartPanels,
 ...salaPanels,
 ...parquePanels,
 ...montornesPanels,
 ...miradorPanels,
 ...illustracioPanels,
 'asesoria-garcia-julve':agency,dizmotors:motor,pescalamarsala:angler,'cebo-side':bait,
 'kilkenny-centro-de-ingles':english,'querol-blind':shutters,'querol-garage':shutters,
 'la-carta-daurada':cards,'el-gauchito':pies,
 'hotel-la-torre':guesthouse,'pura-vida':tavern,akrasia:stoneBar,
 framiser:plumber,'framiser-side':plumber,'aula-reggia':dance,'aula-side':dance,
 'farmacia-estatut':pharmacy,'itinerantur-estatut':hiking,'estatut-wall':wall45,'estatut-garage':garage45,
 'casa-del-gallo':cornerShop,apouquet:bar,'pizza-da-mirko':pizza,'villa-angelita':villa
}
export function centreElevation(id,tools){
 centrePanels[id](displayTools(tools),id)
}

function agency({wall,r,tile,doors,write,beam,pane,diamond}){
 wall('#ebddca');tile(0,0,512,256,58,27,'#b8a6896b',false)
 r(wine,0,0,512,9);r(white,0,11,512,4)
 beam(18,23,330,49,white)
 r(green,24,28,8,37);r(blue,34,28,6,37)
 write('ASESORÍA',188,36,258,14,green)
 write('GARCÍA JULVE',188,55,247,22,blue)
 doors(28,78,185,173,silver)
 pane(214,78,106,140,silver,1,true)
 r('#dedad0',214,219,106,32)
 pane(368,39,127,211,zinc)
 for(let i=0;i<8;i++)r('#94999b',378+i*15,49,3,192)
 diamond(374,49,113,193,'#dfdfcd88',4)
 r(zinc,368,201,127,49);write('18',353,101,21,14,iron)
}

function motor({wall,r,beam,bright,write,oval,glass,tile,blind,line,leaves}){
 wall('#bdb2a4');tile(0,0,512,256,42,18,'#61534768')
 r(coal,26,10,461,246);glass(56,73,398,166)
 beam(21,8,470,55,'#1b1b1d')
 bright('DIZ',157,34,107,39,white,'Arial','italic bold')
 bright('MOTORS',304,34,184,30,red,'Arial','italic bold')
 write('TALLER',261,54,132,9,silver)
 blind(51,67,410,28,zinc,5)
 r('#292d2f',51,95,410,18);r('#57544f',51,221,410,29)
 for(const x of [112,359]){
   r(iron,x,107,13,111);r('#cf9e3b',x+2,112,4,91)
   r(ochre,x-12,207,54,4)
 }
 for(const x of [152,293]){r('#c6d9cd',x,124,72,3);r('#eae8d7',x,126,72,2)}
 for(const x of [332,388]){
   r(red,x,176,49,60);oval(wine,x+24,233,24,4)
   for(const y of [187,212,228])r('#831d1b',x-1,y,51,3)
   r(white,x,191,49,17);oval('#e44534',x+24,175,25,5)
   r('#ffd6bf62',x+6,179,6,51)
 }
 for(let i=-2;i<=2;i++)line(olive,65,191,65+i*20,115+Math.abs(i)*16,5)
 leaves(68,207);leaves(61,242)
}

function angler({wall,r,blind,pane,write,bright,oval,line,beam}){
 wall(red)
 r(cream,0,52,512,17);r('#661d23',0,225,512,31)
 beam(8,8,493,42,'#9b1d20')
 bright('LA MAR SALÀ',269,27,321,30,white)
 oval(gold,58,29,25,7)
 for(const k of pair)line(cream,34,28,20,28+k*9,4)
 oval(iron,72,28,2)
 pane(25,77,290,173,silver,2)
 blind(25,76,290,70,'#a4aaa9',10)
 for(let j=0;j<7;j++){
   const x=46+j*36
   line(j%2?gold:white,x,231,x+11,149,2)
   oval(iron,x+3,210,6,6);r(red,x+11,153,4,8)
 }
 blind(339,76,147,172,silver)
 r('#e5b72d',364,121,96,39)
 write('PESCA',412,141,81,18,iron)
}

function bait({wall,r,pane,write,oval,frame,blind}){
 wall(red);r(cream,0,52,512,17);r('#641e21',0,225,512,31)
 blind(18,75,273,171,zinc)
 r(iron,315,68,175,184);r('#e1dfd3',319,72,167,174)
 pane(328,101,110,114,coal)
 for(let j=0;j<6;j++){
   const y=114+j*16
   for(let k=0;k<4;k++)r([gold,white,green,red][(j+k)%4],336+k*24,y-5,19,7)
   r(zinc,334,y+3,97,2)
 }
 frame(coal,448,114,28,45);oval(blue,462,135,6);r(iron,335,220,95,16)
 write('CEBO',400,88,124,21,red)
}

function english({wall,r,pane,doors,frame,tile,write,bright,diamond,beam}){
 wall('#dbb697')
 r('#cdb69d',0,0,183,256);tile(0,0,183,256,76,41,'#97816c62')
 r('#4d443e',183,187,329,69);diamond(184,187,328,69,'#e1d3bb90',8)
 doors(42,53,112,197,coal);r(iron,44,81,109,6)
 for(let x=48;x<152;x+=9){
   r(iron,x,91,3,127);r('#ad894f',x,92,1,7)
 }
 for(const x of [71,127])r(oak,x-19,219,38,12)
 write('33',98,67,27,15,cream)
 r('#83674f',192,60,269,126)
 pane(206,65,122,118,white)
 for(let j=0;j<8;j++){
   r(white,207,68+j*14,119,3)
   for(let k=0;k<4;k++)r(white,216+k*29+(j%2)*14,68+j*14,3,14)
 }
 r('#705c46',334,61,106,193)
 r(white,351,69,72,177)
 for(const x of [365,401])pane(x,93,13,61,white)
 r('#d4cfc5',352,114,4,116);r(zinc,388,150,3,26)
 beam(197,13,238,43,coal)
 r('#26764a',197,13,160,43)
 bright('KILKENNY INGLÉS',277,29,154,16,white)
 write('NATIVE TEACHERS',278,45,129,9,cream)
 r(white,461,44,37,62)
 for(let j=0;j<14;j++)r(stone,464,48+j*4,31,2)
}

function shutters({wall,r,blind,frame,tile},id){
 const left=id==='querol-blind'
 wall(left?'#e1ded1':'#f1e7d9')
 blind(left?36:20,55,436,198,left?'#a69882':'#414348',left?33:9)
 if(left){
   r(stone,473,96,32,151);tile(10,225,23,29,12,9,'#bda99764')
 }else frame(coal,176,84,108,165,5)
}

function cards({wall,r,sign,pane,diamond,tile,line,oval,write}){
 wall('#e6a18b');r('#a97667',0,219,512,37);tile(0,221,512,35,39,17,'#eed0a780')
 pane(27,65,142,146,white,2)
 pane(181,65,94,187,white)
 diamond(182,66,92,182,white,9)
 sign('LA CARTA DAURADA',23,20,254,36,iron,gold,'Georgia')
 for(let j=0;j<3;j++){
   let x=43+j*39
   r([ochre,blue,red][j],x,140-j*12,32,53)
   for(let k=0;k<4;k++)oval(white,x+9+k%2*13,155+Math.floor(k/2)*15-j*12,3,4)
 }
 pane(324,73,125,108,cream)
 for(let x=331;x<449;x+=11)r(iron,x,76,2,106)
 for(let y of [89,128,168])line(iron,325,y,450,y,2)
 r(ochre,457,100,47,63)
 write('41',299,89,27,16,iron)
}

function pies({wall,r,tile,blind,pane,doors,bright,beam,oval,line,write}){
 wall('#c9c1b6');r('#a69987',0,191,512,65)
 tile(0,192,512,64,28,15,'#efe7dc77')
 for(const x of [13,181,347]){
   pane(x,65,149,149,zinc,3)
   blind(x,64,149,x===347?158:29,'#979693',x===347?21:4)
 }
 doors(189,93,132,159,silver)
 r(oak,21,168,132,11)
 for(let j=0;j<5;j++)oval('#e8b062',34+26*j,162,10,6)
 beam(25,7,459,49,white)
 bright('El Gauchito',279,27,226,28,iron,'Georgia','italic bold')
 write('EMPANADAS',281,45,183,11,wine)
 oval('#efae4f',121,29,26,14);r(white,92,29,65,19)
 for(let j=-3;j<4;j++)line('#b96737',120+j*7,14+j*j,124+j*7,18+j*j,2.4)
 r(oak,91,28,60,2)
}

function guesthouse({wall,r,tile,doors,diamond,beam,pane,write,bright,blind}){
 wall('#d8d6ce');tile(0,0,512,256,33,24,'#a8a39896',false)
 r('#776957',0,209,512,47)
 pane(14,47,111,205,cream);diamond(17,55,104,197,'#dedfda',12)
 r('#483126',161,37,177,219)
 beam(171,43,157,48,oak)
 bright('La Torre',247,62,134,25,cream,'Georgia')
 write('HOSTAL',248,82,108,11,white)
 doors(194,95,113,152,'#ae7046')
 for(const v of [102,210])r(oak,195,v,110,4)
 for(const x of [180,309])r('#cc955f',x,94,12,151)
 r('#1960a4',338,78,33,58);write('Hs',355,103,30,26,white)
 r(white,340,122,28,2)
 pane(382,77,114,124,oak,4,true)
 blind(383,69,112,29,'#9b7955',5)
 r(iron,127,82,29,25);write('14',141,95,23,14,white)
}

function tavern({wall,r,beam,write,pane,doors,lamp,leaves,menu}){
 wall('#f6f0e2');r('#ad9b7a',0,222,512,34)
 for(let j=0;j<24;j++){
   const x=j*22
   r(j%3===0?brick:clay,x,2,21,22)
   r('#f0b179',x+2,3,7,18)
 }
 r(oak,0,22,512,6)
 doors(104,72,131,180,oak)
 pane(270,95,209,93,oak,3)
 r(cream,271,176,208,15)
 lamp(67,94);lamp(251,91)
 beam(87,37,274,31,wine)
 write('Pura Vida',223,52,224,24,white,'Georgia','italic')
 menu(20,142,58,66,'Tasca')
 for(const x of [276,374,466])leaves(x,184)
}

function stoneBar({wall,r,tile,pane,doors,blind,bright,menu,leaves}){
 wall('#b69e85')
 tile(0,0,512,256,52,22,'#674b387f')
 r('#eadfc7',0,196,512,14);r('#866953',0,212,512,44)
 tile(0,214,512,42,38,12,'#d7c6a698')
 doors(27,65,136,188,white)
 pane(189,66,300,134,'#5c4d43',3)
 blind(189,66,300,64,silver,10)
 r(white,7,13,498,40);r('#ad9c84',7,50,498,5)
 bright('AKRASIA',261,32,279,28,iron,'Georgia')
 r(stone,188,199,305,9);leaves(431,196)
 menu(288,133,85,58,'Tapes')
}

function plumber({wall,r,pane,sign,blind,write,tile,beam},id){
 wall('#dfc7a6')
 r(stone,0,217,512,39);tile(0,218,512,38,57,19,'#c7c4b793')
 if(id==='framiser-side'){
   r(iron,17,28,478,222);blind(32,38,445,206,silver,22)
   r(blue,356,95,85,36);write('37',398,113,72,20,white)
   return
 }
 r('#887363',41,27,434,229)
 r('#f7f4e8',68,35,371,216)
 pane(111,77,169,167,white,1,true)
 pane(287,77,111,167,white,1,true)
 sign('FRAMISER',65,31,379,37,white,blue)
 beam(34,103,94,37,blue);beam(360,144,71,41,white)
 for(const u of [152,302])r(blue,u,200,72,11)
 r(zinc,253,135,11,44)
}

function dance({wall,r,sign,pane,write,bright,oval,line},id){
 wall('#ebd8b8')
 r(navy,0,188,512,68)
 if(id==='aula-side'){
   pane(11,54,433,133,white,2)
   r('#e5dfde98',17,79,424,104)
   for(let j=0;j<10;j++)r('#f1e8e084',26+j*41,80,10,102)
   sign('DANZA',65,15,322,32,navy,white,'Georgia')
   return
 }
 r('#6e5f50',24,52,463,201)
 pane(58,62,220,186,white,1,true)
 pane(285,63,179,128,white)
 r(navy,282,191,191,57)
 r('#f2ece4',26,11,460,37)
 bright('Aula Réggia',249,28,375,29,navy,'Georgia','italic bold')
 sign('37',6,97,53,28,navy,white)
 r(zinc,241,141,7,44)
 oval('#f5d490',371,96,10,6)
 line(cream,367,104,352,128,5);line(cream,352,130,320,152,4)
 line(cream,356,127,425,136,4);line(cream,357,109,410,84,5)
 write('BALLET',374,173,149,14,cream)
}

function hiking({wall,r,pane,frame,write,bright,line,beam,blind}){
 wall('#f7f5eb');r('#93857a',0,217,512,39)
 beam(9,8,493,67,'#765139')
 for(let j=0;j<11;j++)r('#e6b36558',14,12+j*5.7,480,1.3)
 const colors=['#d47d37','#e8a73b','#d3c054','#81a260','#4b8260']
 for(let j=0;j<5;j++)for(const d of pair)line(colors[j],80+j*17,23+j%2*4,80+j*17+30*d,67,10)
 bright('ITINERANTUR',323,37,285,30,white)
 write('RUTAS · NATURALEZA',325,59,221,11,cream)
 pane(28,85,145,167,white)
 pane(178,85,240,153,white)
 for(const [x,w] of [[35,131],[184,227]]){
   for(let i=0;i<42;i++)r('#bd9564ce',x,91+i*3,w,2)
   r('#f5eede',x+13,135,35,39);frame('#c97844',x+15,138,31,24)
 }
 r(iron,54,148,5,32)
 for(const x of [330,367])r(white,x,159,27,47)
 blind(440,26,61,51,white,8)
 r('#dda85f',0,112,23,23);write('45',12,123,22,13,coal)
}

function wall45({wall,r}){
 wall('#ebdfc9')
 r('#a88361',0,87,512,4);r('#978f83',0,187,512,69)
 r('#ba8654',0,183,512,4)
}

function garage45({wall,r,frame,tile,blind}){
 wall(cream)
 r(oak,29,36,455,216)
 tile(37,44,436,198,12,198,'#361c18a6',false)
 frame(coal,26,36,463,214,10)
 blind(336,40,148,59,iron,9)
}

function pharmacy({wall,r,pane,doors,tile,bright,stock,beam,write}){
 wall('#d8c6ae');tile(0,0,512,256,40,28,'#93725763')
 r('#979282',0,216,512,40)
 const mint='#3e865d'
 beam(9,13,494,51,'#eee8d7')
 bright('FARMACIA',233,36,250,33,mint)
 r(mint,64,18,8,36);r(mint,54,30,28,12)
 for(const x of [19,322]){
   pane(x,75,165,146,silver,3)
   stock(x+6,115,152,102,[mint,white,cream,ochre,olive,blue])
   r('#a3bfbf40',x+6,79,152,139)
   r(white,x,179,164,9)
 }
 doors(193,75,117,178,silver)
 r(mint,197,174,109,8);write('43',460,37,29,17,iron)
}

function cornerShop({wall,r,doors,pane,stock,write,bright,tile,beam,oval}){
 wall(brick);tile(0,0,512,254,36,10,'#edd5b587')
 r(stone,0,240,512,15)
 r(wine,13,16,484,49);bright('CASA DEL GALLO',252,35,393,30,cream,'Georgia')
 write('DESDE 1924',252,55,167,11,cream)
 pane(29,69,250,175,iron,2)
 stock(39,81,228,127,['#a7804e',wine,green,oak,ochre,cream])
 doors(291,69,179,180,iron)
 for(let j=0;j<2;j++){
   const x=58+j*92
   beam(x,201,79,39,oak)
   for(let k=0;k<4;k++){
     const u=x+9+k*18
     r(k%2?olive:gold,u,183,12,35);r(k%2?olive:gold,u+3,174,6,9)
     r(cream,u+2,190,8,13);oval(red,u+6,195,3)
   }
   for(let i=0;i<3;i++)r('#ca915d',x+1,207+i*11,77,5)
 }
}

function bar({wall,r,tile,bright,pane,beam,menu,oval,table,glass}){
 wall('#c9a779');tile(0,0,512,256,52,21,'#efddbb98')
 r('#35536a',0,229,512,27)
 r('#38291f',19,14,474,232)
 for(let j=0;j<43;j++)r('#88502e',23+11*j,19,6,221)
 bright('Apouquet',265,34,267,32,cream,'Georgia','italic')
 glass(45,63,402,161);pane(339,61,126,185,oak,2)
 for(let j=0;j<13;j++)r('#9f653a8f',52+j*22,66,8,122)
 for(const x of [111,190,267]){
   r(iron,x,58,3,33)
   oval('#fff1bd',x,99,11,10);oval('#ffedab39',x,100,21,17)
 }
 table(62,173,253,66,'#dbba80')
 for(let j=0;j<26;j++)r('#945c33',67+j*9,183,6,51)
 beam(65,130,236,4,oak)
 for(let j=0;j<13;j++)r([olive,white,wine,ochre][j%4],74+j*17,115,8,15)
 menu(248,136,54,37,'Vins')
}

function pizza({wall,r,pane,blind,sign,write,bright,frame,line}){
 wall('#deceac')
 r('#856247',5,9,502,56)
 sign('Pizza Da Mirko',36,15,440,40,cream,iron,'Georgia','italic bold')
 r(green,39,15,29,40);r(red,442,15,29,40)
 pane(42,72,304,168,coal,3);blind(42,72,304,118,'#acaba3',17)
 pane(361,72,110,174,coal)
 r(white,364,79,103,71);r(green,364,79,34,71);r(red,433,79,34,71)
 frame(iron,361,72,110,174,4)
 line(cream,58,236,339,236,4)
 write('PIZZERIA',415,176,99,14,white)
}

function villa({wall,r,tile,framed,pane,frame,write,bright,oval,line,lamp,leaves}){
 wall('#fffaf0')
 r('#8d9091',0,189,512,67);tile(0,190,512,66,42,18,'#e4dbce60')
 const steel='#7e8183',forja='#383638'
 for(const x of [91,421]){
   framed(x-57,26,114,154,56,steel,()=>{
     framed(x-51,37,102,134,48,forja,()=>{
       pane(x-50,38,100,132,iron,2)
       for(let j=0;j<9;j++){
         const u=x-45+j*11
         r(forja,u,79,2,94);line(forja,x,98,u,40+j%2*4,2)
         oval('#c6b388',u,116,1.5,2)
       }
       for(const y of [86,139])r(forja,x-58,y,116,3)
     })
   })
   r(steel,x-60,172,120,7)
   for(const k of pair){
     const u=x+k*39
     leaves(u,225);r('#28588c',u-7,214,15,28);r('#5477a1',u-10,212,21,7)
   }
 }
 r(stone,186,37,140,218);r('#694535',192,50,128,203)
 for(const x of [199,258]){
   pane(x,63,56,103,oak,2)
   frame('#b17849',x,167,56,73)
   r(oak,x+5,175,45,57)
   for(let j=0;j<4;j++)r('#301d1a',x+6+j*14,71,1.5,90)
   r(oak,x,119,56,5)
 }
 for(const s of pair){oval(gold,256+s*8,159,2,3);lamp(256+s*91,81)}
 r(white,153,4,206,35)
 bright('Villa Angelita',256,22,201,25,forja,'Georgia','italic bold')
 write('30',350,115,22,13,forja)
}

export function centreTrim(store,b,depth,width,height){
 const id=store.panel||store.id
 if(Object.hasOwn(chornetPanels,id))return chornetTrim(id,b,depth,width,height)
 if(Object.hasOwn(sequiotaPanels,id))return sequiotaTrim(id,b,depth,width,height)
 if(Object.hasOwn(segarraPanels,id))return segarraTrim(id,b,depth,width,height)
 if(Object.hasOwn(colonPanels,id))return colonTrim(id,b,depth,width,height)
 if(Object.hasOwn(albenizPanels,id))return albenizTrim(id,b,depth,width,height)
 if(Object.hasOwn(desertPanels,id))return desertTrim(id,b,depth,width,height)
 if(Object.hasOwn(tarregaPanels,id))return tarregaTrim(id,b,depth,width,height)
 if(Object.hasOwn(cubellsPanels,id))return cubellsTrim(id,b,depth,width,height)
 if(Object.hasOwn(oliveresPanels,id))return oliveresTrim(id,b,depth,width,height)
 if(Object.hasOwn(caminsPanels,id))return caminsTrim(id,b,depth,width,height)
 if(Object.hasOwn(sanguesaPanels,id))return sanguesaTrim(id,b,depth,width,height)
 if(Object.hasOwn(creusPanels,id))return creusTrim(id,b,depth,width,height)
 if(Object.hasOwn(trinquetPanels,id))return trinquetTrim(id,b,depth,width,height)
 if(Object.hasOwn(salinesPanels,id))return salinesTrim(id,b,depth,width,height)
 if(Object.hasOwn(campingsPanels,id))return campingsTrim(id,b,depth,width,height)
 if(Object.hasOwn(alberedaPanels,id))return alberedaTrim(id,b,depth,width,height)
 if(Object.hasOwn(santAntoniPanels,id))return santAntoniTrim(id,b,depth,width,height)
 if(Object.hasOwn(clotPanels,id))return clotTrim(id,b,depth,width,height)
 if(Object.hasOwn(aquaticPanels,id))return aquaticTrim(id,b,depth,width,height)
 if(Object.hasOwn(gualPanels,id))return gualTrim(id,b,depth,width,height)
 if(Object.hasOwn(bodolzPanels,id))return bodolzTrim(id,b,depth,width,height)
 if(Object.hasOwn(torresPanels,id))return torresTrim(id,b,depth,width,height)
 if(Object.hasOwn(navesPanels,id))return navesTrim(id,b,depth,width,height)
 if(Object.hasOwn(ocioPanels,id))return ocioTrim(id,b,depth,width,height)
 if(Object.hasOwn(kartPanels,id))return kartTrim(id,b,depth,width,height)
 if(Object.hasOwn(salaPanels,id))return salaTrim(id,b,depth,width,height)
 if(Object.hasOwn(parquePanels,id))return parqueTrim(id,b,depth,width,height)
 if(Object.hasOwn(montornesPanels,id))return montornesTrim(id,b,depth)
 if(Object.hasOwn(miradorPanels,id))return miradorTrim(id,b,depth,width,height)
 if(Object.hasOwn(illustracioPanels,id))return illustracioTrim(id,b,depth,width,height)
 const {posts,header,shade,light,knob}=displayTrim(b,depth)
 const flag=(x,y,color,edge=iron,span=.58)=>{
   const d=Math.min(depth,span)
   if(d<.28)return
   const w=Math.min(14,39/width)
   b(edge,x,y-22,d*.5,w*.72,3.8,d)
   b(edge,x,y,d*.61,w,46,d*.83)
   b(color,x,y,d*.61,w*1.14,40,d*.76)
 }
 switch(id){
 case 'asesoria-garcia-julve':
   header(wine,6,256,512,.33);posts(silver,[29,213,319,369,493],78)
   header(white,71,180,327);knob(121);break
 case 'dizmotors':
   posts(coal,[39,477],55,254,21)
   flag(462,49,red,coal,.698);header(iron,66,259,428,.27)
   light([128,371],6);break
 case 'pescalamarsala':
   header(cream,59,256,512,.126);flag(28,48,gold,wine)
   posts(red,[15,326,495],74,252,11);light([125,394]);break
 case 'cebo-side':
   header(cream,59);posts(iron,[317,489],67,253,8);header(iron,70,402,173,.259)
   b(iron,380,215,.15,102,3,.18);break
 case 'kilkenny-centro-de-ingles':
   header(coal,14,316,239,.233);flag(446,39,cream)
   posts(stone,[34,163],54,254,7);posts(white,[207,327,353,422],69,186,3)
   header(white,184,267,122,.143);knob(387);break
 case 'querol-blind':case 'querol-garage':
   header(stone,54,252,472,.14);break
 case 'la-carta-daurada':
   posts(white,[28,167,182,274],70,218);header(cream,59,152,260,.178)
   b(ochre,480,131,.11,47,63,.127)
   posts(iron,[329,359,389,419,449],75,177,1.98);break
 case 'el-gauchito':
   posts(zinc,[13,162,181,330,348,495],64,219)
   header(white,58,255,460,.198);light([54,257,452],5)
   for(const u of [88,255,422])header(iron,65,u,147,.239)
   break
 case 'hotel-la-torre':
   header(oak,6,256,512,.684);header(cream,19,256,512,.749)
   posts(oak,[165,188,306,330],37,254,6);header(oak,92,249,159,.278)
   for(let j=0;j<20;j++)b(oak,12+j*25.5,12,.426,3,7,.836)
   flag(358,60,blue,white);knob(244);knob(257);break
 case 'pura-vida':
   header(oak,22,256,512,.346)
   for(let j=0;j<24;j++)b(j%3===0?brick:clay,10.5+j*21.35,12,.227,14,9,.428,0,.37)
   posts(oak,[104,235],72);header(cream,188,374,207,.31);break
 case 'akrasia':
   posts(white,[27,164],65);header(stone,201,339,306,.21)
   shade(white,16,.791,255,496,cream,.28);light([91,418],5);break
 case 'framiser':
   posts(cream,[53,450],31,254,21);header(white,69,254,383,.213);knob(257);break
 case 'framiser-side':
   posts(iron,[20,488],29,253,14);header(iron,37,255,477);break
 case 'aula-reggia':
   header(navy,49,256,455,.242);posts(white,[59,279,464],62,193,7)
   knob(245);break
 case 'aula-side':
   header(navy,49,256,511,.244);flag(406,44,white,navy)
   header(white,185,223,445);posts(white,[12,438],52,184);break
 case 'farmacia-estatut':
   header(white,66,255,503,.326);light([120,365],7)
   posts(silver,[19,184,192,310,322,485],73,220,4)
   b(iron,488,35,.273,3,4,.486)
   for(const c of [-1,1]){
     const z=.513
     b('#3b9f5d',488+c*2,53,z,4,43,.164)
     b('#3b9f5d',488+c*2,53,z,4,14,.471)
   }
   knob(251);break
 case 'itinerantur-estatut':
   header(oak,76,254,488,.191);flag(24,38,olive,white)
   posts(white,[30,174,418],84,244,6);knob(49);break
 case 'estatut-wall':
   header(stone,185,256,512,.072);break
 case 'estatut-garage':
   posts(cream,[16,495],36,254,30);header(oak,37,255,473,.156);break
 case 'casa-del-gallo':
   header(wine,63,255,482,.24);posts(brick,[12,285,492],65,252,18)
   light([78,429],7)
   for(const x of [98,190]){
     b(oak,x,222,.182,78,38,.285)
     for(const y of [204,224,237])b(clay,x,y,.33,78,5,.05)
     for(const t of [-27,-9,9,27])b(t>0?green:ochre,x+t,192,.174,12,24,.11)
   }
   break
 case 'apouquet':
   header(oak,55,257,474,.264);posts(oak,[34,335,477],55,250,10)
   header('#cc9760',175,191,257,.29)
   for(const x of [111,190,267]){
     b(iron,x,79,.158,1.8,43,.022)
     b('#ffe7a4',x,99,.173,14,15,.126)
   }
   break
 case 'pizza-da-mirko':
   posts(cream,[28,351,487],62,251,11)
   header(iron,66,257,466,.211);light([76,414],8)
   flag(481,42,red,green)
   for(const [j,color] of [green,white,red].entries())b(color,63,49,.176+j*.157,2,34,.157)
   break
 case 'villa-angelita':
   posts(stone,[189,323],49,255,6);header(white,42,256,150,.127)
   posts(oak,[198,256,312],66,247,4);knob(247,157,gold);knob(265,157,gold)
   for(const x of [91,421]){
     header(stone,176,x,124,.193);posts(zinc,[x-54,x+54],81,176)
     for(let j=0;j<12;j++){
       const point=i=>[x-54*Math.cos(i*Math.PI/12),82-51*Math.sin(i*Math.PI/12)]
       const [p,q]=point(j),[u,v]=point(j+1),dx=width*(u-p)/512,dy=height*(q-v)/256
       b(stone,(p+u)*.5,(q+v)*.5,.117,Math.hypot(dx,dy)*512/width+.75,7,.149,Math.atan2(dy,dx))
     }
     for(const k of pair){
       const u=x+k*39
       b(blue,u,227,.17,14,26,.238)
       b('#426da0',u,211,.17,19,7,.306)
       for(let j=-1;j<2;j++)b(j?olive:green,u+j*4,193+4*j*j,.166,5,34-j*j*8,.123,.36*j)
     }
   }
   break
 }
}

// The three central floors at 33 have a double loggia. Keep a single
// bay grid from near to far, with shallow balusters only on the close mesh.
export function centreBalcony(store,slab,length,bays,level,floor){
 if(chornetBalcony(store,slab,length,level,floor))return true
 if(sequiotaBalcony(store,slab,length,level,floor))return true
 if(segarraBalcony(store,slab,length,level,floor))return true
 if(colonBalcony(store,slab,length,level,floor))return true
 if(albenizBalcony(store,slab,length,level,floor))return true
 if(desertBalcony(store,slab,length,level,floor))return true
 if(tarregaBalcony(store,slab,length,level,floor))return true
 if(cubellsBalcony(store,slab,length,level,floor))return true
 if(oliveresBalcony(store,slab,length,level,floor))return true
 if(caminsBalcony(store,slab,length,level,floor))return true
 if(sanguesaBalcony(store,slab,length,level,floor))return true
 if(creusBalcony(store,slab,length,level,floor))return true
 if(trinquetBalcony(store,slab,length,level,floor))return true
 if(alberedaBalcony(store,slab,length,level,floor))return true
 if(santAntoniBalcony(store,slab,length,level,floor))return true
 if(clotBalcony(store,slab,length,level,floor))return true
 if(aquaticBalcony(store,slab,length,level,floor))return true
 if(gualBalcony(store,slab,length,level,floor))return true
 if(bodolzBalcony(store,slab,length,level,floor))return true
 if(torresBalcony(store,slab,length,level,floor))return true
 if(navesBalcony(store,slab,length,level,floor))return true
 if(ocioBalcony(store,slab,length,level,floor))return true
 if(kartBalcony(store,slab,length,level,floor))return true
 if(salaBalcony(store,slab,length,level,floor))return true
 if(parqueBalcony(store,slab,length,level,floor))return true
 if(miradorBalcony(store,slab,length,level,floor))return true
 if(illustracioBalcony(store,slab,length,level,floor))return true
 const {id}=store,y=level*floor
 if(id==='kilkenny-centro-de-ingles'){
   const w=length*.448,d=.857,edge='#e2d2b3'
   slab(floor===3?'#daac86':cream,0,y+.016,.069,length,.284,.172)
   slab(cream,0,y-.045,d*.5,w+.37,.317,d+.078)
   for(const u of [-.5,0,.5]){
     slab(edge,u*w,y+level*.5,.414,.181,level,.815)
   }
   for(const s of pair){
     const x=s*w*.249
     for(const v of [.199,1.005])slab(cream,x,y+v,d,w*.484,.105,.148)
     for(let k=0;k<14;k++){
       const u=x+w*.467*((k+.5)/14-.5)
       slab(edge,u,y+.607,d,.068,.76,.072)
       slab(cream,u,y+.55,d,.129,.229,.127)
     }
     if(floor!==2){
       const len=floor===1?.277:.645
       slab(cream,x,y+level-.21,.808,w*.46,.098,.127)
       slab(floor===1?'#bcb19e':'#ac6046',x,y+level-.269,.777+len*.5,w*.46,.051,len,.198)
     }
     if(floor===1){
       const mid=s*length*.414
       for(const y1 of [.157,1.03])slab(iron,mid,y+y1,.237,length*.096,.045,.059)
       for(let j=0;j<8;j++)slab(iron,mid+length*.093*(j/7-.5),y+.602,.237,.025,.902,.026)
     }
   }
   if(floor===3){
     for(const s of pair){
       const x=s*w*.239
       slab(oak,x,y+.961,d+.08,.893,.199,.206)
       for(let j=0;j<5;j++)slab(j%2?olive:green,x+.167*(j-2),y+1.092+.07*(j%3),d+.12,.225,.169+.097*(j%3),.274)
     }
     slab(brick,0,y+level-.051,.339,length,.124,.779)
   }
 }else if(id==='farmacia-estatut'||id==='pizza-da-mirko'||id==='akrasia'){
   const n=id==='farmacia-estatut'?2:1,span=length/n,d=id==='akrasia'?.564:.726
   slab(id==='pizza-da-mirko'?cream:brick,0,y+.054,d*.49,length,.19,d+.071)
   for(let j=0;j<n;j++){
     const x=span*(j+.5)-length*.5
     for(const v of [.232,1.04])slab(iron,x,y+v,d,span-.131,.047,.048)
     for(let k=0;k<20;k++)slab(iron,x+span*.952*((k+.5)/20-.5),y+.63,d,.026,.81,.026)
     if(n===2&&floor===1){
       const color=j?'#e27137':'#cc7245'
       slab(color,x,y+level-.573,.467,span-.23,.068,1.31,.91)
       slab(cream,x,y+level-1.071,.868,span-.23,.047,.06)
       slab(color,x,y+level-1.171,.868,span-.23,.164,.063)
     }
   }
 }else if(id==='hotel-la-torre'){
   const w=length/Math.max(1,bays)
   slab(oak,0,y+.01,.44,length,.207,.971)
   for(const v of [.248,1.11])slab('#855a40',0,y+v,.858,length,.058,.068)
   for(let j=0;j<=bays;j++)slab('#684328',w*j-length*.5,y+level*.5,.821,.092,level,.113)
   for(let k=0;k<bays*9;k++)slab(oak,w*(k+.5)/9-length*.5,y+.653,.858,.057,.873,.054)
 }else if(id==='el-gauchito'){
   const w=length-.13
   slab(cream,0,y+.065,.45,w,.218,.973)
   for(const v of [.33,1.07])slab('#28544c',0,y+v,.873,w,.063,.078)
   for(let j=0;j<=6;j++)slab('#38645d',w*(j/6-.5),y+.627,.873,.06,.94,.062)
 }else return false
 return true
}
