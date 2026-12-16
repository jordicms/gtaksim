import {displayTrim,grille,lobby,railing} from './shopDraw.js'
const chalk='#fbf8ee',linen='#eadecf',milk='#f5ecd8',oat='#dfbd91',brick='#cfa884',sand='#b59170',
 coffee='#a08a7c',timber='#815136',brown='#50382e',concrete='#b6aa98',grey='#8f9290',steel='#aeb5b6',
 iron='#3d4141',black='#1c2023',scarlet='#bf3c34',sky='#50abdc',blue='#174b99',navy='#163970',
 teal='#317392',mint='#afcfbf',leaf='#53854e',lime='#7bbf54',pine='#2e5e49',gold='#e4ab45'

export const albenizPanels={
 'peluqueria-issa':issa,'albeniz-angle':corner,'albeniz-five':p=>lobby(p,'5'),
 'motorcasim-albeniz':workshop,'albeniz-three':p=>lobby(p,'3'),benivet:vet,'albeniz-grilles':grilles,
 'grupo-benicassim':homes,'grupo-side':listings,'albeniz-sixteen':portal16,
 aqua:water,'albeniz-fourteen':p=>lobby(p,'14',brick,steel),
 'cafe-rebeca':coffeeHouse,'rebeca-side':breakfast,'energy-bike':bikes,
 'la-corretgera':bar,'corretgera-side':barReturn
}
function issa({wall,r,pane,write,frame,line,oval,blind}){
 wall('#d18c7d')
 pane(74,76,293,117,iron)
 blind(75,77,290,58,'#6a6964',11)
 r('#ced6c648',84,136,273,51)
 frame('#776253',71,73,300,123,4)
 write('issa',220,36,258,45,chalk,'Georgia','italic')
 write('P E L U Q U E R Í A',220,65,283,15,chalk,'Georgia')
 for(let j=0;j<7;j++)line('#774a41',410,85+3*j,457,85+3*j)
 r('#ebe5cf',8,3,111,35);oval(grey,46,19,23,14)
 for(let j=0;j<5;j++)r('#f5e9d8',22,9+5*j,48,1)
}
function corner({wall,r,tile,doors,frame}){
 wall('#b0c1ae');tile(0,0,512,256,84,29,'#f9ead343',false)
 doors(37,54,326,197,chalk)
 frame(grey,29,44,340,209,5)
 for(let j=0;j<8;j++)r(steel,52+40*j,59,3,177)
 r('#d8897d',402,0,110,256)
}

function workshop({wall,r,pane,tile,frame,write,blind,oval,line}){
 wall('#e6d9bb')
 r('#c2ac83',0,200,512,56)
 tile(0,199,512,57,38,12,'#ba986273',false)
 pane(14,101,64,69,iron)
 for(let i=0;i<7;i++)r(chalk,19+i*9,99,1.8,73)
 r(chalk,13,134,64,2)
 // Silver hatchback in the taller workshop door.
 pane(107,46,175,207,iron)
 r('#47433dab',112,50,165,190)
 for(const x of [128,263]){
   r(blue,x-6,64,12,164);r(gold,x-10,203,21,6)
 }
 for(let j=0;j<3;j++)r('#fbf7d8',133+48*j,63,38,3)
 for(let x of [147,241])oval(black,x,217,12,19)
 r('#b8b8b0',132,157,122,61);r('#c6c9c1',145,135,94,34)
 r('#2c3941',151,140,83,24)
 r(black,134,206,118,6)
 for(let x of [133,227])r(scarlet,x,177,25,11)
 r(chalk,177,192,31,9)
 pane(338,72,151,179,iron,2)
 blind(338,72,151,42,grey,7)
 r('#ece3d63b',344,130,137,77)
 r('#eee5d3',104,244,179,9)
 r(chalk,251,19,129,57)
 frame(navy,251,19,129,57,2)
 write('MOTORCASIM',315,36,119,20,blue)
 r(blue,256,46,119,10);write('MECÁNICA Y ELECTRICIDAD',315,52,115,8,chalk)
 write('REPARACIÓN DE AUTOMÓVILES',315,66,119,8,iron)
 line(steel,290,82,290,176,3)
}

function vet(t){
 const {wall,pane,r,write,bright,oval,line,doors,frame}=t
 wall('#f1ebdb');r('#aea493',0,184,512,72)
 for(const x of [13,127]){
   pane(x,92,111,118,chalk)
   for(let j=0;j<2;j++){
     r(sand,x+3,145+48*j,105,4)
     for(let i=0;i<5;i++){
       const u=x+8+i*20,y=145+48*j
       r([scarlet,gold,mint,blue,leaf][(j+i)%5],u,y-34,16,34)
       oval(milk,u+8,y-18,6,6)
       r('#443c38',u+4,y-8,8,2)
     }
   }
 }
 doors(275,83,141,170,chalk)
 r('#f2f2dc7d',278,90,135,146)
 for(let x of [292,375]){
   r('#a25941',x,170,26,34)
   for(let a of [1,22])r(iron,x+a,201,2,18)
 }
 r(iron,265,80,11,173);r(iron,417,80,11,173)
 pane(436,84,60,101,iron,2,true)
 for(let i=1;i<7;i++)r(black,435+i*8,84,2,99)
 for(let x of [244,383])grille(t,x,4,43,33,concrete,grey)
 bright('BENIVET',117,23,169,32,blue)
 r('#8fbb57',23,46,193,21)
 write('CLÍNICA VETERINARIA',109,57,153,13,chalk)
 oval(pine,196,57,6,6)
 for(let i=0;i<3;i++)oval(pine,190+i*6,50-(i%2),2)
 r(chalk,8,74,225,12)
 r(chalk,252,52,250,27)
 line(blue,252,78,501,78,2)
 write('BeniVet    CLÍNICA VETERINARIA',376,66,217,13,pine,'Georgia','italic')
 r('#26474b',320,4,50,42);frame(steel,320,4,50,42,2)
 r(chalk,338,10,14,30);r(chalk,329,19,32,12)
 oval(pine,345,27,5,4)
 for(let j=0;j<3;j++)oval(pine,340+j*5,21-(j%2),1.6)
}
function grilles({wall,r,pane,frame}){
 wall('#d48c80')
 for(const x of [16,277]){
   pane(x,79,213,101,brown)
   for(let i=0;i<11;i++)r(iron,x+6+i*20,80,3,98)
   frame('#63504a',x-3,73,217,113,4)
   r(iron,x,132,211,4)
 }
 r('#cfab62',171,19,179,25)
}
function drop({c},x,y,w,h){
 c.strokeStyle=chalk;c.lineWidth=2.7;c.beginPath();c.moveTo(x,y-h)
 c.bezierCurveTo(x-w*.48,y-h*.51,x-w,y-h*.24,x-w,y+h*.24)
 c.bezierCurveTo(x-w,y+h*1.25,x+w,y+h*1.25,x+w,y+h*.24)
 c.bezierCurveTo(x+w,y-h*.24,x+w*.48,y-h*.51,x,y-h);c.stroke()
}
function water(t){
 const {wall,r,doors,pane,blind,frame,write,oval,line}=t
 wall('#50a8d7')
 r(sand,0,215,512,41)
 r('#2c83b6',0,100,512,2)
 r(black,2,79,45,177)
 blind(14,110,21,143,'#aaa9a1',27)
 grille(t,1,7,46,65,concrete,iron)
 for(let x of [67,134,200,265,332]){
   pane(x,14,34,67,steel)
   for(let j=0;j<5;j++)r(chalk,x+3+j*7,16,1.08,62)
   r(chalk,x,49,34,2)
 }
 blind(107,113,52,141,'#7c7c75',21)
 for(let i=0;i<14;i++)for(let j=0;j<8;j++)r('#252326',110+j*6,118+i*9,4,6)
 for(const x of [191,307]){
   pane(x,107,86,109,iron)
   for(let j=0;j<3;j++){
     const u=x+8+26*j
     r(j%2?'#b8d7e2':milk,u,138+9*j,18,65-9*j)
     oval(steel,u+9,138+9*j,9,4)
     r(blue,u+2,167,14,9)
     r(chalk,u+5,168,8,3)
   }
   line('#dbeed860',x+11,110,x+35,198,4)
   frame(steel,x,107,86,109)
 }
 doors(422,100,76,151,steel)
 r(blue,380,14,126,69)
 drop(t,394,48,9,24)
 r(chalk,409,21,1.6,55)
 write('SUMINISTROS AQUA',457,39,92,19,chalk)
 write('PISCINAS Y JARDÍN',457,63,84,11,chalk)
 drop(t,459,139,8,20)
}
function portal16(p){
 const {r,pane,tile,wall,write}=p
 wall('#efebe1')
 r(brick,0,184,512,72);tile(0,184,512,72,28,8,'#89553542')
 r('#8e7155',7,70,201,186)
 pane(53,76,154,179,steel,4)
 for(let j=0;j<4;j++)r(chalk,52,90+38*j,151,4)
 write('16',134,119,41,17,chalk)
 grille(p,304,16,81,27)
}
function homeBand(t){
 const {wall,r,pane,write,bright,tile}=t
 wall('#f4ece0')
 r(brick,0,197,512,59)
 tile(0,197,512,59,32,9,'#644b343b')
 for(let x of [45,225,413]){
   pane(x,11,63,52,steel,2)
   r('#f8ebd55c',x+3,14,56,41)
 }
 r(teal,0,62,512,29)
 r('#39a7b3',0,90,512,3)
 write('www.inmo-grupo.com',123,77,192,14,chalk)
 bright('INMOGRUPO',379,77,226,23,chalk)
}
function homes(t){
 homeBand(t)
 const {r,pane,frame,listings,doors}=t
 pane(32,94,287,125,teal)
 r('#88bdce',38,99,275,37)
 for(let i=0;i<9;i++){
   const y=111+i%4*3
   r(i%2?chalk:linen,43+i*29,y,31,134-y)
   r(grey,48+i*29,y+4,18,4)
 }
 listings(41,141,273,75,6,3,teal)
 doors(367,96,109,152,steel)
 r('#faf1e662',373,157,98,57)
 r(teal,328,145,29,17)
 frame('#c4bcb2',359,93,124,159,5)
 r(black,362,250,117,6)
}
function listings(t){
 homeBand(t)
 t.pane(59,95,394,139,teal)
 t.listings(69,101,375,128,6,4,navy)
}
function coffeeHouse(t){
 const {r,pane,doors,frame,wall,bright,table,menu,oval,write}=t
 wall('#ad9886')
 r(brick,0,201,512,55)
 pane(22,67,157,145,iron)
 doors(199,55,131,199,iron)
 pane(345,69,151,144,iron)
 for(const x of [35,375]){
   table(x,168,107,40,brown)
   for(let k=0;k<4;k++){
     oval(chalk,x+17+k*21,164,9,4);oval(timber,x+17+k*21,163,6,2)
   }
 }
 for(const x of [65,124,376,442]){
   r(black,x,66,2,31);oval('#e89e55',x,98,11,6)
 }
 frame(timber,20,65,160,148,5)
 r(pine,144,7,226,44)
 oval(pine,256,27,74,27)
 bright('Café Rebeca',256,28,201,27,chalk,'Georgia','italic')
 write('Café   ·   Bocadillos',96,143,126,14,linen)
 menu(375,137,50,71,'Hoy')
}
function breakfast(t){
 const {r,pane,wall,write,frame,oval}=t
 wall('#ab9683');r(brick,0,204,512,52)
 for(let x of [20,418])grille(t,x,8,69,39,steel,iron)
 pane(39,66,354,152,iron)
 for(let x of [98,226,329]){
   r(iron,x,64,2,32);oval('#e6994b',x,101,9,10)
 }
 const words=['helado   dulce   momentos   fútbol','Bocadillos   Café   Hamburguesas','pizza     infusiones      chocolate','Sándwich      noche     café']
 for(let j=0;j<4;j++)write(words[j],213,141+19*j,328,j%2?20:14,'#efe5d7ca')
 frame('#826c5a',32,60,366,164)
 grille(t,431,97,60,57,steel,grey)
}

export function bicycle(t,x,y,size,color){
 const {oval,line}=t
 for(const a of [-1,1]){
   const u=x+size*a
   oval('#171e1c',u,y,size*.63,size*.89)
   oval('#465051',u,y,size*.53,size*.77)
   for(let i=0;i<8;i++){
     const v=i*Math.PI/4
     line('#a2abab',u,y,u+size*.51*Math.cos(v),y+size*.76*Math.sin(v),1)
   }
 }
 const edge=(u,v,a,b,c=color,w=3)=>line(c,x+u*size,y+v*size,x+a*size,y+b*size,w)
 edge(-1,0,-.4,-1.19);edge(-.4,-1.19,-.1,.01);edge(-1,0,-.1,.01)
 edge(-.1,0,.62,-1.2);edge(-.4,-1.19,.62,-1.2);edge(.62,-1.2,1,0)
 edge(-.4,-1.19,-.49,-1.52,steel);edge(-.78,-1.52,-.22,-1.52,black,4)
 edge(.62,-1.2,.56,-1.59,steel);edge(.32,-1.57,.79,-1.57,black,3)
 oval(steel,x-size*.1,y,size*.17,size*.22)
}
function bikes(t){
 const {r,wall,pane,doors,line,tile,write,bright,c,oval}=t
 wall(oat);tile(0,0,512,256,16,6,'#a7805e99')
 pane(7,28,426,222,black,4)
 r('#55924f',7,4,426,26)
 for(let i=0;i<7;i++){
   const x=34+i*59
   r(chalk,x,57,30,3);r('#ffffede8',x+8,78,21,3)
   oval(black,x,21,2.1,4)
 }
 doors(86,34,54,211,black)
 for(const [x,y,s,k] of [[54,126,23,scarlet],[169,130,22,steel],[328,120,31,lime],[378,194,30,grey],[181,192,24,chalk],[308,197,21,gold],[55,202,23,teal]])bicycle(t,x,y,s,k)
 for(const x of [7,85,139,272,348,431]){
   r(black,x,26,4,221)
   line('#bdeded35',x+6,32,x+31,227,5)
 }
 r(black,211,3,55,247)
 for(let j=0;j<3;j++){
   const x=218+j*8,y=49-j*2
   line(lime,x,y,239+j*5,15+j*6,4)
   line(lime,239+j*5,15+j*6,258,34+j*7,4)
 }
 c.save();c.translate(237,150);c.rotate(-Math.PI*.5)
 bright('ENERGY BIKE',0,1,175,17,chalk)
 c.restore()
 r('#92867b',9,241,426,11);tile(9,240,426,12,7,5,'#39353183')
 // Arch of number 21 adjoins the last glass pane.
 oval(brown,475,105,29,51)
 doors(446,102,58,150,iron)
 r('#48332296',449,106,52,141)
 write('21',475,89,27,14,chalk,'Georgia')
}
function bar(t){
 const {wall,tile,oval,doors,pane,r,bright,frame,line,write,diamond}=t
 wall('#d7b18b');tile(0,0,512,256,18,6,'#87694c63')
 for(const x of [105,404]){
   oval('#48372c',x,59,52,42)
   r(brick,x-54,59,108,44)
   for(let i=-5;i<=5;i++){
     const u=x+i*8.6
     line(iron,u,59,u,59-38*Math.sqrt(1-i*i/36),2.1)
     r('#996a47',u,85,5,11)
     oval(i%2?pine:leaf,u+2,84,4.6,6)
   }
   pane(x-73,111,146,101,brown)
   r('#a699823b',x-66,119,132,86)
   r(chalk,x-74,104,148,9)
   frame(timber,x-76,107,153,106,4)
 }
 doors(207,96,99,157,iron)
 diamond(6,140,20,99,brown,3);diamond(180,137,19,103,brown,3)
 r(chalk,197,33,117,56)
 oval(iron,253,47,10,7);oval(chalk,253,45,8,6)
 bright('la Corretgera',256,65,110,15,iron,'Georgia')
 write('CAFETERÍA',256,80,88,9,brown)
 r(chalk,147,44,40,28)
 write('TAPAS',167,55,36,11,iron)
 write('CASERAS',167,66,37,8,iron)
 r(timber,319,197,30,51)
 for(const y of [204,224,242])r(iron,317,y,34,3)
 oval(oat,334,195,17,5)
}
function barReturn({wall,r,tile,frame}){
 wall('#d7b18b');tile(0,0,512,256,48,6,'#87694c63')
 r(iron,88,39,337,169)
 frame(black,87,38,339,172,6)
 for(let j=0;j<10;j++)r(iron,102+32*j,41,5,163)
}

export function albenizTrim(id,b,depth){
 const {posts,knob,shade,header,light}=displayTrim(b,depth)
 switch(id){
 case 'peluqueria-issa':
   header('#d48f77',75,221,297);header('#db9b86',197,220,309)
   posts('#af7769',[72,367],77,195,5)
   break
 case 'albeniz-angle':
   posts(chalk,[37,210,366],52)
   header(chalk,51,200,348)
   break
 case 'motorcasim-albeniz':
   for(const [x,w,y] of [[194,176,45],[413,154,70],[45,64,173]])header('#b9a784',y,x,w)
   posts('#e1cfa0',[105,285,337,491],74,254,5)
   header(navy,76,315,133)
   break
 case 'benivet':
   posts(chalk,[15,125,236],91,213,3)
   header(chalk,212,125,229)
   posts(iron,[269,423],83)
   for(let x=440;x<=493;x+=9)b(iron,x,133,.118,1.3,96,.037)
   shade(chalk,68,.49,121,227,chalk,.13)
   b(iron,351,26,.38,3,3,.61)
   break
 case 'albeniz-five':case 'albeniz-three':case 'albeniz-fourteen':
   header(brick,41,256,331);posts(sand,[96,418],50,255,7);knob(246)
   break
 case 'albeniz-sixteen':
   header(linen,70,105,205);posts(brick,[8,212],73)
   break
 case 'albeniz-grilles':
   for(const x of [122,382])header(brown,183,x,214)
   break
 case 'aqua':
   posts(steel,[192,277,309,392,422,496],109,216,1.24)
   for(const x of [234,350])header(steel,219,x,88)
   header(teal,84,444,127);posts(steel,[421,497],90,248,1.75)
   light([402,489],11)
   break
 case 'grupo-benicassim':case 'grupo-side':
   header(teal,93)
   if(id==='grupo-benicassim'){
     header(milk,224,175,293);knob(415)
     posts(steel,[363,481],95)
   }else posts(teal,[58,454],96,236)
   break
 case 'cafe-rebeca':
   posts(brown,[19,180,200,327,344,498],62)
   header(brown,58);knob(256)
   break
 case 'rebeca-side':
   header(coffee,59,214,370);header(brick,226,217,373)
   posts(coffee,[34,394],62,225)
   break
 case 'energy-bike':
   posts(black,[7,85,138,210,266,348,433],28,244,3)
   header('#82b765',24,219,437,.269)
   // A changing angle along the entrance, just in front of the glass.
   for(const x of [44,175,302,390]){
     b(black,x,242,.157,69,4,.219)
     b(black,x,29,.156,70,4,.237)
   }
   knob(107);knob(117);header(brown,103,475,60)
   break
 case 'la-corretgera':
   for(const x of [105,404]){
     shade(chalk,101,.97,x,152,linen,.236)
     header(sand,216,x,159)
     for(let i=-2;i<=2;i++){
       const u=x+i*22
       b(timber,u,93,.131,11,10,.149)
       b(i%2?pine:leaf,u,82,.152,13,16,.174)
     }
   }
   posts(brown,[205,307],96)
   header(chalk,89,255,119);knob(246)
   break
 case 'corretgera-side':
   header(iron,39,256,335);posts(iron,[89,422],42,215)
 }
}

export function albenizBalcony({id},slab,length,level,floor){
 const y=floor*level
 if(['peluqueria-issa','motorcasim-albeniz','benivet'].includes(id)){
   const n=Math.max(Math.round(length/5.6),1),span=length/n
   slab('#ac7754',0,y+.024,.397,length,.153,.796)
   slab('#e4bf98',0,y+.294,.742,length,.537,.111)
   for(let j=0;j<n;j++){
     const x=(j-(n-1)*.5)*span
     slab(iron,x,y+.976,.81,span,.049,.043)
     for(let i=-7;i<=7;i++)slab(iron,x+i*span/15,y+.764,.811,.027,.421,.036)
     if((j+floor*2)%4===0){
       slab('#ddb07d',x,y+2.53,.633,span*.55,.061,1.26,.42)
       slab('#daa165',x,y+2.166,1.18,span*.55,.213,.082)
     }
   }
   return true
 }
 if(['aqua','cafe-rebeca','grupo-benicassim'].includes(id)){
   const n=Math.max(1,Math.round(length/4.15)),w=length/n
   // The closed white screens project over the brick skirting.
   slab('#ad5c4c',0,y+.017,.405,length,.166,.81)
   for(let i=0;i<n;i++){
     const x=w*(i-(n-1)*.5)
     slab(chalk,x,y+.548,.824,w-.1,.743,.058)
     for(let j=0;j<4;j++)slab('#b8b9b4',x,y+.299+j*.152,.859,w-.21,.019,.016)
     slab(chalk,x,y+1.013,.842,w,.073,.064)
     for(let j of [-1,0,1])slab(chalk,x+j*(w-.12)/2,y+.544,.841,.069,.946,.12)
   }
   return true
 }
 if(id==='energy-bike'){
   railing(slab,length,y,.416,iron,brick,.232)
   for(let j=-1;j<=1;j++){
     const x=j*length*.33
     slab(chalk,x-length*.15,y+level*.5,.356,.173,level,.164)
     if((j+floor)%2===0)slab('#688779',x,y+.576,.39,length*.285,.731,.052)
   }
   return true
 }
 if(id==='la-corretgera'){
   const w=length*.22
   slab(sand,-length*.386,y+.026,.423,w,.168,.841)
   slab(brown,-length*.386,y+.971,.82,w,.052,.061)
   for(let j=-5;j<=5;j++)slab(iron,-length*.386+w*j/11,y+.52,.82,.031,.899,.027)
   for(let j=0;j<3;j++){
     const x=length*(j-1)*.245+length*.115
     if((j+floor)%3===1)continue
     slab('#dec5a1',x,y+2.13,.53,1.39,.071,1.07,.473)
     slab('#e4cba7',x,y+1.844,.986,1.39,.246,.052)
   }
   return true
 }
 return false
}
