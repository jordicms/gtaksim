// Ground floors of the hotel district. The relief at the end of the
// file uses the same 512 × 256 grid. Raised letters and roof structures
// that extend beyond the storefront are part of the street scene.
const paper='#fffdf2',cream='#e6d9bf',ink='#302c28',iron='#45484d',ocean='#305a69',
 wood='#795036',olive='#74814a',pine='#224c44',navy='#284373',rust='#a44536',saffron='#ff781b'
export function hotelElevation(id,{c,paint:r,window:glass,text,shade,oval,leaves}){
 const write=(s,x,y,w,h,color,face='Arial',weight='bold')=>text(s,x,y,w,weight+' '+h+'px '+face,color)
 const beam=(x,y,w,h,color)=>{r('#0e191d63',x+2,y+5,w,h);r(color,x,y,w,h)}
 const wall=color=>r(color,0,0,512,256)
 const bright=(s,x,y,w,h,color,face='Arial',weight='bold')=>{
   c.globalCompositeOperation='destination-out'
   write(s,x,y,w,h,'#000000ed',face,weight)
   c.globalCompositeOperation='destination-over'
   write(s,x,y,w,h,color,face,weight)
   c.globalCompositeOperation='source-over'
 }
 const pane=(x,y,w,h,frame=paper,n=1,blind=false)=>{
   r(frame,x,y,w,h)
   glass(x+4,y+4,w-8,h-8)
   for(let j=1;j<n;j++)r(frame,x+j*(w-4)/n,y,4,h)
   if(blind){
     for(let i=0;i<8;i++)r('#f3e7d4bb',x+5,y+5+i*(h-12)/8,w-10,(h-18)/8)
   }
 }
 const doors=(x,y,w,h,c)=>{
   pane(x,y,w,h,c,2)
   for(const a of [-1,1]){
     const u=x+w/2+a*w*.072
     r('#92928a',u-1,y+h*.404,3,h*.307)
     r('#e5deca',u-1,y+h*.404,1,h*.307)
     oval('#ddd2b6',x+w*.5+a*w*.262,y+h*.555,3,3)
   }
 }
 const lamp=(x,y)=>{
   r(iron,x-4,y-8,8,17);r('#fff0bc',x-3,y-5,6,9)
   r(ink,x-6,y-9,12,4);oval('#eec16a',x,y+6,3)
 }
 const stock=(x,y,w,h,colors)=>{
   for(let k=0;k<4;k++){
     const v=y+h*(k+1)/4
     r('#b79869',x,v-4,w,4)
     for(let j=0;j<7;j++){
       const t=h*(.137+.014*((j+k)%6)),u=x+w*j/7
       r(colors[(j*5+k*3)%colors.length],u+1,v-t-5,w/7-2,t)
       r('#fffaee',u+2,v-t/2-5,w/7-4,2.4)
     }
   }
 }
 if(id==='les-barraques'){
   wall(shade('#ded1bf',paper))
   r('#a79a87',0,241,512,15)
   for(const x of [37,358]){
     r(cream,x-4,65,123,136);pane(x,70,115,126,wood,3)
     for(const side of [0,1]){
       const u=x+side*94
       r('#763f31',u,74,21,116)
       for(let j=0;j<17;j++)r('#4e2f26',u+1,79+j*6,19,1.8)
     }
     r('#693b29',x-6,194,127,7)
     for(const side of [0,1])r('#82322dba',x+23+side*36,149,34,41)
   }
   doors(216,55,80,200,'#68392d')
   for(const x of [180,330])lamp(x,80)
   beam(200,20,112,30,'#f1e7d2')
   write('L E S  B A R R A Q U E S',256,35,102,17,'#50342a')
   for(const x of [26,482])leaves(x,232)
 }else if(id==='hotel-bersoca'){
   wall(shade('#dedace',paper))
   beam(27,20,458,211,'#eee8df')
   r(iron,44,74,424,172)
   pane(49,77,76,165,'#463c31')
   pane(387,77,76,165,'#463c31')
   doors(126,77,260,173,'#614f42')
   for(const a of [104,406])r('#faf7ed88',a,158,82,6)
   bright('HOTEL BERSOCA',256,42,316,34,ink)
   for(const x of [233,279])write('✦',x,65,18,14,'#dc823d')
   for(const x of [25,487])lamp(x,114)
 }else if(id==='hotel-montreal'){
   wall(shade('#d1b28e','#f4e3bb'))
   for(const x of [18,339])pane(x,64,155,167,'#713c37',4)
   for(const x of [25,56,375,455])r('#efdabe55',x,68,16,146)
   doors(205,60,106,191,'#5d352f')
   for(const x of [187,326])lamp(x,91)
   r('#843532',193,13,129,40)
   bright('H o t e l   M o n t r e a l',257,33,119,23,paper,'Georgia')
   for(const x of [50,127,382,451])leaves(x,238)
   r('#e8d2b0',0,244,198,12);r('#e8d2b0',315,244,197,12)
 }else if(id==='intelier-orange'){
   wall(shade('#422b23','#68402d'))
   for(let x=0;x<512;x+=12)r('#30231daa',x,0,2,256)
   for(let i=0;i<4;i++)pane(26+119*i,42,104,50,'#3e2c29',2)
   for(const x of [25,385])pane(x,94,101,156,'#43332b',2)
   doors(165,94,182,156,'#392c27')
   for(const y of [145,157])r('#fff1ce9b',29,y,451,4)
   for(const x of [140,371])lamp(x,127)
   bright('I N T E L I E R',257,22,247,26,paper)
   write('Orange',431,205,74,16,paper,'Georgia','italic')
 }else if(id==='lopera'){
   wall('#dedbd1')
   for(let i=0;i<16;i++){
     pane(4+i*31.5,2,32,254,'#34414a')
     r('#172935',6+i*31.5,73,28,5)
     r('#d4e5e540',7+i*31.5,19,i%2?7:13,202)
   }
   for(const x of [83,241,399])r('#333635',x,51,4,197)
   doors(229,72,54,180,'#2b363b')
   for(const x of [18,458])beam(x,0,32,252,'#964f37')
   write('LA ÓPERA',256,48,95,24,paper,'Georgia','normal')
   write('M I G U E L   M A R T Í',255,63,92,9,paper)
 }else if(id==='serviverd'){
   wall('#ecebdc')
   r('#d7d4bf',0,218,512,38)
   for(let x=16;x<512;x+=49)r('#a4978433',x,0,1,242)
   pane(67,52,93,176,'#7c7771',3)
   doors(196,42,119,210,'#5a5348')
   pane(352,52,93,176,'#7c7771',3)
   for(let x=20;x<480;x+=26){
     r('#703f30',x,228,17,14)
     for(let i=-1;i<=1;i++)oval([olive,pine,'#51975f'][(x+i+5)%3],x+8+i*4,208+6*i,6,14+i)
   }
   write('S E R V I V E R D',256,24,239,24,'#616552')
 }else if(id==='consum-gimeno-tomas'){
   wall('#d3d4d0')
   r('#f8f2ed',10,16,492,226)
   for(let i=0;i<5;i++){
     const x=18+96*i
     pane(x,45,94,192,'#676968',2)
     if(i!==2)stock(x+4,110,85,92,['#da9a46','#b4552e','#bcb971','#f3d09e','#7c9b50'])
   }
   doors(199,55,115,196,iron)
   r(saffron,6,7,500,40)
   bright('consum',256,26,145,35,paper,'Arial','italic bold')
   for(const x of [29,124,358,446]){
     r('#f1ece0',x,78,38,33)
     r('#ed6725',x,80,38,6)
     oval('#71a943',x+18,98,8,9)
   }
   for(const x of [60,384])r('#f3f5eefe',x,221,68,6)
 }else if(id==='farmacia-m-luz-guimera'){
   wall('#a96852')
   for(let i=0;i<33;i++){
     r('#e7c1af',0,8*i,512,1)
     for(let j=0;j<16;j++)r('#ecc8b3',j*34+17*(i%2),8*i,1,8)
   }
   pane(44,95,61,131,paper,1,true)
   beam(128,49,249,203,cream)
   pane(137,63,235,171,'#163d3d',5)
   stock(142,112,60,97,['#7dc697','#e3e3da','#a7ddea'])
   stock(307,106,55,98,['#e7e1d6','#7dc0d7','#ebcf8d'])
   doors(210,69,86,181,'#244943')
   beam(124,13,262,54,'#5e4d72')
   bright('FARMACIA',255,40,246,41,paper)
   beam(409,77,71,97,'#c9e6ef')
   for(let i=0;i<9;i++)r(i%3?'#829aab':pine,418,86+9*i,52,3)
   r('#b2a791',0,241,200,15);r('#b2a791',315,241,198,15)
 }else if(id==='forn-garcia'){
   wall('#b05849')
   for(const x of [22,247]){
     pane(x,66,213,167,paper,4)
     stock(x+6,115,98,98,['#da9f58','#e69d4b','#b5692f','#ad8139','#f6d29b'])
     if(x===22)doors(137,70,89,181,paper)
     else doors(340,69,92,182,'#4e2826')
   }
   for(let j=0;j<7;j++){
     r('#b77a38',49,160+10*j,72,3)
     for(let i=0;i<5;i++)oval('#eead58',54+14*i,156+10*j,6,3)
   }
   beam(20,25,209,39,'#ebe6dc')
   write('ALIMENTACIÓN',126,46,178,28,ink,'Georgia')
   beam(272,14,164,43,'#8e292f')
   bright('García',356,33,124,39,paper,'Georgia','italic')
   r('#f8dfc7',460,67,30,156)
   for(let i=0;i<9;i++)r('#804031',463,79+16*i,24,7)
 }else if(id==='mas-dels-frares'){
   wall('#345299')
   for(let i=0;i<14;i++)r('#0623514f',32+i*35,0,2,256)
   r('#c2c7ca',0,238,512,18)
   r('#243d80',0,216,512,23)
   r('#8a9ac144',22,8,2,212)
   r('#b8c5ed25',422,6,81,231)
 }else if(id==='gorilla-box-benicassim'){
   wall('#30373a')
   for(let i=0;i<64;i++)r('#232728',8*i,0,2,256)
   pane(32,75,448,163,iron,5)
   for(let i=0;i<6;i++){
     const x=58+i*73
     r('#212024',x,92,4,138)
     for(let j=0;j<5;j++)r('#b9beae',x,117+j*21,34,2)
     r('#1a2327',x,196,29,30)
   }
   doors(208,79,96,173,ink)
   bright('GORILLA BOX',256,36,350,48,paper)
   write('B E N I C À S S I M',256,63,189,12,'#f8b246')
   for(const x of [20,474])r('#e39d3d',x,16,15,212)
 }else if(id==='art-on-you'){
   wall(shade('#dfd9cf',paper))
   pane(163,49,135,202,paper,2,true)
   for(const x of [12,342]){
     pane(x,66,113,102,paper,2,true)
     r(cream,x-4,164,122,8)
   }
   lamp(320,86)
   write('4',320,123,14,21,ink)
   leaves(82,227);leaves(407,236)
 }else if(id==='dinamedia'){
   wall('#f8efe2')
   for(const x of [27,273]){
     r('#674635',x,43,211,213)
     for(let i=0;i<24;i++)r([wood,'#6e3d25','#72422e'][i%3],x+i*8.6+3,47,7.88,205)
     for(let i=0;i<6;i++)pane(x+i*29+19,58,27,19,wood)
     r(iron,x+102,146,7,9)
   }
   lamp(257,25)
   write('28',488,71,16,14,iron)
 }
}

export function hotelTrim({id},b,depth){
 const top=(color,y,w=509)=>b(color,256,y,.124,w,7,.184)
 const jambs=(color,xs,y=144,h=211,w=4)=>{
   for(const x of xs)b(color,x,y,.095,w,h,.109)
 }
 const shade=(color,x,y,l,d)=>{
   const w=Math.min(d,depth)
   b(color,x,y,w*.5,l,4,w,0,.148)
   b(color,x,y+7,w-.015,l,9,.044)
 }
 if(id==='forn-garcia'){
   jambs('#ad5545',[6,239,502],142,220,10)
   shade('#e6dfd0',119,50,215,1.04)
   shade('#d3c7b5',366,47,237,1.21)
   for(let j=0;j<6;j++)b(paper,251+46*j,43,.584,3,4,1.19,0,.148)
   b(ink,366,66,1.199,191,21,.037)
   for(const x of [247,485])b(paper,x,150,1.176,4,205,.076)
 }else if(id==='art-on-you'||id==='dinamedia'){
   top(cream,14)
   jambs(paper,id==='art-on-you'?[10,143,332,498]:[13,255,497],149,214,11)
   if(id==='dinamedia')for(let j=0;j<36;j++)b(j%3?'#866045':wood,(j+.5)*14,12,.136,13,12,.422,0,.256)
   return
 }else if(id==='les-barraques'){
   for(const x of [97,415])b(wood,x,198,.138,124,5,.219)
   jambs('#fff8e4',[12,201,309,498],132,246,6)
 }else if(id==='hotel-montreal'){
   top('#753229',10)
   jambs('#e4c694',[9,181,332,504],150,213,11)
   for(const a of [217,292])b('#b8ad7b',a,158,.117,2,41,.127)
 }else if(id==='hotel-bersoca'){
   top(paper,12)
   jambs('#f4f4ed',[26,485],144,219,23)
   for(const x of [121,391])b(wood,x,157,.111,7,173,.071)
 }else if(id==='consum-gimeno-tomas'){
   top(saffron,13)
   jambs('#a8a6a2',[13,112,199,314,400,499],148,208,3)
   for(const x of [45,470])b('#c5c6c0',x,147,.151,11,214,.241)
 }else if(id==='intelier-orange'){
   top('#4d3326',13)
   jambs(wood,[16,146,371,496],140,221,11)
 }else if(id==='serviverd'){
   jambs('#e1e4d7',[35,177,331,484],148,212,7)
   top('#e3e3d7',7)
 }else if(id==='lopera'){
   jambs(iron,[85,240,399],153,189,2.4)
   for(const x of [18,480])b(paper,x,134,.149,6,254,.202)
 }else if(id==='farmacia-m-luz-guimera'){
   b('#5d4474',254,12,.172,258,6,.257)
   jambs(cream,[124,378],157,183,6)
   for(const x of [149,361])b(iron,x,173,.134,3,142,.091)
 }else if(id==='mas-dels-frares'){
   top('#315796',8)
   for(const x of [4,508])b('#173977',x,128,.087,6,255,.075)
   return
 }else if(id==='gorilla-box-benicassim'){
   top(iron,4)
   jambs(ink,[23,207,306,487],159,182,7)
 }
 for(const x of [8,504])b('#d6d2c8',x,126,.079,4,253,.068)
}
