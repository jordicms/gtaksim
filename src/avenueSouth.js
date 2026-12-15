import {displayTools,displayTrim} from './shopDraw.js'
const white='#fbfaf3',cream='#ecdfc8',stone='#bcb6ac',iron='#363439',dark='#191b1d',red='#bc382e',
 blue='#235487',ice='#bfd6de',brass='#cca459',oak='#935b38',green='#4e742f',rose='#cb8572',
 navy='#222346',silver='#a7acb1',wine='#793e37',brick='#ac674e',tile='#dcb998',gold='#eace66'
const pair=[-1,1]
export const southRow={
 royalty:cafe,'kids-us':academy,'cristobal-floro':electro,spezia:blackShop,claudio:barber,
 'inter-shopping-benicassim':corner,'shopping-side':corner,dormoa:beds,'colchon-side':beds,
 'beep-benicasim':computers,'chino-hung':restaurant,'hung-side':restaurant,kushala:yoga,ujibike:cycles,
 'castello-fruit':groceries,'castello-porch':lobby,'auto-reparaciones-morales-sl':garage,
 'morales-side':garage,'morales-office':garage
}
export function paintSouthRow(id,tools){
 southRow[id](displayTools(tools),id)
}

function cafe({wall,r,pane,doors,tile,bright,oval,table,write,menu}){
 wall('#ebd59d');r('#8f7e63',0,198,512,58)
 tile(0,200,512,56,22,17,'#e1dac560')
 r('#643125',6,18,500,49)
 bright('Royalty',268,40,208,37,cream,'Georgia','italic')
 write('CAFETERÍA',91,41,98,14,cream)
 write('RESTAURANTE',422,41,101,12,cream)
 for(const x of [25,487]){
   oval('#ad7254',x,42,12,17);write('R',x,42,19,21,white,'Georgia')
 }
 pane(18,75,154,127,oak,2);doors(182,75,135,180,oak);pane(328,75,166,127,oak,2)
 for(const x of [58,125,373,444])table(x,149,54,49)
 menu(393,127,67,103,'Hoy')
}
function academy({wall,r,pane,bright,doors,write,oval,line,leaves}){
 wall('#f6f1e7');r('#cfc8ab',0,228,512,28)
 for(const x of [48,373]){
   pane(x,66,92,149,'#907458',2,true)
   r(white,x-4,212,100,6)
 }
 oval('#e3d3b8',256,136,64,69);r('#e3d3b8',192,135,128,121)
 doors(209,120,94,134,oak)
 oval('#a6794c',256,120,47,45);oval(ice,256,120,42,40)
 for(const a of [-1,0,1])line(oak,256,120,256+a*31,89,2.4)
 r(oak,205,119,102,4)
 r('#b92c32',156,21,199,46);bright('Kids&Us',256,40,163,26,white)
 write('SCHOOL OF ENGLISH',256,59,162,9,white)
 for(const x of [27,164,351,489])leaves(x,232)
}
function electro({wall,r,tile,write,bright,pane,doors,oval,line}){
 wall('#aaaaa6');tile(0,0,512,256,64,33,'#f3eddf39',false)
 r(red,0,10,512,53);oval(cream,173,35,27,19)
 write('mi',173,35,38,19,red,'Georgia','italic')
 bright('electro',277,33,153,29,white,'Georgia','italic bold')
 r(white,359,43,145,16);write('CRISTÓBAL FLORO',430,51,127,12,red)
 r(white,20,71,474,20)
 write('ELECTRODOMÉSTICOS',110,82,178,11,green)
 write('INSTALACIONES ELÉCTRICAS',355,82,246,13,green)
 doors(26,94,178,160,white);pane(222,94,268,150,white)
 for(const [x,w] of [[26,178],[223,266]])r('#7c9632',x,95,w,14)
 write('PUNTO DE ATENCIÓN',352,103,170,9,white)
 for(let i=0;i<5;i++){
   const x=231+50*i
   r(i%2?stone:white,x,166,43,57);r(iron,x+4,170,35,8)
   oval(iron,x+22,201,15,16);oval('#718696',x+22,201,11,11)
   if(!(i%2)){
     line(white,x+18,158,x+39,134,3)
     oval(white,x+18,155,11,11);oval(ice,x+18,155,8,7)
   }
 }
 r(green,225,222,263,18);write('AHORRO        GESTIONES',355,231,211,12,white)
 r(white,204,91,16,154)
 for(const [i,s] of [...'ELECTRO'].entries())write(s,212,107+i*15,11,12,red)
}
function blackShop({wall,r,pane,diamond,oval,write,bright,line}){
 wall('#a5a09a');r('#e0d2b1',0,0,512,47)
 pane(14,86,138,169,iron);diamond(17,89,131,161,greyWire,8)
 write('21',92,70,21,15,iron)
 r('#26252b',183,45,329,197);r('#111318',184,109,325,139)
 pane(198,107,94,141,iron,1,true);r(stone,298,94,24,162)
 for(let i=0;i<7;i++)r('#5d5751',449,55+i*5,56,2)
 oval('#936150',413,172,46,43)
 bright('Spezia',412,171,78,18,cream,'Georgia','italic')
 line(cream,387,185,436,185,1)
}
const greyWire='#7b7d8071'

function barber({r,pane,wall,write,bright,doors,diamond,oval,line,tile}){
 wall(rose);r('#be815c',0,14,329,242)
 tile(0,14,329,242,42,39,'#7545304a',false)
 r(white,19,40,286,43)
 bright('CLAUDIO',165,59,200,26,iron,'Arial','normal')
 write('PELUQUERÍA',168,76,108,9,iron)
 pane(28,85,269,161,white,3)
 for(let k=0;k<2;k++){
   const x=k?246:83
   r(white,x-27,100,54,53);r(ice,x-24,103,48,47)
   r(iron,x-4,179,8,48);oval(dark,x,221,24,3)
   r(oak,x-19,165,38,34);r('#cd9364',x-24,185,48,14)
 }
 doors(382,87,107,166,'#613c31')
 diamond(389,103,93,131,'#8a8068a1',5)
 r(white,18,53,24,99)
 for(let j=0;j<7;j++)line(j%2?blue:red,19,61+j*13,41,52+j*13,7)
 for(const v of [49,150])oval(iron,30,v,14,5)
 write('23',439,70,24,16,iron)
}

function corner({r,wall,pane,doors,stock,write,bright,frame,oval},id){
 const side=id==='shopping-side'
 wall(rose);r('#395498',0,36,512,39)
 bright('INTER SHOPPING',256,55,375,25,white)
 write('Benicàssim',256,69,103,10,white,'Arial','normal')
 const toys=[red,ice,cream,'#e8c766','#70b37c','#df7756']
 for(const x of [28,484])for(let i=0;i<4;i++)oval(toys[i],x+(i%2?.5:-.5)*22,45+15*(i>>1),9,7)
 pane(12,82,side?486:287,166,iron,side?3:2)
 stock(24,93,257,142,toys)
 if(side)stock(290,93,196,142,toys)
 else doors(314,80,193,172,iron)
 frame(silver,154,123,105,117,6)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   const x=175+k*32,y=140+j*27
   oval(toys[(j+k)%6],x,y,13,12);oval(cream,x-4,y-3,3,3)
 }
}

function beds({r,pane,doors,wall,write,bright,oval,tile},id){
 const side=id==='colchon-side'
 wall('#a59889');tile(0,0,512,256,33,42,'#625f5a3f',false)
 r(navy,0,29,512,44)
 bright('Dormoa',259,46,side?293:135,27,white)
 write('colchonerías',260,65,123,11,'#ea8b63')
 oval(red,57,51,side?18:6,13);oval(white,side?88:69,55,side?13:5,10)
 pane(9,74,side?495:244,171,navy,2)
 for(const x of side?[56,259]:[21,139]){
   const w=side?195:103
   r('#887c75',x,143,w,65);r(cream,x,188,w,32)
   r(white,x+3,177,w-6,9);r(white,x+6,163,w*.32,15);r(white,x+w*.58,163,w*.32,15)
   r('#82a1a1',x+1,202,w-2,9);r('#d6d4ca',x,220,w,23)
 }
 if(side)return
 r(navy,251,73,102,183);write('Soñar',291,127,56,18,cream,'Arial','normal')
 write('Vivir',302,151,35,13,cream,'Arial','normal');write('Descansar',281,173,55,12,white,'Arial','normal')
 doors(334,80,67,173,navy);r(white,406,76,97,177)
 write('Colchones',452,110,80,12,greyInk);write('Almohadas',452,133,77,11,greyInk)
 for(let i=0;i<3;i++)oval(i%2?'#bbb9a8':'#e5e4d7',453,216-i*18,38,12)
}
const greyInk='#68696e'

function computers({r,pane,doors,bright,wall,write,frame}){
 wall('#de8c55')
 r('#252129',24,13,461,61)
 for(const x of [38,258]){
   r(white,x,18,212,37);bright('Ctrl // INNOVA',x+105,31,189,19,iron)
   write('SOLUCIONES INFORMÁTICAS',x+105,47,172,8,iron)
 }
 write('INFORMÁTICA  ·  REPARACIONES',246,64,284,11,white)
 pane(39,81,270,152,iron);doors(317,81,144,156,iron)
 for(let row=0;row<2;row++)for(let col=0;col<3;col++){
   const x=55+82*col,y=125+row*48
   frame(silver,x,y,69,34);r('#6083a2',x+5,y+5,59,24)
   r(ice,x+8,y+7,25,5);r(white,x+8,y+14,11,11)
   r(silver,x+30,y+33,7,9);r(iron,x+14,y+42,41,3)
 }
 for(let i=0;i<3;i++)r('#5e4941',301,236+i*7,177,3.8)
}
function restaurant({r,wall,pane,bright,write,table,oval,doors,lamp},id){
 const side=id==='hung-side'
 wall('#cd837b')
 r('#935a54',0,239,512,17)
 r('#4f392e',51,35,382,32);r('#e4b85e',55,38,374,26)
 bright(side?'Hung':'Restaurante Chino Hung',242,52,345,21,'#783c36','Georgia','italic')
 if(side){
   doors(95,83,320,173,oak)
   write('HUNG',252,111,196,16,cream)
   for(const x of [61,451])lamp(x,104)
 }else{
   for(const [x,w] of [[43,192],[283,111]]){
     pane(x,86,w,94,iron)
     table(x+w*.5,149,w*.7,29,white)
     oval('#f2ca65',x+w*.5,117,6,9)
   }
   r('#714c43',447,154,53,102)
 }
}

function yoga({r,pane,doors,wall,write,bright,oval,line,leaves}){
 wall('#e5bba0');r('#d8aa8d',0,231,512,25)
 r('#edd9b2',50,32,429,18)
 pane(70,87,369,153,'#a8b99a',4)
 doors(147,92,139,159,'#92a48a')
 r('#a3b595',75,215,361,24)
 r('#496954',156,81,207,36)
 bright('KUSHALA',256,96,164,22,white,'Georgia','normal')
 write('YOGA   ·   BIENESTAR',257,111,128,8,cream)
 for(let j=0;j<68;j++){
   const x=60+(j*73)%397,y=52+9*Math.sin(j*1.7)
   oval(j%3?'#3c5a45':green,x,y,21,8)
   oval([rose,cream,white,'#774054'][j%4],x+4,y-5,6,5)
 }
 for(const x of [59,455]){
   line('#66523d',x,51,x,136,5)
   for(let j=0;j<12;j++)oval(j%2?green:cream,x+3*Math.sin(j),62+6*j,7,5)
 }
 for(const x of [39,477])leaves(x,219)
}
function cycles({r,wall,pane,doors,bright,line,oval,leaves}){
 wall('#5c6160')
 r(iron,10,5,493,58)
 bright('UJI',164,28,102,36,'#ffe85f','Arial','italic bold')
 bright('BIKE',299,28,157,36,white,'Arial','italic bold')
 for(let i=0;i<32;i++)r(i%2?white:iron,16+15*i,53,15.2,21)
 pane(18,76,327,154,silver);doors(353,76,141,177,iron)
 for(const [x,y,col] of [[99,189,'#eb783a'],[248,153,'#dfdebe']]){
   for(const s of pair){
     oval(silver,x+s*47,y,34,32);oval(dark,x+s*47,y,29,27)
     for(let k=0;k<8;k++)line(greyInk,x+s*47,y,x+s*47+28*Math.cos(k*.785),y+27*Math.sin(k*.785),1)
     oval(white,x+s*47,y,3,3)
   }
   for(const [u,v,a,b] of [[-47,0,0,0],[-47,0,-12,-32],[-16,-47,0,0],[0,0,30,-32],[-12,-32,30,-32],[47,0,25,-49]]){
     line(col,x+u,y+v,x+a,y+b,4)
   }
   r(iron,x-29,y-51,25,6);r(cream,x+18,y-53,21,4)
 }
 leaves(26,227)
}
function groceries({wall,r,pane,doors,write,oval,stock}){
 const veg=['#8faa46','#efba4a','#cc4638','#a85a40','#ffdc91','#6b7c37']
 wall(white)
 for(let j=0;j<21;j++)for(const y of [15,64])oval(veg[j%6],16+j*24,y,10,8)
 write('FRUTAS Y VERDURAS',256,31,341,16,'#853b24')
 write('ALIMENTACIÓN Y CARNICERÍA',256,48,426,17,'#853b24')
 doors(58,79,235,174,white);pane(294,79,158,162,white)
 stock(300,112,148,121,veg)
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){
   oval(veg[(i+j)%6],317+i*19,113+j*25,8,6)
   r(green,302,119+j*25,144,6)
 }
 for(let j=0;j<7;j++)for(const x of [24,480])oval(veg[(j+3)%6],x,87+23*j,14,9)
}
function lobby({wall,r,doors,pane,blind,write}){
 wall(white)
 r('#d4cec3',4,70,153,186);doors(30,75,97,181,iron)
 write('58',78,55,33,13,iron)
 blind(171,59,129,196,'#76726e',24)
 pane(325,76,175,114,white,4)
 r(stone,0,237,512,19)
}

// The blue band is continuous over all three cadastral edges.
function garage({r,wall,write,bright,pane,glass,frame,stock,oval,doors},id){
 const wing=id==='morales-side',left=id==='morales-office'
 wall('#f3f2e9');r('#193c82',0,188,512,68);r(blue,0,6,512,11)
 if(left){
   doors(38,75,131,177,iron)
   pane(259,74,191,64,white,4,true)
   return
 }
 const x=wing?344:44,w=wing?116:416
 r(iron,x-3,73,w+6,186);glass(x,78,w,177)
 stock(x+6,105,w*.31,125,[rose,red,silver,cream,iron])
 r(stone,x,79,w,8)
 const u=x+w*.644
 r(wing?'#7d9299':'#e6e2d7',u-w*.289,192,w*.54,39)
 r(iron,u-w*.219,151,w*.39,42)
 r(ice,u-w*.195,159,w*.345,33)
 for(const a of pair){
   oval(white,u+w*.19*a,207,w*.067,6);r(iron,u+w*(a*.208-.051),229,w*.094,17)
 }
 if(wing){
   pane(168,72,107,61,white,6,true)
   r(blue,0,31,238,32)
   bright('AUTO REPARACIONES MORALES',119,48,217,15,white)
   r(white,31,72,22,64);frame(blue,31,72,22,64)
   write('M',42,99,16,18,blue)
 }else{
   bright('MORALES',257,49,304,24,blue)
 }
}

export function trimSouthRow(store,b,depth){
 const id=store.panel||store.id
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 if(id==='royalty'){
   header(wine,67);posts(oak,[18,172,182,317,328,494],74,202)
   light([51,211,313,452]);knob(240)
   for(const x of [90,422]){
     shade(cream,69,1.48,x,172,cream,.3)
     b(oak,x,158,1.02,4,179,.052)
   }
 }else if(id==='kids-us'){
   header(red,68,256,199);posts('#856855',[209,303],123,252,4)
   for(const x of [94,419]){
     header(stone,214,x,102,.278);posts(cream,[x-47,x+47],66,214,3)
   }
   knob(261)
 }else if(id==='cristobal-floro'){
   header(red,11,256,511,.412);header(white,62,256,511,.411)
   posts(white,[26,202,223,490],94,248,4);header(green,96,259,470)
   b(green,14,106,.295,6,36,.498);knob(109)
 }else if(id==='spezia'){
   posts(stone,[15,156,306],83,254,19);header(dark,101,351,313)
   header(cream,46);light([66,141],23);knob(276)
 }else if(id==='claudio'){
   posts(tile,[19,306],83,253,16);posts(white,[119,209],85,244,4)
   header(white,41,162,291,.29);header(white,84,162,291,.31)
   for(let j=0;j<12;j++)b([blue,white,red,white][j%4],31,55+j*8,.227,14,9,.163,.147)
   for(const y of [48,151])b(iron,31,y,.198,23,7,.237)
   knob(189)
 }else if(id==='inter-shopping-benicassim'||id==='shopping-side'){
   header(blue,36,256,512,.254);header('#374887',75,256,512,.254)
   posts(silver,id==='shopping-side'?[12,175,334,499]:[12,154,289,314,505],82,246,4)
   if(!store.corner)knob(408)
 }else if(id==='dormoa'||id==='colchon-side'){
   header(navy,29,256,512,.29);header(navy,73,256,512,.344)
   if(!store.corner){
     posts(navy,[9,130,246,331,402],73,252,5)
     header(white,240,130,244,.241);knob(358)
   }else posts(navy,[9,254,504],73,245,8)
 }else if(id==='beep-benicasim'){
   header(dark,13,256,466,.4);header(dark,74,256,466,.35)
   posts(iron,[40,309,317,461],80,238,5)
   posts('#df8d55',[18,483],76,249,21);knob(391)
   for(let i=0;i<3;i++)b('#9d6c51',388,238+i*7,.16+i*.14,180,7,.241)
   b(white,468,68,.369,6,29,.473)
 }else if(id==='chino-hung'||id==='hung-side'){
   header(oak,34,242,383,.28)
   if(!store.corner){
     for(const [x,w] of [[139,192],[338,111]]){
       header(iron,86,x,w);header(iron,178,x,w,.26)
       posts(iron,[x-w/2,x+w/2],86,179,4)
     }
     b(cream,453,51,.315,6,34,.5)
   }else{
     posts(oak,[95,255,415],82,252,8);knob(270)
   }
 }else if(id==='kushala'){
   posts('#9fae96',[70,150,281,438],90,241)
   shade('#e6c9a1',32,.82,263,417,cream)
   for(let j=0;j<20;j++){
     const x=70+j*20
     b(green,x,57,.171,23,14,.126,.28)
     b(j%2?rose:cream,x+3,57+j%3*3,.253,8,7,.08,j*.82)
   }
   knob(208)
 }else if(id==='castello-fruit'){
   header(white,71);posts(white,[57,175,293,451],80,243,4)
   for(let j=0;j<4;j++)b(green,382,124+27*j,.17,148,5,.23)
 }else if(id==='castello-porch'){
   header(silver,58,235,134);posts(white,[325,410,498],76,190)
   header(stone,191,413,183)
 }else if(id==='ujibike'){
   const d=Math.min(1.34,depth)
   shade(cream,56,d,256,482,iron,.343)
   for(let j=0;j<16;j++)b(iron,38+j*30,57+13*d,.07+d*.49,15,6,d,0,.343)
   posts(silver,[19,343,494],79,231);knob(412)
 }else{
   header(blue,11,256,512,.375)
   const left=id==='morales-office',wing=id==='morales-side'
   posts(white,left?[38,169]:wing?[344,460]:[40,466],77,252,5)
   if(!left){
     const x=wing?402:252
     header(iron,73,x,wing?119:425,.312);light([x],51)
     if(wing)header(blue,30,119,238,.18)
   }
 }
}

export function southBalcony(store,slab,length,bays,level,floor){
 const {id}=store,y=level*floor
 const shop=id==='inter-shopping-benicassim'||id==='claudio',rail=id==='kushala'||id==='ujibike'
 if(id==='dormoa'||id==='auto-reparaciones-morales-sl'){
   const margin=length*.45
   slab(brick,0,y+.142,.16,length,.304,.35)
   for(const s of pair)slab(brick,margin*s,y+level*.5,.087,.257,level,.213)
   if(id==='dormoa'&&!store.corner){
     const w=Math.min(2.4,length*.104),x=length*-.192
     slab('#645348',x,y+level*.48,.18,w,level*.717,.16)
     for(let i=0;i<10;i++){
       const u=x+w*((i+.5)/10-.5)
       for(let j=0;j<6;j++){
         const k=(i+j)%2?1:-1
         slab(cream,u,y+level*(.18+.119*j),.293,w*.055,level*.132,.077,0,k*.32)
       }
     }
   }
 }else if(shop||rail||id==='royalty'||id==='cristobal-floro'){
   const count=rail?Math.max(1,Math.round(length/5.75)):1
   const span=length/count,w=span-.13,col=rail?'#773e43':iron
   for(let j=0;j<count;j++){
     const x=(j+.5)*span-length*.5,d=shop?.813:rail?.764:.526
     slab(shop?rose:stone,x,y+.015,d*.48,w,.213,d+.075)
     for(const t of [.22,.89,1.048])slab(col,x,y+t,d,w,.044,.052)
     const n=Math.ceil(w/(rail?.59:.214))
     for(let k=0;k<=n;k++){
       slab(col,x+w*(k/n-.5),y+.621,d,.033,.886,.036)
       if(rail&&k<n)for(const a of pair){
         slab(col,x+w*((k+.5)/n-.5),y+.553,d,.024,Math.hypot(w/n,.67),.025,0,a*Math.atan2(w/n,.67))
       }
     }
     for(const a of pair)slab(col,x+a*w*.49,y+1.048,d*.5,.058,.049,d)
   }
 }else return false
 return true
}
