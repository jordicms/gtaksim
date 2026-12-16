import {displayTrim,lobby} from './shopDraw.js'
const white='#fbfaf3',cream='#f1e4ce',stone='#b79e84',sand='#d8bea1',clay='#aa6247',
 peach='#e6ac8b',pink='#eac3af',iron='#363b3e',black='#1b1b1e',silver='#a7afb1',
 bronze='#674739',wood='#946841',blue='#1263a1',sky='#80d9fe',bottle='#3d644d',
 moss='#617156',leaf='#8b9b48',olive='#8b8967',yellow='#f8b457',red='#c43a48'

export const caminsPanels={
 ofelia:home,'butterfly-nails':nails,'butterfly-portal':t=>lobby(t,'10',cream,'#938c7f'),
 'hotel-eco-avenida':porch,'eco-room':room
}

// Three hanging baskets at each side of the entrance. The stems and
// petals form light patches from the far end of Quatre Camins too.
function baskets({oval,line},x){
 for(let j=0;j<3;j++){
   const y=114+j*43
   for(let i=0;i<5;i++){
     line(bronze,x-12+6*i,y,x,y+18)
     oval(i%2?moss:bottle,x+5*i-10,y-5,6,9)
   }
   for(let i=0;i<16;i++){
     const a=i*2.4
     oval(i%3?white:cream,x+12*Math.sin(a),y-6-i*.73+4*Math.cos(a),3.7,4.4)
   }
 }
}
function home(t){
 const {r,wall,pane,write,tile,diamond,oval,line,sign,leaves}=t
 wall('#b6b5aa')
 r('#aaa99e',0,197,512,59);r('#797467',0,245,512,11)
 for(let x of [28,397]){
   r(iron,x,78,87,137);pane(x+4,82,79,128,'#545344',3)
   for(let j=0;j<5;j++)r(iron,x,88+j*27,87,2)
   diamond(x+1,79,85,134,'#202228b5',10)
   r(cream,x-3,215,93,4)
 }
 r('#36352e',160,66,192,190)
 pane(165,76,96,171,bronze,2)
 r('#4a342978',170,85,89,145);r('#b58d60',176,146,78,4)
 for(let j=0;j<6;j++){
   const x=182+13*j
   line('#403632',x,80,x,92+j%3*9)
   oval('#ffe8b5',x,98+j%3*9,6,8)
   oval(j%2?cream:sand,x,138,4,8)
 }
 leaves(186,226);leaves(242,200)
 r(olive,259,71,91,178)
 for(let x=261;x<350;x+=4)r('#403f3880',x,71,1.3,178)
 r('#655e4c',261,96,87,115);r('#424836',264,101,81,106)
 for(let i=0;i<15;i++){
   const x=271+(i*27)%65,y=117+(i*31+i*i*3)%74
   line(leaf,x,y,311,201)
   oval(i%3?moss:leaf,x+6,y+11,7,5)
   for(let k=0;k<6;k++)oval([clay,'#edd3bf','#dc6b65',white,'#eca85b'][i%5],x+5*Math.sin(k),y+7*Math.cos(k),4,5)
   oval(yellow,x,y,3)
 }
 for(let x of [267,337])r(bronze,x,226,5,21)
 for(let j=0;j<3;j++)r(moss,265,215+j*5,78,4)
 r(black,171,19,170,7)
 for(let i=0;i<23;i++)r('#ada99c',172+i*7.5,19,2,7)
 tile(154,0,204,8,7,9,'#7742318a')
 for(const [j,l] of [...'OFELIA'].entries()){
   write(l,190+j*26.6,47,19,27,bronze,'Georgia','normal')
   write(l,189+j*26.6,46,19,27,'#3a2f28','Georgia','normal')
 }
 sign('20',366,78,22,18,wood,cream)
 for(const x of [138,374])baskets(t,x)
}
function butterfly({c,oval,r,line},x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 for(let k of [-1,1]){
   c.save();c.scale(k,1)
   c.beginPath();c.moveTo(0,0)
   c.bezierCurveTo(8,-38,44,-49,70,-53)
   c.bezierCurveTo(52,-29,75,-3,36,4)
   c.bezierCurveTo(61,14,44,37,35,48)
   c.bezierCurveTo(26,35,16,65,0,20)
   c.closePath();c.fillStyle=black;c.fill()
   for(let j=0;j<5;j++){
     const a=j*.228-.36
     c.save();c.rotate(a)
     oval(j%2?'#1580c4':'#53c7f5',32,-19,21-j*1.6,5)
     c.restore()
     oval(white,56-j*.83,-36+j*7,2.1,2.6)
   }
   for(let j=0;j<3;j++)oval(j%2?blue:sky,10+j*10,13+j*3,6,15)
   for(let j=0;j<5;j++)oval(white,10+j*6,31+j%2*4,2.3,2)
   line(black,0,-12,9,-25,2)
   c.restore()
 }
 r(iron,-2,-12,4,40);oval(black,0,-11,5)
 c.restore()
}
function nails(t){
 const {r,wall,pane,doors,bright,write}=t
 wall('#9e9d9a')
 pane(70,59,236,182,silver,1)
 doors(304,59,182,190,silver)
 r('#f0efef9e',76,64,222,170)
 r('#8dabc283',310,65,169,174)
 butterfly(t,187,129,1.12);butterfly(t,396,136,.52)
 write('Salón de Belleza',186,209,187,23,'#302b34','Georgia','italic')
 r(black,52,10,445,43)
 bright('Butterfly Nails',197,32,264,37,white,'Georgia','italic')
 write('Salón de Belleza',417,32,132,15,sky)
 r(black,4,58,56,48)
 butterfly(t,32,78,.32);write('Butterfly',32,98,50,9,white,'Georgia','italic')
 r(iron,59,243,235,8)
}
function porch(t){
 const {r,wall,pane,doors,bright,write,oval,line,lamp,tile}=t
 wall('#73574b')
 r(peach,0,0,512,37)
 for(let j=0;j<2;j++)r(white,0,2+j*13,512,6)
 for(let x=12;x<510;x+=42)r(white,x,0,2,22)
 r(cream,0,29,512,20);r('#443f39',0,48,512,33)
 doors(13,57,79,190,white)
 for(let x of [112,208,304,400]){
   pane(x,74,96,145,bronze,3)
   r('#59453478',x+3,81,91,126)
   // Painted fans behind the white columns stay visible at medium distance.
   r(white,x+47,49,2,21)
   oval(cream,x+48,70,7,6)
   for(let k of [-1,1])line(white,x+48,70,x+48+k*29,70+k*3,4)
   r(white,x-4,38,10,190)
 }
 r(sand,105,183,407,73);tile(105,183,407,73,23,16,'#7b695d8a')
 for(let j=0;j<92;j++){
   const x=111+4.3*j,y=167+14*Math.sin(j*.68)
   oval(j%2?bottle:leaf,x,y,7,20)
   if(j%4===0)oval(red,x,y-14,4,8)
 }
 for(let x=105;x<511;x+=7)r(white,x,143,4,58)
 for(let y of [145,188])r(white,102,y,410,6)
 r(white,96,68,12,187);lamp(101,58)
 r(blue,5,6,26,137)
 for(const [j,l] of [...'HOTEL'].entries())bright(l,18,21+j*26,20,23,white)
 r(blue,34,41,64,22);write('AVENIDA',66,52,60,14,white)
}
function room({wall,r,pane,tile}){
 wall(peach);r(stone,0,153,512,103)
 tile(0,153,512,103,71,26,'#eee1c6a9')
 r('#b56146',0,142,512,12)
 pane(82,42,348,100,white,2,true)
 for(let i=0;i<=14;i++)r(iron,81+24.8*i,42,4,100)
 for(let y of [51,100,129])r(iron,81,y,352,3)
}

export function caminsTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'ofelia':
   posts(iron,[28,115,397,484],78,216,3)
   for(let x of [72,440]){
     header(stone,215,x,98,.243)
     posts(iron,[x-14,x+14],81,212,1.3)
     for(let j=0;j<5;j++)b(iron,x,88+j*27,.097,89,1.61,.046)
   }
   for(let x of [138,374])for(let j=0;j<3;j++){
     const y=114+j*43
     for(let k of [-1,1])b(bronze,x+6*k,y+8,.157,1.1,21,.167,k*.72)
     b(moss,x,y,.164,19,7,.25)
     for(let i=-1;i<=1;i++)b(i?white:cream,x+i*7,y-7+i*.89,.178,6,6,.12)
   }
   posts(bronze,[159,352],66,255,4)
   header(iron,66,256,200);light([208,302],30,iron)
   // Step the parapet without changing the rectangular warehouse plan.
   for(let j=0;j<4;j++){
     b('#b5b4aa',256,-4-j*6,.032,375-62*j,7,.21)
     b(clay,256,-7-j*6,.061,380-62*j,2.1,.283)
   }
   for(let x of [266,337])b(bronze,x,242,.346,4,27,.379)
   for(let j=0;j<4;j++){
     b(moss,302,231,.161+j*.126,81,3.8,.11)
     b(j%2?olive:moss,302,212+j*4,.184,81,2.8,.055)
   }
   break
 case 'butterfly-nails':
   header(black,9,274,446);posts(silver,[70,304,395,486],60,244)
   knob(406);header(iron,242,184,239)
   break
 case 'butterfly-portal':
   header(cream,44);posts(stone,[44,462],42,253,13);knob(277,162,bronze)
   break
 case 'hotel-eco-avenida':
   header(white,31,306,410,1.38)
   b(cream,306,38,.768,410,11,1.41)
   for(let x of [111,207,303,399,498]){
     b(white,x,144,1.297,9,215,.333)
     b(cream,x,225,1.296,12,56,.402)
   }
   // The pickets sit outside the flower bed. The left opening remains free.
   b(stone,305,227,1.276,405,54,.43)
   for(let x=109;x<507;x+=7)b(white,x,172,1.471,3.5,64,.079)
   for(let y of [145,188])b(white,305,y,1.455,404,5,.074)
   for(let i=0;i<39;i++){
     const x=109+i*10.15,y=174+Math.sin(i*1.6)*11
     b(i%3?bottle:leaf,x,y-19,1.033,13,71,.398)
     if(i%2)b(red,x,y-54,1.136,5,9,.153)
   }
   for(let x of [159,255,351,447]){
     b(iron,x,57,.812,1.5,28,.048);b(white,x,73,.812,6,9,.188)
     for(let k of [-1,1])b(cream,x+k*9,71,.812,17,2.6,.118,k*.073)
   }
   for(let y of [-7,-17])b(white,306,y,1.353,410,4,.063)
   for(let x=102;x<511;x+=34)b(white,x,6,1.352,1.94,51,.053)
   b(white,99,162,1.29,12,180,.372)
   b(iron,99,72,1.293,9,4,.269)
   b('#fbe6ae',99,64,1.294,6,12,.216)
   b(iron,99,56,1.293,9,5,.269)
   // Base of the high HOTEL flag, above the entrance.
   b(white,18,122,.111,31,266,.115)
   b(iron,36,23,.186,3,114,.119)
   for(let y of [-34,49])b(iron,36,y,.477,2,3,.698)
   break
 case 'eco-room':
   header(clay,143,256,506)
   for(let i=0;i<=14;i++)b(iron,81+24.8*i,92,.141,5,100,.04)
   for(let y of [51,100,129])b(iron,256,y,.141,352,3,.036)
   break
 }
}

export function caminsBalcony({panel},slab,length,level,floor){
 if(panel!=='eco-room')return false
 const y=floor*level,d=.734
 slab(peach,0,y+.031,d/2,length,.199,d)
 slab(white,0,y-.042,d,length,.073,.059)
 slab(pink,-length*.5+.064,y+level*.5,d/2,.132,level,d)
 slab('#be8064',0,y+.302,d-.041,length-.121,.339,.093)
 for(let t of [.492,.97,1.053])slab(white,.047,y+t,d,length-.106,.035,.038)
 for(let i=0;i<=15;i++)slab(white,.05+(length-.17)*(i/15-.5),y+.731,d,.022,.528,.043)
 return true
}
