import {displayTrim} from './shopDraw.js'

const white='#fbfaf6',ivory='#f2eedd',lead='#383c3c',ash='#999d97',steel='#bfc5bf',
 ink='#1c272c',navy='#163754',blue='#2579a8',mint='#48cbc1',teal='#069eaa',
 wine='#752537',pink='#e7ada7',cream='#ffddad',oak='#ac643b',clay='#975e48',warm='#e4c990'

export const salinesPanels={
 'la-tendeta-de-alejandra':tendeta,'tendeta-364':tendeta,'tendeta-door':shutter,
 'mundo-mascota':vets,'pet-door':petDoor,'pet-letters':petDoor,
 'santa-pola':bar,'pola-door':barDoor,'clinica-miguel-gimeno':gimeno,'gimeno-door':shutter,
 'maros-estilistas':salon,'maros-door':maros,vivis:bakery,lom:endDoor
}

// The grocery has the same vinyl on both sides. The upper direction
// sign and the street number are only visible from the avenue.
function tendeta({wall,r,pane,oval,line,write,frame},id){
 const side=id==='tendeta-364'
 wall(white)
 pane(9,53,494,181,ink,3)
 r(teal,14,57,484,172)
 for(let i=0;i<5;i++){
   oval(i%2?mint:'#1ab9bc',70+96*i,149,54,30)
   r(i%2?mint:'#1ab9bc',22+96*i,155,96,55)
 }
 r(mint,14,148,484,81)
 for(const x of [18,477]){
   line(white,x,99,x+12,68,3)
   for(let j=0;j<5;j++)oval(white,x+j%2*13,72+j*6,7,3)
 }
 write('La Tendeta',256,88,340,50,ink,'Trebuchet MS','italic bold')
 write('La Tendeta',254,86,340,50,white,'Trebuchet MS','italic bold')
 write('de Alejandra',277,125,287,36,white,'Georgia','italic bold')
 r('#047b82',24,151,464,48)
 write('Frutas y verduras  ·  Alimentación  ·  Bebidas',256,165,453,19,white)
 write('Congelados  ·  Limpieza  ·  Hielo  ·  Pan',256,186,439,18,white)
 write('A B I E R T O   T O D O   E L   A Ñ O',256,214,393,12,ink)
 frame(white,21,62,470,162,2)
 r(ash,0,247,512,9)
 if(side){
   r(ink,0,1,160,40);write('maros',79,21,142,33,white,'Georgia','italic')
   write('364',205,23,56,20,lead)
   r(lead,304,0,207,40)
   write('ENTRADA',379,20,115,22,white)
   for(const k of [-1,1])line(mint,460,7+13*(1+k),485,20,7)
 }else write('PEDIDOS',453,38,86,13,teal)
}
function shutter({wall,r,pane,blind,frame},id){
 const clinic=id==='gimeno-door'
 wall(clinic?clay:ivory)
 pane(12,46,488,39,steel,4,true)
 blind(10,83,492,166,clinic?'#956251':'#b7bcb8',32)
 frame(clinic?'#603c33':ash,8,43,496,209,6)
 r(lead,64,237,381,4)
}

function paw({oval},x,y,u,col){
 oval(col,x,y+u*.44,u*.61,u*.46)
 for(const k of [-1,1]){
   oval(col,x+k*u*.79,y-u*.14,u*.23,u*.33)
   oval(col,x+k*u*.31,y-u*.57,u*.24,u*.42)
 }
}
function vets(t){
 const {wall,r,frame,write,pane,shade}=t
 wall(lead)
 for(let j=0;j<6;j++)r('#1c2226',j*92,0,1.4,246)
 pane(16,54,480,184,ink,3)
 for(let j=0;j<3;j++){
   const x=22+158*j
   r(shade('#8197a05c','#8099aee4',86,208),x,62,152,170)
   r('#cad2d676',x,148,152,22)
   paw(t,x+75,159,9,white)
 }
 r(lead,6,1,500,49)
 write('CLÍNICA VETERINARIA',257,119,242,14,white)
 frame(ash,15,54,482,185,3)
 r(ash,0,239,512,17)
}
function petDoor(t,id){
 const {wall,pane,r,write,frame}=t
 wall(lead)
 const door=id==='pet-door'
 pane(17,66,478,184,steel,door?2:1)
 pane(17,39,478,27,steel,2)
 r('#b1c8ccaf',26,162,460,82)
 r('#4ca5ad',26,153,460,7)
 if(door){
   write('2',255,21,44,21,white)
   r(steel,222,141,8,39)
   r(white,332,99,115,42)
   write('HORARIO',389,109,91,9,blue)
   for(let j=0;j<3;j++)r(ash,356,118+5*j,68,2)
 }else{
   frame(lead,9,33,494,221,9)
   paw(t,188,107,33,mint)
   write('PET CENTER',318,110,156,15,white)
 }
}

function grille({c,line},x,w,h){
 c.save();c.beginPath();c.rect(x,80,w,h);c.clip()
 for(let j=0;j<w;j+=30){
   line(ivory,j+x,80,j+x,80+h,2.4)
   for(let i=0;i<h;i+=43)for(const d of [0,1])line('#e8e7db',j+x,80+i+43*d,j+x+30,80+i+43*(1-d),2.1)
 }
 c.restore()
}
function bar(t){
 const {wall,r,oval,write,pane,stock}=t
 wall(white)
 pane(9,76,487,171,ivory,5)
 stock(28,94,152,105,['#775244',ash,clay,navy,warm])
 r('#807768',17,192,301,43)
 r('#d4c8b1',11,187,309,9)
 grille(t,14,479,163)
 r(navy,16,8,397,54)
 write('BOCATERÍA  ·  RESTAURANTE',142,20,222,13,ivory)
 write('Santa Pola',142,44,212,37,white,'Georgia','italic bold')
 write('AMBAR',347,37,104,22,white,'Georgia')
 for(const [color,radius] of [[navy,39],[warm,35],[navy,33]])oval(color,463,42,radius,radius)
 write('Santa',463,34,52,15,white,'Georgia','italic')
 write('Pola',463,51,54,16,white,'Georgia','italic')
}
function barDoor(t){
 const {wall,pane,doors,menu,r}=t
 wall(ivory)
 pane(8,50,496,43,white,3)
 doors(114,91,288,159,steel)
 for(const x of [9,404]){pane(x,92,101,156,white);grille(t,x+4,93,170)}
 menu(25,112,68,91)
 r(steel,0,248,512,8)
}
function gimeno({wall,r,pane,shade,write,frame,line}){
 wall('#a46550')
 for(let j=0;j<5;j++)r('#744c40',j*115,0,1,246)
 pane(12,60,488,173,lead,2)
 r(shade('#d3d5cec2','#b1bdbbfa',98,219),20,85,472,140)
 r('#fffdf3aa',20,121,472,14)
 write('C L Í N I C A',255,133,132,14,lead)
 write('Miguel Gimeno',254,162,328,40,ink,'Georgia','italic')
 line(ink,60,193,451,181,1.4)
 line(ink,174,197,362,189,1.6)
 frame('#594239',10,58,492,177,7)
 r('#794737',0,235,512,19)
 r(ash,0,250,512,6)
}

function salon({c,wall,r,pane,oval,line,write,frame}){
 wall(white)
 pane(9,53,494,194,ink,3)
 r('#202427e3',15,60,482,50)
 write('E S T I L I S T A S',258,76,293,25,white,'Arial','normal')
 write('C E N T R O    E S T É T I C O',258,99,276,12,white,'Arial','normal')
 // A profile in negative space on the left-hand glass.
 c.fillStyle='#efe5dd';c.beginPath();c.moveTo(32,228)
 c.bezierCurveTo(83,190,20,131,92,118);c.bezierCurveTo(126,115,139,145,145,153)
 c.lineTo(130,159);c.bezierCurveTo(127,186,100,172,111,203)
 c.lineTo(149,226);c.closePath();c.fill()
 for(let j=0;j<4;j++){
   c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.moveTo(43+j*13,225)
   c.bezierCurveTo(96+j*9,173,39+j*6,168,103+j*7,126);c.stroke()
 }
 for(let x of [256,416]){
   oval('#c7d4be',x,153,39,36);oval('#718387',x,153,35,33)
   line(white,x-73,191,x+73,191,5)
   r(ash,x-5,209,10,26);oval(steel,x,234,37,5)
   r(ink,x-33,181,64,33);r('#443832',x-33,183,63,22)
 }
 frame(ink,10,55,492,191,6)
 r(ash,0,248,512,8)
}
function maros({wall,write,oval,pane,doors,r,blind}){
 wall(white)
 r(white,10,0,492,55)
 oval('#bc323b',490,65,21,17)
 pane(17,70,478,177,steel,4)
 doors(135,85,245,162,steel)
 blind(17,59,478,30,'#d1cebf',6)
 r('#ebe5dba6',23,152,466,62)
 write('maros',253,172,139,21,wine,'Georgia','italic bold')
 for(let x of [141,373])r(lead,x,130,6,55)
}
function bakery({r,pane,wall,pastries,oval,blind,write,frame}){
 wall(white)
 pane(13,60,485,185,ink,4)
 pastries(30,124,208,91,5)
 frame(ink,13,60,229,178,6)
 r('#a5583a',23,211,217,24)
 blind(350,76,149,140,'#d4d0c3',28)
 write('Vivi’s',295,143,77,31,white,'Georgia','italic')
 r(ivory,7,61,498,22)
 for(let j=0;j<20;j++)oval(white,19+j*25,81,13,6)
 r(ash,0,246,512,10)
}
function endDoor({wall,blind,pane,r,frame,write}){
 // Only the residential-style door and its little plate are visible.
 wall(white)
 blind(5,58,287,189,'#ccc9be',31)
 pane(299,49,185,48,lead,3)
 r(oak,299,97,185,150)
 for(let x=304;x<475;x+=15){r('#793e2a',x,98,2,146);r('#e89d52',x+2,98,3,146)}
 r(lead,317,153,7,36)
 r(steel,431,119,38,16);write('6',450,127,17,10,ink)
 frame('#764531',293,46,195,205,8)
 r(steel,0,251,512,5)
}

export function salinesTrim(id,b,depth){
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 header(white,1,256,512,.074)
 switch(id){
 case 'tendeta-364':
 case 'la-tendeta-de-alejandra':
   posts(lead,[10,502],51,234,8)
   header(lead,53);header(white,234,256,496,.126)
   break
 case 'mundo-mascota':
   posts(ink,[17,178,335,494],55,237,6)
   header(lead,52);header(ash,237);light([59,256,449],5,lead)
   break
 case 'pet-door':
 case 'pet-letters':
   posts(steel,[20,492],39,247,11)
   header(steel,65);header(lead,37)
   if(id==='pet-door')knob(226)
   break
 case 'santa-pola':
   posts(white,[14,491],76,249,7)
   header(navy,64,214,393,.14)
   for(let j=0;j<16;j++)b(ivory,16+30*j,163,.119,2,165,.052)
   break
 case 'pola-door':
   posts(steel,[12,115,399,500],45,248,8);knob(221);knob(288)
   header(white,89)
   break
 case 'clinica-miguel-gimeno':
   posts('#624838',[13,498],62,230,8)
   header('#784938',57);header(clay,232,256,485,.12)
   break
 case 'maros-estilistas':
   posts(ink,[12,174,338,499],57,245,6)
   header(ink,53);header(ash,245)
   break
 case 'maros-door':
   posts(steel,[19,136,376,492],85,246,6)
   header(white,54,256,490,.13);knob(145);knob(373)
   b('#b9333c',488,67,.182,32,28,.227)
   break
 case 'vivis':
   posts(ink,[14,242,351,496],69,247,6)
   shade('#f6f2de',58,1.43,256,502,ivory,.18)
   for(let j=0;j<20;j++)b(white,19+25*j,75,Math.min(depth,1.43),21,5,.057)
   knob(264)
   break
 case 'lom':
   posts('#764531',[298,483],44,247,9)
   header('#83522c',94,389,183,.12);knob(320,170,lead)
   header(steel,56,145,270)
   break
 case 'gimeno-door':
 case 'tendeta-door':{
   const col=id==='gimeno-door'?'#603c33':ash
   posts(col,[12,500],46,248,8)
   header(col,82);header(col,244,256,483,.116)
   break
 }
 }
}
