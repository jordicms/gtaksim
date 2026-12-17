import {displayTrim} from './shopDraw.js'

const milk='#f7f6ed',pearl='#e5e4df',steel='#adb0af',tin='#757f84',iron='#464b50',
 coal='#272b31',blue='#17589c',royal='#164989',jade='#8fb849',frost='#92d4e4',
 ochre='#d7a262',wine='#813137',rust='#a75139',red='#bc3c31',salmon='#ed9b73',gold='#e4b83a'

export const navesPanels={
 'morales-air-cooled':classics,'almacen-municipal':depot,'desert-nueve':depot,
 'servicio-gris':service,'servicio-azul':service,'servicio-alto':service,
 reformamos:builder,fobesa:lobby,'fo-vidrio':lobby,'fo-corta':offices,
 'fo-larga':offices,'fo-alta':offices,'fo-logotipo':offices,
 'aluminios-soliva':soliva,'cierva-porton':soliva,'cierva-medianera':endWall,
 'cierva-pares':pairs,'cierva-rampa':pairs,'galileo-lateral':endWall,
 'benimat-gamma':supplies,'galileo-rojo':endWall,'cierva-verde':olive,
 'peral-pizarra':endWall,'hielos-la-polar':ice,'eventos-molimar':catering,
 'motorcasim-s-l':bodywork,'peral-salmon':bodywork,'peral-letras':bodywork
}

// The same folded metal, concrete frames and barred lights are repeated
// at the two ends of the industrial estate, at different bay widths.
function folded({r},color,x,y,w,h,n){
 r(color,x,y,w,h)
 const step=w/n
 for(let j=0;j<n;j++){
   const u=x+j*step
   r('#25252e32',u,y,step*.23,h)
   r('#fffde847',u+step*.23,y,step*.16,h)
   r('#ffffff24',u+step*.39,y,step*.22,h)
 }
 r('#29283633',x,y+h-3,w,3)
}
function lights({r,pane,frame},x,y,w,h,n,col=steel,screen=false){
 pane(x,y,w,h,col,n)
 r('#dde4e536',x+4,y+4,w-8,h-8)
 if(screen){
   for(let j=1;j<3*n;j++)r(iron,x+w*j/(3*n),y+3,1.3,h-6)
   for(let j=1;j<4;j++)r(iron,x+1,y+h*j/4,w-2,1.2)
 }
 frame(col,x,y,w,h,3)
}
function notice({r,oval,line},x,y,w){
 r(milk,x,y,w,w*1.35)
 oval(red,x+w*.5,y+w*.5,w*.43,w*.43)
 oval(blue,x+w*.5,y+w*.5,w*.32,w*.32)
 line(red,x+w*.25,y+w*.25,x+w*.75,y+w*.75,w*.105)
 for(const i of [1,1.15])r(iron,x+w*.12,y+w*i,w*.76,w*.07)
}
function vintage({r,oval,line,c},x,y,w,h,body){
 // Silhouettes painted on the roller-door wall.
 c.save();c.translate(x,y);c.scale(w/100,h/50)
 oval(coal,51,43,48,3)
 oval(iron,49,26,32,25)
 oval(body,49,26,30,23)
 oval('#475962',49,24,26,19)
 line(body,49,4,50,24,3)
 line('#ffeeb480',29,19,40,9,3)
 oval(iron,50,30,48,13)
 oval(body,50,30,46,11)
 r(body,19,22,63,15)
 r(iron,3,35,94,4)
 r(milk,3,35,94,1.7)
 oval(milk,8,27,3,4)
 oval(wine,93,27,2,4)
 for(const u of [22,77]){
   oval('#383b4099',u,33,15,12);oval(body,u,32,15,10)
   oval(coal,u,38,10,10);oval(pearl,u,38,6,6);oval(tin,u,38,4,4)
 }
 r(iron,53,25,6,2)
 line('#fff0db88',31,22,68,22,1.2)
 c.restore()
}
function classics(t){
 const {r,wall,write,blind,frame}=t
 wall('#f3f1e8')
 folded(t,'#dad8df',0,0,512,55,104)
 r('#c2c1c6',0,53,512,6)
 r('#948d84',0,230,512,26)
 for(const x of [23,317])lights(t,x,74,x===23?123:152,36,6,steel,true)
 vintage(t,39,127,81,73,'#f1bc2c')
 vintage(t,326,144,82,74,'#3282bf')
 write('Morales',396,133,158,30,coal,'Georgia','bold italic')
 write('AIR COOLED',432,157,86,10,coal)
 r(royal,170,75,126,181)
 r(coal,176,81,114,175)
 blind(177,81,112,29,blue,6)
 for(let j=0;j<4;j++)r('#73757d',187+j*25,122,16,2)
 r('#54575a',183,222,102,34)
 vintage(t,195,163,74,73,'#c7925c')
 frame(blue,131,164,29,91,3)
 r('#95a3a6',134,167,23,85);r(iron,137,205,4,4)
 notice(t,301,165,14)
}
function depot(t,id){
 const {wall,r,write,blind}=t
 const main=id==='almacen-municipal'
 wall('#e6c6af')
 folded(t,pearl,0,0,512,80,main?67:17)
 r('#bb9985',0,226,512,30)
 if(!main){
   lights(t,31,103,450,62,7,tin,true)
   return
 }
 write('ALMACÉN MUNICIPAL',155,111,269,23,coal)
 write('BENICÀSSIM',155,136,172,14,iron)
 lights(t,22,154,204,37,6,tin,true)
 blind(250,148,34,108,tin,22)
 blind(325,99,164,157,steel,28)
 notice(t,294,151,20)
}
function triangle({r,line},x,y,w,h){
 r(royal,x,y,w*.2,h)
 for(let j=0;j<26;j++)r(rust,x+w*(.23+j*.029),y+h*(1-(j+1)/26),w*.03,h*(j+1)/26)
 line(milk,x+w*.24,y+h,x+w,y,2)
}
function builder(t){
 const {wall,r,write,blind}=t
 wall('#cec9be')
 r(ochre,212,69,300,187)
 folded(t,milk,0,0,512,71,79)
 r(pearl,86,8,335,55)
 triangle(t,98,15,43,39)
 write('MIGUEL ASIN',275,26,248,23,coal)
 write('C O N S T R U C C I O N S',275,48,250,14,coal)
 for(let j=0;j<3;j++){
   lights(t,17+j*63,101,49,53,2,tin,true)
   blind(17+j*63,175,49,57,steel,11)
 }
 for(const x of [229,438])lights(t,x,97,54,31,2,iron,true)
 blind(298,102,123,154,wine,31)
 r('#66272e',322,168,34,88);r('#e4b976',350,204,3,5)
 notice(t,267,166,19)
}
function fobesa({write,oval,line},x,y,w,h){
 write('Fobesa',x-w*.1,y,w*.74,h,royal,'Arial','bold')
 oval(jade,x+w*.355,y+h*.016,w*.09,h*.35)
 oval('#6f9938',x+w*.423,y-h*.28,w*.064,h*.35)
 line(milk,x+w*.28,y+h*.37,x+w*.448,y-h*.36,2)
}
function service(t,id){
 const {wall,r,blind,pane}=t
 wall(pearl)
 if(id==='servicio-gris'){
   blind(37,13,436,243,'#a4a39e',23)
   notice(t,464,88,31)
 }else if(id==='servicio-alto'){
   folded(t,pearl,0,0,512,125,24)
   lights(t,28,140,455,81,6,tin)
 }else{
   folded(t,pearl,0,0,512,58,50)
   pane(11,60,490,196,tin,9)
   for(let j=0;j<9;j++){
     const x=16+j*54
     r('#95b4c5c9',x,124,49,126)
     if(j%3===0)fobesa(t,x+24,148,46,8)
   }
   for(const y of [100,123,236])r(tin,11,y,490,3)
 }
}
function lobby(t,id){
 const {wall,r,pane,doors,write}=t
 const up=id==='fo-vidrio'
 wall(milk)
 pane(64,up?43:0,384,up?213:248,royal,6)
 for(const y of up?[99,217]:[34,91,210])r(blue,64,y,384,5)
 for(let i=0;i<6;i++)r('#2c6e9977',70+63*i,up?49:3,58,up?198:230)
 if(!up){
   doors(190,95,132,161,royal)
   r(milk,191,114,130,21)
   fobesa(t,256,125,104,17)
   r(blue,103,110,39,29);write('1·3',122,124,29,16,milk)
 }
}
function offices(t,id){
 const {r,wall}=t
 const up=id==='fo-alta'||id==='fo-logotipo',long=id==='fo-larga'||id==='fo-logotipo'
 const n=long?16:8
 wall('#efeee8')
 const y=up?76:38
 lights(t,0,y,512,123,n,royal)
 for(let j=0;j<n;j++){
   const w=512/n
   if((j+2)%5===0)r(blue,j*w,y+2,w,119)
   else if(j%3===1)r('#bbc6c6c7',j*w+4,y+4,w-5,28+7*(j%4))
 }
 for(const v of [y+8,y+30,y+119])r(blue,0,v,512,4)
 if(!up)r(steel,0,232,512,24)
 if(id==='fo-logotipo'){
   fobesa(t,127,47,194,39)
   t.write('MEDIO AMBIENTE',313,48,136,11,blue)
 }
}
function soliva(t,id){
 const {r,wall,blind,write,frame}=t
 const n=id==='cierva-porton'?1:2,w=512/n
 wall('#c9b8a4')
 folded(t,pearl,0,0,512,32,28*n)
 r(rust,0,2,512,5)
 for(let j=0;j<n;j++){
   const x=j*w
   lights(t,x+w*.07,44,w*.86,40,9,pearl,true)
   blind(x+w*.195,99,w*.61,157,j?'#8f918e':'#999c99',31)
   r(iron,x+w*.178,94,w*.644,7)
   r('#594f443f',x+w*.18,102,w*.63,8)
   if(j===1){
     const u=x+w*.566
     r(pearl,u,167,42,89);frame(iron,u,167,42,89,2)
     lights(t,u+4,172,34,32,1,steel)
     r(iron,u+6,218,6,3)
   }
 }
 if(n===2){
   r(pearl,204,154,39,23)
   write('SOLIVA',223,162,36,11,iron)
   write('ALUMINIOS',223,172,36,7,iron)
   notice(t,213,185,18)
 }
}
function endWall(t,id){
 const {wall,r,tile}=t
 const dark=id==='peral-pizarra',colored=dark||id==='galileo-rojo'
 const n=dark?5:id==='galileo-lateral'?8:4
 wall(colored?'#bcb8b0':id==='cierva-medianera'?'#ccb8a0':pearl)
 if(colored){
   folded(t,dark?'#555861':red,0,0,512,dark?220:167,85)
   r(red,0,5,512,7)
 }else if(id==='galileo-lateral'){
   folded(t,pearl,0,0,512,66,115)
   for(let j=0;j<4;j++)lights(t,27+j*128,90,66,62,4,steel,true)
 }else tile(0,0,512,256,512/n,51,'#54432d38',false)
 r('#898986',0,238,512,18)
}
function pairs(t,id){
 const {r,wall,blind}=t
 const door=id==='cierva-rampa'
 wall('#eae7dc')
 folded(t,milk,0,0,512,72,93)
 r(steel,0,69,512,5)
 for(let j=0;j<4;j++){
   if(door&&j===3)continue
   const x=30+j*128
   for(const a of [x,x+45])lights(t,a,89,29,76,1,steel,true)
 }
 r(steel,0,229,512,27)
 if(door){
   blind(395,59,103,197,'#dad9d2',30)
   r(milk,208,15,175,48)
   fobesa(t,296,39,159,35)
   notice(t,367,151,16)
 }
}
function olive(t){
 const {wall,r,blind}=t
 wall('#a09b7e')
 folded(t,milk,0,0,512,84,66)
 for(let j=0;j<3;j++){
   const x=16+j*169
   blind(x,100,141,156,'#706c42',30)
   lights(t,x+3,104,135,25,6,iron)
 }
 r('#604738',0,83,512,5)
}
function supplies(t){
 const {r,wall,write,bright,pane,oval,line}=t
 wall('#c9c5bf')
 folded(t,'#c23b2b',0,0,512,171,64)
 r('#983225',0,70,512,5)
 bright('BENIMAT',104,34,182,32,milk)
 write('Grup',223,26,38,10,milk)
 write('GAMMA',254,46,99,19,milk)
 write('AZULEJOS Y BAÑOS',411,39,177,20,milk)
 r(iron,144,76,211,180)
 pane(151,81,197,173,coal,1)
 r('#241e1dbd',155,86,188,168)
 for(let j=0;j<4;j++){
   const x=209+j*22
   line(steel,x+4,107,x-7,197,5)
   line(ochre,x+10,107,x-1,197,5)
 }
 for(const x of [165,287]){
   for(let k=0;k<4;k++){
     const y=151+28*k
     for(let j=0;j<3;j++){
       const u=x+17*j
       r([pearl,blue,gold,red][(j+2*k)%4],u,y,15,20)
       r(milk,u,y+7,15,9)
       r(milk,u-1,y-2,17,3)
       oval(royal,u+7,y+11,4,2)
     }
     r(rust,x-5,y+21,59,5)
   }
   for(const u of [x-6,x+51])r(steel,u,123,3,133)
 }
 for(let i=0;i<5;i++)r('#f3e8c9',163+i*37,98,26,3)
 r('#706354',218,226,65,30)
 lights(t,370,120,121,59,5,tin,true)
 r('#f0c64c',394,80,87,32)
 write('PINTURAS',437,96,79,12,coal)
 for(let j=0;j<4;j++){
   const x=18+26*j
   r([ochre,steel,milk,'#c98962'][j],x,142,24,90)
   r('#615744',x,142,2,90)
 }
 r(iron,13,233,113,7)
}
function ice(t){
 const {wall,r,write,blind,line,oval,tile}=t
 wall('#cebda4')
 tile(0,74,512,182,49,22,'#674b3040')
 folded(t,pearl,0,0,512,75,36)
 for(const x of [65,124]){
   r(frost,x-26,15,47,37)
   line(blue,x-26,14,x-15,4,3);line(blue,x-15,4,x+29,4,3)
   line(blue,x+21,15,x+29,4,3);line(blue,x+29,4,x+29,43,3)
   line(blue,x+21,52,x+29,43,3)
   t.frame(blue,x-26,13,47,39,3)
   line(milk,x-16,40,x-8,20,5);oval(milk,x+7,40,4,4)
 }
 write('LA POLAR',299,28,246,39,royal,'Georgia')
 for(let j=0;j<25;j++)r(royal,183+j*9,41,2,3+((j*7)%6))
 write('H I E L O  E N  C U B I T O S',299,61,243,13,blue)
 lights(t,112,81,283,31,9,tin,true)
 blind(118,121,273,135,'#a09f98',29)
 r(rust,119,180,271,5)
 blind(19,206,75,36,tin,9)
 notice(t,428,160,29)
}
function mill({line,r,oval},x,y){
 r(royal,x-22,y-1,44,41)
 for(let j=0;j<9;j++)r(blue,x-j*3,y-20+j*2,3+j*6,2.4)
 for(let j=0;j<4;j++){
   const a=Math.PI*(.17+.5*j),c=Math.cos(a),s=Math.sin(a)
   line(royal,x,y,x+c*49,y+s*40,6)
   line(royal,x+c*19+s*6,y+s*15-c*6,x+c*49+s*6,y+s*40-c*6,4)
 }
 oval(milk,x,y,5,5)
 for(let j=0;j<7;j++){
   line(blue,x-56+j*16,y+45,x-48+j*16,y+41,4)
   line(blue,x-48+j*16,y+41,x-40+j*16,y+45,4)
 }
}
function catering(t){
 const {wall,r,write,blind,tile}=t
 wall('#c0c2be')
 tile(0,92,512,164,45,20,'#4e4b424b')
 folded(t,pearl,0,0,512,96,40)
 mill(t,99,42)
 write('EVENTOS MOLIMAR',302,20,290,24,blue)
 write('A R R O C E S',302,42,220,15,blue)
 write('ESPECIALIDADES MONUMENTALES',302,59,289,12,blue)
 write('C A T E R I N G',302,76,218,12,blue)
 for(let j=0;j<4;j++)lights(t,13+61*j,116,48,53,2,iron,true)
 blind(273,98,211,158,blue,28)
 blind(28,186,58,70,'#63757f',15)
 r(iron,74,224,6,2)
 notice(t,178,180,26)
}
function bodywork(t,id){
 const {wall,r,write,blind,bright,line,pane}=t
 const main=id==='motorcasim-s-l',upper=id==='peral-letras'
 wall(salmon)
 if(upper||main){
   folded(t,pearl,0,0,512,main?57:114,main?17:28)
   if(main){
     t.c.save();t.c.scale(2.42,1)
     write('PINTURA',106,35,186,27,'#b65b39')
     t.c.restore()
   }else write('TALLER CHAPA Y',256,70,471,51,'#b65b39')
 }
 if(upper)for(let j=0;j<3;j++){
   const x=65+145*j
   lights(t,x,128,98,107,3,iron,true)
   blind(x+3,129,92,32,pearl,9)
 }
 if(!main&&!upper){
   r('#afac9d',0,214,512,42)
   r(milk,65,14,315,199)
   vintage(t,104,72,201,87,red)
   for(let i=0;i<4;i++){
     const u=387+i%2*52,v=52+59*(i>>1)
     r(i===1?royal:blue,u,v,42,46)
     write(['T','M','★','P'][i],u+21,v+22,32,31,milk)
   }
 }
 if(main){
   r(blue,11,58,490,49)
   t.c.save();t.c.scale(2.22,1)
   bright('MOTORCASIM',115,77,201,27,milk,'Arial','bold italic')
   t.c.restore()
   line(milk,36,98,472,98,2)
   pane(30,111,452,145,tin)
   r('#22192bdc',35,115,442,140)
   for(let j=0;j<5;j++)r(milk,63+82*j,132,51,2)
   for(const x of [39,359]){
     r(pearl,x,137,111,119)
     r('#b12e61',x,192,111,11)
     r(tin,x,203,111,53)
   }
   r('#807e77',151,224,207,32)
   vintage(t,159,197,192,36,'#9bafbf')
 }
}

export function navesTrim(id,b,depth){
 const {posts,header,shade,light,knob}=displayTrim(b,depth)
 const type=navesPanels[id]
 const ribs=(x,w,y,h,n,col=steel)=>{
   for(let j=0;j<=n;j++)b(col,x+j*w/n,y+h/2,.081,1.66,h,.066)
 }
 const sill=(x,w,y)=>b(steel,x,y,.126,w,3,.161)
 const rail=(x1,x2,y,col=tin)=>{
   posts(col,[x1,x2],y,255,4)
   header(col,y,(x1+x2)*.5,x2-x1+6,.213)
 }
 const vent=(x,y,w)=>{
   b(pearl,x,y,.201,w,21,.29)
   for(let j=0;j<4;j++)b(iron,x,y+j*3-5,.359,w*.79,1.7,.05)
 }
 if(type===classics){
   ribs(4,504,1,51,32,pearl)
   header(steel,54)
   rail(171,295,75,blue);light([166,302],62)
   sill(84,127,111);sill(393,151,111)
   b(pearl,233,-5,.053,169,16,.21)
   b(steel,233,-14,.08,171,3,.28)
   for(let j=0;j<3;j++)b(steel,233,-3-j*3,.164,166,1.3,.048)
 }else if(type===depot){
   ribs(6,500,0,77,id==='desert-nueve'?4:22,pearl)
   header(steel,80)
   if(id==='almacen-municipal'){
     rail(325,489,99)
     shade(steel,88,1.35,407,185,tin,.066)
     braces(tin,94,496,6)
     light([33,307],84)
   }
 }else if(type===service){
   if(id==='servicio-azul'){
     header(tin,59)
     ribs(10,490,60,192,9,tin)
   }else rail(36,474,13)
 }else if(type===builder){
   header(tin,70)
   rail(298,422,100,wine)
   light([87,261,458],6)
   posts('#af8158',[214,505],71,255,4)
   for(const x of [42,105,168])sill(x,52,153)
   knob(349,206,tin)
 }else if(type===lobby){
   posts(milk,[49,463],0,255,32)
   posts(royal,[65,128,191,321,384,447],0,255,4)
   header(blue,34,256,384)
   shade(royal,86,1.33,256,230,steel,.043)
   knob(247,175);knob(266,175)
 }else if(type===offices){
   const n=id==='fo-larga'?16:8
   ribs(2,508,35,125,n,royal)
   header(milk,34);header(steel,162)
 }else if(type===soliva){
   const n=id==='aluminios-soliva'?2:1,w=512/n
   for(let j=0;j<n;j++){
     const x=j*w
     rail(x+w*.182,x+w*.818,96,iron)
     posts('#cbbca6',[x+w*.043,x+w*.957],32,255,11/n)
     sill(x+w/2,w*.88,85)
   }
   header(pearl,32)
   if(n===2){light([131,379],37);knob(408,220,iron)}
 }else if(type===pairs){
   header(steel,71)
   const hasDoor=id==='cierva-rampa'
   for(let j=0;j<(hasDoor?3:4);j++){
     const a=30+j*128
     for(const x of [a,a+45])sill(x+14,31,166)
   }
   ribs(8,496,0,hasDoor?13:66,19,pearl)
   if(hasDoor){
     rail(394,499,57)
     shade(steel,54,.96,447,111,tin,.051)
     light([222,358],10)
   }
 }else if(type===supplies){
   header(rust,71)
   rail(143,356,78,iron)
   light([38,189,339,469],8)
   shade(red,76,1.4,249,221,rust,.043)
   for(let j=0;j<6;j++){
     const d=Math.min(depth,1.36)
     if(d>.15)b(tin,145+41.6*j,79,.07+d*.49,2.7,3.8,d,0,.043)
   }
   for(const u of [165,287])for(let j=0;j<4;j++){
     const y=151+j*28
     b(rust,u+24,y+22,.184,58,4.4,.267)
     for(let k=0;k<3;k++){
       const x=u+7+k*17
       b([pearl,blue,gold,red][(k+j*2)%4],x,y+9,.152,14,20,.177)
       b(milk,x,y+11,.249,14,8,.029)
       b(milk,x,y-1,.152,15,2.6,.201)
     }
   }
   sill(431,122,181)
 }else if(type===olive){
   header(steel,85)
   for(let j=0;j<3;j++)rail(16+j*169,157+j*169,97,iron)
 }else if(type===ice){
   header(steel,76)
   rail(117,392,121)
   light([54,458],53)
   sill(255,287,114)
   vent(61,138,69)
 }else if(type===catering){
   header(steel,97)
   rail(273,484,99,iron)
   for(let j=0;j<4;j++)sill(36+j*61,52,169)
   vent(495,122,29)
   light([30,458],8)
 }else if(type===bodywork){
   if(id==='motorcasim-s-l'){
     header(blue,56);rail(28,484,110)
     shade(steel,111,1.06,256,473,tin,.061)
     const d=Math.min(1.018,depth)
     if(d>.21)for(let j=0;j<9;j++)b(iron,36+j*55,114,.06+d*.49,5,4,d,0,.061)
   }else{
     vent(31,35,51)
     posts(salmon,[6,506],0,255,9)
   }
 }else if(type===endWall){
   const dark=id==='peral-pizarra',colored=dark||id==='galileo-rojo'
   if(colored){
     header(red,7);ribs(3,506,8,dark?210:156,27,dark?iron:'#a43428')
   }else{
     const n=id==='galileo-lateral'?8:4
     posts('#cdcac4',Array.from({length:n-1},(_,i)=>(i+1)*512/n),n===8?66:2,255,4)
     if(n===8)header(steel,66)
   }
 }
 // The support arms all terminate under the same sheet.
 function braces(color,y,x,n){
   const d=Math.min(depth,1.31)
   if(d>.18)for(let j=0;j<n;j++)b(color,x-j*35.4,y,d/2+.065,2.5,4,d,0,.066)
 }
}

export function navesBalcony(store,slab,length,level,floor){
 const id=store.panel||store.id
 const type=navesPanels[id]
 if(!type)return false
 const y=floor*level
 if(type===offices){
   const n=id==='fo-larga'?16:8
   for(let j=1;j<n;j++)slab(royal,(j/n-.5)*length,y+.465*level,.091,.064,.47*level,.078)
   for(const f of [.218,.707])slab(f<.5?steel:milk,0,y+level*f,.093,length,.079,.159)
 }else if(type===lobby){
   for(const s of [-1,1])slab(milk,s*length*.403,y+level/2,.22,length*.061,level,.404)
   for(let j=-3;j<=3;j++)slab(royal,j*length*.124,y+level*.409,.099,.074,.817*level,.082)
   slab(blue,0,y+level*.156,.132,length*.75,.058,.134)
 }else if(type===bodywork){
   slab(pearl,0,y+level*.55,.116,length,.105,.18)
   for(let j=0;j<3;j++){
     const x=length*((114+j*145)/512-.5)
     slab(iron,x,y+.239,.111,length*.2,.069,.17)
     for(let k=-3;k<=3;k++)slab(iron,x+k*length*.027,y+level*.281,.15,.019,.405*level,.029)
   }
 }else if(type===service)slab(steel,0,y+level*.485,.11,length,.083,.167)
 return true
}
