import {displayTrim} from './shopDraw.js'

const white='#fbfaf5',ivory='#f6ead9',ochre='#eab637',amber='#efc250',plum='#a34538',blue='#266aa2',
 sky='#7dbac8',sea='#2f796e',lime='#9db23f',pine='#305e35',dark='#343534',ink='#192123',
 glass='#405759',oak='#895032',cedar='#6c3823',bark='#47281e',pearl='#f4d395',stone='#99988c',steel='#bec1b9'

export const campingsPanels={
 'camping-gran-avenida':office,'recepcion-lateral':office,
 'avenida-bar':porch,'avenida-porche':porch,'avenida-puerta':entry,
 agemar:house,'bailen-veranda':house,
 'la-cabana':cabin,'cabana-grille':woodWindow,'cabana-menu':woodWindow,
 'la-terracita':counter,'camping-tauro':tauro,'tauro-glass':tauro
}

function office({wall,r,pane,doors,write,blind,frame,lamp},id){
 const side=id==='recepcion-lateral'
 wall(amber);r('#e1a923',0,179,512,77)
 r('#c89035',2,14,508,6);r(white,0,9,512,6)
 const panes=side?[46,282]:[51]
 for(const x of panes){
   pane(x,80,183,93,white,2)
   blind(x+3,80,179,29,'#e3ddd2',9)
   frame(white,x-3,77,189,99,5)
   r(white,x-7,175,197,7)
 }
 if(!side){
   doors(289,66,167,184,white)
   r(blue,241,106,38,36)
   write('i',260,124,27,30,white,'Georgia','italic bold')
   lamp(478,82)
   write('RECEPCIÓN',246,47,319,27,dark)
 }else write('CAMPING   GRAN AVENIDA',256,49,390,21,dark,'Arial','normal')
 r(white,0,247,512,9)
}
function porch({wall,r,frame,pane,doors,oval,line,write,stock,table},id){
 const main=id==='avenida-porche'
 wall(ivory)
 pane(14,79,484,153,ink,4)
 stock(33,100,154,96,[plum,ochre,pine,white,sky])
 doors(206,77,107,173,dark)
 table(348,181,125,52)
 for(let x of [136,369])r(ink,x,81,5,146)
 r(lime,0,20,512,39)
 for(let j=0;j<20;j++){
   const col=j%2?white:'#dbd49e'
   r(col,j*25.6,58,25.9,17);oval(col,j*25.6+12.8,75,13,5)
 }
 if(main){
   r('#a3b13d',77,1,358,67)
   frame('#edf0b6',82,5,348,58,2)
   line(white,123,24,123,53,4)
   for(let j=0;j<4;j++)oval(white,122+Math.sin(j*3)*16,22+j*4,24-j*2,9)
   write('GA',184,34,60,37,white,'Georgia')
   write('C A M P I N G',321,20,146,14,white)
   write('Gran Avenida',319,43,189,26,white,'Georgia','italic bold')
 }else write('BAR   ·   CAFETERÍA',256,39,398,27,white)
 for(let x of [10,481])r(lime,x,59,19,188)
 r(white,0,248,512,8)
}
function entry({wall,r,pane,doors,write}){
 wall(white);r(lime,0,22,512,42)
 pane(29,79,454,149,dark,7)
 doors(194,75,124,174,ink)
 write('GRAN  AVENIDA',256,42,235,21,white)
 for(let u of [25,184,318,477])r(lime,u,68,9,182)
}
function house({wall,r,frame,write,pane,doors,blind,lamp},id){
 wall('#f6f0e2')
 r('#ddd6c9',0,207,512,49)
 for(let x of [36,273]){
   pane(x,64,205,127,white,2)
   if(x===273&&id==='agemar')doors(x,65,205,179,white)
   const drop=x===273?34:id==='agemar'?81:53
   blind(x,64,205,drop,'#eae6d8',Math.ceil(drop/4))
   frame(white,x-3,60,211,136,6)
   if(x!==273||id!=='agemar')r(white,x-6,192,217,7)
 }
 lamp(257,118)
 if(id==='agemar'){
   r('#e5d093',245,136,25,26);write('7',257,148,19,15,ink)
 }
 r(stone,0,246,512,10)
}
function timber({wall,r},u=12){
 wall(cedar)
 for(let j=1;j<256;j+=u){
   r(j%3?oak:'#8f5438',0,j,512,u-2)
   r('#c88654',0,j+u-3,512,1)
   for(let i=0;i<5;i++)r('#5e352883',(i*87+j*13)%387,j+1+(i*67+j)%(u-3),34+i*22,1)
 }
 r(bark,0,243,512,13)
}
function cabin(t){
 const {r,pane,doors,lamp,write,oval,frame,line}=t
 timber(t)
 for(let x of [31,364]){
   pane(x,96,116,94,bark,3)
   r('#ffb85959',x+5,103,106,79)
   for(let y=116;y<190;y+=18)r(ink,x+5,y,106,3)
   frame(bark,x-4,92,124,101,5)
 }
 doors(175,88,162,165,bark)
 r(cedar,182,193,148,54);frame(bark,182,193,148,54)
 for(let x of [163,347])lamp(x,114)
 r(bark,37,21,344,50)
 frame('#a06a46',41,25,336,42,2)
 write('La Cabaña',206,44,297,43,white,'Georgia','italic bold')
 r('#eee8da',389,27,102,43);frame(stone,389,27,102,43)
 oval(steel,418,48,20,17);oval(stone,418,48,14,13)
 for(let a=0;a<6.2;a+=.6)line(steel,418,48,418+16*Math.sin(a),48+16*Math.cos(a))
 for(let i=0;i<6;i++)r(stone,447,34+i*5,36,2)
}
function woodWindow(t,id){
 const {menu,pane,r,frame}=t
 timber(t)
 const side=id==='cabana-menu'
 for(let x of side?[38]:[38,273]){
   pane(x,86,203,105,bark,3)
   frame(cedar,x-6,80,215,117,6)
   for(let i=0;i<7;i++)r(ink,x+9+i*31,86,5,105)
   for(let y=92;y<190;y+=19)r(ink,x,y,200,3)
 }
 if(side)menu(291,66,167,141,'La Cabaña')
 else r(bark,0,14,512,9)
}
function counter({wall,pane,r,write,menu,doors,stock,oval}){
 wall(white)
 r('#dedace',0,35,512,16)
 pane(79,71,354,113,ink,3)
 for(let x of [88,308])stock(x,78,115,73,[pine,ochre,steel,white,plum])
 r('#506669',85,152,337,14)
 for(let x of [127,184,308,380]){
   r(steel,x-2,125,4,36);r(steel,x,118,9,7)
   oval(ochre,x,122,5,8)
 }
 r(white,71,174,373,77)
 r(stone,71,171,373,8)
 doors(17,61,51,190,dark)
 menu(454,101,39,65,'Menú')
 write('La Terracita',250,34,214,31,sea,'Georgia','italic')
}
function tauro({wall,r,pane,doors,write,stock,frame},id){
 wall(white)
 r(ivory,0,226,512,30)
 if(id==='camping-tauro'){
   doors(30,68,152,183,ink)
   pane(212,69,266,126,dark,2)
   stock(333,113,127,73,[sky,pearl,steel,sea])
   r(steel,208,193,275,6)
   r(blue,250,104,188,28)
   write('RECEPCIÓN',344,118,167,19,white)
 }else{
   pane(19,70,474,128,dark,3)
   r('#ddd5cda6',29,80,453,105)
   frame(dark,12,69,488,130,7)
 }
}

export function campingsTrim(id,b,depth){
 const {posts,header,shade,knob,light}=displayTrim(b,depth)
 switch(id){
 case 'camping-gran-avenida':
 case 'recepcion-lateral':
   header(white,13,256,512,.33)
   for(let x of id==='recepcion-lateral'?[136,374]:[136]){
     posts(white,[x-92,x+92],76,174,6)
     header(white,175,x,202,.13)
   }
   if(id==='camping-gran-avenida'){posts(white,[289,459],66,247,6);knob(353)}
   break
 case 'avenida-bar':
 case 'avenida-porche':
   posts(lime,[19,490],59,249,17)
   header(lime,16);header(ivory,77,256,510,.31)
   posts(ink,[203,313],80,246,6)
   break
 case 'avenida-puerta':
   posts(lime,[29,188,322,481],60,250,9)
   header(lime,19)
   break
 case 'agemar':
 case 'bailen-veranda':
   posts(white,[35,242,272,477],62,193,5)
   header(white,193,138,219)
   if(id==='agemar'){posts(white,[272,477],194,244,5);knob(344)}
   else header(white,193,375,219)
   header(white,6,256,512,.33)
   break
 case 'la-cabana':
   posts(bark,[15,171,337,497],64,251,11)
   header(bark,20,206,348,.17);header(bark,73,206,348,.18)
   header(white,69,440,107,.39);knob(228);knob(284)
   for(let x of [33,366])for(let i=0;i<5;i++)b(ink,x+i*27,143,.143,3,95,.039)
   light([87,315],14,ink)
   break
 case 'cabana-grille':
 case 'cabana-menu':
   posts(bark,[15,497],12,246,16)
   for(let x of id==='cabana-menu'?[140]:[140,375]){
     header(bark,80,x,206);header(bark,198,x,206)
     for(let i=0;i<7;i++)b(ink,x-93+i*31,138,.126,5,106,.043)
   }
   break
 case 'la-terracita':
   header(stone,173,256,373,.452)
   posts(white,[73,438],45,248,8)
   posts(ink,[81,432],64,170,3)
   for(let x of [127,184,308,380])b(steel,x,146,.206,4,49,.059)
   shade(ivory,49,1.43,256,380,'#e1d1b3')
   break
 case 'camping-tauro':
   posts(ink,[30,180,215,477],66,195,5)
   header(steel,196,347,272);knob(113)
   header(white,8,256,512,.36)
   break
 case 'tauro-glass':
   posts(dark,[19,176,333,490],66,197,7);header(white,8)
   break
 }
}
