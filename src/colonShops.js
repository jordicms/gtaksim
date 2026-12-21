import {displayTrim,grille,lobby,railing} from './shopDraw.js'
const white='#fbfaf6',ivory='#f3e8d4',sand='#d1b898',stone='#ada698',grey='#84878a',slate='#414244',
 dark='#211f20',iron='#333539',cream='#ecdcc6',brown='#5b3931',oat='#d4b28d',leaf='#557653',
 lime='#a4bb36',rose='#cb916e',gold='#b08b54',orange='#d77b46'

export const colonPanels={
 'emily-boutique':boutique,'hello-nails':nails,'clinica-del-pie':foot,
 'colon-doors':vents,'colon-portal':p=>lobby(p,'1',sand,dark),'colon-three':garage,
 'peluqueria-oclock':clock,'colon-blinds':blinds,'colon-olas':olas,'colon-blocks':blocks,
 'hotel-bulevard':hotel,'bulevard-wing':windows,'bulevard-tower':tower
}

function boutique({wall,r,pane,doors,tile,frame,write,bright,oval,line,leaves}){
 wall('#716962');tile(0,0,512,256,58,18,'#d7cdb129')
 pane(27,8,458,41,slate,3)
 r('#eee5da',23,46,467,24)
 pane(29,70,271,179,gold);doors(299,70,184,184,gold)
 r('#c3927169',34,79,444,163)
 r('#d4ad72',44,113,239,3)
 for(let i=0;i<6;i++){
   const x=68+36*i,y=127+i%3*2,s=i%3===0?ivory:i%3===1?oat:'#c78d75'
   line(gold,x,114,x,y-5)
   line(sand,x-15,y,x,y-5);line(sand,x+15,y,x,y-5)
   // Light dresses with narrow bodices and flared skirts.
   r(s,x-11,y,22,56);r(s,x-16,y+25,32,49+i%2*13)
   r('#fff5cc71',x-11,y+4,4,62)
   r('#693b304a',x+6,y+14,3,44)
   line('#d0a079',x-12,y+23,x+11,y+23)
 }
 r('#ca9f73',44,212,223,6)
 for(let i=0;i<3;i++){
   const u=79+71*i
   oval(oat,u,189,13,9);oval(dark,u,189,9,7)
   r(i===1?'#ba825d':ivory,u-21,190,42,21)
   frame(gold,u-21,190,42,21,2)
   oval(white,u,231,20,5);oval(white,u-9,226,11,7)
 }
 for(const x of [342,436]){
   oval('#cfab75',x,122,32,13);oval(oat,x,114,19,15)
   r('#6f4a32',x-19,119,38,5)
 }
 r('#775343',358,154,65,41);leaves(392,157)
 bright('Emily',207,93,167,32,white,'Georgia','italic')
 write('E m i l y    B O U T I Q U E',257,58,317,15,'#86603b','Georgia')
}

function nails({wall,r,doors,pane,bright,write,frame,oval,line}){
 wall(ivory)
 r(white,8,0,496,66)
 for(const k of [-1,1])for(const a of [-1,1]){
   const x=257+9*k,y=18+a*5
   line(gold,257,18,x+7*k,y,1.8)
   line(gold,x+7*k,y,257+9*k,18+10*a,1.8)
   line(gold,257+9*k,18+10*a,257,18,1.8)
 }
 bright('H E L L O',256,38,178,15,gold,'Georgia')
 write('N A I L S',256,55,222,17,gold,'Georgia')
 pane(20,69,265,172,cream)
 doors(288,69,204,182,cream)
 r('#f4dfcab8',25,73,464,157)
 frame(gold,40,87,215,69,2)
 for(let i=0;i<3;i++){
   const y=108+21*i
   r('#b68d5f',42,y,209,2)
   for(let j=0;j<14;j++){
     const x=47+14.5*j
     r([rose,'#bc6566','#8c5657','#843f56','#bb7152'][Math.floor(j/3)],x,y-8,8,8)
     r(gold,x+2,y-13,4,5)
   }
 }
 for(const x of [103,212]){
   oval('#c89884',x,187,39,19)
   r('#ab735c',x-27,190,54,24)
   r(white,x-54,169,108,5)
   for(const k of [-1,1])r(gold,x+k*46,174,3,51)
 }
 r('#f9efea',304,135,174,15)
 write('hello',439,142,57,12,gold,'Georgia')
}

function foot(t){
 const {wall,pane,r,tile,frame,write,oval,line,c}=t
 wall('#efebe2');tile(0,0,512,256,48,6,'#a4a09452')
 r('#353636',0,230,512,26)
 grille(t,31,9,57,46);grille(t,425,9,56,46)
 r(white,106,5,301,61)
 // The curved sole and the five dots can also be read from the side.
 c.strokeStyle=iron;c.lineWidth=2.8;c.beginPath();c.moveTo(143,43)
 c.bezierCurveTo(104,46,112,14,145,21);c.bezierCurveTo(176,24,173,54,201,40);c.stroke()
 for(let j=0;j<5;j++)oval(iron,196+15*Math.sin(j*.52),15+j*6,5-j*.5,2.4)
 write('clínica',294,28,165,27,'#91a822','Georgia')
 write('D E L   P I E',295,49,174,14,dark)
 pane(47,76,416,175,white,3)
 r('#f6f7e6bf',53,80,404,160)
 for(let x=50;x<457;x+=69)r('#81908761',x,76,3,171)
 r(lime,52,157,403,28)
 write('P O D O L O G Í A',257,171,260,17,white)
 oval(lime,186,115,27,19)
 oval(lime,176,139,15,12)
 for(let i=0;i<5;i++)oval(lime,166+i*12,89+2*i,6-i*.58,4.2)
 write('Clínica del Pie',316,117,185,17,slate,'Georgia')
 for(let x of [64,452])line(stone,x,79,x,247,4)
 frame(grey,45,73,420,179)
}

function vents(t){
 const {wall,r,frame,tile}=t
 wall('#e5dfd6');tile(0,0,512,256,112,34,'#b3a68a45',false)
 grille(t,26,13,460,55,grey,slate)
 r('#665f5a',52,101,408,154)
 for(const x of [64,258]){
   r('#a3a4a8',x,111,190,142);frame('#74777b',x,111,190,142,5)
   for(let i=1;i<7;i++)r('#83888e',x+27*i,114,2,134)
 }
 r('#575956',246,184,9,3)
}

function garage({r,wall,blind,frame,pane,oval}){
 wall('#ece3d9')
 blind(8,51,136,194,'#ccc6bb',24)
 blind(295,48,208,198,'#aaa9a1',28)
 r('#58443e',156,33,125,221)
 pane(158,35,121,34,brown,4)
 for(let i=0;i<3;i++)frame('#322526',157+41*i,76,39,168,2)
 r(iron,196,165,13,4)
 oval('#a84939',287,105,6,9)
 r(ivory,283,103,8,2)
}
function clock({r,pane,wall,line,tile,write,doors,oval}){
 wall('#f6f5ea');r('#918d86',0,182,512,74)
 tile(0,182,512,74,14,6,'#cbc7b971')
 pane(24,78,263,141,white,2)
 doors(294,77,149,175,white)
 r('#edeae396',29,86,407,112)
 for(const x of [89,217]){
   oval(slate,x,125,34,32);oval('#b7c8c0',x,124,30,29)
   r(iron,x-21,167,42,19)
   r(slate,x-18,184,36,13)
   r('#92867f',x-3,197,6,18)
   r(iron,x-24,212,48,4)
 }
 for(const x of [35,153,290,438])r(white,x,78,7,140)
 write('O’CLOCK',216,46,295,49,dark)
 write('PELUQUERÍA',428,52,119,19,dark)
 line('#cecbc3',22,69,474,69)
}
function blinds(t){
 const {wall,r,tile,frame}=t
 wall(white);tile(0,0,512,256,73,27,'#baaf9759',false)
 for(const x of [25,259]){
   grille(t,x,4,212,26,slate,dark)
   r('#e5e3d9',x,66,213,181)
   frame('#918982',x,66,214,181,4)
   for(let i=1;i<9;i++)r('#969892',x+24*i,69,2,173)
   for(let i=0;i<2;i++)r(iron,x+14+i*171,156,9,3)
 }
}
function olas({wall,r,pane,frame,write,tile,blind}){
 // 41it, 41ix. The two shutters belong to this return. The ground
 // continues towards two metal service doors on the next BU edge.
 wall('#ebcfad');r('#cd9880',0,188,512,68)
 r('#b5a99d',4,19,152,237)
 tile(4,19,152,237,19,32,'#514f4a26')
 pane(22,39,116,216,dark,2)
 for(let j=0;j<13;j++)r(dark,24+9*j,39,2,214)
 for(const y of [48,127,141,214,228])r(dark,22,y,116,4)
 frame('#59514b',18,34,124,222,4)
 r(ivory,44,4,71,14)
 write('LAS OLAS',79,11,67,11,iron)
 write('5',80,53,24,16,ivory)
 blind(183,46,133,209,'#ad8b71')
 blind(347,46,150,209,'#ad8b71')
}
function blocks(t){
 const {wall,r,pane,tile,frame}=t
 wall(ivory);pane(21,62,162,129,slate)
 for(let i=0;i<10;i++)r(iron,27+i*16,65,3,123)
 r('#b5c5b7',203,75,105,116)
 tile(203,75,105,116,15,14,white,false)
 frame(stone,202,74,107,117)
 r('#d4d1c7',344,71,157,174);frame('#83887f',341,69,161,179)
 grille(t,341,43,162,21)
}

function windows({wall,r,pane,line},id){
 wall(id==='bulevard-tower'?'#d0c8b9':'#e5e2dc')
 r('#c5bdb1',0,216,512,40)
 for(const x of [69,209,350,453]){
   pane(x-21,79,42,88,grey,2)
   for(let i=-2;i<=2;i++)r(iron,x+8*i,84,1.5,79)
 }
 for(const y of [3,216])line(stone,0,y,512,y,3)
}
function tower(t){
 windows(t,'bulevard-tower');grille(t,174,11,171,24,stone,slate)
}
function hotel(t){
 const {wall,r,write,bright,pane,doors,beam,frame}=t
 wall('#edeae5')
 r('#bdb7ad',0,208,512,48)
 for(let x of [39,105,433]){
   pane(x-18,86,36,94,iron,2)
   for(let i=-2;i<=2;i++)r('#5e5e60',x+6*i,87,1.5,91)
 }
 r('#77746e',220,62,127,189)
 doors(227,68,114,180,slate)
 r('#f3efdea0',229,132,108,13)
 beam(210,30,154,33,'#f1efe6')
 write('Hotel Bulevard',287,46,149,17,slate)
 frame(white,207,27,159,38,2)
 // This narrow strip supplies the projecting sign over the garden too.
 r('#706c66',145,2,37,251)
 for(const [i,t] of [...'HOTEL'].entries()){
   bright(t,164,27+i*50,26,33,white)
   r(white,145,50+i*50,37,1)
 }
}

export function colonTrim(id,b,depth){
 const {posts,knob,shade,header,light}=displayTrim(b,depth)
 switch(id){
 case 'emily-boutique':
   shade('#f2e7d0',41,.62,256,468,ivory,.087)
   posts(gold,[27,299,482],69);knob(385);knob(401)
   header(brown,249,163,268)
   break
 case 'hello-nails':
   header(cream,65)
   posts('#d6baa1',[19,286,491],67);knob(382);knob(398)
   b(gold,485,68,.353,5,5,.611)
   break
 case 'clinica-del-pie':
   header(white,70,256,432)
   posts(white,[44,462],71,250,8)
   knob(323)
   b(slate,27,50,.29,5,4,.465)
   break
 case 'colon-doors':
   header(grey,101,256,414);posts(grey,[53,256,459],103)
   break
 case 'colon-portal':
   header(stone,37,256,339);posts(stone,[96,419],37,254,9);knob(243)
   break
 case 'colon-three':
   posts(cream,[6,151,287,505],35,253)
   header(brown,34,217,129)
   break
 case 'peluqueria-oclock':
   posts(white,[24,157,290,446],75)
   header('#e8e4d8',76,233,431)
   header(stone,221,157,271);knob(361)
   break
 case 'colon-olas':
   posts('#716964',[18,142],34)
   header(dark,36,80,124);knob(81)
   break
 case 'colon-blinds':case 'colon-blocks':
   header(stone,62)
   posts(cream,[20,190,329,507],61)
   break
 case 'hotel-bulevard':
   // The lettering strip supplies the blade on the upper floor.
   b('#edeae5',163,108,.071,43,216,.025);b('#bdb7ad',163,236,.071,43,48,.025)
   header(stone,66,285,149,.4);posts(grey,[220,346],65)
   knob(278);knob(292);light([228,346],21)
   for(const x of [39,105,433])header(stone,181,x,41)
   break
 case 'bulevard-wing':case 'bulevard-tower':
   for(const x of [69,209,350,453])header(stone,168,x,45)
 }
}

export function colonBalcony({id},slab,length,level,floor){
 const y=floor*level
 if(id==='hotel-bulevard'){
   slab('#f5efe5',0,y+.024,.073,length,.178,.139)
   const n=Math.max(Math.round(length/3.15),2)
   for(let j=0;j<n;j++){
     const x=((j+.5)/n-.5)*length
     slab(iron,x,y+.94,.199,1.26,.051,.056)
     for(let i=-4;i<=4;i++)slab(iron,x+i*.145,y+.566,.193,.026,.754,.037)
   }
   return true
 }
 if(id==='peluqueria-oclock'||id==='casa-juan'){
   const d=id==='casa-juan'?.706:.813
   railing(slab,length,y,d,dark,'#e1ba91',.181)
   if(floor===1&&id==='peluqueria-oclock'){
     const span=length*.92
     slab(orange,0,y+2.385,d+.144,span,.056,.983,.39)
     slab('#e57c46',0,y+1.815,d+.58,span,.774,.057,.243)
     slab('#c05c35',0,y+1.432,d+.675,span,.052,.059)
   }else if(floor%2===0&&id==='peluqueria-oclock'){
     const u=length*.29
     slab('#bf7150',u,y+.421,d-.15,.877,.493,.305)
     slab(leaf,u,y+.765,d-.15,.912,.35,.211)
   }
   return true
 }
 if(['emily-boutique','clinica-del-pie','hello-nails'].includes(id)){
   slab('#f2e1cd',0,y+.04,.416,length,.19,.834)
   const span=length/4
   for(let i=0;i<4;i++){
     const x=span*(i-1.5)
     slab('#c88061',x+span*.43,y+level*.5,.387,.45,level,.747)
     for(const h of [.22,1.06])slab(brown,x-.16,y+h,.796,span-.69,.04,.05)
     for(let j=0;j<19;j++)
       slab(iron,x-.16+(j-9)*(span-.71)/18,y+.635,.794,.025,.864,.031)
   }
   return true
 }
 return false
}
