import {random} from './geo.js'
import {texture} from './art.js'
import {elevationArt} from './elevationArt.js'
import {panels,paneTile,signTile,atlasSize,catalogueStyles,artwork,elevationTile,gallerySize} from './shopStyle.js'

const ivory='#fff3d4',black='#1e2427'
const hues=['#a9432b','#ecc068','#c6d6c3','#fdf5db','#355361','#5e8047','#876248','#912d47','#bcada0']
function typeSign(c,row,style){
 const [back,ink,accent]=style.palette
 const {id,font}=style
 c.fillStyle=back;c.fillRect(0,0,256,48)
 const name=(row.sign||row.name).replaceAll('’',"'")
 const caption=font==='caps'?name.toUpperCase():font==='lower'?name.toLowerCase():name
 if(id==='la-manduca'){
   for(let i=0;i<15;i++){
     c.fillStyle=i%2?'#ffffff0d':'#0000001f';c.fillRect(17*i,0,16,48)
     c.fillStyle='#10070277';c.fillRect(i*17,0,.8,48)
   }
 }
 const styles={script:'italic bold 31px Georgia',caps:'bold 26px Arial',serif:'bold 29px Georgia',thin:'400 25px Arial',lower:'bold 30px Arial',sans:'bold 27px Arial'}
 c.textAlign='center';c.textBaseline='middle'
 c.shadowColor='#17232b59';c.shadowBlur=1;c.shadowOffsetY=1.1
 if(font==='duo'){
   c.font='900 30px Arial';c.fillStyle=accent
   c.textAlign='right';c.fillText('mamma',145,24,128)
   c.textAlign='left';c.fillStyle=ink;c.fillText('luisa',145,24,88)
 }else{
   const pharmacy=style.trade==='farmacia'
   let w=pharmacy?196:232
   c.font=styles[font];c.fillStyle=ink
   if(c.measureText(caption).width>w*1.52&&caption.includes(' ')){
     const words=caption.split(' ')
     let i=1
     while(i+1<words.length&&words.slice(0,i).join(' ').length+words[i].length*.5<caption.length/2)i++
     c.font='bold 17px Arial';c.fillText(words.slice(0,i).join(' '),pharmacy?142:128,15,w)
     c.fillText(words.slice(i).join(' '),pharmacy?142:128,33,w)
   }else c.fillText(caption,pharmacy?142:128,25,w)
   if(pharmacy){
     c.fillStyle=accent;c.fillRect(21,9,10,30);c.fillRect(11,19,30,10)
   }
   if(font==='serif'&&caption.length<10&&c.measureText(caption).width<161){
     c.fillStyle=accent
     for(const x of [18,211])c.fillRect(x,24,27,1.3)
   }
 }
}
function windowDisplay(c,kind,seed){
 const rng=random(seed*317+301)
 const pick=a=>a[Math.floor(rng()*a.length)]
 const fill=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const oval=(col,x,y,w,r=w,angle=0)=>{
   c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,r,angle,0,Math.PI*2);c.fill()
 }
 const line=(col,t,...pairs)=>{
   c.strokeStyle=col;c.lineWidth=t;c.beginPath()
   for(let i=0;i<pairs.length;i+=2)c.lineTo(pairs[i],pairs[i+1])
   c.stroke()
 }
 const grad=(x,y,u,v,...colors)=>{
   const g=c.createLinearGradient(x,y,u,v)
   colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
   return g
 }
 const text=(s,x,y,w,size=10,color=ivory,font='Georgia')=>{
   c.fillStyle=color;c.font='bold '+size+'px '+font;c.textAlign='center';c.fillText(s,x,y,w)
 }
 function plant(x,y,h){
   for(let j=0;j<13;j++){
     const a=rng()*2.2-1.1
     oval(pick(['#254c39','#406343','#81924e','#598254','#a0a85a']),x+Math.sin(a)*h*.29,y-h*(.42+.4*rng()),h*.047,h*.31,a)
   }
   fill('#a96745',x-h*.16,y-h*.28,h*.32,h*.27)
   fill('#d4926a',x-h*.19,y-h*.29,h*.38,h*.056)
 }
 function chair(x,y,w,stem=false){
   fill('#141917',x-w*.44,y-w*.62,w*.88,w*.15)
   fill('#7e5232',x-w*.44,y-w*.7,w*.88,w*.13)
   for(const n of [-1,1])line(black,w*.08,x+n*w*.28,y-w*.56,x+n*w*.39,y)
   if(!stem){
     fill('#644333',x-w*.44,y-w*1.31,w*.88,w*.32)
     for(const n of [-1,1])fill('#2b2420',x+n*w*.41,y-w*1.35,w*.07,w*.75)
   }
 }
 function shelf(y,mode,cols=16){
   fill('#1b1a16ae',11,y-22,235,28);fill('#95684a',11,y,234,7);fill('#e1c59a',10,y,235,2)
   const gap=231/cols
   for(let j=0;j<cols;j++){
     const x=14+(j+.5)*gap,w=gap*(.57+rng()*.33),h=10+24*rng()
     const color=pick(hues)
     if(mode==='bottles'){
       const glass=pick(['#395235','#833a29','#4e372b','#80703b','#214038'])
       fill(glass,x-2,y-32,4,14);fill('#bc9457',x-2,y-33,4,4)
       oval(glass,x,y-19,4.7,5);fill(glass,x-4.7,y-20,9.4,20)
       fill(j%3?'#e7d7a1':'#d57859',x-4.7,y-14,9.4,9);fill('#ffffff59',x-3,y-20,1,18)
     }else if(mode==='bread'){
       oval(j%3?'#edb75f':'#bd7339',x,y-14,8,18,.38)
       for(let q=0;q<3;q++)line('#9e592d',1.8,x+4-q*2,y-24+q*7,x+9-q*2,y-21+q*7)
     }else if(mode==='fruit'){
       const fruit=pick(['#f49e26','#83a843','#d63a28','#dfbd3b'])
       fill('#ae7d43',x-gap*.45,y-15,gap*.9,16)
       for(let u=0;u<20;u++)oval(fruit,x+(rng()-.5)*gap*.73,y-12-rng()*12,4.1)
     }else if(mode==='glasses'){
       for(const k of [-1,1]){
         oval(black,x+k*8,y-9,7.3,5.5);oval(j%2?'#a2bcc1':'#415059',x+k*8,y-9,5.3,4)
       }
       fill(black,x-2,y-10,4,2)
     }else{
       fill(mode==='health'&&j%3?'#f0ede4':color,x-w/2,y-h,w,h)
       fill(mode==='health'?pick(['#0b9a91','#6da3b8','#dd9170']):'#f2dcba91',x-w/2,y-h*.65,w,3)
       fill('#00000039',x+w*.21,y-h,w*.27,h)
     }
   }
 }
 // The aperture has a ceiling, a floor tapering to the back counter, a
 // side reveal in shadow, and different depths of fittings behind the glass.
 const warm=['restaurante','bar','vino','panaderia','cafe','pizza','bodega','terraza'].includes(kind)
 const white=['farmacia','optica','clinica','lavanderia','belleza','peluqueria'].includes(kind)
 const wood=warm?'#8f5a37':'#75533d'
 fill(grad(0,0,0,247,'#101d23',warm?'#9c7450':white?'#acc6c5':'#59686c','#273e45'),0,0,256,256)
 for(let y=42;y<189;y+=12)fill('#17100c26',19,y,217,1)
 fill('#1826246b',0,0,21,256);fill('#080b0f3a',236,0,20,256)
 fill(grad(0,183,0,256,'#977c61','#4c4a43'),0,184,256,72)
 for(let i=-5;i<6;i++)line('#362d285c',1,128+i*30,184,128+i*65,256)
 for(const y of [187,195,207,225,249])fill('#312b2154',0,y,256,1)
 for(const x of [37,124,217]){
   const y=34+rng()*16
   const g=c.createRadialGradient(x,y,0,x,y,73)
   g.addColorStop(0,'#ffdb829c');g.addColorStop(1,'#ffd57900')
   fill(g,x-73,y-30,146,105)
   line(black,2,x,0,x,y)
   oval(black,x,y,14,7)
   oval('#fff1b7',x,y+4,11,3.8)
 }
 if(kind==='persiana'||kind==='persiana-alta'||kind==='celosia'){
   for(let y=0;y<256;y+=5){
     fill('#ada89a',0,y,256,5);fill('#dfd9c9',0,y,256,1);fill('#655e51',0,y+4,256,1)
     if(kind==='celosia')for(let x=0;x<256;x+=12)fill('#3a4342',x,1+y,8,2)
   }
 }else if(['entrada','francesa','piedra'].includes(kind)){
   // Clear aisle through the middle of the doorway, with no printed
   // centre label crossing the actual aluminium mullion or handle.
   const warm=kind==='francesa',cool=kind==='piedra'
   fill(warm?'#b4946d':cool?'#c3d7d9':'#afa38f',39,61,177,123)
   fill('#273539',88,82,87,104)
   fill(grad(0,81,0,180,'#466170','#93a09c'),92,86,79,94)
   fill('#212b2f',130,82,4,103)
   for(let j=0;j<7;j++)fill('#fff6de4d',94,90+j*5,74,3.8)
   for(const k of [-1,1]){
     const x=128+k*91
     fill(wood,x-23,75,46,124)
     if(warm)for(let j=0;j<10;j++)fill('#3c280f85',x-24+j*5,78,2,121)
     else{fill('#e5dfcd',x-23,75,46,96);fill('#adbfb8',x-23,120,46,3)}
     plant(x,210,k===1?101:75)
     if(warm)chair(x-5,226,40,true)
     oval('#fff1aa',x,92,5,8)
   }
   fill('#242626ad',57,209,146,25)
   for(let j=0;j<6;j++)fill('#e7dec32e',57,210+j*4,146,1.3)
   line('#e1eeef61',3,49,9,8,121)
   if(cool)for(const y of [111,126,133])fill('#e9f4fac7',0,y,256,5)
   else fill('#19262a31',0,0,256,256)
 }else if(kind==='cortina'){
   for(let x=0;x<256;x+=16)fill(grad(x,0,x+16,0,'#aaa694','#ecead9','#ccbfaa'),x,46,16,146)
   fill('#d1dce488',0,108,256,56)
   plant(57,229,126);plant(202,225,172)
 }else if(kind==='mesa'||kind==='terraza'||kind==='arcada'||kind==='arroz'){
   const patio=kind==='terraza',arch=kind==='arcada'
   fill(patio?'#bac6b9':arch?'#b07c52':'#a37b51',0,61,256,126)
   if(arch)for(let i=0;i<24;i++)for(let j=0;j<14;j++)fill(i%3?'#713c325e':'#f6c7937f',j*20-(i%2)*10,61+i*5,19,4)
   for(const x of [65,190]){
     const w=arch?82:78
     if(arch)oval('#202b2a',x,119,w*.5)
     fill('#29383c',x-w/2,arch?119:84,w,arch?63:85)
     fill(grad(x,92,x,151,patio?'#749da3':'#475858',patio?'#bcd9cd':'#8c8269'),x-w/2+6,arch?114:91,w-12,65)
     fill('#273438',x-2,arch?111:87,5,76)
     if(patio)plant(x,174,55)
     else{
       line('#412e21',2,x,24,x,84)
       oval('#cc864f',x,89,13,10);oval('#fff095',x,94,12,4)
     }
     chair(x-30,221,39);chair(x+32,221,39)
     fill(black,x-3,175,8,52);fill('#2c2622',x-23,225,47,5)
     fill(patio?'#e4d1ac':'#633e26',x-54,169,109,9)
     fill(ivory,x-51,168,103,4)
     for(const k of [-1,1]){
       oval('#e3daca',x+28*k,166,19,3)
       oval('#fffdf3aa',x+14*k,154,5,6)
       fill('#cfcbc3',x+14*k,158,1,7)
     }
     plant(x,169,25)
   }
 }else if(kind==='pizarra'||kind==='barista'||kind==='luneta'){
   const ice=kind==='luneta'
   fill(wood,15,62,226,119);fill('#1e2825',21,67,214,106)
   const headers=ice?['Gelats','Horchata']:kind==='barista'?['Cafè','Desayunos']:['Tapes','Arròs']
   for(let i=0;i<2;i++){
     const x=31+106*i
     text(headers[i],x+42,92,92,17)
     for(let j=0;j<5;j++){
       fill('#f1e4cbbd',x+2,101+j*9,26+rng()*42,1.7)
       fill('#f1e4cbbd',x+73,101+j*9,9,1.9)
     }
   }
   fill('#4b382d',0,176,256,46)
   for(let i=0;i<31;i++)fill('#d4a47b',i*9,178,4,42)
   fill('#24180c',0,170,256,9);fill('#dbb676',0,170,256,3)
   if(ice)for(let j=0;j<6;j++){
     const x=32+j*38
     for(let y=0;y<27;y++)fill('#dbb97a',x-y*.38,170-y,1+y*.76,1)
     oval(pick(['#fddcb4','#944634','#dd836c','#a0af60']),x,139,14,12)
   }
   else if(kind==='barista'){
     fill('#a54638',28,126,99,44);fill('#a5a997',32,140,91,5)
     for(let j=0;j<3;j++){
       fill(black,36+29*j,148,23,21);fill(ivory,40+29*j,157,14,10)
       oval('#c9c3aa',48+j*29,133,4)
     }
     for(let j=0;j<5;j++)fill(ivory,145+j*14,154-rng()*3,12,14)
     plant(222,170,43)
   }else{chair(65,226,43,true);chair(193,226,43,true)}
 }else if(kind==='cajero'||kind==='tecnologia'){
   if(kind==='cajero'){
     fill('#d5d9d4',0,26,256,230);fill('#56676b',49,56,158,200)
     fill(black,59,68,138,88);fill('#75aecf',69,77,118,71)
     text('24 h',128,119,70,21)
     fill('#b4bebe',61,162,134,59);fill('#344046',77,176,103,7);fill('#4f5552',141,194,41,12)
     for(let i=0;i<12;i++)fill('#3f4443',78+i%4*10,191+Math.floor(i/4)*6,8,4)
   }else{
     for(let j=0;j<2;j++)for(let k=0;k<2;k++){
       const x=17+k*115,y=60+j*72
       fill(black,x,y,107,59);fill(grad(x,y,x+83,y+56,'#154677','#5ab8d1','#ce77ae'),x+5,y+5,97,48)
       fill('#d4d7d5',x+44,y+59,18,8);fill('#bec6c4',x+22,y+66,62,4)
     }
     for(let i=0;i<7;i++){
       fill(black,24+i*31,175,22,44);fill(pick(hues),26+i*31,178,18,37)
     }
     fill('#d6d6c7',0,219,256,9)
   }
 }else if(kind==='bicis'||kind==='gimnasio'||kind==='ocio'){
   if(kind==='bicis'){
     for(const y of [118,213]){
       for(const x of [51,195]){
         oval(black,x,y-28,36);oval('#999e93',x,y-28,30);oval('#354044',x,y-28,28)
         for(let j=0;j<7;j++)line('#b9bdbb',1,x,y-28,x+29*Math.sin(j*.9),y-28+29*Math.cos(j*.9))
       }
       line(y===118?'#fabe4a':'#5cb6aa',5,51,y-28,106,y-29,163,y-78,76,y-78,51,y-28,85,y-65,106,y-29)
       line(black,5,195,y-28,155,y-90,172,y-90);fill(black,63,y-87,34,8)
     }
   }else{
     for(let k=0;k<3;k++){
       const x=29+k*81
       fill('#242d2f',x-13,74,6,137);fill('#242d2f',x+46,74,6,137)
       fill('#b9bbaf',x-19,87,78,5);fill('#323432',x-17,205,71,7)
       for(let j=0;j<4;j++){
         fill('#171b1c',x-16,116+j*23,70,5)
         for(const i of [1,34]){
           fill('#b6aca3',x+i-6,106+j*23,23,6)
           for(const r of [-7,9])fill(j%2?'#272e37':'#a4492b',x+i+r,99+j*23,10,19)
         }
       }
     }
   }
 }else if(['ceramica','hogar','madera'].includes(kind)){
   if(kind==='madera'){
     for(let i=0;i<30;i++)fill(i%3?'#6c4a36':'#956847',i*8.6,56,7.2,125)
   }else if(kind==='ceramica'){
     for(const y of [114,165,216]){
       fill(wood,15,y,226,6)
       for(let j=0;j<6;j++){
         const x=j*36+37,col=pick(hues),h=13+7*rng()
         fill(col,x-7,y-h-23,14,24)
         oval(col,x,y-h,15,h)
         fill('#f1d0a6',x-11,y-h*2,22,4)
         fill('#f1d0a6',x-11,y-6,22,4)
       }
     }
   }else{
     fill('#f3e7d0',89,87,82,47);fill('#956645',93,90,74,40)
     oval('#ddd2b1',132,110,14)
   }
   if(kind!=='ceramica'){
     for(const x of [37,211])fill('#2e2f2c',x,190,10,30)
     for(const x of [31,128]){
       fill('#bb9a7f',x,140,96,59);fill('#e2c6af',x,180,96,18)
       fill(x===31?'#9b603e':'#2b5b5e',x+8,151,35,29)
     }
     fill('#9c775c',19,167,19,43);fill('#9c775c',219,167,19,43)
     plant(223,221,94)
   }
 }else if(kind==='joyeria'||kind==='zapatos'){
   for(let j=0;j<3;j++){
     const y=114+j*52
     fill(black,15,y,226,6);fill('#d1b682',15,y,226,1.3)
     for(let k=0;k<4;k++){
       const x=41+k*57
       if(kind==='joyeria'){
         oval('#efe3cc',x,y-19,19,18)
         fill('#efe3cc',x-9,y-42,18,38)
         line('#bd8e42',2.4,x-12,y-34,x,y-15,x+12,y-34)
         oval('#31757d',x,y-13,3,6)
       }else{
         const col=pick(hues)
         fill(col,x-20,y-29,20,27);oval(col,x+5,y-9,17,8)
         fill('#e5dfce',x-22,y-5,45,5)
         line(black,2,x-1,y-22,x+6,y-19,x+1,y-18,x+7,y-14)
       }
     }
   }
 }else if(kind==='mascotas'){
   for(let y=103;y<219;y+=54){
     fill(wood,12,y,232,6)
     for(let j=0;j<6;j++){
       const x=33+j*38
       fill(pick(hues),x-15,y-43,30,43);fill(ivory,x-15,y-39,30,4)
       oval(ivory,x,y-16,7,5)
       for(let k=-1;k<=1;k++)oval(ivory,x+k*6,y-25+2*Math.abs(k),2.6,3)
     }
   }
 }else if(kind==='dulces'||kind==='belleza'||kind==='ferreteria'||kind==='taller'){
   for(let j=0;j<4;j++){
     const y=98+39*j
     fill(wood,10,y,236,6);fill('#d3bc94',10,y,236,1.5)
     const cols=kind==='belleza'?18:kind==='dulces'?6:8
     for(let k=0;k<cols;k++){
       const w=225/cols,x=17+k*w
       if(kind==='dulces'){
         fill('#ccc6b870',x,y-28,w-2,28)
         for(let q=0;q<45;q++)oval(pick(['#e3563e','#dba335','#f6e1d8','#ba3f78','#658543']),x+3+rng()*(w-8),y-3-21*rng(),2.3)
         fill('#93adb8',x,y-29,w-2,4);fill(ivory,x+w*.25,y-15,w*.44,7)
       }else if(kind==='belleza'){
         const h=12+9*rng()
         fill(k%2?'#e1c6b7':pick(hues),x,y-h,w-1,h)
         fill(ivory,x+2,y-h-5,7,5);fill('#f5debb',x,y-h*.51,w-1,2)
       }else{
         fill(k%2?'#e6d9cd':'#b0c1c3',x,y-29,w-2,29)
         fill(pick(hues),x,y-25,w-2,15);fill('#353e41',x,y-31,w-2,3)
         fill(ivory,x+6,y-23,11,6)
       }
     }
   }
 }else if(kind==='juguetes'){
   for(let j=0;j<2;j++){
     const y=114+j*43
     for(let i=0;i<8;i++){
       const x=27+i*26
       fill(pick(hues),x,y-32,24,32)
       fill(ivory,x+3,y-28,18,12);oval(pick(hues),x+12,y-11,6)
     }
     fill('#d0a266',22,y,213,6)
   }
   fill('#e8ac69',20,219,218,14)
   for(let j=0;j<3;j++){
     const x=102+j*41
     fill(['#439088','#cb4836','#dfa43a'][j],x,189,39,23)
     fill(ivory,x+4,191,31,9)
     if(!j){fill('#257b88',x,170,22,22);fill(black,x-2,168,26,6)}
     for(const q of [8,31]){oval('#2a3337',x+q,213,7);oval(ivory,x+q,213,3)}
   }
   for(const k of [-1,1]){
     oval('#986235',64+k*17,159,9)
     oval('#ce9654',64+k*19,194,10,19,k*.51)
   }
   oval('#cf995e',64,196,21,24);oval('#e7c692',64,198,13,16)
   oval('#cf995e',64,171,20,19)
   for(const k of [-1,1])oval(black,64+k*8,168,3)
   oval('#f3d9b4',64,178,11,7);oval(black,64,175,4,3)
 }else if(kind==='merceria'){
   for(let j=0;j<4;j++){
     const y=103+j*28
     for(let i=0;i<13;i++){
       const x=25+i*16
       fill('#f1dab9',x+1,y-22,13,21)
       fill(pick(hues),x+2,y-20,11,17)
       for(let k=0;k<4;k++)fill('#fff8d651',x+3,y-19+k*4,9,1.3)
     }
     fill('#b58253',22,y,212,4)
   }
   for(let i=0;i<7;i++){
     const x=43+i*28
     oval(pick(hues),x,203,17,16)
     for(let k=0;k<4;k++)line(ivory,1,x-10+k*4,192,x+3+k*4,212)
   }
   fill(wood,19,218,216,8)
 }else if(kind==='foto'){
   for(let j=0;j<2;j++)for(let i=0;i<3;i++){
     const x=26+i*69,y=61+j*77
     fill('#342d2a',x,y,61,72);fill(ivory,x+3,y+3,55,66)
     fill(pick(hues),x+6,y+6,49,60)
     oval(j?'#5c3229':'#2e2925',x+30,y+27,15,19)
     oval(i%2?'#a56b44':'#e8b285',x+32,y+30,10,14)
     oval(pick([ivory,black,'#87524c']),x+31,y+57,21,12)
   }
   fill(wood,25,218,204,6)
 }else if(kind==='arte'){
   for(const k of [-1,1])line(wood,7,128+k*13,130,128+k*57,228)
   line(wood,8,128,55,128,211)
   fill('#e7ca94',60,71,136,106);fill(ivory,65,76,126,96)
   fill('#6d9fc6',70,82,116,83)
   oval('#ffcc68',146,103,12)
   line('#738469',21,70,147,98,118,123,136,162,117,185,134)
   fill('#4b9eaa',70,142,116,23)
   line(ivory,3,155,122,155,153,167,151,154,129)
   fill(wood,48,177,160,6)
   for(let i=0;i<6;i++)line(pick(hues),4,212,205,202+5*i,156-i*4)
   fill('#af6341',198,184,30,39)
   plant(43,224,73)
 }else if(['moda','souvenir','deporte'].includes(kind)){
   fill(black,27,73,202,3)
   for(let i=0;i<14;i++){
     const x=28+13*i
     line('#d5b68f',2,x+7,69,x+7,78,x-4,85,x+17,85,x+7,78)
     fill(pick(hues),x,82,11,45+rng()*20)
   }
   for(const x of [70,172]){
     const col=kind==='deporte'?pick(['#c25926','#1f5169']):x===70?'#f0bf75':'#f3e8cd'
     oval('#dcc4a1',x,87,9,13)
     fill('#c4a57e',x-4,97,8,12)
     for(const k of [-1,1]){
       line('#caa27f',5,x+k*18,111,x+k*24,137,x+k*21,155)
       line('#202c39',10,x+k*9,153,x+k*11,212)
       fill('#33271f',x+k*11-6,205,15,7)
     }
     oval(col,x,116,22,12)
     fill(col,x-15,114,30,38);fill('#77573955',x-14,142,28,5)
     if(kind==='moda'&&x===70)for(let y=0;y<41;y++)fill(col,x-15-y*.24,146+y,30+y*.48,1)
     fill('#261f19',x-24,212,48,3)
   }
   plant(226,223,69)
 }else if(kind==='helados'||kind==='panaderia'||kind==='cafe'||kind==='fruta'){
   if(kind==='panaderia'||kind==='fruta')for(const y of [100,139,177])shelf(y,kind==='fruta'?'fruit':'bread',kind==='fruta'?5:10)
   else{
     for(let j=0;j<3;j++){
       fill('#372e25',31+j*66,69,57,55)
       text((kind==='cafe'?['Cafè','Tostadas','Bollería']:['Cafè','Gelats','Creps'])[j],59+j*66,85,54,10)
       for(let i=0;i<4;i++)fill('#efdec8',39+j*66,93+i*6,22+rng()*19,.9)
     }
   }
   fill('#273338',7,163,242,65);fill(grad(0,157,0,193,'#b5ced0','#6c868d'),10,153,236,36)
   for(let j=0;j<8;j++){
     const x=15+j*28
     fill('#ece0c8',x,161,26,21)
     oval(kind==='panaderia'||kind==='cafe'?'#dca459':pick(['#f8dab4','#a85940','#cc746c','#a0af60']),x+13,171,11,8)
     fill('#fff2d6',x+6,150,13,7);fill('#332f28',x+9,153,7,1)
   }
   fill('#d7f0ff28',8,135,240,54);fill('#ffffff9d',8,135,240,3)
   for(const x of [9,122,245])fill('#dae2dd',x,135,3,56)
   fill(wood,11,192,234,32)
   for(let i=0;i<30;i++)fill('#221b184c',i*8+9,192,1,32)
 }else if(['oficina','estudio','banco','hotel','academia','servicio','camping'].includes(kind)){
   const board=kind==='oficina'||kind==='camping'
   if(board){
     fill('#dce5e244',12,40,232,151)
     for(let y=0;y<3;y++)for(let x=0;x<4;x++){
       const a=24+x*53,b=44+y*46
       fill('#faf4eb',a,b,47,40);fill('#81acbb',a+3,b+3,41,20);fill('#78a359',a+3,b+18,41,6)
       fill('#ead4b5',a+13,b+10,22,11);fill('#9a483e',a+11,b+9,26,3)
       fill('#476276',a+16,b+14,6,6);fill('#76563a',a+4,b+27,37,2);fill('#a5a298',a+4,b+33,31,2)
     }
   }else{
     fill('#e0d4c3',42,132,174,42);fill(wood,35,131,186,7)
     fill(black,83,104,42,26);fill('#849090',99,127,11,7)
     chair(156,214,44);plant(39,194,88)
   }
   plant(228,225,69)
 }else if(['peluqueria','lavanderia','clinica','optica','farmacia'].includes(kind)){
   if(kind==='optica'||kind==='farmacia'){
     for(const y of [96,133,170,207])shelf(y,kind==='optica'?'glasses':'health',kind==='optica'?6:14)
   }else{
     for(const x of [53,129,205]){
       if(kind==='lavanderia'){
         fill('#eeeae0',x-36,103,71,99);fill('#59696a',x-28,109,54,16)
         oval('#324755',x,162,28);oval('#718686',x,162,21);oval('#465a5e',x+2,166,19)
       }else{
         fill('#ddd4bf',x-30,67,60,101);fill('#4a6f7a',x-25,72,50,91)
         line('#ffffff2e',11,x-21,130,x+21,84)
         fill(wood,x-33,140,66,8);chair(x,218,49)
       }
     }
   }
 }else if(warm){
   for(const y of [99,139])shelf(y,'bottles',kind==='vino'||kind==='bodega'?17:13)
   fill(wood,0,151,256,35);fill('#331e10',0,146,256,6)
   for(let i=0;i<10;i++)fill('#e4b7764d',i*26+6,156,19,23)
   for(const x of [42,156]){
     chair(x,225,40,kind==='bar')
     chair(x+66,215,42)
     fill(black,x+29,176,6,57);fill(wood,x-3,175,71,7)
     fill(ivory,x+30,165,11,10)
     plant(x+13,176,28)
   }
 }else if(kind==='plantas'){
   for(let k=0;k<12;k++)plant(26+204*rng(),160+k*7,48+93*rng())
 }else if(kind==='motor'){
   for(const x of [51,127,203])for(const y of [108,179]){
     oval('#212729',x,y,34);oval('#829191',x,y,19);oval(black,x,y,10)
     for(let n=0;n<6;n++)line('#ccc9bf',4,x,y,x+Math.cos(n*1.047)*18,y+Math.sin(n*1.047)*18)
   }
 }else{
   for(let y=99;y<=220;y+=40)shelf(y,'boxes',kind==='libreria'?24:kind==='prensa'?8:12)
 }
 // The alpha here is a material mask. No transparent sorting is needed.
 if(!['persiana','persiana-alta','celosia'].includes(kind)){
   fill(grad(0,0,0,240,'#0e161ba8','#1f43612b','#32657517','#0714199c'),0,0,256,256)
   for(let k=0;k<8;k++)line('#d3f0ff0e',rng()*19,rng()*34+k*40,0,k*40-94,256)
   fill(grad(0,0,256,0,'#0000006e','#00000000','#00000000','#00000000','#0000006e'),0,0,256,256)
   c.globalCompositeOperation='destination-out'
   fill('#000000a6',0,0,256,256)
   c.globalCompositeOperation='source-over'
 }
}
export function storefrontAtlas(catalog,small=false,page=0){
 const [width,height]=page?gallerySize:atlasSize(catalog.length)
 // La segunda lámina solo se ve de lejos: de cerca manda shopFocus.
 const scale=small?page?.5:.75:1
 return texture(c=>{
   c.scale(scale,scale)
   function paint([x,y,w,h],draw){
     c.save();c.translate(x,y)
     c.beginPath();c.rect(0,0,w,h);c.clip();draw()
     c.restore()
   }
   if(!page)panels.forEach((name,i)=>paint(paneTile(i),()=>windowDisplay(c,name,i)))
   artwork.forEach((id,i)=>{
     const rect=elevationTile(i)
     if((rect[4]||0)!==page)return
     paint(rect,()=>{c.scale(rect[2]/512,rect[3]/256);elevationArt(c,id)})
   })
   if(!page)for(const style of catalogueStyles(catalog)){
     if(style.slot<0)continue
     const rect=signTile(style.slot)
     paint(rect,()=>{c.scale(rect[2]/256,rect[3]/48);typeSign(c,catalog[style.number],style)})
   }
 },width*scale,height*scale)
}
