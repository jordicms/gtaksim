import {displayTrim,railing} from './shopDraw.js'

const white='#fbfaf5',ivory='#f4ecda',honey='#dfbd82',clay='#b36747',wine='#81382e',coral='#c66855',
 ash='#918f87',steel='#aeb8b6',iron='#343939',lead='#383634',ink='#171e21',olive='#54674b',
 teal='#419e9e',navy='#183241',blue='#245998',mint='#b4cbb7',green='#315946',jade='#264738'
const pair=[-1,1]
export const creusPanels={
 caliu,'creus-2':hall,'azahar-1991':azahar,'sapa-nails':sapa,'sapa-entrada':sapaEntrance,
 'cristaleria-paolo-paterno':paolo,'creus-5':houses,'creus-7':houses,
 'nou-casino':casino,'casino-curtains':curtains,'casino-hall':entrance,
 'casino-steps':returns,'casino-band':ribbon,'casino-fins':fins
}

function caliu({c,wall,r,tile,oval,shade,write,pane,frame,line}){
 wall('#f6f1e7')
 // The two round awnings frame a small, unglazed centre bearing the name.
 r(ink,0,222,512,34)
 for(let x=0;x<512;x+=8)r(ivory,x,222,4,34)
 r('#b5ab94',0,219,512,4)
 r('#dfddd2',4,99,44,55);frame('#aca99a',5,99,43,55,2)
 tile(9,110,34,11,34,3,ash)
 for(const x of [57,334]){
   const door=x===57,h=door?169:125
   pane(x,79,123,h,ink)
   r(door?shade('#edc8858a','#b3774380',85,221):'#d5d5c5a1',x+4,84,115,h-9)
   if(door){
     r('#ffe7a4',87,97,57,3);r('#fff3bc',95,100,42,2)
     r('#ccaa7c93',75,122,16,112);r('#c2a277',136,198,36,37)
     r(lead,x+106,151,3,42)
     write('C A L I U',119,132,72,12,white,'Arial','normal')
   }else{
     r('#edeae4c4',338,129,115,70)
     write('C A L I U',395,153,75,13,iron,'Arial','normal')
     write('Psicología y Salud',395,168,88,9,iron,'Arial','normal')
   }
   oval('#7963464a',x+61,82,74,14)
   c.save();c.beginPath();c.rect(x-8,0,139,87);c.clip()
   oval(white,x+61,74,68,57);c.restore()
   r('#eeebde',x-7,74,136,15)
   for(let j=0;j<7;j++){
     const tip=x+4+19*j
     line('#c4c0af',x+61+(j-3)*9,26,tip,79,1)
     oval(white,tip,86,10,5)
   }
   frame(lead,x,93,123,h-14,4)
 }
 write('C A L I U',255,125,124,27,ink,'Arial','normal')
 write('Psicología y Salud',255,149,121,13,lead,'Arial','normal')
 r(ash,212,87,86,4);r(white,216,87,77,2)
 // Potted olive on its wheeled stand.
 r('#a65c31',179,211,38,33);r('#ce8951',176,208,44,7)
 for(let x of [185,212])oval(iron,x,246,3.8,4)
 line('#654b32',197,209,196,151,4)
 for(let j=0;j<33;j++){
   const a=j*2.4,b=j**.5
   oval(j%3?'#5c7146':'#91a36c',196+3.3*b*Math.cos(a),172+5*b*Math.sin(a),6,8)
 }
}
function hall({wall,r,pane,doors,tile,sign,blind,frame}){
 wall('#e5d6bd');tile(0,0,512,256,61,23,'#b0946d66',false)
 r('#bca58b',0,197,512,59)
 blind(22,59,277,187,'#eee4d0',31)
 frame(ash,18,55,285,195,5)
 r('#796652',326,37,158,211)
 pane(335,44,140,41,steel,4)
 doors(347,87,116,146,iron)
 r(ivory,321,236,169,10)
 sign('2',396,14,19,17,white,blue,'Georgia')
}

function blossom({r,oval},x,y){
 for(let j=0;j<5;j++)oval(white,x+5*Math.sin(1.2566*j),y+5*Math.cos(1.2566*j),3.7,3.75)
 oval(honey,x,y,2.4)
}
function bouquet({r,oval,line},x,high=87){
 r(navy,x-14,220,28,32);r(ink,x-16,218,32,7)
 for(let j=0;j<3;j++)line('#694227',x-4+j*4,220,x-13+13*j,high,2.7)
 for(let j=0;j<44;j++){
   const a=j*2.399,y=high+(j%17)/17*(201-high)
   const z=x+Math.sin(a)*(6+9*Math.sin(j/3)**2)
   oval(j%2?'#376439':'#6a9446',z,y,6,9)
   if(j%3)oval(j%2?'#bc1e69':'#ee3789',z+5*Math.cos(a),y-6,5.7,5)
 }
}
function bust({c,r,oval,line},x,y,k){
 r(ash,x-1,y+4,3,66)
 oval(iron,x,y+70,17,3)
 oval(white,x,y-25,8,17)
 c.fillStyle=ivory;c.beginPath();c.moveTo(x-25,y-18)
 c.bezierCurveTo(x-17,y-30,x+17,y-30,x+25,y-18)
 c.lineTo(x+14,y+31);c.lineTo(x-14,y+31);c.closePath();c.fill()
 line('#6dbab8',x+18*k,y-22,x-18*k,y+51,10)
 for(let j=0;j<14;j++){
   const t=Math.PI*j/13
   oval(j%2?'#b87f34':'#62482b',x+12*Math.cos(t),y-22+22*Math.sin(t),1.85)
 }
 oval(honey,x,y+2,3.3,4)
}
function azahar(t){
 const {r,pane,frame,write,diamond,wall,oval,line,rack}=t
 wall('#f8f6f1')
 r(navy,0,228,512,28)
 pane(22,44,112,198,navy)
 r('#e2c29a82',29,50,98,187)
 rack(33,101,83,104,4)
 r(ivory,45,75,68,3)
 r(white,24,80,107,5)
 r('#bba879',116,135,3,48)
 for(let j=0;j<2;j++){
   const x=j?351:201
   pane(x,105,117,115,green)
   r('#fae2adbd',x+5,110,107,102)
   for(let a=0;a<3;a++)oval('#fffcc2',x+25+a*32,115,10,3)
   r('#153433',x,73,117,32)
   diamond(x,73,117,32,'#d7cba3',10)
   frame(ink,x,73,117,32,3)
   r(ivory,x+3,210,111,8)
   bust(t,x+58,139,j?-1:1)
   for(let k of pair){
     const u=k<0?x-12:x+117
     r(green,u,73,12,143)
     for(let q=0;q<28;q++)r('#5e8068',u+1,76+q*5,10,1.8)
   }
 }
 r(teal,142,59,49,71)
 frame('#71c1be',144,62,45,64,2)
 oval(white,166,81,12,14);oval(teal,166,81,9.5,11)
 write('azahar',166,105,42,14,white,'Georgia','normal')
 write('1991',166,117,30,9,white,'Georgia')
 blossom(t,169,80)
 write('azahar',333,40,186,45,teal,'Georgia','normal')
 write('1 9 9 1',332,61,101,12,navy,'Georgia','normal')
 for(let j=0;j<2;j++){
   const x=j?415:246,k=j?1:-1
   line(green,x,48,x+27*k,27,2)
   blossom(t,x+19*k,28)
   for(let i=0;i<4;i++)oval('#4a8f69',x+i*6*k,42-(i%2)*7,4.7,2.1)
 }
 for(let j=0;j<98;j++){
   const x=5.28*j,y=5+7*Math.sin(x*.063)+4*Math.cos(x*.17)
   oval(j%2?'#518148':'#426340',x,y,6,6)
   if(j%3)oval(j%2?'#d92d78':'#be1659',x,y+6,3.9,5.7)
 }
 for(let x of [149,490])bouquet(t,x,x<300?145:73)
}
// Bayer, 27. The two rose and orange posters flank a clear central light.
// The three panes and the narrow door share the speckled stone surround.
function speckle({wall,r}){
 wall('#a49487')
 for(let j=0;j<3900;j++){
   const k=j*47.16
   r(j%3?'#5c4c423b':'#fdf1da55',256+255*Math.sin(k*1.231),128+127*Math.cos(k*.316),1.6,1.58)
 }
 r('#6c5a51',0,238,512,18)
}
function sapa(t){
 const {r,pane,frame,oval}=t
 speckle(t)
 for(const [x,w,i]of [[43,97,0],[180,132,1],[352,126,2]]){
   pane(x,62,w,131,lead,1)
   frame('#493b33',x-3,58,w+6,137,3)
   r(ink,x,64,w,9)
   for(let j=0;j<15;j++)r(ash,x+w*j/15,76,2,2)
   if(i===1)continue
   const c=i?'#d3553a':'#c84c82'
   r(i?'#f8eadd':'#eec7e5',x+3,84,w-6,104)
   for(let k=0;k<8;k++){
     const a=2*Math.PI*k/8
     oval(c,x+w*.38+12*Math.cos(a),154+13*Math.sin(a),6,9)
   }
   for(let k=0;k<4;k++){
     const a=x+w*(.23+.184*k),b=131-8*Math.sin(k)
     oval('#d59172',a,b-19,w*.085,25)
     oval(c,a,b,w*.06,7)
   }
 }
 r(white,138,9,69,41)
 oval(lead,171,29,14,15)
}
function sapaEntrance(t){
 const {r,pane,frame,write,oval}=t
 speckle(t)
 pane(117,71,278,178,lead,1)
 frame(iron,108,66,295,187,8)
 r(white,18,6,467,52)
 write('Sapa Nails',200,26,336,31,'#af4555','Georgia','italic')
 write('Salón de Uñas Vietnamita',200,48,343,11,'#974d52')
 r('#754931',381,7,101,50)
 for(let j=0;j<4;j++)oval('#ce7271',404+j*15,21+6*j,19,5)
}
function paolo({wall,r,frame,write,pane,diamond,leaves,tile}){
 wall('#c98b62');tile(0,0,512,256,22,10,'#e6c095a1')
 pane(11,60,205,186,steel,2)
 diamond(16,81,195,159,'#e8e4d7b8',22)
 r(steel,12,226,204,21)
 pane(230,70,206,149,white,2)
 for(let j=0;j<3;j++){
   const x=242+53*j
   frame(j%2?white:'#a4794b',x,92+6*j,85,79,3.8)
 }
 for(let i=0;i<5;i++)leaves(252+i*39,209-i%2*4)
 r(white,227,219,213,23)
 for(let j=0;j<11;j++)for(let q=0;q<3;q++){
   const x=449+q*19,y=80+j*14
   r('#e2a479',x,y,18,13);r('#763e2e',x+4,y+3,10,7)
 }
 r(ink,10,2,429,35)
 write('CRISTALERÍA',114,19,161,18,white,'Arial','normal')
 write('Paolo Paternò',318,18,214,27,'#97c6eb','Georgia','italic')
 r(blue,10,35,429,42)
 for(let j=1;j<=6;j++)r('#b9d1ff65',10+j*61,35,1.3,22)
 r(white,10,58,429,2.7);r(white,10,72,429,2.7)
 write('Paolo Paternò',226,66,150,12,white,'Georgia','italic')
}
function houses(t,id){
 const {wall,pane,r,sign,tile,frame}=t
 const seven=id==='creus-7',metal=seven?green:'#686d6b'
 wall('#f0ebdd')
 tile(0,0,512,256,35,12,'#b29d7955')
 r(wine,0,191,512,65)
 tile(0,191,512,65,58,22,'#f1957677',false)
 for(let x of [26,342]){
   r(coral,x-8,43,160,143)
   pane(x,51,144,123,white,2,true)
   for(let i=0;i<13;i++)r(metal,x+5+11*i,51,3.3,121)
   for(let y of [63,76,151,166])r(metal,x,y,144,3.3)
   r(ivory,x-2,175,148,6)
 }
 r(coral,185,36,141,220);pane(194,46,124,195,metal,2)
 r(white,200,101,112,131);frame(ash,211,113,90,104,3.8)
 for(let j=0;j<10;j++)r(metal,199+j*12,52,3.5,186)
 r(ivory,184,239,142,13)
 sign(seven?'7':'5',244,17,23,19,blue,white,'Georgia')
 if(seven)sign('LES CREUS',380,9,98,23,white,blue,'Georgia')
}

function glass(t,x,y,w,h,panes=2,blinds=false){
 const {r,pane,line,frame}=t
 pane(x,y,w,h,white,panes)
 for(let j=0;j<panes;j++){
   const L=x+w*j/panes,W=w/panes
   if(blinds){
     r('#e9decaea',L+5,y+5,W-10,h-14)
     for(let i=1;i<9;i++){
       const q=L+5+(W-10)*i/9
       r('#9b927c66',q,y+5,1.9,h-16-i%3)
       r('#fff7e295',q+2,y+5,1.9,h-15)
     }
   }else{
     line('#a0d5d444',L+W*.63,y+7,L+W*.21,y+h-5,6)
     r('#81ac9655',L+3,y+h*.52,W-5,h*.43)
   }
 }
 r(white,x,y+h*.428,w,4.6);frame(mint,x,y,w,h,3.8)
}
function casino(t){
 const {r,pane,wall,write,frame,menu,oval,line}=t
 wall('#526844')
 r('#314830',0,221,512,35)
 r('#e0d9c8',0,0,512,54)
 r(white,0,0,512,48)
 write('CAFETERÍA CASINO',251,21,409,27,ink,'Arial','bold')
 glass(t,21,75,134,119,3,true)
 r(ivory,14,195,148,5)
 // Chalkboard, barrel, stack of chairs and the glazed café door.
 menu(187,79,71,116,'Menú')
 for(let j=0;j<4;j++)r(ivory,194,163+j*8,21+j*6,1.4)
 r('#97603c',184,199,62,54)
 for(let j=0;j<8;j++)r('#502f21',188+j*7.5,202,1.4,49)
 for(let y of [204,239,247])r(iron,182,y,66,4)
 oval('#d1a26d',215,198,34,4)
 for(let j=0;j<6;j++){
   const y=178+9*j
   frame('#8ab4c3',69+j*3,y,66,47,3)
   r(steel,68+j*3,y+22,69,4)
 }
 pane(287,68,198,180,white,2)
 r(white,287,100,198,5)
 r(ink,294,105,87,143);r('#865238',299,174,73,55)
 for(let j=0;j<5;j++)r(honey,301+j*14,154-j%3*3,8,19)
 r('#fff7b2',306,119,54,4)
 r(steel,399,147,3,33)
 for(const x of [269,465]){
   r('#a42e31',x-11,203,22,44);r('#c44544',x-13,175,26,6)
   r('#e7ecd9',x-11,181,22,23)
   for(let j=0;j<15;j++)oval(['#edb526','#b54f2d',teal][j%3],x+(j%5-2)*3.5,186+6*Math.floor(j/5),2)
   line(white,x-4,212,x+4,212,3)
 }
}
function curtains(t){
 const {r,wall}=t
 wall('#556848')
 r(white,0,0,512,43);r('#384e32',0,220,512,36)
 for(let j=0;j<3;j++){
   const x=19+j*165
   glass(t,x,69,143,129,3,true)
   r(white,x-6,198,155,6)
 }
}
function entrance(t){
 const {r,wall,sign,frame}=t
 wall('#45634d')
 r(white,0,0,512,39);r('#344b3b',0,229,512,27)
 for(let i=0;i<3;i++){
   const x=165+114*i
   glass(t,x,41,97,170,2)
   for(let j=0;j<11;j++)r(jade,x+4+8.8*j,172,2,43)
   for(let y of [171,181,209])r(green,x,y,97,3)
   r(ivory,x-4,214,105,5)
 }
 r(steel,14,37,138,209)
 glass(t,19,44,128,59)
 glass(t,19,104,128,137,3)
 frame(iron,55,104,56,136,3)
 for(let x of [71,93])r(steel,x,157,2,34)
 sign('8',132,63,15,20,white,ink,'Georgia')
 r(ivory,8,240,147,12)
}
function returns(t){
 const {r,wall,frame}=t
 wall('#526844');r(white,0,0,512,49)
 glass(t,33,65,194,124,3,true)
 r(jade,260,53,221,200);frame(steel,267,59,208,187,4)
 for(let i=0;i<26;i++)r('#6c8175',275+7.61*i,66,2.4,178)
}
function ribbon(t){
 const {wall,r}=t
 wall('#f6f3e8')
 r('#48644c',0,127,512,129)
 glass(t,9,47,494,159,5)
 r(white,0,206,512,19)
 r('#b6b7a3',0,224,512,7)
}
function fins(t){
 const {wall,r,tile}=t
 wall('#ead8ba')
 tile(0,0,512,256,47,16,'#a5876444')
 for(let j=0;j<2;j++){
   const x=29+256*j
   r('#e7eee8',x-3,0,205,256)
   glass(t,x,41,199,153,2)
   r('#5a7a5e',x,194,199,62)
   r(ivory,x,192,199,9)
   r('#a08968',x-11,0,11,256)
 }
}

// Quarter-circle profile of each canvas hood. The short strips catch
// a continuous line of sun even when drawn against white plaster.
function hood(b,x,height,depth){
 const r=Math.min(.826,depth)-.074,y=81
 if(r<.25)return
 const n=10,h=r*256/height
 for(let j=0;j<n;j++){
   const a=(j+.5)*Math.PI/(n*2)
   const z=.056+r*Math.sin(a),v=y-h*Math.cos(a)
   const len=r*Math.PI/(n*2)+.016
   b(j<7?white:'#eeeade',x,v,z,139,3.1,len,0,a)
   for(let k of pair){
     b('#d1ccbe',x+k*68,v,z,2.2,4.4,len,0,a)
     b('#f0eadc',x+k*66.9,(v+y)*.5,z,1.3,y-v+1.6,len*Math.cos(a)+.008)
     b('#e3e1d6',x+k*23,v,z,1.7,3.64,len,0,a)
   }
 }
 b(white,x,85,r+.037,139,12,.052)
 for(let j=-4;j<=4;j++)b(white,x+j*15.3,91,r+.04,13.7,4.3,.049)
 for(let k of pair)b(steel,x+k*63,80,.047+r*.5,2,2.3,r)
}

export function creusTrim(id,b,depth,width,height){
 const {posts,header,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'caliu':
   for(const x of [118,395]){
     posts(ink,[x-59,x+59],89,x===118?248:204,3.9)
     hood(b,x,height,depth)
   }
   header(lead,204,395,124,.12)
   header(ash,88,255,86,.156)
   b(white,255,90,.219,86,3,.046)
   knob(162,167,ink)
   b('#a55730',195,226,.278,38,34,.417)
   b('#d09354',195,210,.281,42,6,.465)
   b('#795438',195,183,.268,4,52,.057)
   for(let j=0;j<9;j++)b(j%2?olive:'#839259',195+10*Math.sin(2.4*j),171+16*Math.cos(j*.81),.263+j%3*.081,12+j,17+j%4*3,.214,j*.73)
   break
 case 'creus-2':
   header(ash,58,162,291,.156)
   posts(iron,[346,405,463],87,235,4.2);knob(398)
   header(ivory,240,405,168,.266)
   break
 case 'azahar-1991':
   posts(ink,[24,130],44,238,3.8);knob(118,153,honey)
   for(let x of [259,409]){
     header(navy,222,x,146,.239)
     for(let k of pair)b(green,x+k*63,144,.127,11,143,.144)
   }
   for(let x of [149,490]){
     b(navy,x,235,.271,28,32,.422)
     b(ink,x,217,.267,31,6,.47)
     const n=x===149?5:13
     for(let j=0;j<n;j++){
       const u=x+6.46*Math.sin(j*2.39),y=206-11.5*j,z=.193+.052*(j%3)
       b(green,u,y,z,16,19,.217,j*.361)
       b(j%2?'#c83277':'#f45c92',u+4,y-6,z+.133,8,8,.117,-j*.42)
     }
   }
   for(let j=0;j<28;j++)b(j%3?'#5c7935':'#d53167',10+j*18,9+4*Math.sin(j),.177,19,13,.258,.439*j)
   light([87,272,424])
   break
 case 'sapa-nails':
   for(const [x,w] of [[43,97],[180,132],[352,126]]){
     posts(lead,[x,x+w],62,193,3.8)
     header(ash,195,x+w*.5,w+5,.127)
   }
   b(white,173,29,.167,69,41,.322)
   b(lead,170,28,.339,32,31,.026)
   break
 case 'sapa-entrada':
   header(white,35,251,464,.123)
   posts(lead,[117,395],71,248,9);knob(363)
   break
 case 'cristaleria-paolo-paterno':
   header(ink,35,224,431,.149)
   posts(steel,[11,112,215,230,332,436],78,230,3.7)
   for(let x of [23,220,431])b(steel,x,62,.435,2.3,3.5,.87,0,.393)
   for(let x of [252,291,330,369,408]){
     b(clay,x,205,.145,16,16,.21)
     b(green,x,192,.165,21,17,.245,x*.1)
   }
   header(white,220,332,216,.289);light([78,289])
   break
 case 'creus-5':case 'creus-7':
   for(let x of [98,414]){
     header(white,180,x,159,.181)
     for(let j=-5;j<=5;j++)b(green,x+j*11.1,114,.117,2.4,118,.062)
     for(let y of [63,155,167])b(green,x,y,.148,139,3,.053)
   }
   posts(coral,[188,322],36,240,7);knob(245)
   break
 case 'nou-casino':
   header(white,48);light([66,256,432])
   posts(white,[23,67,113,154],76,193,3.9)
   header(ivory,199,87,156,.166)
   posts(white,[289,384,483],69,247,4.5);knob(399)
   for(let x of [187,258])b(lead,x,137,.103,3,118,.084)
   for(let y of [79,195])b(lead,222,y,.105,74,4,.09)
   b('#996543',215,225,.296,57,51,.449)
   for(let y of [204,239,247])b(lead,215,y,.312,61,3.1,.453)
   for(let x of [268,465]){
     b('#b32c30',x,224,.19,22,44,.241)
     for(let k of pair)b(steel,x+k*10,191,.19,1.7,21,.227)
     b(steel,x,214,.325,8,2,.023)
     b(lead,x,235,.322,10,7,.025)
     b('#c33235',x,177,.2,25,6,.256)
   }
   break
 case 'casino-curtains':
   header(white,42)
   for(let j=0;j<3;j++){
     const x=20+j*165
     header(white,200,x+71,153,.196)
     posts(white,[x,x+47,x+94,x+141],69,197,3.3)
     b(white,x+71,123,.084,141,4,.063)
   }
   break
 case 'casino-hall':
   header(white,37);header(ivory,247,77,145,.277)
   posts(steel,[15,53,110,150],42,235,3.3)
   for(let j=0;j<3;j++){
     const x=165+114*j
     posts(white,[x,x+48,x+95],40,208,3.2)
     header(white,215,x+48,105,.193)
     for(let k=0;k<11;k++)b(jade,x+4+8.8*k,190,.176,1.3,41,.038)
     for(let y of [171,181,210])b(green,x+48,y,.177,98,2.7,.044)
   }
   break
 case 'casino-steps':
   header(white,47);header(ivory,191,131,197,.154)
   posts(iron,[265,472],56,243,5)
   break
 }
}

export function creusBalcony({id,panel},slab,length,level,floor){
 const y=level*floor
 if(id==='nou-casino'){
   const n=Math.max(1,Math.round(length/5.48))
   if(floor===1){
     slab(white,0,y+.021,.153,length,.354,.322)
     slab('#d7decf',0,y+.49,.214,length,.127,.437)
     for(let j=0;j<n*5;j++)slab(ivory,length*(j/(n*5)-.5)+.058,y+level*.51,.091,.058,level*.611,.142)
     slab(white,0,y+level*.55,.125,length,.062,.157)
   }else{
     for(let j=0;j<=n*2;j++){
       const x=(length-.337)*(j/(2*n)-.5)
       slab('#dbc199',x,y+level*.5,.249,.324,level+.012,.49)
       slab('#f1d8ac',x,y+level*.5,.489,.235,level,.052)
     }
     slab(ivory,0,y+.728,.129,length,.103,.234)
   }
 }else if(panel==='creus-5'||panel==='creus-7'){
   slab(wine,0,y-.089,.09,length,.14,.219)
   railing(slab,length-.21,y,.788,white,ivory,.144)
   slab(white,0,y+1.002,.752,length-.21,.086,.129)
 }else if(id==='cristaleria-paolo-paterno'){
   slab(white,0,y+.014,.163,length,.196,.319)
   for(let j=0;j<3;j++){
     const x=length*((j+.5)/3-.5)
     slab(white,x,y+1.033,.149,2.2,.081,.303)
     slab(steel,x,y+1.271,.28,2.18,.048,.045)
   }
 }else if(id==='azahar-1991'){
   railing(slab,length-.34,y,.476,green,ivory,.182)
   for(let j=0;j<12;j++){
     const u=(length-.88)*(j/11-.5)
     slab('#416235',u,y+.134,.466,.86,.216,.337)
     slab(j%3?'#d52573':'#a8274c',u+.126,y+.12,.586,.448,.161,.193)
   }
 }else if(id==='caliu'){
   slab(white,0,y+.061,.179,length,.177,.361)
   railing(slab,length*.88,y,.381,ash,white,.21)
 }else return false
 return true
}
