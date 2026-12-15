import {frontTools} from './frontTools.js'

const white='#fffdf3',ivory='#eddfc9',ink='#29272a',wood='#834f32',brown='#583626'
const gold='#ecc574',pine='#336748',blue='#215792',steel='#696b68',sky='#638a97'
const berry='#ac3b55',lemon='#e7b739',jade='#0c774e',mint='#82c7a6',pink='#f4a8ba'
const orange='#d24e20',red='#b03931',gray='#5a5653',night='#263043'

export function ribaltaElevation(id,tools){
 const {c,r,write,beam,wall,bright,pane,doors,lamp,stock,glass,shade,oval,leaves}=frontTools(tools)
 const smallGoods=[gold,blue,mint,white,berry,lemon]
 function flower(x,y,k=1){
   for(let j=0;j<7;j++){
     const a=j*6.283/7
     oval('#f5cc39',x+6*k*Math.cos(a),y+6*k*Math.sin(a),4.3*k)
   }
   oval('#804824',x,y,k*4)
 }
 function cross(x,y,w,col=white){
   r(col,x-w/2,y-w/6,w,w/3);r(col,x-w/6,y-w/2,w/3,w)
 }
 function planks(x,y,w,h,n){
   for(let j=0;j<n;j++){
     r([wood,'#a56c43','#8b573b'][j%3],x+j*w/n,y,w/n-.7,h)
     r('#dea77a80',x+j*w/n+1,y,.94,h)
   }
   r(brown,x,y-5,w,5)
 }
 function arch(x,y,w,h){
   c.save()
   c.beginPath()
   c.arc(x+w/2,y+w/2,w/2,Math.PI,0)
   c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath()
   c.clip()
   pane(x-1,y-2,w+2,h+2,steel,2)
   r(white,x,y+w/2,w,4)
   for(let j=0;j<5;j++){
     c.save();c.translate(x+w/2,y+w/2);c.rotate((j-2)*.564)
     r(white,-.85,-w/2,1.7,w/2);c.restore()
   }
   c.restore()
 }
 if(id==='coaliment'){
   wall('#ddd4bd')
   pane(16,54,480,184,steel,8)
   doors(25,66,182,188,white)
   r('#a3aa9f',214,76,275,166)
   glass(218,82,267,149)
   stock(234,84,108,140,smallGoods)
   r('#f8f6e5',352,94,129,130)
   for(let i=0;i<3;i++){
     r('#6c99ae',357+40*i,100,36,101)
     r('#def1f5',364+40*i,102,4,91)
   }
   r(red,347,184,144,42)
   write('H E L A D O S',418,204,120,15,white)
   for(const x of [65,159]){
     r(orange,x-19,120,38,19);write('ABRIR',x,130,32,8,white)
   }
   beam(2,4,508,53,orange)
   bright('Coaliment',142,31,237,44,white)
   r(white,281,11,2,39)
   write('SUPERMERCADO',398,20,199,15,white)
   write('MONTEMAR',396,40,198,21,white)
 }else if(id==='hula-hula-bar'){
   wall(ink)
   for(let i=0;i<6;i++)pane(7+83*i,69,80,164,'#474138',2)
   doors(172,68,85,186,ink)
   for(const x of [12,342]){
     planks(x,183,157,66,26)
     r(ink,x+16,88,84,69)
     r('#607e75',x+18,91,80,62)
     r('#678c54',x+18,113,80,40)
     r('#ebdca4',x+21,123,73,2)
   }
   beam(0,1,512,66,'#292723')
   for(const y of [6,61])r('#ba8a50',6,y,500,2)
   bright('Hula Hula',244,35,201,43,gold,'Georgia','bold italic')
   write('SPORTS BAR',73,25,114,15,ivory)
   write('T V',72,45,75,18,gold)
   write('TAPAS',426,24,106,17,gold)
   write('Y MÁS',426,45,93,15,ivory)
 }else if(id==='casa-sergio'){
   wall('#efe3cb')
   for(let i=0;i<6;i++){
     pane(8+i*83,62,81,184,white,3)
     if(i!==3)planks(9+i*83,163,78,82,16)
   }
   doors(256,72,81,183,white)
   for(const x of [34,410]){
     r(brown,x,89,61,72);r('#23292a',x+3,92,55,66)
     write('Menú',x+30,106,42,13,white,'Georgia','italic')
     for(let j=0;j<5;j++)r(ivory,x+10,118+j*7,41-j%2*13,1)
   }
   beam(6,6,500,50,white)
   for(const y of [11,48])for(const x of [22,374])r(blue,x,y,114,2)
   bright('Casa Sergio',254,31,228,35,blue,'Georgia','italic bold')
   for(const x of [77,436])lamp(x,31)
 }else if(id==='frutas-paradis'){
   wall('#eee7d2')
   pane(8,64,489,173,pine,8)
   doors(202,61,117,193,white)
   for(const x of [12,323])for(let j=0;j<3;j++){
     const v=124+43*j
     r(wood,x,v,174,35)
     for(let i=0;i<3;i++){
       const u=x+2+57*i
       r('#ba9056',u,v+4,55,28)
       const col=['#c0342b','#80a62e','#e7c941','#df741f','#813c4b','#457546'][j+i+(x>20?1:0)]
       for(let s=0;s<8;s++){
         const t=u+7+(s%4)*13
         oval(col,t,v+(s<4?5:15),7)
         oval('#fff1b980',t-3,v+(s<4?2:12),1.8)
       }
       r('#fff6de',u+16,v+20,22,10)
       r('#5f4b39',u+19,v+24,14,2)
     }
   }
   beam(7,5,498,52,white)
   write('FRUTAS Y VERDURAS',121,30,209,18,ink)
   bright('PARADÍS',365,30,209,39,ink)
   for(const x of [38,474])leaves(x,112)
 }else if(id==='estetica-152'){
   wall('#f6f0e2')
   doors(40,71,113,181,white)
   for(let j=0;j<3;j++){
     const x=164+108*j
     pane(x,71,102,156,white,1)
     r('#f9efddd5',x+4,112,94,95)
     flower(x+51,151,1.9)
     write(['Masajes','Manicura','Estética'][j],x+51,190,85,15,gray,'Georgia','italic')
   }
   beam(2,4,508,62,white)
   for(const [x,w,s] of [[73,127,'Tratamientos'],[210,113,'Depilaciones'],[328,84,'Masajes'],[446,98,'Manicura']])
     write(s,x,34,w,20,gray,'Georgia','italic')
   for(const x of [144,274,383])flower(x,34,.91)
   for(const x of [4,495])r(blue,x,70,13,186)
 }else if(id==='prensa-152'){
   wall('#efe1c9')
   pane(12,66,488,169,white,7)
   stock(25,86,191,145,smallGoods)
   doors(222,69,111,186,white)
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
     const x=343+38*i,y=88+j*46
     r(white,x,y,35,42)
     r(i%2?berry:blue,x+1,y+2,33,6)
     r(smallGoods[(i+j)%6],x+3,y+11,21,14)
     for(let k=0;k<3;k++)r(steel,x+3,y+29+k*3,25,1)
   }
   beam(4,3,504,51,white)
   write('REGALOS',105,29,177,29,pine)
   write('ARTÍCULOS DE PLAYA',344,29,288,21,jade)
   r(mint,6,53,500,24)
   write('PRENSA   ·   REVISTAS',264,65,283,15,pine)
 }else if(id==='pasteleria-152'){
   wall(ivory)
   doors(185,63,143,190,white)
   for(const x of [15,336]){
     pane(x,68,163,181,white,2)
     r('#fff0d6',x+6,133,151,86)
     for(let j=0;j<3;j++){
       const y=145+j*27
       for(let i=0;i<6;i++){
         const a=x+18+24*i
         oval(j===1?brown:'#de9849',a,y,11,7)
         oval(i%2?pink:white,a,y-3,8,3.8);oval(berry,a+3,y-6,2.4)
       }
       r(steel,x+4,y+8,155,3)
     }
     r(pink,x+4,220,155,25)
   }
   beam(2,4,508,54,pink)
   write('PASTELERÍA',256,31,319,37,night,'Georgia')
   for(const x of [51,463]){
     r(night,x-13,27,26,22)
     for(let k=-2;k<3;k++)r(white,x+5*k,30,2,16)
     for(const i of [-1,0,1]){
       oval(night,x+11*i,i?24:17,11,9)
       oval(white,x+11*i,i?24:17,8,6)
     }
     oval(berry,x,11,3.5)
   }
 }else if(id==='lucuma-beach'){
   wall('#ded3be')
   for(let j=0;j<4;j++)pane(12+123*j,58,119,189,white,2)
   doors(137,61,239,193,white)
   for(const x of [25,392]){
     r(brown,x,174,94,64)
     planks(x,182,94,56,9)
     leaves(x+48,194)
   }
   beam(11,4,490,58,'#674635')
   bright('L Ú C U M A',237,33,210,29,white)
   write('BEACH',413,34,101,21,gold)
   oval(gold,73,30,22,18)
   oval(brown,77,34,12,10)
   oval('#749051',84,14,13,4)
 }else if(id==='thelma'){
   wall('#eee0cc')
   pane(11,54,300,182,white,3)
   doors(312,54,190,201,white)
   for(const x of [23,118,216]){
     oval('#a48664',x+43,131,38,53)
     oval('#a5b3ad',x+43,131,34,48)
     r('#dee5da65',x+31,92,11,77)
     r(ink,x+33,181,19,43)
     oval(gray,x+42,216,36,6)
     r('#383338',x+10,151,64,43)
     r('#79584d',x+15,153,55,33)
   }
   r('#f5eee4cf',15,212,293,23)
   write('PELUQUERÍA',161,224,153,15,gray)
   beam(3,4,506,51,'#474747')
   bright('THELMA',195,29,268,42,white,'Georgia','normal')
   write('UNISEX',404,31,122,22,ivory,'Arial','normal')
 }else if(id==='farmacia-azulmar'){
   wall('#dfc7a6')
   for(let j=0;j<12;j++)for(let i=-1;i<13;i++){
     const x=42*i+(j%2)*18,y=42+j*18
     r(['#ddc9aa','#e6d6be','#cfb690','#d9be98'][(i+7+3*j)%4],x,y,41,17)
   }
   for(const x of [40,168]){
     arch(x,56,108,197)
     r(jade,x+4,148,100,12);cross(x+55,155,9)
     r(steel,x+48,164,3,44)
   }
   for(const x of [316,405]){
     pane(x,69,67,140,white)
     stock(x+6,91,55,94,[jade,sky,white])
     r(jade,x+3,156,61,13);cross(x+33,162,9)
   }
   beam(7,5,498,46,jade)
   for(const x of [55,457])cross(x,28,35)
   bright('F A R M A C I A',256,28,319,35,white)
 }else if(id==='b-i-ptanegra'){
   wall('#ede6d9')
   for(let j=0;j<5;j++)pane(12+98*j,73,94,167,white,2)
   doors(205,74,103,179,white)
   for(const x of [28,407]){
     beam(x,106,76,108,brown)
     r(ink,x+4,109,68,101)
     write('Menú',x+38,123,54,16,white,'Georgia','italic')
     for(let j=0;j<10;j++)r(ivory,x+10,144+j*6,48-j%4*4,1.3)
   }
   for(let i=0;i<25;i++){
     beam(7+i*20,13,16,43,i%2?white:ivory)
   }
 }else if(id==='tele-y-salva'){
   wall('#f6ecd8')
   pane(18,58,477,182,white,6)
   for(const x of [22,337]){
     planks(x,155,152,85,27)
     for(let j=0;j<8;j++)r('#eae3bf92',x+20*j,62,7,86)
   }
   doors(182,59,146,194,white)
   for(const x of [50,462])lamp(x,114)
   beam(15,3,482,55,white)
   bright('Tele y Salva',257,33,333,39,blue,'Georgia','bold italic')
   for(const x of [62,449]){
     r(blue,x-33,42,66,2)
     r(blue,x-22,49,44,2)
     oval('#d99743',x,32,12,9)
   }
 }else if(id==='autoservicio-heliopolis'){
   wall('#e5dcc8')
   doors(193,62,127,190,steel)
   for(const x of [12,328]){
     pane(x,69,167,164,white)
     stock(x+7,85,153,138,smallGoods)
     r(white,x,142,167,18);r(red,x,148,167,8)
   }
   beam(3,3,506,61,white)
   for(const x of [6,438]){
     r(red,x,6,68,54);write('H',x+34,34,53,37,white,'Georgia','italic bold')
   }
   write('AUTOSERVICIO',256,18,278,20,ink)
   bright('HELIÓPOLIS',256,44,306,31,ink)
 }
}

export function ribaltaTrim({id},b,depth){
 const post=(color,xx,top=64,w=5)=>{for(const x of xx)b(color,x,(top+255)/2,.102,w,255-top,.128)}
 const ledge=(col,x,y,w,z=.24,h=6)=>b(col,x,y,z*.5,w,h,z)
 function awning(col,y,x=256,len=500,d=1.39){
   const z=Math.min(d,depth)
   b(col,x,y,z*.5,len,5,z,0,.135)
   b(col,x,y+11,z-.026,len,11,.041)
   for(const u of [-1,1])b(white,x+u*(len*.5-5),y-2,z*.5,4,4,z,0,.135)
 }
 ledge(white,256,2,511,.186,4)
 if(id==='coaliment'){
   post(steel,[15,207,492],57,6)
   ledge(orange,256,57,507,.32,4)
   for(const x of [105,127])b(steel,x,166,.187,4,49,.082)
   b(white,418,238,.246,140,6,.47)
 }else if(id==='hula-hula-bar'){
   post(ink,[5,171,339,504],64,7)
   ledge('#332d27',256,65,508,.422)
   for(const x of [71,245,436])b(gold,x,68,.306,39,2,.084)
 }else if(id==='casa-sergio'){
   post(white,[6,89,253,420,505],56,6)
   ledge(white,256,57,511,.54)
   for(let i=0;i<13;i++)b(white,16+i*40,57,.29,5,12,.63)
 }else if(id==='frutas-paradis'){
   post(pine,[6,199,320,504],58,6)
   for(const x of [94,407])for(let i=0;i<3;i++){
     const z=.106+.087*i
     b(wood,x,155+i*43,z,171,5,z*1.77)
   }
 }else if(id==='estetica-152'){
   post(blue,[8,498],62,15)
   ledge(ivory,256,67,494,.432)
   for(const x of [218,326,434])ledge(white,x,228,104,.298)
 }else if(id==='prensa-152'){
   post(blue,[5,507],61,11);awning(mint,77)
   for(let j=0;j<10;j++)b(white,28+j*50.3,76,.656,2,3,1.32,0,.135)
 }else if(id==='pasteleria-152'){
   post(white,[8,180,331,504],61,8)
   ledge(pink,256,59,501,.248)
   for(const x of [97,419])ledge(white,x,240,154,.419)
 }else if(id==='lucuma-beach'){
   post(white,[8,132,379,504],62,8)
   ledge(brown,256,62,509,.468)
   for(let j=0;j<32;j++)b(wood,15+j*15.46,63,.283,2.4,6,.591)
 }else if(id==='thelma'){
   post(white,[7,309,503],55,7)
   ledge(gray,256,55,507,.321,4)
   for(const x of [385,430])b(steel,x,168,.19,4,56,.084)
 }else if(id==='farmacia-azulmar'){
   ledge(jade,256,52,496,.33,5)
   for(const x of [40,168]){
     post(ivory,[x,x+108],111,6)
     for(let j=0;j<18;j++){
       const a=Math.PI*(j+.5)/18
       b(ivory,x+54+54*Math.cos(a),110-54*Math.sin(a),.101,10,7,.166,a-Math.PI/2)
     }
   }
   for(const x of [350,439])ledge(ivory,x,210,73,.298)
 }else if(id==='b-i-ptanegra'){
   post(white,[6,201,310,505],62,8)
   awning('#dcc8a4',68)
   for(let j=0;j<30;j++)b('#faf1d5',15+j*16.62,85,Math.min(1.364,depth),14,3,.04)
 }else if(id==='tele-y-salva'){
   post(white,[9,182,330,502],59,8)
   ledge(white,256,56,508,.41)
   for(const x of [98,411])ledge(wood,x,154,152,.223)
 }else if(id==='autoservicio-heliopolis'){
   post(white,[6,186,323,506],65,8)
   ledge(red,256,66,509,.344,5)
   for(const x of [221,288])b(steel,x,168,.175,6,48,.124)
 }
}
