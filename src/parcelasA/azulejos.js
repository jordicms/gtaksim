import {texture} from '../art.js'
import {extras,pieces} from './piezas.js'

import {ornaments} from './ornamentos.js'

// Original drawings. The opacity of a pane is a material mask. The empty
// space around ironwork and finials is actually cut out, including in shadows.
let sheet
export function makeTiles(){
 if(sheet)return sheet
 const white='#ffffff',ivory='#fff9ed'
 const atlas=texture(c=>{
   const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const pen=(color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke()}
   function line(color,width,...p){
     c.beginPath();c.moveTo(...p[0])
     for(const a of p.slice(1))c.lineTo(...a)
     pen(color,width)
   }
   function circle(x,y,r,color,width=0){
     c.beginPath();c.arc(x,y,r,0,Math.PI*2)
     if(width)pen(color,width)
     else{c.fillStyle=color;c.fill()}
   }
   const bg=color=>rect(color,-5,-5,266,266)
   function window(frame,cover,divisions=2,blind=ivory){
     // Reflective opening, recessed in an aluminium or timber frame.
     bg('#26282b')
     c.clearRect(12,10,232,231)
     const grad=c.createLinearGradient(0,0,0,252)
     for(const [k,v] of [[0,'#1b303a'],[.46,'#467081'],[.54,'#2f4d5a'],[1,'#19252b']])grad.addColorStop(k,v)
     c.globalAlpha=.38;rect(grad,12,10,232,231);c.globalAlpha=1
     for(const x of [18,31,174,205])line('#c9f8ff22',x===18?6:16,[x,240],[x+65,10])
     for(let i=1;i<divisions;i++){
       const x=12+232*i/divisions
       rect('#171719',x-6,9,13,234);rect(frame,x-5,10,9,228)
       rect('#ffffff33',x-4,10,2,227)
     }
     if(cover){
       rect('#1a1817',10,7,236,cover+3)
       rect(blind,11,7,234,cover)
       for(let i=11;i<cover;i+=6){
         rect('#14060051',10,i,236,2);rect('#fff4d850',10,i+2,236,1)
       }
       rect('#ffffff31',11,cover+3,234,2)
     }
     for(const [x,w] of [[0,10],[246,10]])rect(frame,x,-2,w,254)
     rect(frame,-3,-1,262,8);rect(frame,-1,242,260,17)
     rect('#10070560',8,7,239,8);rect('#ffffff60',0,241,256,3)
     rect('#fafafe4b',2,6,2,237)
   }
   function curls(x,y,r,s=1){
     c.beginPath()
     c.moveTo(x,y)
     c.bezierCurveTo(x-s*r,y-2*r,x+s*r*1.35,y-2*r,x+s*r*.47,y-3*r)
     c.bezierCurveTo(x-s*r*.06,y-3.78*r,x-s*r*.6,y-r*2.7,x,y-2.67*r)
     pen(white,4)
   }
   const tiles={
     vidrio:()=>window('#f6f2e7',27), media:()=>window('#ede9e0',130),
     carbon:()=>window('#282a2d',51), cerrada:()=>window('#44403d',232),
     nogal:()=>window('#613c2c',65,2,'#cd784d'), galeria:()=>window('#eae5da',164,4),
     lacado:()=>window('#322927',186,2,'#95603e'), sol:()=>window('#534b41',225,2,'#d7c5aa'),
     mallorquina(){
       bg('#252322')
       for(const x of [8,132]){
         rect(white,x,2,116,253);rect('#383838',x+11,8,94,236)
         for(let y=10;y<240;y+=8){
           rect('#dddddd',x+12,y,92,5);rect(white,x+12,y,92,2)
         }
         rect(white,x,132,116,10);rect('#616161',x,142,116,3)
       }
     },
     arco(){
       c.beginPath();c.moveTo(-2,258);c.lineTo(-2,37)
       c.quadraticCurveTo(128,-36,258,37);c.lineTo(258,258);c.closePath();c.clip()
       bg('#463127')
       for(let j=0;j<20;j++){
         const x=j*13
         rect(['#905638','#8a4c34','#824c35','#935639'][j%4],x,0,12,256)
         rect('#d684495f',x+1,0,2,256)
       }
       for(const x of [1,116,133,242])rect('#593224',x,0,12,256)
       for(const y of [59,213,238])rect('#654130',0,y,256,9)
       for(const x of [32,174]){
         rect('#392e27',x,85,49,71)
         for(let i=4;i<48;i+=9)rect('#746459',x+i,84,3,72)
         circle(x+24,174,8,'#d4ad71');circle(x+24,178,7,'#c09058',3)
       }
       line('#4c3021',10,[2,256],[2,34],[27,24],[63,14],[128,8],[193,14],[229,24],[254,34],[254,256])
     },
     portal(){
       // Madera muy clara: encima va el color apuntado de cada puerta. Con una oscura, las
       // marrones salían negras y las blancas, marrones.
       bg('#6b5d52')
       for(const x of [15,135]){
         rect('#c6a88e',x,7,106,237)
         for(let i=0;i<2;i++){
           rect('#3b4e53',x+8+i*47,16,42,110);rect('#86adb6',x+10+i*47,19,37,85)
           rect('#789aa1',x+10+i*47,65,37,39)
           for(let j=0;j<3;j++)rect('#262927',x+15+i*47+j*13,15,3,111)
         }
         rect('#94735f',x+8,137,90,98);rect('#e0c4aa',x+11,140,84,92)
         rect('#cdae94',x+16,143,74,85)
       }
       rect('#ecbf7e',106,113,6,35);rect('#cd9652',101,129,20,5)
     },
     vitrinas(){
       c.save();c.beginPath();c.rect(-4,-4,128,264);c.clip();c.scale(.474,1)
       window('#3b403f',0,3)
       c.restore()
       // A commercial pane has no domestic casement. Keep the sill,
       // the recess and the linear lights behind its upper edge.
       const glass=c.createLinearGradient(0,0,0,256)
       for(const [p,col]of [[0,'#2e3534'],[.17,'#414943'],[.487,'#5e716b'],
         [.724,'#4e5e58'],[.74,'#9b9480'],[.97,'#7f827d']])glass.addColorStop(p,col)
       rect(glass,128,-3,132,262)
       for(const x of [126,146,224,233])line('#dfebf526',x%4?7:13,[x,244],[x+38,12])
       for(const y of [26,35,48])rect('#fcffe1ce',131,y,125,2.1)
       for(const x of [130,247])rect('#aba99f',x,0,6,256)
       rect('#2f302f',131,0,122,10);rect('#151617',129,244,126,6)
       rect('#969e9c',130,134,122,2)
     },
     persiana(){
       bg('#404143')
       for(let i=4;i<256;i+=9){
         rect('#e0e0e0',6,i,244,7);rect(white,8,i,238,2)
       }
       rect('#959595',4,0,248,9);rect('#272727',86,234,84,6)
     },
     forja(){
       for(const y of [4,35,206,244])rect(white,0,y,256,6)
       for(let x=0;x<=258;x+=32){
         rect(white,x-2,0,4,250)
         circle(x,119,5,white)
         curls(x,202,25,-1);curls(x,202,25,1)
         circle(x+16,22,12,white,3)
         circle(x+16,225,12,white,3)
       }
     },
     reja(){
       for(let x=0;x<258;x+=32){
         rect(white,x-2,0,5,256)
         for(const y of [66,196])circle(x+16,y,15,white,4)
       }
       for(const y of [1,47,81,180,212,249])rect(white,0,y,256,6)
     },
     barras(){
       for(let x=0;x<258;x+=22)rect(white,x-2,0,4,256)
       for(const y of [0,31,225])rect(white,0,y,256,7)
     },
     baranda(){
       for(const y of [1,21,42,66,95,119])rect(white,0,y,256,6)
       for(const x of [1,127,249])rect(white,x,0,7,124)
       c.textAlign='center';c.textBaseline='middle'
       rect('#444348',0,127,256,62);rect('#fcf7e9',4,131,248,53)
       c.font='bold 34px Arial';c.fillStyle='#24232b';c.fillText('POLICÍA LOCAL',128,158,225)
       rect('#252f59',0,190,256,66);rect('#fcf6ef',7,197,242,51)
       c.font='bold 36px Georgia';c.fillStyle='#29355a';c.fillText('BENICASSIM',128,223,228)
       for(let n=0;n<9;n++)rect('#9289745a',n*29+12,196,1.6,54)
     },
     mate(){
       bg('#a4b9ba')
       for(let j=0;j<240;j++)rect('#d7ebe9',0,j,256,1)
       for(const x of [0,246])rect('#455355',x,0,10,256)
       for(const y of [0,238])rect('#636869',0,y,256,13)
       line('#e9faff73',70,[0,244],[119,0])
     },
     azulejo(){
       c.save();c.scale(.49,.279)
       bg('#71867a')
       for(let j=0;j<12;j++)for(let n=0;n<12;n++){
         const x=256*j/12,y=256*n/12
         rect(['#207960','#25725e','#1c7659','#2b785a','#1c6b55'][(j*31+n*13+j*n)%5],x,y,20.2,20.2)
         rect('#96cd9f77',x+1,y+1,16,2)
         rect('#14282055',x+17,y+2,2,18)
       }
       c.restore()
       // Blue glazed strip tiles at the mouth of the channel. The
       // narrow rectangles have a highlight along the glazed top edge.
       rect('#fbf3dc',1,78,129,51)
       for(let j=0;j<5;j++)for(let k=0;k<6;k++){
         const x=6+k*19.83,y=80+j*9.4
         rect(['#2667a6','#296cae','#2160a4','#376daf'][(3*j+k)%4],x,y,18.99,8.48)
         rect('#96b5d7',x+.6,y+.37,17.2,.72)
         rect('#154b91',x+.6,y+7.61,18.4,.74)
       }
       c.save();c.translate(194,62)
       rect('#fbf6e8',-63,-63,126,126)
       for(let i=0;i<8;i++){
         c.rotate(Math.PI/4)
         line('#51746c',4,[0,8],[-13,32],[0,49],[13,32],[0,8])
         circle(0,29,6,'#7aa7a7')
         line('#8fa3b4',4,[-16,44],[-11,50],[8,54],[18,46])
       }
       circle(0,0,9,'#49647a');circle(0,0,4,'#dcc18b')
       c.strokeStyle='#98a6a7';c.lineWidth=4;c.strokeRect(-58,-58,116,116)
       c.restore()
       c.font='900 44px Georgia';c.textAlign='center';c.textBaseline='middle'
       c.lineWidth=2;c.strokeStyle='#301b17';c.strokeText('ACAPULCO',128,172,244)
       c.fillStyle='#75341f';c.fillText('ACAPULCO',128,172,244)
       c.save();c.globalCompositeOperation='source-atop'
       for(let i=14;i<246;i+=3.8)for(let y=158;y<189;y+=5)circle(i,y,1.52,'#ffdea6')
       c.restore()
       rect('#f1ece0',0,207,45,45)
       for(const x of [11,28])for(const y of [219,236])circle(x,y,5,'#605141')
       rect('#353134',52,209,46,46);rect('#fffdf7',56,210,39,40)
       for(let y=212;y<=246;y+=5)for(let x=58;x<=94;x+=5)rect('#443b36',x,y,2,2.4)
       rect('#303037',153,207,104,48)
       c.fillStyle=white;c.font='bold 15px Arial'
       c.fillText('Restaurante',204,220,94)
       c.fillText('Pizzería',204,243,92)
       rect('#594c40',103,208,46,46)
       for(const x of [114,137])for(const y of [219,242]){
         circle(x,y,10,'#f8ebdb',2.1)
         for(let k=0;k<4;k++){
           let a=k*Math.PI/4,b=10*Math.cos(a),d=10*Math.sin(a)
           line('#f6e8d4',1.45,[x-b,y-d],[x+b,y+d])
         }
       }
     },
     ladrillo(){
       bg('#c5bdb9')
       for(let j=0;j<20;j++)for(let i=-1;i<6;i++){
         const x=(i+(j%2)*.5)*51.2,y=j*12.8
         rect(['#ffffff','#faf9f8','#f1e7df','#fdf7ed','#ebe6df'][(j*21+i*14+i*j+60)%5],x,y,50,11.3)
         rect('#2b1f111a',x+1,y+9.3,49,2)
       }
     },
     ojo(){
       circle(128,133,115,'#92866f')
       circle(128,128,112,ivory);circle(128,128,93,'#c8bba2')
       circle(128,128,87,'#fff7e2');circle(128,128,70,'#26383a')
       for(let i=0;i<10;i++){
         const a=i/5*Math.PI
         line(ivory,6,[128,128],[128+68*Math.cos(a),128+68*Math.sin(a)])
       }
       circle(128,128,24,ivory)
     },
     calado(){
       for(const y of [0,231])rect(white,0,y,256,25)
       for(let x=32;x<256;x+=64){
         circle(x,117,43,white,15)
         for(const s of [-1,1])line(white,12,[x,117+s*36],[x-24,117+s*81],[x,117+s*106],[x+24,117+s*81],[x,117+s*36])
         rect(white,x-5,103,10,28);rect(white,x-13,112,26,10)
       }
     },
     celosia(){
       for(let x=-32;x<295;x+=64)for(let y=-32;y<295;y+=64){
         circle(x,y,28,white,9);rect(white,x-32,y-32,64,5);rect(white,x-32,y-32,5,64)
       }
     },
     bosque(){
       bg('#383c40')
       c.save();c.scale(.65,1)
       c.fillStyle=white;c.textAlign='center';c.textBaseline='middle'
       for(const [j,s] of ['HOTEL','BOS','QUE','MAR'].entries()){
         c.save();c.translate(128,[32,84,145,207][j]);c.scale(1,.55)
         c.font=j?'100px Arial, sans-serif':'46px Arial, sans-serif'
         c.fillText(s,0,0,220);c.restore()
       }
       c.restore()
       rect('#eb8a48',174,-6,89,268)
       c.fillStyle='#24282c';c.font='bold 20px Arial'
       c.fillText('HOTEL',214,17,75)
       c.font='900 38px Arial'
       for(const [j,l] of [...'CANADA'].entries())c.fillText(l,214,44+j*37,68)
     },
     toldo(){
       // The stripe repeats in one direction. The remaining area is for
       // small, site-specific signs, balusters and the painted garage.
       rect('#eae5d8',-4,-4,264,51)
       for(let x=0;x<256;x+=64){
         rect(white,x,0,32,47)
         rect('#241f1a26',x+1,0,6,47)
       }
       rect('#dce5ea',0,48,131,140)
       for(let x=0;x<126;x+=3){
         const r=.5+.4*Math.sin(x*.237)+.1*Math.cos(x*3)
         rect('#85b6cb',x,48,3,r*39)
         rect('#3684b0',x,47,3,7+r*21)
         rect('#2b4177',x,141-r*27,3,47+r*27)
         rect('#a73831',x,172-r*23,3,16+r*23)
       }
       for(let y=53;y<188;y+=4)rect('#33333938',3,y,126,.86)
       // A warm mask on a painted stone wall, drawn with three pigments.
       rect('#805443',133,49,121,139)
       c.save();c.translate(193,118)
       for(const s of [-1,1]){
         c.save();c.scale(s,1)
         const facet=(col,p)=>{c.fillStyle=col;c.beginPath();for(const q of p)c.lineTo(...q);c.closePath();c.fill()}
         facet('#d7b485',[[0,-46],[41,-61],[33,-15],[9,9],[6,44],[0,59]])
         facet('#e5d8bd',[[7,-34],[29,-52],[33,-37],[37,-11],[13,-16]])
         for(let j=0;j<4;j++)line('#533f35',2.4,[17,-22],[34-j*2,-42],[41-j*3,-59])
         facet('#593632',[[3,-11],[13,-21],[34,-17],[20,-9],[11,-8]])
         facet('#eee2be',[[6,-10],[17,-16],[27,-15],[19,-13]])
         facet('#d7ab71',[[38,-8],[27,29],[12,39],[15,11]])
         line('#ede3ca',4,[12,11],[24,1],[9,32],[5,46],[0,53])
         c.restore()
       }
       c.restore()
       for(const y of [195,201,241,247])rect(white,0,y,114,2)
       for(let x=4;x<=115;x+=18)rect(white,x,195,2,53)
       for(let x=23;x<115;x+=36){
         circle(x,218,16,white,2)
         for(let i=0;i<6;i++)circle(x+5*Math.sin(i*Math.PI/3),218+6*Math.cos(i*Math.PI/3),3,white)
       }
       for(const y of [194,244])rect(white,120,y,74,6)
       for(let x=128;x<193;x+=14){
         line(white,5,[x,194],[x,249])
         circle(x,219,6,white);circle(x,225,5,white)
         rect(white,x-5,202,10,5);rect(white,x-5,236,10,5)
       }
       c.clearRect(198,190,58,66)
       for(let x=198;x<256;x+=14)for(let y=189;y<256;y+=16){
         line(white,3,[x,y],[x+5,y+7],[x+1,y+16])
         rect(white,x,y,14,2)
       }
     },
     travertino(){
       // Sawn, open-pored limestone. Scale by the actual width of the
       // pier so the courses on the face continue along its returns.
       bg('#c5b7a0')
       let i=1917
       const rnd=()=>((i= Math.imul(1664525,i)+1013904223>>>0)/4294967296)
       for(let j=0;j<4;j++)for(let m=-1;m<4;m++){
         const x=64*(m+(j%2)*.5),y=64*j
         rect(['#fff9ee','#f5ede1','#fdf7ec','#fdf8f2'][Math.floor(rnd()*4)],x+.9,y+1,63,63)
         rect(white,x+1,y+1,62,1.9)
         rect('#86664736',x+2,y+62.7,62,1.3)
         for(let p=0;p<173;p++){
           const a=x+61*rnd(),b=y+61*rnd(),w=.642+2.812*rnd()
           rect('#94795131',a,b,w,1.125)
           if(p%6)continue
           rect('#8069473d',a,b+1.1,w*.718,1.651)
           rect('#ffffffa3',a,b+2.125,w,1.696)
         }
       }
     },
     roseton(){
       // A continuous pierced block with a cross between the petals.
       // The cavity is set back behind the open pattern on the tower.
       for(let j=0;j<6;j++)for(let i=0;i<6;i++){
         const x=(i+.5)*256/6,y=(j+.5)*256/6
         circle(x,y,20,'#b0a994',7)
         circle(x+.8,y-1.6,20,white,6)
         for(const s of [-1,1])for(const t of [-1,1]){
           line(white,6,[x,y],[x+s*8,y+t*5],[x+s*13,y+t*12])
           rect(white,x+s*18-4,y+t*18-4,9,9)
         }
       }
     },
     lazada(){
       // Spearheads, paired scrolls and a row of linked diamonds.
       for(let j=0;j<12;j++){
         const x=(j+.5)*256/12
         rect(white,x-1.6,16,3.2,215)
         for(const y of [81,166])circle(x,y,3.81,white)
         for(const s of [-1,1]){
           line(white,3,[x,2],[x+s*4,17],[x-s*4,17],[x,2])
           line(white,2,[x,117],[x+s*5,122],[x+s*8,119],[x+s*7,115],[x+s*5,116])
           line(white,3,[x,119],[x+s*6,130])
           line(white,2,[x,229],[x+11*s,240],[x,251])
         }
         line('#d0cecb',1,[x-1,19],[x-1,226])
       }
       for(const y of [23,221,250])rect(white,0,y,256,5)
     },
     sillar(){
       bg('#a79885')
       for(let y=0;y<8;y++)for(let x=-1;x<4;x++){
         const i=(x+.5*(y%2))*64,j=y*32
         rect(['#f8f5ed','#e4dac3','#f2e5ce','#e2dfd9'][(x+5*y+x*y+12)%4],i+1,j+1,62,30)
         rect('#fbeddc',i+3,j+1,57,3);rect('#48352242',i+2,j+28,59,3)
       }
     },
     piedra(){
       bg('#ac9e8a')
       for(let y=0;y<8;y++)for(let x=-1;x<6;x++){
         const i=(x+.5*(y%2))*51.2,j=y*32,n=((x+13)*(y+26)*7)%9
         c.beginPath();c.moveTo(i+1,j+4+n);c.lineTo(i+8+n,j+1);c.lineTo(i+44,j+1)
         c.lineTo(i+50,j+9);c.lineTo(i+49,j+27);c.lineTo(i+41-n,j+31)
         c.lineTo(i+6,j+31);c.lineTo(i+1,j+24);c.closePath()
         c.fillStyle=['#a69b8c','#dbd0b9','#d5b896','#ebdec7','#eed5ae','#998879','#c8ae8e','#ddd4c1','#bea987'][n];c.fill()
         line('#ffffff49',3,[i+7+n,j+4],[i+43,j+4])
         line('#33241645',3,[i+6,j+28],[i+36,j+28],[i+46,j+26])
       }
     },
     lamas(){
       bg('#434343')
       for(let i=0;i<256;i+=16){
         rect('#e8e8e8',0,i,256,13);rect(white,0,i,256,3)
       }
       for(const x of [0,46])rect('#f5f5f5',x,0,9,256)
       // White ceramic and brick dentils around a rounded fanlight.
       c.clearRect(57,-3,205,262)
       const arch=(radius,color,width)=>{
         c.beginPath();c.arc(157,87,radius,Math.PI,2*Math.PI);pen(color,width)
         for(const s of [-1,1])rect(color,157+radius*s-width*.5,86,width,171)
       }
       circle(157,87,63,'#2b2828');rect('#302a28',96,87,122,168)
       arch(69,'#70442e',31);arch(57,'#c88348',7)
       for(let j=0;j<20;j++){
         const a=(j+.5)*Math.PI/20
         const v=r=>[157+r*Math.cos(a),87-r*Math.sin(a)]
         line(['#b57f54','#ad7049','#d49a6c'][j%3],10,v(62),v(84))
       }
       for(let j=0;j<=4;j++){
         const a=j*Math.PI/4
         line('#d2925b',5,[157,87],[157+52*Math.cos(a),87-52*Math.sin(a)])
       }
       circle(157,87,18,'#d2925b',4)
       rect('#cb8753',103,84,108,5)
       for(let x=103;x<=212;x+=52){
         rect('#995d36',x,89,6,166)
         for(let y=101;y<246;y+=29)rect('#77482e',x+5,y,47,3)
       }
       for(let y=93;y<256;y+=16)for(const x of [74,220])rect('#b88055',x,y,19,14)
     },
     liston(){
       bg('#393939')
       for(let x=0;x<256;x+=16){
         rect('#e5e5e5',x,0,11,256);rect(white,x,0,3,256)
       }
       c.clearRect(-4,58,264,202)
       // Shoal on Estatut. Hand-drawn shapes on the plaster, with the
       // narrow grille between them left visible.
       const fish=(x,y,n,s)=>{
         c.save();c.translate(x,y);c.rotate(-.43);c.scale(s,s)
         const col=['#5db6ce','#3a669f','#266252'][n]
         line(col,4,[15,0],[24,-6],[24,6],[15,0])
         c.beginPath();c.ellipse(0,0,18,8,0,0,Math.PI*2);c.fillStyle=col;c.fill()
         line(n===0?'#dce854':n===2?'#fa7141':'#ef5348',3,[-7,1],[1,-3],[8,-3],[13,1])
         circle(-10,-2,2.4,'#ffec91');circle(-10,-2,1.3,'#222222')
         c.restore()
       }
       for(const q of [[55,88,2,1],[95,83,1,.81],[32,114,1,1],[89,110,0,1.2],[132,91,2,.97],
         [137,126,1,1.07],[33,151,0,1.06],[81,152,1,1.1],[123,169,0,1],[55,179,2,.85],[92,183,0,.62]])fish(...q)
       for(let x=4;x<174;x+=27){
         for(let j=0;j<9;j++)for(let k=0;k<9-j;k++){
           const u=x+12+(k-(8-j)/2)*3.1
           rect((k+j)%3?'#74452f':'#a16441',u,211+j*4,2.95,3.8)
         }
       }
       rect('#8c847b',174,61,82,80)
       for(let x=176;x<251;x+=19)for(let y=63;y<140;y+=19)rect('#f1ece3',x,y,17.9,17.9)
       rect('#3f3431',173,143,83,114)
       for(let i=0;i<13;i++)for(let j=0;j<18;j++){
         circle(177+6*i,146+6*j,2.2,i%3===0?'#a1794f':'#cdad84')
       }
     },
     tijera(){
       for(let x=-64;x<=270;x+=32){
         rect(white,x,0,4,256)
         for(let y=0;y<240;y+=64){
           line(white,4,[x,y],[x+32,y+64]);line(white,4,[x,y+64],[x+32,y])
         }
       }
     },
     remate(){
       c.save();c.scale(.49,.49)
       for(let x=0;x<=256;x+=64){
         c.beginPath();c.moveTo(x,249);c.quadraticCurveTo(x+32,9,x+64,249);pen(white,7)
         circle(x+32,121,12,white)
         circle(x+32,203,17,white,6)
       }
       rect(white,0,246,256,9)
       c.restore()
       // Perforated sheet at the Sunna. Alternating sets of ribs leave
       // uneven triangles open to the recessed doors and the sky.
       c.save();c.translate(132,0);c.beginPath();c.rect(0,0,126,126);c.clip()
       for(const [x,y,dx,dy] of [[0,0,64,126],[0,0,126,87],[0,27,126,-65],[0,0,46,-126],[0,63,126,31]]){
         for(let j=-4;j<=4;j++){
           const u=x+(dx<80?j*35:0),v=y+(dx<80?0:j*44)
           line(white,5.3,[u-2*dx,v-2*dy],[u+2*dx,v+2*dy])
         }
       }
       rect(white,0,0,126,6);rect(white,0,122,126,5)
       c.restore()
       rect('#fbf5df',0,133,40,123)
       c.fillStyle='#be3928';c.font='bold 11px Arial';c.textAlign='center'
       c.fillText('HOSTAL',20,143,35)
       c.fillStyle='#234d9d';c.font='bold 16px Arial'
       for(const [i,l] of [...'GARAMAR'].entries())c.fillText(l,20,157+13*i)
       c.fillStyle='#bd1e28';c.font='bold 13px Arial';c.fillText('II',20,253)
       c.fillStyle='#fff9df';c.font='italic 43px Georgia';c.fillText('Sunna',116,169,129)
       c.font='bold 10px Arial';c.fillText('HOTEL',157,181)
       c.save();c.beginPath();c.rect(45,191,211,65);c.clip()
       for(let j=0;j<4;j++)for(let k=-1;k<3;k++){
         const x=46+102*k+51*(j%2),y=193+15*j
         rect('#6c635c',x,y,101,15)
         rect(['#837971','#978678','#8b7b72','#716a69'][(j+k)%4],x+1,y+1,100,14)
         for(let m=0;m<3;m++)rect('#2e342a2b',x+2+m*7,y+3+m*4,50+m*11,.85)
       }
       c.restore()
       for(let k=0;k<8;k++)for(let j=0;j<6;j++)
         rect(['#c48f69','#9b6a51','#ad6460','#f0c699'][(k*j*3+j+k)%4],194+k*8,134+j*8,8,8)
     },
     tejas(){
       bg('#bf7955')
       for(let y=0;y<128;y+=32)for(let x=0;x<256;x+=16){
         rect('#874c32',x,y,5,32)
         rect('#e59966',x+7,y,6,31)
         rect('#eeb788',x+10,y,3,31)
         rect('#663823',x,y+29,16,3)
       }
       rect('#263367',0,128,127,52);rect('#2e2722',129,128,127,54)
       c.textAlign='center';c.textBaseline='middle'
       c.font='bold 44px Georgia';c.fillStyle='#fffbec';c.fillText('mar',47,151,82)
       c.font='italic 41px Georgia';c.fillStyle='#d9b178';c.fillText('e',95,152,31)
       c.font='bold 21px Georgia';c.fillText('ERNESTO',193,154,109)
       for(const y of [138,170])rect('#d7ba8a',167,y,52,1.3)
       rect(white,0,180,162,36)
       c.fillStyle='#403d38';c.font='bold 18px Georgia';c.fillText('El Tren de la Costa',81,199,151)
       // The side wall of the ochre pair, just below the eaves.
       rect('#282f69',0,219,111,37);rect('#fff4df',3,221,105,33)
       c.font='19px Georgia';c.fillStyle='#31376d';c.fillText('ARTALIA',55,233,90)
       line('#545990',2,[39,251],[48,246],[62,245],[72,251])
       line('#3a4583',3,[43,248],[49,244],[57,245],[63,248])
       for(let j=0;j<20;j++)rect('#303677',6+j*5,221,2,2)
       // Two awning fabrics between the plaque and the alarm.
       rect('#fffdf3',113,216,51,43)
       for(let j=0;j<4;j++){
         rect('#303136',117+j*10,216,5,19)
         rect('#33674f',117+j*10,237,5,21)
       }
       rect(white,165,184,91,72);rect('#94352e',166,187,89,19)
       c.fillStyle=white;c.font='bold 14px Arial';c.fillText('ALARMA',210,197,72)
       for(let j=0;j<5;j++)rect('#313435',177,212+j*7,57-j*5,3)
     }
   }
   Object.assign(tiles,ornaments(c,{rect,pen,line,circle,bg}))
   for(const [i,name] of pieces.entries()){
     c.save();c.translate(i%8*256+4,Math.floor(i/8)*256+4)
     c.scale(248/256,248/256);c.beginPath();c.rect(-4,-4,264,264);c.clip()
     if(extras[name]){
       for(const [j,key] of [name,...extras[name]].entries()){
         c.save();c.translate((j%2)*132,Math.floor(j/2)*132)
         c.scale(.484375,.484375);c.beginPath();c.rect(-2,-2,260,260);c.clip()
         tiles[key]();c.restore()
       }
     }else tiles[name]()
     c.restore()
   }
 },2048,1024)
 atlas.name='Benicàssim · carpinterías, forja y azulejos'
 sheet=atlas
 return atlas
}
