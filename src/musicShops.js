// The façades are drawn in pavement coordinates. See the location and
// dated observation next to each address in COMERCIOS.md. In particular,
// La Lluna and Piropo have their names beside an upstairs balcony.
const chalk='#faf7ec',paper='#e9dfc9',black='#242325',iron='#363637',wood='#75452d',brass='#e2b075'
const slate='#394047',alum='#c6c7bd',teal='#afccbc',jade='#445845',red='#9b3836'
const stone=['#aa8460','#a88b71','#c39e7a','#936d54','#c5a481','#ae8660','#957354']
const sandstone=['#cf8d51','#c88b53','#c99957','#be7a44','#ce995a','#ddac6a','#cf915d']
const roof=['#ab593f','#d9895e','#b77451','#c66e4b']
const shadow='#171a217a'
export function musicElevation(id,{c,paint,window,text,oval,shade,framed,leaves}){
 const bg=color=>paint(color,0,0,512,256)
 const type=(s,x,y,w,k,col=chalk,weight='bold',face='Arial')=>text(s,x,y,w,weight+' '+k+'px '+face,col)
 // Painted glass has alpha .35. Use a separate range for illuminated
 // letters, so the sun never gives white walls a night-time glow.
 function lit(s,x,y,w,k,col=chalk,weight,face){
   c.save()
   c.shadowColor=col+'99';c.shadowBlur=6
   type(s,x,y,w,k,col,weight,face)
   c.restore()
   c.globalCompositeOperation='destination-out'
   type(s,x,y,w,k,'#000000e0',weight,face)
   c.globalCompositeOperation='source-over'
 }
 function stroke(color,w,...p){
   c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1])
   for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
   c.stroke()
 }
 function polygon(color,...p){
   c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1])
   for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
   c.closePath();c.fill()
 }
 const stripe=(color,y,h=4,x=0,w=512)=>paint(color,x,y,w,h)
 function metal(x,y,w,h,color=alum,pitch=6){
   paint(color,x,y,w,h)
   for(let j=y+2;j<y+h-2;j+=pitch){
     paint('#2c232551',x,j,w,1.3);paint('#ffffff52',x,j+1.6,w,1.6)
   }
   paint(shadow,x,y,w,5)
 }
 function bay(x,y,w,h,color=black,size=5){
   paint(color,x,y,w,h)
   window(x+size,y+size,w-size*2,h-size*2)
   paint('#dbedf333',x+size,y+size,w-size*2,4)
 }
 const pull=(x,y=150,color=alum)=>{
   paint(black,x-1,y-2,5,39);paint(color,x,y,3,33)
 }
 function slab(x,y,w,h,body,light='#ffffff80',dw=37,dh=18,bond=0){
   paint(body,x,y,w,h)
   for(let i=0;i*dh<h;i++){
     const v=y+i*dh
     paint('#2d272549',x,v,w,1.6)
     paint(light,x,v+1.8,w,.9)
     for(let u=x+(i%2?.5*bond:0)*dw;u<x+w;u+=dw)paint(shadow,u,v,1,Math.min(dh,h-i*dh))
   }
 }
 function rock(palette){
   // A staggered run of chipped, irregular blocks, with two-tone joints.
   bg(palette[2])
   let seed=812
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let v=-6;v<275;v+=22)for(let u=-rand()*43;u<522;){
     const w=17+rand()*39,ht=17+rand()*6,t=v+rand()*4
     polygon(palette[Math.floor(rand()*palette.length)],u-1,t+3,u+5,t-1,u+w-7,t-3,u+w-1,t+4,u+w-2,t+ht-5,u+w-8,t+ht,u+4,t+ht-2,u,t+ht-6)
     stroke('#ffebc055',1.8,u,t+4,u+5,t,u+w-7,t-2)
     stroke('#44241369',2,u+4,t+ht,u+w-8,t+ht+2,u+w,t+ht-5)
     u+=w
   }
   for(let i=0;i<750;i++)paint(i%2?'#4a2e181a':'#ffeeb945',rand()*512,rand()*256,rand()*5,rand()*4)
 }
 function gate(x,y,w,h,sill=0){
   const n=Math.max(4,Math.round(w/14))
   for(let j=0;j<=n;j++)paint(iron,x+w*j/n-1,y,2.1,h)
   for(const v of [y+8,y+h-9,y+h*.54])paint(iron,x-2,v,w+4,2.1)
   if(sill)paint(sill,x-5,y+h,w+10,5)
 }
 function panel(x,y,w,h,color=wood){
   paint(color,x,y,w,h)
   for(let j=0;j<2;j++){
     const u=x+j*w*.5
     paint('#210c1066',u,y,3,h)
     for(const [a,b] of [[.06,.14],[.24,.49],[.77,.16]]){
       paint('#251a16a6',u+8,y+h*a,w*.5-16,h*b)
       paint('#ecb58782',u+10,y+h*a+2,w*.5-18,h*b-2)
       paint(color,u+10,y+h*a+2,w*.5-20,h*b-4)
     }
   }
   oval(brass,x+w*.44,y+h*.58,3.8)
 }
 function plaque(s,x,y,size=23){
   paint('#d7c6a9',x-1,y-1,size+2,size*.81+2)
   paint('#233553',x,y,size,size*.81)
   type(s,x+size/2,y+size*.43,size*.87,size*.65,whiteInk)
 }
 const whiteInk='#fffae7'
 function pots(x,y,n=3){for(let j=0;j<n;j++)leaves(x+j*35,y)}
 function whiteShutter(x,y,w,h){
   paint('#665747',x-6,y-7,w+12,h+13)
   paint(chalk,x-4,y-5,w+8,h+9)
   for(let j=0;j<2;j++)metal(x+j*w/2+4,y+2,w/2-8,h-7,'#ede7cf',5.7)
   for(const dx of [0,w-10])for(const dy of [7,h*.46,h-12])paint(iron,x+dx,y+dy,10,3.4)
 }
 function oldBalcony(x,y,w,h,col=wood){
   bay(x,y,w,h,col,8)
   paint(col,x+w*.5-3,y+3,6,h)
   for(const v of [y+h*.16,y+h*.58])paint(col,x+5,v,w-10,3.2)
   panel(x+4,y+.75*h,w-8,h*.25,col)
 }
 if(id.endsWith('-upper')){
   const house=id.slice(0,-6)
   if(house==='la-lluna'){
     bg('#dedbd1')
     stripe('#fff5d5',12,6,229,266)
     const tile='#876a42'
     for(let j=0;j<29;j++)for(const u of [247,456]){
       paint(tile,u,40+j*7.1,8,7.1)
       oval(paper,u+3.5,43+j*7.1,1.9)
     }
     stripe(tile,34,8,247,217)
     whiteShutter(270,51,170,175)
     pots(291,220,4)
     for(const [s,y] of [['L A',86],['L L U',126],['N A',166]])lit(s,121,y,122,34,'#a8defe')
   }else if(house==='piropo'){
     rock(stone)
     paint('#5b3928',51,47,63,75)
     window(55,51,55,67)
     paint('#e2bd82b0',55,51,55,67)
     paint(paper,48,119,70,6)
     oldBalcony(353,41,108,186,'#655038')
     pots(363,227,3)
     lit('P I R O P O',230,85,200,30,'#ffecb3')
     stroke(black,1.6,0,97,128,112,252,117,406,110,512,92)
     for(let i=0;i<9;i++){
       const x=22+57*i,v=117-(x-240)**2*.00034
       paint(black,x-1,v,2,6)
       oval('#fde3a1',x,v+8,3,4)
     }
   }else if(house==='la-maranya'){
     bg(chalk)
     bay(325,45,119,182,'#5e554d',8)
     paint(iron,382,45,5,181)
     for(const x of [342,408])paint('#ad7843a0',x,53,24,164)
     for(const [s,y] of [['LA',85],['MARA',130],['NYA',176]])type(s,139,y,213,50,black,'900')
   }else if(house==='el-tinglao-pub'){
     bg('#a29a8d')
     for(const v of [36,211,242])stripe('#d6d2c8',v,7)
     for(const x of [76,168,260,352]){
       bay(x,46,87,152,chalk,8)
       paint('#d3d4cda9',x+8,60,71,68)
       paint('#545251bb',x+8,127,71,16)
     }
     for(const x of [166,337]){
       paint(chalk,x,220,19,17)
       for(let j=0;j<3;j++)for(let k=0;k<3;k++)oval(slate,x+4+5*j,223+5*k,1.35)
     }
   }else if(house==='ay-carino'){
     bg('#f4f1e7')
     paint(wood,61,23,390,211);paint(jade,68,28,376,198)
     let t=258
     const random=()=>((t=Math.imul(t,1664525)+1013904223>>>0)/4294967296)
     for(let i=0;i<2150;i++)oval(['#819847','#3c5a33','#293d27','#616432'][i%4],72+random()*367,32+random()*189,4+4*random(),4)
     paint('#1517198c',123,65,266,126)
     lit('Ay Cariño',256,112,228,49,'#ffd7af','italic bold','Georgia')
     type('B N K S I M',256,156,172,17)
   }else if(house==='l-anden'){
     slab(0,0,512,256,'#c18669','#e9c09f72',31,12,1)
     for(const x of [15,469])paint('#d6bc96',x,0,28,256)
     metal(50,22,412,39,'#aea492')
     for(const x of [51,155,259,363]){
       bay(x,62,99,154,'#735e51',6)
       paint('#f4ead763',x+10,68,78,144)
       for(let j=0;j<6;j++)paint('#fffef16c',x+11+12*j,68,4,144)
     }
     stripe(chalk,233,22)
   }else if(house==='la-llar'){
     bg(chalk)
     for(const x of [91,290]){
       framed(x,23,145,204,62,wood,()=>{
         window(x+8,34,129,196)
         panel(x+9,103,127,127,'#7c5033')
       })
       pots(x+30,218)
     }
     stripe('#395538',234,17)
     paint(jade,15,12,60,221)
     for(const [i,s] of [...'MESÓN'].entries())type(s,45,44+37*i,36,29,chalk,'bold','Georgia')
   }else if(house==='el-corb'){
     slab(0,0,512,256,'#dfdcd0','#fff9ec9e',49,24,1)
     whiteShutter(58,41,180,185)
     whiteShutter(338,41,116,185)
     for(const x of [20,303])paint('#ad8c68',x,39,14,192)
   }else if(house==='acapulco'){
     bg('#f2e3ca')
     for(const x of [45,292]){
       oldBalcony(x,29,174,197,'#644028')
       metal(x+5,35,164,103,'#ad8452',5)
     }
   }else if(house==='kaotico'){
     bg('#f0eee3')
     oldBalcony(44,23,123,204,'#5c3925')
     paint('#aeaaa5',282,66,100,148)
     metal(291,71,82,132,'#68554a')
     stripe(paper,212,7,277,110)
   }else{
     const office=house==='benicas-asesores'
     bg(office?'#edd19e':'#fffcf4')
     const x=office?74:45
     oldBalcony(x,20,office?318:232,205,office?'#ece7d8':'#795239')
     if(office)metal(x+8,30,302,89,alum)
     else{
       whiteShutter(340,48,109,130)
       stripe('#777d83',234,7)
     }
   }
   return
 }
 if(id==='la-lluna'){
   bg('#dad7cd')
   slab(0,142,325,114,'#a89c83','#e2d4b8',48,43)
   slab(476,141,36,117,'#afa28f',paper,34,41)
   bay(94,57,160,91,paper)
   gate(103,64,142,80,'#8e7757')
   pots(139,141,3)
   paint('#302e2a',40,56,48,88)
   for(let j=0;j<7;j++)paint('#efe5cac6',46,67+j*11,34-j%3*3,2)
   bay(325,45,152,214,'#474540',10)
   paint('#ffdfa96b',337,97,125,132)
   paint('#6d5845',342,190,103,23)
   paint(iron,345,60,8,194);pull(358,131)
   plaque(32,278,44,21)
   stripe(jade,17,18);stripe('#777663',33,8)
   type('LA LLUNA',183,188,112,16,'#4d4334')
 }else if(id==='piropo'){
   rock(stone)
   framed(30,58,98,195,18,wood,()=>{
     window(35,64,89,192)
     paint('#ece0cbaa',36,75,85,157)
   })
   bay(328,44,157,212,black,8)
   paint('#8c73ee4d',338,82,137,156)
   paint(black,338,152,137,18)
   for(let k=0;k<8;k++)paint(k%2?'#e4b93b':'#b47449',351+14*k,137,6,16)
   paint(black,401,51,5,205);pull(414)
   plaque(46,283,66,21)
   paint('#594334',175,134,91,36)
   type('PIROPO',220,153,80,17,whiteInk)
   stripe('#d9b786',10,21);stripe('#c59c6c',31,5)
 }else if(id==='la-maranya'){
   bg('#f3f1e7');stripe('#988f7e',225,31)
   bay(18,65,112,156,'#373630',7)
   bay(145,65,123,192,iron)
   paint(chalk,154,75,103,67)
   for(const [i,s] of ['LA','MARA','NYA'].entries())type(s,205,86+20*i,80,20,black,'900')
   pull(247,141)
   metal(302,59,186,197,'#babdb4',5)
   paint('#343432',32,76,81,132)
   for(let j=0;j<5;j++)paint([chalk,'#cf663c','#f0c349','#6c8899',paper][j],38+j%2*34,80+Math.floor(j/2)*39,30,34)
   type('CULTURA I JOVENTUT',256,34,266,25,black)
   plaque(42,275,68,19)
 }else if(id==='jinete-palido'){
   rock(sandstone)
   paint('#563526',0,10,512,45)
   for(let i=0;i<8;i++)paint('#e7a16d28',0,13+5*i,512,1)
   type('COUNTRY',56,27,84,12,paper,'bold','Georgia')
   type('SALOON',56,41,74,12,paper,'bold','Georgia')
   type('JINETE PÁLIDO',270,35,298,31,'#633926','bold','Georgia')
   type('JINETE PÁLIDO',269,33,295,31,'#f5cb91','bold','Georgia')
   for(const x of [454,481])oval('#c28857',x,32,5)
   bay(36,85,160,172,'#573523',9)
   paint('#462a1c',113,91,6,166)
   for(const x of [51,182])paint(wood,x,90,6,166)
   for(const x of [102,126])pull(x,156,brass)
   stripe('#764326',77,12,23,186);plaque(75,109,74,17)
   bay(321,86,111,113,'#503622',7)
   metal(317,66,120,23,'#65432d')
   gate(317,87,120,111,wood)
   for(const y of [114,161])for(const x of [338,417]){
     c.lineWidth=2;c.strokeStyle=iron;c.beginPath();c.ellipse(x,y,13,22,0,0,Math.PI*2);c.stroke()
   }
   paint('#855533',449,150,45,57);paint('#d7b587',455,156,33,40)
 }else if(id==='select'){
   bg('#454346');stripe('#3c3639',0,14)
   for(const x of [38,322]){
     bay(x,88,146,91,'#dedace',6)
     paint('#f4ebdc',x+71,92,5,84)
     stripe('#9f9791',178,5,x-6,157)
   }
   bay(197,75,98,182,black);pull(276)
   paint('#322e30',57,31,190,37)
   lit('S E L E C T',154,51,165,25)
   for(const x of [65,125,338,410]){
     paint('#8b6954',x,153,10,17)
     paint('#b3aaa4',x-11,151,35,3)
   }
 }else if(id==='el-tinglao'){
   bg('#a19287')
   stripe('#776358',80,6)
   for(const x of [14,33,52,71,90,109,128,147,166,382,401,420,439,458,477,496]){
     paint('#542e1b70',x-4,0,10,109)
     paint('#ae7854',x,0,6,109)
   }
   paint('#252023',195,2,160,105)
   lit('T',275,32,50,45,'#ebbc74','normal','Georgia')
   for(const x of [232,318])for(const v of [22,38])oval('#d3cbbc',x,v,3,7)
   lit('EL TINGLAO',275,75,139,21,'#eee9df','normal','Georgia')
   type('jardín',275,94,83,17,chalk,'italic','Georgia')
   bay(269,106,86,151,black,7)
   paint('#271d24dd',277,115,70,139);pull(340,173,brass)
   paint('#b67746',108,101,6,157)
 }else if(id==='el-tinglao-pub'){
   bg('#a49d90');stripe('#5c5547',26,5)
   for(const [x,w,h] of [[59,187,115],[287,137,185]]){
     paint('#475132',x-8,63,w+16,h+13)
     paint('#83875a',x-4,66,w+8,h+7)
     paint('#3b3d2c',x,71,w,h)
   }
   bay(68,78,169,102,black,5)
   paint('#171416a6',73,83,159,92)
   lit('T',152,111,70,38,'#f6ead1','normal','Georgia')
   for(const x of [117,187])for(const y of [103,119])oval(paper,x,y,5,5)
   type('EL TINGLAO',152,155,134,16,chalk,'normal','Georgia')
   panel(298,78,114,172,'#50362f')
   for(const x of [319,373])window(x,105,14,72)
   paint('#765d4a',243,120,51,10)
   plaque(16,445,82,20)
 }else if(id==='st-pauli'){
   bg('#f3ece0');stripe('#343338',211,45);stripe('#878891',15,10)
   framed(41,35,222,221,27,'#677084',()=>{
     metal(55,94,194,163,'#85858a')
     stripe('#d3d4c8',89,5,52,201)
   })
   type('St. Pauli',152,59,179,26,paper,'bold','Georgia')
   type('Bierhaus',152,78,82,13,paper,'bold','Georgia')
   framed(360,65,122,157,19,slate,()=>window(367,71,111,149))
   gate(356,75,128,148,black)
   paint(paper,281,114,54,31)
   type('HORARIO',308,130,48,9,black)
 }else if(id==='acapulco'){
   bg('#e2d0b1');stripe('#c6b499',224,32)
   panel(49,62,185,194,'#754530')
   for(const x of [62,154]){
     bay(x,83,67,93,'#5e3b2b',6)
     gate(x+6,91,54,77)
     window(x,68,64,8)
   }
   plaque(7,128,37)
   bay(317,103,147,109,wood)
   metal(326,110,129,95,paper,4);gate(315,100,152,113,wood)
   paint('#935836',241,105,51,21)
   type('Acapulco',267,116,46,10,paper,'normal','Georgia')
 }else if(id==='kaotico'){
   bg('#484541');stripe('#414142',18,6)
   paint('#ebe4d9',36,61,147,196)
   panel(46,70,127,187,'#553c2c')
   plaque(3,201,72)
   paint(paper,198,100,41,34)
   type('KAÓTICO',218,116,38,10,red)
   bay(329,128,88,59,iron)
   gate(334,133,78,50)
   for(const x of [178,235,285,359])paint('#efdfbb1a',x,205,3,55)
 }else if(id==='benicas-asesores'){
   bg('#e7c688')
   paint('#998363',73,98,100,160);panel(87,111,81,143,'#eee9df')
   metal(379,39,70,32,'#ddd7c3')
   bay(244,92,202,166,alum,7)
   for(let i=0;i<4;i++)paint('#dedddba1',251,133+i*21,188,16)
   paint(alum,306,95,5,161);pull(296)
   paint(chalk,231,58,221,43)
   type('BENICAS',287,73,102,20,'#253c81','normal','Georgia')
   paint('#253c81',239,83,95,12)
   type('a s e s o r e s',286,89,80,10)
   type('Asesoría',393,75,94,17,'#243b74')
   type('Fiscal, Laboral y Contable',393,92,103,8,'#243b74')
 }else if(id==='ay-carino'){
   bg('#efeee5')
   stripe('#292627',34,53,85,424)
   lit('Ay Cariño',294,62,222,39,'#ffb390','italic bold','Georgia')
   bay(31,93,76,166,'#52483e');pull(91)
   plaque(8,59,68,16)
   bay(202,85,245,173,black,8)
   paint('#30245e89',214,98,220,122)
   for(let j=0;j<13;j++)paint(j%2?'#7241ae':'#c26155',226+14*j,161-j%3*6,5,21)
   paint('#362626',212,177,226,43)
   metal(213,91,224,31,'#706c70')
   paint('#b3b0a1',308,121,5,133)
   pull(322,140,brass)
 }else if(id==='la-llar'){
   bg('#f4f3e7')
   slab(0,183,512,73,'#b19680','#d1b89a',48,21,1)
   for(const x of [18,332]){
     bay(x,69,159,112,wood,11)
     paint(wood,x+77,79,6,96)
     for(const y of [111,149])paint(wood,x+9,y,142,3)
     paint('#fae3c991',x+9,149,140,23)
   }
   bay(183,61,141,196,wood,9)
   paint(wood,249,67,6,186);pull(264,154,brass)
   stripe(chalk,14,63)
   type('Restaurante',256,30,162,20,'#554f42','italic','Georgia')
   type('LA LLAR',256,55,168,26,jade,'bold','Georgia')
   pots(60,225,2);pots(412,225,2)
 }else if(id==='tropical-surf'){
   bg('#272622');stripe('#564333',38,48,20,473)
   lit('Tropical Surf Bar',256,64,324,29,'#ffe9b6','italic','Georgia')
   for(const x of [48,463])for(let i=0;i<5;i++){
     const a=i*Math.PI*.4
     oval('#e8c19a',x+12*Math.cos(a),63+11*Math.sin(a),6.6,6.6)
     oval('#8d643f',x,63,5)
   }
   bay(57,87,398,170,'#4e443c',6)
   metal(66,88,381,67,'#d7c7a6')
   paint('#232c2bae',66,155,380,92)
   paint('#8d693d',66,203,378,13)
   for(let i=0;i<14;i++)paint([jade,brass,paper,'#b75e42'][i%4],81+18*i,182-i%3*3,7,21+i%3*3)
   paint('#463328',312,151,7,106);pull(331,186)
 }else if(id==='farmacia-ana-amoros'){
   bg('#582f1e')
   for(let x=6;x<512;x+=14){
     paint('#a3754d',x,0,9,59)
     paint('#c29167',x,0,2,59)
   }
   stripe('#1d1b1d',59,36)
   lit('F A R M A C I A',238,78,305,23)
   const blue='#5670ec'
   paint(blue,443,25,24,61);paint(blue,421,44,68,21)
   for(const x of [23,177,332])bay(x,96,151,161,'#e1dacc',5)
   for(const x of [35,342])for(let i=0;i<4;i++){
     for(let j=0;j<8;j++){
       const col=['#f1efe6','#8c856d','#8ad3bb','#829399','#f0bd85']
       paint(col[(i*3+j)%5],x+16*j,117+i*25-j%3*3,13,14+j%3*3)
     }
     paint(paper,x-6,131+i*25,138,4)
   }
   paint(alum,249,107,5,146);pull(263)
 }else if(id==='fruteria-isabel'){
   bg('#535734')
   stripe('#e3d4b8',26,5)
   paint(paper,24,46,226,212)
   bay(43,54,187,202,'#805632',7)
   bay(271,55,217,155,'#e5d7af',8)
   paint(paper,52,54,169,18);pull(210,144)
   stripe('#f2e7c7',47,40,251,260)
   type('Isabel',375,68,133,33,jade,'italic','Georgia')
   for(let j=0;j<3;j++)for(let i=0;i<3;i++){
     const x=275+i*71,v=137+j*36
     paint('#875436',x,v,68,26)
     for(let n=0;n<11;n++)oval(['#bd4b2b','#dd993b','#a1b047','#df6b2b'][(i+j)%4],x+9+n%5*12,v+3-Math.floor(n/5)*7,7,7)
     paint('#bc8356',x,v+12,68,9)
   }
 }else if(id==='pasticcio'){
   slab(0,0,512,256,'#b57856','#e9cdbdac',30,12,1)
   metal(28,78,65,167,'#40604c')
   gate(29,82,62,155)
   bay(121,87,361,169,wood)
   for(const x of [230,342])paint(wood,x,90,8,164)
   stripe('#efe8d5',70,38,95,415)
   type('PASTICCIO',215,42,204,36,'#342426','normal','Georgia')
   type('TRATTORIA · PIZZERIA',213,65,211,12,'#33201c')
   type('FATTA IN CASA',315,91,159,14,wood,'italic','Georgia')
   for(const x of [143,255,381]){
     paint('#f4e3bf',x,180,69,9)
     paint('#a3683d',x+30,188,8,61)
     oval('#fff1bd',x+33,138,10,7)
     paint(black,x+32,107,2,25)
   }
 }else if(id==='blau'){
   bg('#87886f')
   bay(32,68,94,189,alum,7)
   paint(alum,86,73,4,183)
   for(const v of [102,142,183])paint(alum,38,v,80,5)
   plaque(54,73,47,14)
   paint('#506980',157,55,185,201)
   bay(179,87,143,169,'#667180',5)
   metal(181,94,140,138,'#aaa9a1')
   paint('#eef2ec',210,46,99,42)
   lit('BLAU',260,66,86,24,'#415599','900')
   paint('#efeee7',353,96,136,157)
   type('BLAU',420,167,113,41,'#243154','900','Georgia')
   metal(386,46,87,40,'#65685e')
   stripe('#1e2d54',229,26,353,136)
   for(let i=0;i<5;i++){
     const x=364+i*27
     oval('#1d2c53',x,225,12,11)
     oval('#efeee7',x+6,223,6,6)
   }
 }else if(id==='neutral'||id==='neutral-side'){
   bg('#e0dcd2');slab(0,218,512,38,'#98958c','#ded6c9',47,22,1)
   for(let j=0;j<3;j++)bay(14+j*163,73,159,145,chalk,4)
   stripe('#fafaf7',28,43)
   type(id==='neutral'?'N E U T R A L':'Home · Colors · Outdoor',256,50,341,id==='neutral'?27:20,'#494c4a','normal')
   for(const x of [57,215,363]){
     paint('#bd8959',x+7,138,81,12)
     for(const u of [16,77])paint('#5d4c38',x+u,146,5,54)
     paint('#ded0b6',x,171,97,17)
     paint('#a47f58',x+43,188,6,16)
     paint(black,x+47,78,2,30)
     oval('#dbc594',x+48,112,18,8)
   }
 }else if(id==='el-corb'){
   slab(0,0,512,256,'#c7c1af','#ebead7',52,26,1)
   paint(black,92,42,333,37)
   lit('el CORB',213,60,185,30)
   type('ROCK CAFÉ',355,63,94,16)
   bay(89,80,166,178,iron,7);bay(258,80,168,178,iron,7)
   metal(94,85,323,41,'#6c6862')
   paint('#1c1824ad',97,126,150,129)
   paint('#4e1f1f89',268,126,146,129)
   for(const [x,y] of [[169,163],[341,177]]){oval('#2a2324',x,y,21);oval('#eec273',x,y,6)}
   pull(234,167);pull(274,167)
   plaque(11,46,89)
   paint('#5b5248',446,105,46,68);paint(paper,451,109,36,60)
   for(let j=0;j<5;j++)paint(j%2?red:iron,453,118+j*9,31,3)
 }else if(id==='l-anden'){
   bg('#b8d7ce');stripe('#e5e9d8',15,9)
   bay(54,92,175,96,chalk,8)
   for(const x of [93,127,162,197])paint(chalk,x,93,6,95)
   paint(chalk,59,136,159,5)
   framed(247,39,237,224,63,chalk,()=>{
     paint(teal,254,45,223,215)
     for(const x of [260,369]){
       bay(x,93,103,114,chalk,8)
       for(const y of [126,161])paint(chalk,x,y,101,6)
       paint(chalk,x+48,94,7,112)
       paint(chalk,x,204,103,56)
     }
     stripe(chalk,84,8,257,220)
   })
   lit("L’ANDÉN",141,54,168,31,'#fff0c1')
   type('BAR',85,78,57,20,'#554937')
   pots(99,197,4)
   oval(iron,365,73,10,5);oval('#f6d990',365,75,7,3)
 }else if(id==='casa-vicente'||id==='vicente-side'){
   slab(0,0,512,256,'#c5ad8f','#fbefe0a5',53,32,1)
   stripe('#fff5d8',27,51)
   type(id==='casa-vicente'?'Casa Vicente':'Comidas caseras',256,54,412,35,'#774732','italic','Georgia')
   if(id==='casa-vicente'){
     bay(88,80,318,178,'#72614f',7)
     paint(wood,245,85,10,171);pull(274)
     for(const x of [112,326])paint('#f5e1b992',x,157,53,39)
     plaque(8,55,90)
   }else{
     for(let i=0;i<3;i++){
       const x=36+i*151
       bay(x,84,139,112,wood);paint(wood,x+67,88,5,105)
       paint('#fff0c765',x+7,151,126,38)
     }
   }
 }else if(id==='naturaldea'){
   bg('#e4e6d9');stripe('#88a341',28,46)
   lit('naturaldea',248,53,245,34,'#f8f6df','normal')
   for(const x of [26,181,330])bay(x,82,144,177,'#dadbcb')
   for(const x of [38,340])for(let i=0;i<4;i++){
     for(let j=0;j<7;j++){
       paint([paper,'#87673c','#899545','#84957f'][j%4],x+17*j,113+i*27-j%3*3,14,14+j%3*3)
     }
     paint('#cba06c',x-4,127+i*27,127,4)
   }
   pull(313)
 }else if(id==='fuit-lounge'){
   bg('#ede1c7')
   // Querol 30 · 41hh/k. The white garage next door starts only
   // after the red panel. The window between the two doors is glass block.
   metal(54,73,118,184,'#977559')
   paint('#766457',209,122,50,73)
   for(let j=0;j<7;j++)for(let k=0;k<6;k++){
     const x=210+7*j,y=123+k*12
     paint('#393b38',x,y,6,11);paint('#d3c7b064',x+1,y+1,4,3)
   }
   bay(266,108,38,148,'#765339',3)
   for(const x of [272,279,286,293,300])paint('#79533c',x,122,2,134)
   paint('#292727',309,0,203,256)
   slab(309,80,54,176,'#443933','#9685727a',19,7,1)
   paint('#8c3d39',450,78,62,178)
   bay(362,80,88,176,slate);metal(366,82,80,151,'#a9a8a2')
   for(const x of [348,382,416])metal(x,38,29,25,'#494341',4)
   for(const x of [311,459]){
     paint('#cccabb',x,19,43,53)
     oval('#7b8079',x+18,45,15,19);gate(x+5,25,32,38)
   }
   lit('FUIT',336,104,43,20,'#e7c68b')
   type('LOUNGE',336,124,44,12,'#edcc92')
   oval(brass,336,141,13,7)
   type('pub',336,142,17,7,black)
   plaque(28,462,92,12)
   for(let j=0;j<4;j++)paint('#55483e',451,200+j*13,18+j*14,53)
 }else if(id==='casablanca'){
   bg('#f4f1de')
   stripe('#fffff2',19,14);stripe('#c5bca6',33,6)
   for(const x of [36,139,243,346,430]){
     const w=x===243?75:52
     framed(x,63,w,193,45,'#eadcba',()=>{
       window(x+3,71,w-6,184)
       if(x===243)panel(x+4,139,w-8,120,wood)
       else{
         gate(x+4,111,w-8,120)
         paint('#b3d5ba50',x+4,103,w-8,127)
       }
     })
   }
   lit('C a s a b l a n c a',263,52,256,26,'#eee1bc','italic','Georgia')
   for(const x of [105,213,365,442])leaves(x,226)
 }else if(id==='tobiko'){
   bg('#e2d9bf')
   for(let j=0;j<8;j++)for(let i=0;i<2;i++){
     const x=18+57*j,y=144+i*29
     stroke('#8d563a',6,x,y+29,x+28,y,x+56,y+29)
   }
   paint('#242424',84,40,343,215)
   framed(125,69,261,191,93,'#533d36',()=>{
     window(131,74,249,183)
     metal(132,75,247,182,'#4e4b46',7)
   })
   paint('#302928',98,36,316,41)
   type('I N S T I N T O',255,61,239,24,'#f3ddb0')
   type('T A S C A',255,129,120,18,'#f3ddb0')
   for(const x of [112,396]){
     paint('#af7449',x-2,88,4,126)
     paint('#fff0c1',x-1,89,1,123)
   }
 }
}

export function musicTrim(store,at,depth,width){
 const {id,corner}=store
 const rim=(x,y,w,h,col=iron,d=.11)=>{
   for(const t of [x,x+w])at(col,t,y+h/2,d/2+.058,5,h,d)
   at(col,x+w*.5,y,d/2+.058,w+6,5,d)
 }
 const shade=(col,x,y,w,stick=.69)=>{
   const d=Math.min(depth,stick)
   if(d<.09)return
   at(col,x,y,d*.5,w,5,d,0,.135)
   at(col,x,y+d*6,d,w,8,.035)
   for(const u of [x-w*.44,x+w*.44])at(iron,u,y+4,d*.5,3,3,d,0,.14)
 }
 const sill=(x,y,w,col=paper)=>at(col,x,y,.113,w,5,.207)
 const bar=(x,y,w,h,n,col=iron)=>{
   for(let i=0;i<=n;i++)at(col,x+i*w/n,y+h/2,.132,1.3,h,.021)
   for(const v of [y+8,y+h-9])at(col,x+w*.5,v,.135,w+3,2,.034)
 }
 const projecting=(x,y,w,t,k=.44)=>{
   const l=Math.min(.59,k)
   at(iron,x,y,.058+l/2,4,3,l)
   at('#28292b',x,y+t/2,.043+l,w,t,.12)
   at('#ddac67',x,y+t/2,.112+l,w-4,t-4,.027)
 }
 switch(id){
 case 'la-lluna':
   shade('#69705c',260,18,492)
   rim(94,57,160,91,paper,.07);rim(325,45,152,209,'#645f53',.085)
   sill(174,151,172)
   for(const x of [139,174,209]){
     at('#a35c3c',x,142,.155,23,12,.151);at(jade,x,131,.152,29,13,.151)
   }
   break
 case 'piropo':
   shade('#d6b581',256,16,506)
   rim(328,44,157,211);sill(79,192,99,wood)
   at(wood,328,47,.141,5,21,.092)
   break
 case 'la-maranya':
   rim(18,65,112,156);rim(145,65,123,189);rim(302,59,186,195,'#8e8d85')
   at(chalk,257,6,.086,505,6,.096)
   break
 case 'jinete-palido':
   rim(36,85,160,170,wood)
   sill(116,78,185,'#765139');sill(375,201,119,'#745343')
   bar(317,88,120,110,8)
   for(const t of [10,58])at('#4d3323',256,t,.108,509,4,.119)
   break
 case 'select':
   rim(197,75,98,181)
   for(const x of [38,322]){sill(x+73,179,156,alum);rim(x,88,146,91,'#b4b1a2')}
   break
 case 'el-tinglao':
   for(const x of [14,33,52,71,90,109,128,147,166,382,401,420,439,458,477,496])
     at('#b77a4f',x,54,.145,5.5,108,.184)
   rim(269,106,86,149,black,.069)
   break
 case 'el-tinglao-pub':
   rim(56,65,193,121,'#65734e');rim(284,65,143,190,'#65734e')
   sill(152,186,197,'#586442');sill(256,28,509,'#4c483c')
   projecting(475,32,12,25,.33)
   break
 case 'st-pauli':
   rim(46,57,212,198,'#6b7380');bar(356,75,128,148,8)
   at(alum,256,18,.116,510,8,.158)
   break
 case 'acapulco':
   rim(49,62,185,192,'#c7b697');rim(317,103,147,109,'#6f533c')
   bar(315,100,152,112,11)
   break
 case 'kaotico':
   rim(38,63,143,190,paper,.065)
   at(iron,256,17,.087,504,4,.046)
   break
 case 'benicas-asesores':
   rim(244,92,202,163,alum);sill(343,57,226,chalk)
   for(const x of [55,200])at('#d6b88b',x,161,.12,8,189,.084)
   break
 case 'ay-carino':
   rim(202,85,245,169,black);rim(31,93,76,162,chalk)
   sill(290,35,403,wood)
   break
 case 'la-llar':
   shade('#f6f1dc',256,13,506,1.2)
   rim(183,61,141,192,wood)
   for(const x of [18,332])sill(x+79,185,161)
   break
 case 'tropical-surf':
   rim(57,87,398,167,'#463c36')
   for(const x of [30,481])at('#373733',x,169,.16,15,174,.205)
   sill(256,37,470,'#705a42')
   break
 case 'farmacia-ana-amoros':
   for(let x=6;x<512;x+=14)at('#986446',x,27,.119,7,53,.091)
   rim(177,96,151,159,paper)
   at('#373674',460,84,.31,5,6,.52)
   for(const [w,t] of [[11,38],[31,12]])at('#4a5dd5',460,79,.58,w,t,.11)
   break
 case 'fruteria-isabel':
   rim(43,54,187,201,paper)
   shade('#f4e3bf',379,44,255,1.06)
   for(let j=0;j<3;j++)at('#b08055',381,151+j*36,.14+j*.065,210,7,.18)
   break
 case 'pasticcio':
   shade('#eee4cd',305,72,400,1.17)
   rim(121,87,361,168,wood)
   for(const x of [230,342])at(wood,x,172,.097,6,164,.09)
   break
 case 'blau':
   rim(32,68,94,187,alum)
   for(const x of [169,330])at('#516582',x,157,.149,15,193,.199)
   sill(257,45,97,'#2c3f62')
   at(iron,418,89,.27,2,4,.429)
   break
 case 'neutral':
   for(const x of [14,177,340,498])at(chalk,x,146,.097,5,149,.074)
   at('#bbbbaa',256,220,.093,506,7,.091)
   break
 case 'el-corb':
   rim(89,80,337,175)
   at(slate,256,41,.106,340,3,.124)
   for(const x of [47,465])at('#c8bfa9',x,77,.128,3,21,.134)
   break
 case 'l-anden':
   rim(54,92,175,96,chalk);sill(142,191,186,chalk)
   for(const x of [251,365,480])at(chalk,x,171,.105,5,168,.093)
   for(const x of [109,178]){
     at('#aa5941',x,193,.176,62,13,.184)
     at(jade,x,187,.173,60,9,.166)
   }
   break
 case 'casa-vicente':
   if(corner)for(const x of [36,187,338])sill(x+68,197,135)
   else rim(88,80,318,174,wood)
   at(paper,256,25,.099,503,4,.081)
   break
 case 'naturaldea':
   for(const x of [26,181,330])rim(x,82,144,172,'#dcdaca')
   break
 case 'fuit-lounge':
   rim(362,80,88,175)
   for(const x of [311,459]){
     at('#e3daca',x+21,45,.225,43,53,.33)
     for(let v=27;v<70;v+=8)at('#6f746a',x+20,v,.397,30,2,.025)
   }
   projecting(492,80,11,34,.5)
   break
 case 'casablanca':
   for(const x of [17,103,220,330,403,499])at('#f6efdb',x,151,.15,9,205,.211)
   sill(256,20,505,chalk)
   break
 case 'tobiko':
   rim(84,40,343,214,black)
   for(const x of [12,499])at(paper,x,150,.154,11,206,.21)
   break
 default:throw Error('Missing frontage '+id)
 }
}

export function upperTrim(id,at,width,reach){
 const balcony=(x,w,depth=.46,rail=iron)=>{
   const d=Math.max(.12,Math.min(depth,reach))
   at('#e1d0ae',x,235,d/2,w+10,9,d+.084)
   at(chalk,x,230,d/2,w+16,3,d+.102)
   const n=Math.max(5,Math.round(width*w/(512*.165)))
   for(const v of [159,167,220])at(rail,x,v,d,w,2.1,.028)
   for(let j=0;j<=n;j++)at(rail,x+w*(j/n-.5),194,d,1.78,72,.025)
   for(const u of [x-w/2,x+w/2]){
     at(rail,u,159,d*.5,2,2,d)
     at(rail,u,220,d*.5,2,2,d)
   }
 }
 const planter=x=>{
   at('#ac623d',x,220,.16,32,15,.169)
   at('#51603b',x,205,.16,35,17,.178)
 }
 switch(id){
 case 'la-lluna':
   balcony(351,216,.34)
   for(const x of [303,350,409])planter(x)
   at(paper,353,16,.077,257,5,.16)
   break
 case 'piropo':
   balcony(409,147,.325)
   for(const x of [364,412,451])planter(x)
   at('#e9c491',84,119,.119,74,5,.15)
   for(let i=0;i<29;i++)at(roof[i%4],(i+.5)*512/29,9,.119,16,8,.221,0,-.21)
   break
 case 'la-maranya':balcony(384,153,.3);break
 case 'ay-carino':
   for(const x of [64,448])at(wood,x,124,.118,5,202,.176)
   for(const y of [26,228])at(wood,256,y,.12,392,6,.172)
   break
 case 'el-tinglao-pub':
   for(const v of [36,209,242])at('#c5bcb1',256,v,.118,506,5,.178)
   for(let j=0;j<27;j++)at(wood,45+16*j,17,.141,7,27+j%3*3,.16)
   break
 case 'l-anden':
   for(const v of [17,232])at(paper,256,v,.126,510,9,.198)
   for(const x of [24,480])at('#e0b48d',x,125,.09,21,213,.115)
   break
 case 'la-llar':balcony(267,395,.65);break
 case 'el-corb':
   balcony(148,217);balcony(396,154);break
 case 'acapulco':
   balcony(256,472,.493)
   for(const x of [30,158,310,465])at('#c9b59f',x,246,.128,15,19,.212)
   break
 case 'kaotico':balcony(105,179,.414);break
 case 'benicas-asesores':balcony(233,382,.52);break
 case 'st-pauli':balcony(160,279,.38);break
 default:throw Error('Missing upper detail '+id)
 }
}
