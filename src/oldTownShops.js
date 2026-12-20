// Street-facing elevations in the historic centre. The coordinates are shared
// by the painted shell and the frames that project from it at street level.
const white='#fbfaf1',ivory='#f2e7cd',coal='#232627',honey='#c5955b',brass='#e5c777'
const wine='#772731',red='#b62e34',walnut='#533125',iron='#363b40',blue='#17457a'
const mint='#97d1be',blueTile='#326992'
const spectrum=['#c9404c','#dd8540','#f0c943','#51a264','#4589c3','#805e98']
const bookings=['#eee1bd','#a6cfdf','#c9886e','#d7bb93','#8aafa6']
const redBays=[17,102,187,344,423]
const florist=['#c63154','#fcda69','#f9e8d0','#965b9e','#f88d71']

export function townElevation(id,{c,paint,window,text,oval,shade,framed,leaves}){
 const bg=color=>paint(color,0,0,512,256)
 const line=(color,x,y,a,b,w=2)=>{
   c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()
 }
 function bay(x,y,w,h,frame=coal,split=0,border=5){
   paint(frame,x,y,w,h);window(x+border,y+border,w-border*2,h-border*2)
   for(let j=1;j<=split;j++)paint(frame,x+j*w/(split+1)-2,y,4,h)
 }
 function door(x,y,w,h,frame=iron){
   bay(x,y,w,h,frame,1)
   paint(frame,x,y+h*.15,w,5)
   for(const k of [-1,1])paint('#d0cfc3',x+w*.5+k*9-1,y+h*.44,3,h*.17)
   paint('#aba698',x-3,y+h-5,w+6,5)
 }
 function sign(s,color,back,face='bold 34px Georgia',y=34){
   paint(back,0,0,512,60);paint('#13181d55',0,60,512,6)
   text(s,256,y,466,face,color)
 }
 function tiles(x,y,w,h,sx,sy,color='#a79d8855'){
   for(let j=x+sx;j<x+w-1;j+=sx)paint(color,j,y,1.4,h)
   for(let k=y+sy;k<y+h-1;k+=sy)paint(color,x,k,w,1.4)
 }
 function chalk(x,y,w,h,s){
   paint('#976639',x,y,w,h);paint('#24312f',x+5,y+5,w-10,h-10)
   text(s,x+w/2,y+18,w-19,'italic bold 16px Georgia',ivory)
   for(let j=0;j<7;j++){
     paint(j%3?'#e4dfc6':'#deb669',x+10,y+32+j*8,w-27-(j*17%20),2)
     paint(ivory,x+w-16,y+32+j*8,6,2)
   }
 }
 function bottles(x,y,n,dx=13){
   for(let j=0;j<n;j++){
     const a=x+j*dx,b=y-(j*5%6),color=[wine,'#63887b','#b68136','#583329','#779764'][j%5]
     paint(color,a,b-16,dx*.66,18);paint(color,a+dx*.17,b-22,dx*.29,8)
     paint(j%3?ivory:red,a,b-11,dx*.66,7)
   }
   paint(walnut,x-4,y+2,n*dx+5,5)
 }
 function bread(x,y,n){
   for(let j=0;j<n;j++){
     const a=x+j*24
     oval('#a95b25',a,y+2,12,10)
     oval(j%3?'#dda85c':'#f1cb85',a,y,11,8)
     for(const k of [-4,2])line('#b86d2d',a+k-2,y+1,a+k+1,y-6,1.6)
   }
   paint(honey,x-13,y+10,n*24+1,5)
 }
 function poster(x,y,w,h,k){
   paint(white,x,y,w,h);paint(bookings[k%5],x+4,y+3,w-8,h*.59)
   paint(k%2?'#7b9759':'#5295a7',x+4,y+h*.47,w-8,h*.19)
   paint('#40535b',x+4,y+h*.75,w-11,2);paint('#8e958b',x+4,y+h*.86,w*.48,2)
 }
 function coffee(x,y){
   oval(ivory,x,y+12,26,4);oval(white,x+15,y,8,7);oval(iron,x+15,y,5,4)
   oval(white,x,y,15,12);oval(walnut,x,y-6,14,4)
   oval('#cfaa74',x,y-6,11,2)
 }
 function vanilla(x,y){
   paint('#d7a068',x,y+13,26,18);paint('#a56c3b',x,y+17,26,4)
   for(let j=0;j<3;j++)oval(['#ec99a3','#e5d7af','#94b876'][j],x+6+j*7,y+11-(j===1?10:0),10)
 }
 function grille(x,y,w,h,ink){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   for(let j=x-h;j<x+w+h;j+=26)for(const d of [-1,1])line(ink,j,y,j+h*.61*d,y+h,2.4)
   c.restore()
 }
 if(id==='red-burger'){
   bg(mint);paint('#47504e',0,204,512,52)
   for(let y=14;y<202;y+=13)paint('#52736f55',0,y,512,1)
   for(const x of redBays){
     paint('#6b9385',x-4,56,76,151)
     bay(x,60,68,137,coal,1,3)
     paint(coal,x,98,68,4)
     for(let i=0;i<5;i++)paint('#773d30',x+5+i*12,154,10,15)
     paint('#9f7e5d',x+3,151,62,4)
     paint('#ede8cd',x-3,196,74,7)
     paint(coal,x-3,39,74,29)
     text('RED  BURGER',x+34,55,61,'bold 11px Arial',white)
   }
   door(276,64,57,190,coal)
   paint('#1b2826',273,16,63,46)
   text('RED',305,31,43,'900 21px Arial','#f38674')
   text('BURGER',305,49,50,'bold 13px Arial',white)
   for(const x of [269,340]){
     paint(coal,x-1,86,3,33);oval(white,x,86,5,12)
   }
   for(let y=212;y<252;y+=12)paint('#252c2b',0,y,512,1)
 }else if(id==='casal-jove'){
   bg(blueTile);tiles(0,0,512,256,26,24,'#16385099')
   paint('#494a48',0,172,512,84);tiles(0,172,512,84,53,28,'#242a3199')
   bay(8,16,496,37,'#182933',13,3)
   door(249,63,84,194,'#9babad');paint('#b5bdbe',251,211,79,41)
   paint('#244563',17,79,174,70)
   text('CASAL JOVE',104,107,155,'900 28px Arial',white)
   text('B E N I C À S S I M',105,132,142,'bold 12px Arial','#fad67b')
   for(let i=0;i<3;i++)poster(365+i*38,78,33,66,i+1)
   paint(white,224,75,16,26);text('68',232,89,13,'bold 12px Arial',coal)
   for(let j=0;j<6;j++)paint(spectrum[j],68,183+j*6,85,6)
   for(const x of [75,144])paint(iron,x,219,3,37)
 }else if(id==='hotel-canada'){
   // Artwork on the inner pair of doors. The canopy and sconces are
   // fixed to the outer wall, ahead of the glass, in the surveyed plane.
   bg('#e6e5dc')
   paint(coal,4,0,504,256)
   paint('#dbd9d0',15,4,482,252)
   window(25,7,462,33)
   text('CANADÁ',256,25,388,'bold 28px Georgia',ivory)
   for(let j=0;j<2;j++){
     for(let k=0;k<4;k++)window(39+j*229,52+k*44,205,38)
     paint(iron,249+j*14,139,5,39)
   }
   paint(iron,255,42,2,214)
   paint('#aaa59b',14,251,484,5)
 }else if(id==='la-manduca'){
   bg('#d9c198')
   for(let j=0;j<24;j++)paint([walnut,'#75472f','#654230','#9b6c4a'][j%4],j*22,0,21,256)
   for(let i=0;i<3;i++){
     const x=21+164*i
     framed(x,65,143,190,48,walnut,()=>{
       bay(x+5,70,133,182,walnut,1)
       paint(walnut,x,108,144,6)
       if(i!==1){
         paint('#daad75',x,170,146,7)
         bottles(x+8,167,10)
         paint(walnut,x,205,146,53)
       }
     })
   }
   paint(walnut,77,8,358,54);text('La Manduca',255,32,327,'italic bold 36px Georgia',white)
   for(const x of [34,473])leaves(x,233)
   chalk(94,132,64,97,'MENÚ')
 }else if(id==='amori-e-sapori'){
   bg('#dbd1c5')
   for(const x of [23,336]){
     bay(x,70,151,152,'#6b4c3b',1)
     for(let j=0;j<3;j++)bread(x+16,143+j*29,6)
     paint('#72513c',x,219,151,32)
   }
   door(197,70,117,185,walnut)
   sign('Amori e Sapori',white,'#472b25','italic bold 39px Georgia')
   paint('#472b25',12,0,58,60);paint('#472b25',442,0,58,60)
   for(let j=0;j<3;j++){
     oval(white,30+12*j,25-(j===1?6:0),11)
     paint(['#258551',white,'#bd3631'][j],447+j*15,31,15,18)
   }
   paint(white,28,30,27,15);paint(walnut,31,40,22,2)
   for(const x of [186,324])leaves(x,247)
 }else if(id==='montesol'){
   bg('#e6dbbd');sign('M O N T E S O L',brass,'#211f20','bold 34px Georgia')
   for(const x of [16,337]){
     bay(x,63,159,165,ivory,3)
     for(let j=1;j<5;j++)paint(ivory,x,66+j*31,159,4)
     paint('#ebe4d5',x,212,159,42)
     text('Montesol',x+79,232,136,'italic 23px Georgia',walnut)
   }
   door(187,66,138,190,walnut);chalk(188,141,60,96,'MENÚ')
   leaves(306,238)
 }else if(id==='farmacia-alfredo-garcia'){
   bg('#747b7c')
   paint('#596064',0,0,512,66)
   for(let j=0;j<3;j++)line('#edf9ef',364+j*35,59,427+j*35,1,7)
   paint(white,37,11,17,45);paint(white,18,25,55,17)
   text('FARMACIA',208,27,222,'bold 34px Arial',white)
   text('B E N I C À S S I M',201,49,208,'bold 13px Arial',white)
   bay(15,69,301,165,'#9b9e9a',1)
   for(let j=0;j<3;j++){
     for(let i=0;i<17;i++){
       const h=13+(j+i*3)%11
       paint([white,'#8bd1c4','#d8e199','#b3c9dc'][(i+j*3)%4],26+i*16.5,145+j*34-h,13,h)
       paint(i%2?'#33798a':'#779851',26+i*16.5,140+j*34-h*.5,13,4)
     }
     paint(white,21,145+j*34,287,4)
   }
   door(327,69,171,187,'#adb3b4')
   paint('#338565',331,154,163,12);paint(white,407,145,9,30);paint(white,394,156,35,8)
 }else if(id==='estanco-1'||id==='estanco-2'){
   const first=id==='estanco-1'
   bg(first?white:'#dfc9a9')
   if(first){
     for(const x of [0,151])for(let i=0;i<5;i++)paint(i%2?'#185d52':'#277764',x,216+i*8,x?32:14,7)
     paint('#925d36',14,37,137,219)
     for(let i=0;i<4;i++)paint('#ac7b4e',20+i*32,42,26,211)
     bay(28,57,109,48,walnut,3)
     paint(brass,117,161,7,9)
     door(192,71,120,185,walnut);bay(316,72,171,147,walnut,1)
     paint('#ebdcc4',175,7,324,61)
     paint(wine,225,13,213,50);paint(brass,225,58,213,4)
     text('ESTANCO',333,38,181,'bold 30px Georgia',brass)
   }else{
     paint(wine,0,0,512,66);paint(brass,0,59,512,5)
     text('E S T A N C O',246,34,358,'bold 36px Georgia',brass)
     oval(brass,467,34,26,21);text('2',467,34,33,'bold 25px Georgia',wine)
     bay(17,77,206,149,iron,1);door(227,77,135,179,iron)
     paint('#314659',384,93,105,159);paint('#477ab1',389,99,95,31)
     text('ATM',436,116,76,'bold 21px Arial',white)
     paint('#152934',398,138,76,45);paint('#7aa4ae',406,143,60,35)
     paint('#5b6769',394,190,85,19);paint('#adb6b5',398,190,77,8)
     paint(coal,404,217,66,8)
   }
   for(let i=0;i<4;i++)for(let j=0;j<2;j++)poster((first?326:29)+i*(first?38:46),112+49*j,first?34:41,44,i+j)
 }else if(id==='flora-i-fauna'){
   bg('#89bc41');paint('#202923',16,11,480,63)
   text('Flora',161,43,177,'bold 43px Arial',white)
   text('i Fauna',333,43,201,'bold 42px Arial','#aee05e')
   for(const [x,y] of [[37,28],[53,21],[70,32],[77,46]])oval(white,x,y,8,7)
   oval(white,49,49,20,13)
   bay(27,82,187,154,'#374439')
   door(221,82,259,173,'#344935')
   for(let j=0;j<2;j++)for(let i=0;i<4;i++){
     paint(['#ae5037',ivory,'#a6b251','#518b97'][(i+j)%4],40+i*41,142+j*43,34,38)
     oval('#543d2e',58+i*41,163+j*43,9,6)
   }
   leaves(252,237);leaves(457,242)
 }else if(id==='coinbe'||id==='asmcasas'||id==='benitravel'){
   const travel=id==='benitravel',asm=id==='asmcasas'
   bg(asm?'#b8503e':'#c3c0b9')
   if(asm){
     paint('#bc9859',0,199,512,57)
     paint('#683e29',18,47,145,209)
     for(let i=0;i<4;i++)paint('#906242',26+i*33,54,30,198)
     bay(36,64,111,76,walnut,4);paint(honey,132,165,10,5)
     paint(white,187,10,309,50)
     text('ASM',265,37,123,'900 38px Arial','#b72d31')
     text('casas',391,37,146,'bold 34px Arial',iron)
     bay(186,65,194,163,iron);door(382,65,114,191,iron)
   }else{
     paint('#313841',0,0,512,66)
     if(travel){
       text('benitravel',194,36,337,'bold 42px Arial',white)
       text('.com',406,40,108,'bold 30px Arial','#74c1d9')
       line('#5294c2',12,60,499,60,5)
     }else{
       text('COINBE',251,31,309,'bold 36px Arial',white)
       text('I N M O B I L I A R I A',251,54,276,'bold 12px Arial','#c6d0cc')
     }
     bay(10,67,316,166,iron,1);door(331,67,170,189,iron)
     paint(travel?'#659ab6':white,334,155,164,9)
   }
   const x=asm?196:25,w=asm?43:55
   for(let j=0;j<2;j++)for(let i=0;i<(asm?4:5);i++)poster(x+i*(w+2),101+j*57,w,51,i+2*j)
   if(travel){
     oval('#7db7d0',409,116,31,22)
     for(const [x,y] of [[398,107],[407,116],[402,124],[422,110],[418,119]])oval('#acc463',x,y,6,5)
   }
 }else if(id==='la-cullereta'||id==='el-lipizano'||id==='la-piccolina'){
   const lip=id==='el-lipizano',cream=id==='la-cullereta'
   const frame=lip?wine:cream?coal:walnut
   bg(cream?'#f0ddba':white)
   if(lip)sign('El Lipizano',wine,'#f3eadc','italic bold 40px Georgia')
   else if(cream){
     sign('La Cullereta',coal,'#f3e7d2','italic 41px Georgia')
     oval(coal,59,25,13,17);paint(coal,56,36,6,21)
   }else{
     sign('La Montgarri',walnut,'#ebd7af','italic bold 42px Georgia')
     text('P I C C O L I N A',257,58,216,'bold 10px Arial',walnut)
   }
   bay(15,67,156,161,frame,1);door(183,67,144,189,frame)
   bay(340,67,155,161,frame,1)
   for(const x of [19,342]){
     paint('#947149',x,183,148,5)
     if(cream){
       bread(x+13,165,6);bread(x+13,196,6)
     }else if(lip)bottles(x+9,180,10)
     else for(let j=0;j<3;j++){
       oval(white,x+25+j*46,167,20,9);oval('#b77a3e',x+25+j*46,164,18,8)
     }
   }
   if(!cream)chalk(41,106,81,98,'MENÚ')
   leaves(452,243)
 }else if(id==='asoko'){
   bg('#302d2b')
   for(let j=0;j<44;j++)paint(j%3?'#443832':'#584439',j*12,0,5,256)
   paint('#211f20',62,8,386,50)
   text('A S O K O',257,35,323,'34px Arial',ivory)
   oval(red,425,24,8)
   door(50,74,175,182,coal);bay(252,74,228,150,coal,3)
   for(let j=0;j<3;j++){
     const x=289+j*63;paint('#302c28',x,75,3,33)
     oval('#dfaa6d',x+1,121,15,20)
     for(let k=0;k<4;k++)paint(walnut,x-12,112+k*7,26,2)
   }
   paint(walnut,256,173,221,10)
   chalk(205,142,88,103,'ASOKO')
 }else if(id==='floristeria-isabel'){
   bg('#ede3ce')
   sign('Floristería Isabel','#355541',white,'italic bold 38px Georgia')
   bay(20,65,270,169,'#365448',1);door(297,65,194,191,'#365448')
   for(let j=0;j<8;j++){
     const x=42+j*30,y=186+(j%3)*17
     leaves(x,y)
     for(let k=0;k<5;k++)oval(florist[(k+j)%5],x+16*Math.sin(k*2),y-44-11*Math.cos(k*2),8,7)
   }
   for(const x of [40,193,248,465]){
     leaves(x,238)
     for(let k=0;k<6;k++)oval(florist[Math.floor(x/50)%5],x+17*Math.sin(k),204-11*Math.cos(k),7,8)
   }
 }else if(id==='taste-of-india'){
   bg('#e2d7bf');sign('Taste of India',white,'#4e2f26','bold 39px Georgia')
   door(188,83,147,173,walnut)
   for(const x of [22,349]){
     bay(x,83,143,151,walnut,1)
     paint('#bd6429',x+6,133,132,12)
     grille(x+6,144,131,64,'#cca772')
   }
   for(let i=0;i<9;i++){
     const x=20+i*53
     paint('#814328',x,59,51,29)
     oval(white,x+25,73,21,12)
     oval(['#c75421','#d6a143','#849a5c'][i%3],x+25,73,17,10)
     for(let j=0;j<4;j++)oval('#fecc8b',x+15+j*6,71+j%2*4,4,3)
   }
 }else if(id==='mena'){
   bg(white);tiles(0,0,512,256,28,21)
   paint(coal,108,11,296,49);text('M E N A',257,36,232,'32px Georgia',white)
   for(const x of [19,342]){
     bay(x,68,151,154,iron,1)
     grille(x+5,73,141,144,'#111a1d')
     paint(iron,x,220,151,8)
   }
   door(182,68,148,188,iron)
   for(const x of [175,337]){
     paint(coal,x-3,93,6,56);oval(white,x,91,11,15)
   }
   leaves(377,240)
 }else if(id==='vin-up'){
   bg('#232127')
   paint('#353338',13,8,486,43)
   text('v i n U p',256,29,328,'37px Georgia',white)
   bay(86,55,339,201,coal,1,6)
   for(let j=0;j<12;j++){
     const x=91+27*j
     line('#b9b3a5',x,58,x,255,3.8)
     for(let y=59;y<246;y+=32){
       line('#c4bcb0',x,y,x+27,y+30,2.1)
       line('#c4bcb0',x,y+30,x+27,y,2.1)
     }
   }
   for(const x of [44,467])for(let j=0;j<6;j++){
     const side=j%2?1:-1,y=66+j*33
     oval(white,x+side*12,y,12+j%3*3,8+j%3*2)
     oval(white,x-side*18,y+13,5,3.5)
     oval(white,x+side*22,y+17,3.6,2.5)
   }
 }else if(id==='symple'){
   bg(iron)
   paint('#bb8e61',3,6,507,55)
   for(let i=0;i<34;i++)paint('#976545',i*16,6,3,55)
   text('symple',257,33,298,'bold 44px Arial',coal)
   bay(29,70,230,145,coal,1);door(263,70,216,186,coal)
   paint(honey,30,160,226,8);coffee(87,148);coffee(181,148)
   chalk(51,146,101,103,'CAFÉ')
   leaves(432,234)
 }else if(id==='avi'){
   bg('#394044');paint('#b5cd35',10,5,492,9)
   paint('#272c31',9,14,491,60)
   text('AVI',165,45,218,'900 italic 53px Arial',white)
   text('fotoestudio',370,46,195,'bold 22px Arial','#c8d94c')
   door(24,78,221,178,iron);bay(254,78,233,154,iron)
   for(let j=0;j<2;j++)for(let i=0;i<3;i++){
     const x=269+i*70,y=91+j*62
     paint(white,x,y,61,57);paint(j?'#6a7b78':'#dcc2a1',x+5,y+4,51,48)
     oval(i%2?walnut:ivory,x+30,y+39,19,12)
     oval(i%2?coal:'#b28451',x+30,y+18,12,10)
     oval('#bc8461',x+32,y+22,9,8)
   }
   paint('#b5cd35',19,160,229,8)
 }else if(id==='nacher'){
   bg('#e6cfa4');paint('#6e3135',31,65,450,191)
   for(let i=0;i<22;i++){
     paint('#883e42',42,71+8*i,428,5)
     paint('#b47068',42,71+8*i,428,1)
   }
   paint('#6c2826',30,13,452,46);paint('#d0a669',30,58,452,4)
   text('DROGUERÍA   ·   PERFUMERÍA',256,36,409,'bold 24px Georgia',ivory)
   paint('#7c3639',151,121,210,48)
   text('Nácher',257,144,191,'italic 28px Georgia',ivory)
   paint('#b0a38b',237,225,38,7)
 }else if(id==='villa-juana'){
   bg('#f8f2e7')
   paint('#d7b884',23,20,466,235)
   paint(white,36,29,442,225)
   text('Villa Juana',256,52,364,'italic bold 40px Georgia','#725437')
   bay(43,78,184,158,'#af885e')
   paint('#ded1b2',65,111,135,86)
   for(let i=0;i<6;i++)paint(i%2?'#8a6e52':white,66+i*22,113,18,81)
   door(236,78,234,178,'#ac8c68')
   for(const x of [55,436]){
     leaves(x,228);leaves(x+30,228)
     paint('#beb19f',x-24,224,79,31);paint('#e9e3ce',x-28,220,88,9)
   }
 }else if(id==='tecno-shop'){
   bg('#b4b1a3')
   sign('TECNO SHOP',white,'#102e50','bold 39px Arial')
   paint('#3c83be',0,57,512,6)
   bay(20,68,279,166,'#737677',1);door(306,68,183,188,'#737677')
   for(let j=0;j<2;j++)for(let i=0;i<2;i++){
     const x=39+i*123,y=89+j*67
     paint(iron,x,y,114,52)
     paint(shade('#24658b','#84c4c6',y,y+51),x+6,y+5,102,40)
     line(white,x+25,y+36,x+69,y+14,3);line(white,x+69,y+14,x+98,y+29,2)
     paint('#696560',x+51,y+52,14,5);paint('#b6a48c',x-3,y+57,120,5)
   }
   paint(blue,312,157,175,10)
 }else if(id==='coloma'||id==='florencia'){
   const pink=id==='florencia',back=pink?'#ce655e':red
   bg(white)
   sign(pink?'F L O R E N C I A':'Coloma',white,back,pink?'32px Arial':'italic bold 42px Georgia')
   bay(18,65,309,167,'#b8b2a5',1);door(338,65,155,191,'#948d84')
   paint(white,15,172,314,63)
   for(let i=0;i<7;i++){
     const x=32+i*41
     vanilla(x,138)
     paint(['#d58088','#92bf9e','#935439','#eed796'][i%4],x-2,179,38,15)
   }
   text(pink?'G E L A T O':'H E L A D O S',171,216,243,'bold 20px Arial',back)
   paint(back,342,153,145,9)
 }else if(id==='monasteri-de-aleix'){
   bg('#2f2922')
   sign('Café Monasteri de Aleix','#31261c','#eddfc3','italic bold 38px Georgia')
   door(191,63,130,193,coal)
   for(const x of [14,328]){
     bay(x,62,171,170,coal,1);paint(coal,x,98,171,4)
     paint(honey,x,167,171,7)
     coffee(x+40,155);coffee(x+107,155)
     for(const j of [31,108]){
       paint('#a86a41',x+j,75,3,35);oval('#eec070',x+j,115,13,11)
     }
   }
   chalk(345,142,88,106,'CAFÉ')
 }else if(id==='vacachopo'){
   bg(red)
   sign('V A C A C H O P O',white,'#ab252d','900 36px Arial')
   for(let i=0;i<2;i++)bay(24+234*i,69,228,184,coal,1)
   paint(red,32,151,210,12)
   for(const k of [-1,1]){
     line(ivory,143+k*21,103,143+k*55,96,7)
     line(ivory,143+k*55,96,143+k*62,86,6)
     oval(ivory,143+k*35,109,16,6)
   }
   oval(ivory,143,112,29,25);oval('#ad4f39',143,126,25,11)
   for(const k of [-1,1]){
     oval(coal,143+k*13,106,4,3)
     oval(coal,143+k*11,125,4,3)
   }
   chalk(272,124,145,107,'MENÚ')
 }else throw Error('Falta el alzado de '+id)
}

// Short returns keep projecting fittings inside their own frontage. The
// window drawing remains in the middle-distance shell beyond this geometry.
export function townTrim(store,at,depth,width,h){
 const {id}=store,px=512/width,py=256/h
 const post=(x,top,bottom,color=iron,z=.116,w=.074)=>{
   at(color,x,(top+bottom)/2,z,px*w,bottom-top,.106)
 }
 const shade=(col,trim,x,w,y,d,fall=.09)=>{
   const a=Math.atan2(fall,d)
   at(col,x,y+py*fall*.5,d*.5,w,.047*py,Math.hypot(d,fall),0,a)
   at(trim,x,y+py*(fall+.075),d,w,.154*py,.044)
   at(iron,x,y,.113,w,.048*py,.201)
   for(const k of [-1,1])at(trim,x+k*(w*.5-.064*px),y+py*(fall*.5+.039),d*.5,.033*px,.055*py,d,0,a)
 }
 const globe=(x,y)=>{
   at(iron,x,y+11,.154,px*.038,py*.27,.052)
   at(iron,x,y+14,.178,px*.055,py*.047,.298)
   at('#fff5d8',x,y,.301,px*.23,py*.206,.23)
   at('#fff5d8',x,y,.301,px*.17,py*.266,.17)
   at('#fff5d8',x,y,.301,px*.264,py*.13,.14)
 }
 function planter(x,y,size,flowers){
   at('#b47045',x,y,.198,px*size,py*.29,.264)
   at('#df9a67',x,y-py*.131,.199,px*(size+.045),py*.05,.285)
   for(let j=0;j<5;j++){
     const a=x+Math.sin(j*2.7)*size*px*.37,b=y-py*(.252+.066*Math.cos(j*2))
     at(j%2?'#477345':'#366553',a,b,.192+.09*Math.sin(j),px*.189,py*.295,.146,j*.81)
     if(flowers)at(florist[j],a,b-.106*py,.26,px*.132,py*.133,.096)
   }
 }
 if(id==='red-burger'){
   for(const x of redBays){
     for(const u of [x+1,x+67])post(u,58,199,coal)
     at(ivory,x+34,200,.14,74,6,.22)
     shade(coal,coal,x+34,73,60,Math.min(.48,depth),.145)
   }
   for(const x of [269,340])globe(x,86)
   for(const x of [276,332])post(x,63,255,iron)
   at(mint,256,207,.105,511,4,.162)
 }else if(id==='casal-jove'){
   at('#a8babe',256,56,.113,510,4,.189)
   at('#42403f',256,174,.14,510,4,.235)
   for(const x of [249,291,333])post(x,65,255,'#bfc9c8')
   for(const x of [76,143]){
     at(iron,x,222,.247,3,58,.094);at(iron,x,219,.391,3,4,.355)
     at(iron,x,236,.528,3,33,.089)
   }
   for(const [j,col] of spectrum.entries()){
     at(col,110,183+j*5.5,.251,86,5.1,.086)
     at(col,110,215,.293+j*.063,86,4,.059)
   }
   for(let j=0;j<4;j++){
     const x=378+j*24
     for(const k of [-1,1])post(x+k*7,199,255,'#a4a8aa',.41,.054)
     at('#bcc1bc',x,198,.41,15,4,.07)
   }
 }else if(id==='hotel-canada'){
   for(const x of [78,506]){
     at(coal,x,79,.213,7,4,.421)
     at(coal,x,74,.39,8,11,.055)
     at(coal,x,69,.395,24,3,.166)
     at('#ece2cc',x,61,.395,23,14,.139)
     at(coal,x,52,.395,30,4,.183)
     at(coal,x,48,.395,12,4,.105)
     for(const s of [-1,1])at(coal,x+11*s,61,.474,2,14,.013)
   }
 }else if(id==='farmacia-alfredo-garcia'){
   at('#ecfef4',45.5,34,.146,17,45,.154)
   at('#ecfef4',45.5,34,.146,54,17,.152)
   at('#b7bab9',256,64,.195,510,6,.293)
   for(const x of [15,165,316,329,496])post(x,68,x<321?234:255,'#a8b6b4')
   at('#ededdf',165,235,.124,310,5,.195)
 }else if(id==='estanco-1'||id==='estanco-2'){
   const first=id==='estanco-1'
   at(brass,first?332:256,61,.111,first?216:510,4,.127)
   for(const x of first?[186,315,487]:[18,222,362,486])post(x,67,252,first?walnut:iron)
   if(!first){
     at(iron,436,191,.145,99,10,.218)
     at(blue,436,98,.135,109,6,.197)
   }
 }else if(id==='nacher'){
   for(const x of [31,480])post(x,64,256,wine)
   at(wine,256,66,.125,479,6,.152)
   at('#b1a486',255,225,.115,38,7,.096)
 }else if(id==='avi'){
   at('#aabb36',256,9,.108,492,8,.112)
   for(const x of [23,248,488])post(x,74,255,iron)
 }else if(id==='flora-i-fauna'){
   for(const x of [24,216,484])post(x,78,255,'#3b4e36')
   at('#96bd50',256,76,.17,497,5,.279)
   planter(427,236,.496,false)
 }else if(id==='floristeria-isabel'){
   for(const x of [18,291,491])post(x,64,254,'#375045')
   for(const x of [45,103,166,235,459])planter(x,237,.41,true)
   at('#315b41',256,63,.118,498,5,.198)
 }else if(id==='villa-juana'){
   for(const x of [30,478])post(x,22,251,'#ddc799',.11,.153)
   at('#ddc799',256,25,.126,462,7,.155)
   at('#af885e',136,236,.111,198,5,.196)
 }else if(id==='asmcasas'||id==='coinbe'||id==='benitravel'||id==='tecno-shop'||id==='amori-e-sapori'){
   const asm=id==='asmcasas',pan=id==='amori-e-sapori',tec=id==='tecno-shop'
   for(const x of asm?[186,382,492]:pan?[23,174,197,314,336,486]:tec?[20,301,489]:[13,169,327,498])post(x,66,253,pan?walnut:iron)
   at(pan?walnut:tec?blue:iron,asm?339:256,64,.12,asm?310:500,5,.186)
   if(pan)for(const x of [185,326])planter(x,237,.33,false)
 }else{
   const lip=id==='el-lipizano',dark=id==='asoko'||id==='mena'||id==='symple'
   if(id==='vin-up'){
     for(const x of [85,426])post(x,51,255,iron)
     at(coal,256,9,.138,496,6,.303)
     return
   }
   const indian=id==='taste-of-india'
   const frame=lip?wine:indian?white:id==='la-manduca'?walnut:dark||id==='la-cullereta'?coal:'#e7dfd0'
   const fabric=id==='vacachopo'?red:indian?white:id==='florencia'?'#ecc9b9':ivory
   const d=Math.min(depth,id==='la-piccolina'?1:id==='symple'?.87:1.393)
   const top=indian?87:id==='la-manduca'||id==='florencia'?71:65
   if(d>.34){
     shade(fabric,frame,256,505,top,d,indian?.024:.065)
     if(!['florencia','coloma','vacachopo','la-manduca','symple'].includes(id)){
       for(const x of [10,502])post(x,top+6,253,frame,d,.068)
     }
   }
   if(id==='mena')for(const x of [175,337])globe(x,91)
   if(id==='montesol'){
     for(const x of [22,174,336,492])post(x,66,256,ivory)
     for(const x of [91,415])at(ivory,x,210,.117,154,6,.151)
   }
   if(id==='la-manduca'){
     for(const x of [22,163,185,328,349,490])post(x,117,252,walnut)
     for(const x of [31,473])planter(x,233,.55,true)
   }
 }
}
