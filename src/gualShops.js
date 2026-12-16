import {displayTrim} from './shopDraw.js'

const coal='#252a31',blue='#22518a',ice='#f8f6ed',grey='#898484',shadow='#595555',
 stone='#a9a09b',grille='#606468',silver='#c2c6c3',aqua='#57d4da',ink='#172c36',
 glass='#a1b5b6',teja='#b66042',sand='#e9cd9f',tan='#be854c',timber='#805034'

export const gualPanels={
 'snap':school,'gual-dos':portal,'clinica-urko-tarrega':dentist,'gual-cuatro':portal,
 'centro-educativo-mediterraneo':academy,'cem-caja':academyPane,'cem-doble':academyPane,
 'cem-luna':academyPane,'cem-giro':academyPane,'gual-ladrillo':brick,'gual-mirador':bay,
 'gual-balcon':terrace,'gual-curva':terrace,'mara-brasa':oven,'mara-ventana':wing,
 'mara-ventanas':wing,'mara-lado':shutters,'mara-piso':shutters
}
function facing({wall,tile,r},width=57){
 wall(stone)
 tile(0,0,512,256,width,43,'#5b52536e',false)
 r('#5f5a5859',0,0,512,9)
 r('#716b68',0,240,512,16)
}
function vent({r,frame},x,y,w,h,n){
 r(coal,x,y,w,h)
 for(let j=0;j<n;j++)r(grille,x,y+h*j/n,w,h*.66/n)
 frame(grey,x,y,w,h,4)
}
function portal(t,id){
 const {r,pane,write,frame}=t
 facing(t)
 const two=id==='gual-dos',m=two?218:178
 r(shadow,m-103,19,206,230)
 r('#393536',m-99,29,181,215)
 pane(m-72,46,141,200,ice,3)
 r('#ccd0cbcc',m-64,92,125,149)
 for(const y of [83,232])r(ice,m-72,y,141,9)
 r(ice,m+5,84,6,152)
 r(silver,m-3,151,3,36)
 write(two?'2':'4',m,66,34,25,two?coal:ice)
 r(ice,m-98,243,187,6)
 r(silver,m-101,249,204,7)
 for(let j=0;j<3;j++)vent(t,342,17+33*j,126,26,5)
 frame('#726c6b',356,127,99,96,2)
 r('#b4b1a9',358,129,95,91)
 r(grille,437,164,9,16)
 for(let j=0;j<4;j++){
   r(silver,m+89,102+j*14,22,12)
   r(grille,m+91,104+j*14,17,3)
 }
 if(two){
   for(let j=0;j<13;j++)r(coal,j*11,169,2,81)
   for(const y of [168,226])r(coal,0,y,137,3)
 }
}
function creature({oval,line,r},x,y,col,i){
 const tip=i%2?-1:1
 for(const k of [-1,1]){
   line(ink,x+k*9,y+10,x+k*12,y+46,2)
   oval(ink,x+k*12+3,y+47,5,2)
   line(ink,x+k*16,y,x+k*27,y+tip*k*10,2)
   line(ink,x+k*27,y+tip*k*10,x+k*32,y+tip*k*19,2)
   oval(ink,x+k*32,y+tip*k*19,2.4,3.8)
   line(ink,x+k*4,y-15,x+k*11,y-34,2)
   oval(col,x+k*11,y-34,4,4)
 }
 if(i===2)r(col,x-17,y-18,34,38)
 else oval(col,x,y,i===1?23:18,i===3?27:21)
 for(const k of [-1,1]){
   oval(ice,x+k*7,y-8,7.5,8)
   oval(ink,x+k*7+tip*2,y-8,3.4,4)
 }
 for(let j=-7;j<7;j++)line(ink,x+j,y+8-j*j*.1,x+j+1,y+8-(j+1)**2*.1,1.9)
}
function school(t){
 const {r,pane,doors,write,oval,frame}=t
 facing(t)
 pane(15,48,482,192,grille,5)
 doors(205,51,102,198,silver)
 r(aqua,15,7,482,42)
 frame(ink,15,7,482,42,3)
 write('SNAP',258,27,135,30,ink,'Georgia')
 for(const [i,col] of [ink,aqua,ink,aqua,ink].entries())oval(col,44+i*1.6,29-i,17-i*3,16-i*3)
 oval(ink,57,17,6,6);oval(ice,58,16,2,2)
 for(const [i,x] of [64,158,354,448].entries()){
   r('#f5f4edee',x-44,59,88,147)
   r(silver,x-44,201,88,4)
   creature(t,x,121+[0,-7,11,-4][i],['#d34a45','#18b4be','#e19b36','#77b94d'][i],i)
   for(const j of [0,1])oval(j===i%2?aqua:'#f29942',x+j*32-17,225-j*6,21,9)
 }
 r(ice,212,105,24,29)
 write('SNAP',224,113,21,6,ink,'Georgia')
 r(aqua,266,165,32,5)
}
function dentist(t){
 const {r,oval,pane,write,blind,bright}=t
 facing(t,89)
 r('#3a3b3d',15,14,482,232)
 pane(27,81,153,167,coal)
 r(ice,34,90,8,152)
 r(silver,157,127,5,58)
 blind(24,18,162,63,'#e1e2db',13)
 r(grey,102,20,4,58)
 pane(206,109,282,123,grille,2)
 r('#a3b8b2e3',211,115,272,112)
 for(let i=0;i<5;i++)r('#f6f7f48f',213,164+i*6,269,2)
 oval(ice,346,45,24,19);oval(coal,346,43,19,14);oval(ice,346,40,20,12)
 write('CLÍNICA DENTAL',346,72,194,12,ice,'Arial','normal')
 bright('URKO TÁRREGA',346,90,258,21,ice,'Arial','normal')
 r(ice,54,151,28,21);r(blue,60,155,15,3)
}
function letter({write},x,y,w,h){
 write('m',x,y-h*.16,w*.55,h*.82,'#a4b9cc','Georgia','italic')
 write('m',x+w*.052,y-h*.142,w*.55,h*.82,blue,'Georgia','italic')
 write('Centro Educativo',x,y+h*.268,w,h*.17,blue,'Georgia')
 write('Mediterráneo',x,y+h*.445,w,h*.17,blue,'Georgia')
}
function academy(t){
 const {r,pane,write,frame}=t
 facing(t,104)
 for(const x of [25,280]){
   r(shadow,x,65,208,182)
   pane(x+19,79,163,172,ice)
   r(ice,x+19,112,163,5)
   r('#b8c2c2cd',x+23,118,155,112)
   r(ice,x+21,232,158,5)
 }
 r(ice,48,8,417,56)
 frame(grille,48,8,417,56,4)
 t.write('m',118,30,90,52,blue,'Georgia','italic')
 write('Centro Educativo',294,27,234,16,blue,'Georgia')
 write('Mediterráneo',294,46,208,16,blue,'Georgia')
 letter(t,125,168,131,56)
 r(ice,236,117,43,47);r('#b83e31',238,119,38,10)
 for(let i=0;i<4;i++)r(grey,243,134+5*i,24,2)
 r(grille,321,135,4,48)
 for(const x of [29,483])r(coal,x-14,73,28,15)
}
function academyPane(t,id){
 const {r,pane}=t
 facing(t,id==='cem-luna'?189:114)
 if(id==='cem-giro'){
   vent(t,68,31,375,136,18)
   r('#776e68',77,198,62,18)
   return
 }
 const n=id==='cem-doble'?2:1,span=id==='cem-caja'?239:478
 for(let j=0;j<n;j++){
   const x=18+j*span/n,w=span/n-15
   pane(x,48,w,180,ice)
   r('#b8c2c2ec',x+6,91,w-12,130)
   for(const y of [85,208])r(ice,x,y,w,6)
   letter(t,x+w*.5,144,w*.81,68)
 }
 if(id==='cem-caja')vent(t,341,36,142,171,24)
}
function brick({wall,tile,r,pane},id){
 wall('#e5d7bc')
 tile(0,0,512,256,17.4,5.8,'#bca98f91')
 if(id!=='gual-ladrillo')return
 for(const x of [49,285]){
   pane(x,38,164,136,ice,2)
   r('#ecebe3ee',x+5,43,154,x===49?114:41)
   r(ice,x-4,173,172,6)
 }
}
function bay({r,wall,pane,blind}){
 wall('#a19e97')
 pane(12,21,488,164,ice,3)
 blind(18,26,151,153,'#e4e6df',28)
 blind(343,26,151,61,'#e4e6df',12)
 r(ice,14,129,478,6)
 r(grille,0,236,512,14)
}
function terrace(t,id){
 const {r,pane}=t
 brick(t)
 const n=id==='gual-balcon'?2:1
 for(let i=0;i<n;i++){
   const x=(i+.112)*512/n,w=401/n
   pane(x,42,w,185,ice,n===1?2:3)
   r('#ecebe2e8',x+4,47,w*.56,140-i*102)
 }
 r('#85a2a338',0,138,512,109)
 r(ice,0,143,512,4);r(grille,0,239,512,17)
}
function lantern({r,oval,line},x,y){
 r(coal,x-1,39,2,y-38)
 oval('#daa04e',x,y,13,16)
 oval('#ffdb83',x,y+5,12,10)
 for(let i=-2;i<=2;i++)line(tan,x+i*4,y-12,x+i*5,y+11,1.4)
 oval('#fff1bd',x,y+11,9,3)
}
function lattice({r,line,oval},x){
 r('#2c2725',x,64,43,181)
 for(let j=0;j<9;j++)for(const k of [-1,1]){
   const u=x+21+8*k,v=80+j*17
   line(tan,x+21,v+9,u+6*k,v-4,1.4)
   oval(j%3===0?timber:'#b18a57',u,v,4.1,7)
 }
 r('#584a36',x+20,72,2,168)
}
function oven(t){
 const {r,wall,pane,doors,write,oval,frame}=t
 wall('#f3e8d1')
 for(const x of [32,383]){
   pane(x,64,97,135,timber,2)
   t.stock(x+3,105,89,82,['#805131','#8e5531','#be8445','#4a3727'])
   r('#23191285',x+3,73,91,117)
   lantern(t,x+42,100)
   r(timber,x-2,197,101,6)
 }
 oval('#ddcdb5',256,83,60,63)
 oval('#4e3827',256,81,51,56)
 doors(205,76,102,177,timber)
 r('#463421ac',209,82,94,164)
 for(let j=0;j<11;j++)r(j%2?'#b47a3f':'#bd844a',207+j*9,58,9,31)
 write('Marabrasa',256,74,89,15,'#573a26','Georgia','italic')
 for(const x of [158,311]){
   lattice(t,x)
   frame(timber,x,64,43,181,2)
 }
 for(const x of [249,263])r(sand,x,154,2,43)
 r('#bdb1a0',0,246,512,10)
}
function wing(t,id){
 const {r,wall,pane}=t
 wall('#f6ecd7')
 const n=id==='mara-ventana'?1:3
 for(let j=0;j<n;j++){
   const x=(j+.21)*512/n,w=294/n
   pane(x,61,w,131,timber,2)
   for(let i=0;i<7;i++)r(coal,x+(i+.5)*w/7,61,3,133)
   r(timber,x-3,192,w+6,6)
 }
}
function shutters(t,id){
 const {wall,pane,blind,r}=t
 wall('#f6ecd7')
 const n=id==='mara-piso'?4:2
 for(let j=0;j<n;j++){
   const x=(j+.31)*512/n,w=196/n
   pane(x,46,w,141,ice,2)
   blind(x+6,48,w-12,[59,134,87,35][j],'#e7e4dc',19)
   r('#c2b9a2',x-3,187,w+6,5)
 }
 r('#bf9d75',0,4,512,13)
 r(teja,0,236,512,13)
}

export function gualTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 if(id==='snap'){
   posts(grille,[15,111,205,307,401,497],47,240,4)
   header(ink,49,256,482,.194)
   knob(247);knob(265)
 }else if(id==='gual-dos'||id==='gual-cuatro'){
   const x=id==='gual-dos'?218:178
   posts(stone,[x-105,x+105],17,248,14)
   header(stone,19,x,219,.264);header(silver,249,x,191,.288)
   if(id==='gual-dos'){
     const d=Math.min(depth,.58)
     for(const y of [170,228])b(coal,68,y,d,136,3,.04)
     for(let i=0;i<13;i++)b(coal,i*11,207,d,1.7,79,.026)
   }
 }else if(id==='clinica-urko-tarrega'){
   posts('#3c3a3b',[22,193,493],16,243,13)
   header(ice,80,105,163,.16);header(coal,106,342,303,.223)
   knob(158,155)
 }else if(id==='centro-educativo-mediterraneo'){
   posts(stone,[23,255,488],64,251,31)
   header(grille,64,256,417,.23);light([30,483],62);knob(320)
 }else if(id==='cem-giro'){
   for(let j=0;j<14;j++)b(grille,256,39+9*j,.094,351,3,.13,0,-.8)
 }else if(id.startsWith('cem-')){
   const xs=id==='cem-caja'?[18,242]:id==='cem-doble'?[18,244,259,483]:[18,481]
   posts(ice,xs,48,228,7);header(ice,226,(xs.at(-1)+18)/2,xs.at(-1)-9,.163)
 }else if(id==='mara-brasa'){
   posts(timber,[32,128,206,306,383,480],63,199,2)
   for(const x of [180,332])for(let i=-2;i<=2;i++)b('#51402e',x+i*9,154,.097,1,183,.12)
   for(const x of [249,263])knob(x,175,sand)
   for(const x of [81,431])header(timber,199,x,104,.23)
 }else if(id.startsWith('mara-')){
   const n=id==='mara-ventana'?1:3
   for(let j=0;j<n;j++)header(ice,195,(j+.495)*512/n,301/n,.192)
 }
}
export function gualBalcony({id,panel},slab,length,level,floor){
 const y=level*floor
 if(id==='mara-brasa'){
   const n=panel?2:4
   for(let j=0;j<n;j++)slab(ice,((j+.5)/n-.5)*length,y+level*.266,.154,length*.453/n,.096,.292)
   slab('#e6d3b8',0,y+.151,.183,length,.158,.363)
   const tiles=Math.ceil(length/.215)
   for(let i=0;i<tiles;i++)
     slab(i%4?teja:'#c7724d',((i+.5)/tiles-.5)*length,y+.257,.213,length*.98/tiles,.12,.476,.23)
   return true
 }
 if(!['snap','clinica-urko-tarrega','centro-educativo-mediterraneo'].includes(id))return false
 if(panel==='gual-dos'){
   for(const k of [-1,1])slab(ice,length*.23*k,y+.975,.144,length*.339,.087,.221)
   return true
 }
 if(panel==='gual-cuatro'||panel==='cem-doble'||panel==='cem-caja'){
   for(const k of [-1,1])slab(grey,k*(length/2-.039),y+level/2,.433,.078,level,.89)
   for(const j of [0,1,2,3])slab(ice,(j/3-.5)*length*.944,y+level*.585,.924,.057,level*.647,.059)
   slab(grille,0,y+.093,.462,length,.19,.947)
   return true
 }
 // The rail bends a little more than the surveyed segments of the corner.
 const curve=id==='centro-educativo-mediterraneo',n=curve?3:1,d=curve?.594:.915
 for(let i=0;i<n;i++){
   const k=i-1,turn=curve?k*.185:0,run=length/n/Math.cos(turn)
   const x=length*((i+.5)/n-.5),front=d-(curve&&k?.5*run*Math.sin(.185):0)
   slab(grille,x,y+.066,front*.5,run+.016,.268,front+.028,0,0,turn)
   for(const [h,c,s] of [[.205,ice,.055],[.639,glass,.751],[1.062,ice,.068]])
     slab(c,x,y+h,front,run+.017,s,.043,0,0,turn)
   const count=Math.ceil(run/1.39)
   for(let j=0;j<=count;j++){
     const v=j/count-.5
     slab(ice,x+length/n*v,y+.649,front-v*run*Math.sin(turn)+.023,.047,.891,.051)
   }
 }
 if(!curve)for(const k of [-1,1])slab(ice,k*(length/2-.02),y+1.062,d/2,.046,.048,d)
 if(id==='snap'&&floor===1){
   for(let j=0;j<3;j++){
     const x=-1.52+j*.926
     slab(teja,x,y+.991,d+.098,.756,.229,.264)
     slab('#58653c',x,y+1.192,d+.084,.763,.182+j*.041,.233)
   }
 }
 return true
}
