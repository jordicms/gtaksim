// Six elevations on the same stretch of Ferrandis Salvador. All positions
// use the common 512 by 256 drawing grid shared with profileTrim.
const tile='#fbf8ed',wine='#9d2533',navy='#184575',ink='#213033',green='#346756'
export function shoreElevation(id,{c,paint,window,text,oval,shade,framed,leaves}){
 const bay=(x,y,w,h,frame=tile)=>{
   paint(frame,x,y,w,h);window(x+5,y+5,w-10,h-10)
   paint(frame,x+w*.5-2,y,4,h)
 }
 function drinks(x,y,count){
   for(let j=0;j<count;j++){
     const a=x+j*14,b=y-(j*5%7)
     const color=['#ddc47b','#914331','#608563','#a6bba3'][j%4]
     paint(color,a,b-12,7,18);paint(color,a+2,b-18,3,7)
     paint(tile,a,b-7,7,7)
   }
   paint('#935c37',x-4,y+6,count*14+4,4)
 }
 function board(x,y,w,h){
   paint('#a06c45',x,y,w,h);paint('#23302b',x+4,y+4,w-8,h-8)
   text('Menú',x+w/2,y+22,w*.8,'italic bold 16px Georgia',tile)
   for(let j=0;j<6;j++){
     paint(j%2?'#e7d5b3':'#fcf9dc',x+9,y+34+j*9,w*(j%3===0?.37:.5),1.6)
     paint('#efd296',x+w-17,y+34+j*9,8,2)
   }
 }
 paint(tile,0,0,512,256)
 if(id==='botavara'){
   paint('#f4ebd0',0,0,512,55)
   for(let i=0;i<64;i++)paint(i%2?'#caa876':'#d7bd93',i*8,0,2,53)
   paint('#28586b',0,48,512,6)
   paint('#faf6e9',108,16,295,33)
   text('BOTAVARA',256,34,247,'bold 26px Georgia',navy)
   for(const side of [-1,1]){
     const x=256+side*179
     c.fillStyle=side>0?navy:'#de7252'
     c.beginPath();c.moveTo(x,22);c.lineTo(x,43);c.lineTo(x+side*22,43);c.fill()
     paint(navy,x-23,44,47,3)
   }
   paint('#e1e9e4',0,54,512,201)
   window(27,61,456,181)
   for(const x of [37,321]){
     drinks(x,118,11);drinks(x,85,11)
   }
   paint('#f2e7cb',20,145,470,11)
   for(let j=0;j<45;j++)paint(j%2?'#be9063':'#af7c54',25+10.3*j,156,9.3,96)
   window(203,64,100,191)
   for(const x of [18,194,303,484])paint(tile,x,53,10,205)
   board(397,151,64,98)
   for(let j=0;j<4;j++)paint('#1c6471',43,175+j*12,105-j*17,4)
   leaves(168,237)
 }else if(id==='el-rincon-de-paco'||id==='rogesmar-av-ferrandis-salva'){
   const bar=id==='el-rincon-de-paco'
   const sign=bar?'el rincón de PACO':'ROGESMAR'
   paint('#966350',0,0,512,22)
   for(let j=0;j<38;j++)paint(j%2?'#c69777':'#aa7253',j*14,0,9,17)
   paint(tile,1,16,510,46)
   text(sign,bar?256:232,36,bar?364:329,bar?'bold 31px Trebuchet MS,Arial':'italic 900 31px Arial',bar?wine:navy)
   if(!bar){
     paint(navy,434,24,23,27)
     paint('#628bb4',427,31,16,20)
     paint(tile,431,37,8,14)
   }
   paint('#b6b9b1',0,61,512,4)
   paint('#ede8d3',0,65,512,191)
   for(const [x,w] of [[15,151],[172,136],[314,183]])bay(x,71,w,184)
   for(const x of [15,168,310,495])paint('#d0d5ca',x,65,5,190)
   if(bar){
     for(const y of [114,147])drinks(27,y,9)
     paint('#b68859',20,167,140,11)
     paint('#70482e',20,178,140,71)
     for(let j=0;j<4;j++)paint('#b98d6a',34+j*32,188,19,51)
     board(347,120,87,104)
     paint('#932231',180,173,120,8)
     leaves(478,239)
   }else{
     for(let j=0;j<3;j++)for(const [x,n,w] of [[25,3,43],[329,3,54]]){
       for(let k=0;k<n;k++){
         const u=x+w*k,y=99+43*j
         paint(tile,u,y,w-4,38);paint('#91c8dc',u+3,y+3,w-10,15)
         paint('#c69e75',u+7+3*(k%2),y+11,w-21,10)
         paint('#e8d4a9',u+3,y+18,w-10,4)
         paint(navy,u+6,y+26,w-16,3);paint('#a1b3b8',u+6,y+32,w-23,2)
       }
     }
     paint(tile,179,156,124,27);text('INMOBILIARIA',241,169,112,'bold 14px Arial',navy)
   }
 }else if(id==='itinerantur'){
   paint('#eee9d9',0,0,512,256)
   paint(green,24,10,463,51)
   text('Itinerantur',259,36,307,'bold 39px Trebuchet MS,Arial',tile)
   for(let j=0;j<3;j++)bay(26+j*152,64,151,189,'#e1e0cf')
   for(const x of [38,347]){
     paint('#e4dfc4',x,98,124,81)
     c.strokeStyle='#8caa7e';c.lineWidth=1.5
     for(let j=0;j<7;j++){
       c.beginPath();c.moveTo(x+4,113+8*j);c.bezierCurveTo(x+35,78+12*j,x+87,169+2*j,x+119,106+7*j);c.stroke()
     }
     for(let j=0;j<5;j++)oval('#c97638',x+25+18*j,135+12*Math.sin(j),4)
   }
   paint(green,32,211,137,35);paint(green,341,211,137,35)
   text('RUTAS',99,228,96,'bold 15px Arial',tile)
   text('NATURA',410,228,103,'bold 15px Arial',tile)
   leaves(186,239)
 }else if(id==='belgica'){
   paint('#eed8bb',0,0,512,255)
   paint('#edede4',0,22,512,234)
   paint(wine,204,21,229,37)
   text('BÉLGICA',317,40,195,'bold 30px Georgia',tile)
   text('RESTAURANTE',109,42,155,'bold 19px Arial','#623937')
   for(const [x,w] of [[16,111],[138,111],[269,226]])bay(x,62,w,187)
   for(const x of [165,307,407]){
     paint('#6e4536',x-17,163,65,37)
     paint(tile,x-22,176,72,37)
     paint('#963944',x-26,176,81,31)
     for(const k of [3,20]){oval('#e5e3d2',x+k,162,5,6);paint(tile,x+k,165,1.3,9)}
   }
   for(let j=0;j<18;j++){
     const x=132+j*21
     if(x<503)paint(tile,x,68,3,173)
   }
   paint('#d7d4ca',136,198,360,48)
   paint('#fcfbf6',136,198,360,7)
   paint('#faf5e8',132,116,369,4)
   paint('#e0d2b9',248,60,23,196)
 }else if(id==='albergue-argentina'){
   paint('#efecdf',0,0,512,256)
   paint('#cbbfa5',0,20,512,7)
   for(let j=0;j<3;j++){
     const x=26+j*159
     framed(x,52,141,203,65,'#b3a68a',()=>{
       paint(shade('#554838','#b5a080',73,254),x+6,58,129,197)
       bay(x+19,95,104,161,green)
       paint('#f9efcb',x+18,121,106,5)
       paint(green,x+17,205,107,48)
     })
     for(const side of [-1,1]){
       const u=x+70+side*73
       paint(tile,u-8,114,16,141);paint('#cabb9d',u-10,110,21,6)
     }
   }
   paint('#66c8cd',21,120,126,56)
   text('ARGENTINA',84,142,116,'bold 19px Arial',navy)
   paint('#766387',21,164,126,12)
   for(const p of [172,334,459])leaves(p,245)
 }
}

export function shoreTrim(store,at,depth,width,h){
 const {id}=store
 const bar=id==='el-rincon-de-paco'
 const white='#fbfaf3'
 if(id==='botavara'){
   for(const x of [19,199,308,489])at(white,x,155,.16,9,202,.22)
   at(white,256,55,.368,509,7,.712)
   for(const x of [110,394]){
     at('#dcc298',x,151,.29,166,10,.51)
     for(let j=0;j<9;j++)at('#b9875e',x-79+j*19,204,.098,2,95,.05)
   }
   for(const x of [18,494])at(white,x,163,depth,.054/width*512,198,.08)
   for(let j=0;j<11;j++)at(white,14+48*j,61,depth/2,4,6,depth)
   at(white,256,62,depth,498,8,.112)
 }else if(bar||id==='rogesmar-av-ferrandis-salva'){
   for(const x of [10,167,310,501])at(white,x,159,.107,6,189,.136)
   at(white,256,65,.123,512,7,.21)
   for(let j=0;j<9;j++)at(white,12+61*j,65,depth/2,3.8,5,depth)
   at(white,256,65,depth,511,6,.081)
   if(bar){
     at('#e5ded2',256,63,depth*.62,503,3,.71*depth)
     at('#dcd1bc',256,68,depth,511,9,.044)
     for(let j=0;j<13;j++)at('#b8b2a1',15+j*40,62,.64*depth,1.4,1,.71*depth)
   }
   for(const x of [10,499])at(white,x,158,depth,4.24,188,.073)
 }else if(id==='belgica'){
   for(const x of [12,128,255,498])at(white,x,157,.146,7,191,.23)
   at(white,256,63,.242,502,6,.45)
   for(let j=0;j<18;j++){
     const x=132+j*21
     if(x<503)at(white,x,131,.167,2,130,.047)
   }
   at(white,316,201,.157,365,7,.214)
 }else if(id==='itinerantur'){
   for(const x of [26,177,329,484])at('#e4e6d6',x,153,.117,7,193,.157)
   at(green,256,64,.188,470,4,.34)
 }else{
   // The spring line and voussoirs follow the three painted arches.
   for(let i=0;i<3;i++){
     const x=96+i*159
     for(let j=0;j<19;j++){
       const a=Math.PI*(j+.5)/19
       const ratio=h*2/width
       const r=Math.atan2(Math.cos(a)*ratio,Math.sin(a))
       at(j%3?'#ece4d0':'#ded5c0',x-71*Math.cos(a),116-66*Math.sin(a),.218,14,9,.29,r)
     }
   }
   for(const x of [23,182,341,500]){
     at(white,x,186,.162,15,144,.29)
     at('#c8b99a',x,113,.193,22,6,.38)
   }
 }
}
