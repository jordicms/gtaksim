import {displayTrim} from './shopDraw.js'

const ivory='#fbf2da',chalk='#f8f6ec',oat='#d1b695',ash='#a39882',slate='#566368',
 wood='#875435',oak='#674027',walnut='#402c24',iron='#343130',ink='#252935',sun='#efad38',
 lime='#bada52',green='#007044',pine='#325440',blue='#252f4c',red='#b53128',pair=[-1,1]
const stonework=['#decab2','#c9ad8b','#e6cead','#ceb99a','#d7bea2','#e1d4b8']
const goods=['#51737b',red,sun,'#426551','#d16631',ivory,blue]

export const clotPanels={
 'santa-rita':chapel,'ermita-izquierda':aisle,'ermita-derecha':aisle,'ermita-hastial':aisle,
 'ermita-casa':house,'ermita-oculo':oculus,'ermita-pisos':shutters,'ermita-cal':plaster,
 'montecasim-i':market,'montecasim-ii':market,'montecasim-servicios':service,
 'montecasim-taller':repair,'montecasim-muro':rear,'montecasim-lado':rear,
 repsol:shop,'mas-frares-angulo':corner,'mas-frares-piedra':gable,'mas-frares-puerta':exit
}

// Each course breaks in different places. Reuse the blocks at the
// chamfered kiosk with a much coarser finish and exposed mortar.
function ashlar({r},x,y,w,h,dx,dy){
 r('#97836b',x,y,w,h)
 for(let j=0;j*dy<h;j++){
   let left=x,i=j*19
   const v=y+j*dy,t=Math.min(dy,h-j*dy)
   while(left<x+w){
     const u=Math.min(x+w-left,dx*(.6+(i*19+13)%23/25))
     if(u>3&&t>3){
       r(stonework[(i+j*3)%6],left+.8,v+.7,u-1.6,t-1.5)
       r('#fff4d743',left+1,v+1,u-2,1.8)
       r('#57463c39',left+1,v+t-2.7,u-2,1.7)
       for(let p=0;p<4;p++)r('#75522b2e',left+(i*17+p*13)%31/34*u,v+(j*13+p*19)%23/25*t,1+(i+p)%3,1)
     }
     left+=u;i++
   }
 }
}
function chapel(t){
 const {c,r,oval,write,line,pane}=t
 ashlar(t,0,0,512,256,69,21.4)
 oval(iron,256,112,162,85)
 r(walnut,95,111,322,145)
 c.save();c.beginPath()
 c.ellipse(256,112,148,75,0,Math.PI,2*Math.PI)
 c.lineTo(404,254);c.lineTo(108,254);c.closePath();c.clip()
 for(let j=0;j<16;j++){
   const x=108+j*18.5
   r([wood,oak,'#704328','#90563a'][j%4],x,35,17.4,219)
   for(let k=0;k<4;k++)r('#ffe8b521',x+k*4,43+(j+k)%4*16,1.4,103+17*k)
 }
 pane(135,82,242,23,walnut,6)
 r(iron,253,26,6,232)
 for(const i of pair){
   for(const y of [65,124,222]){
     r(iron,256+(i<0?-151:63),y,88,5)
     for(const a of [72,113,139])oval('#b59b73',256+i*a,y+2,2.4,1.3)
   }
   oval(walnut,256+i*19,171,10,6)
   oval('#cfaa71',256+i*19,171,7.5,4.7)
 }
 c.restore()
 for(let j=0;j<15;j++){
   const a=j*Math.PI/14
   line('#ad8a67',256+Math.cos(a)*153,112-Math.sin(a)*78,256+Math.cos(a)*193,112-Math.sin(a)*98,2)
 }
 r('#aa8a6c',79,249,354,7)
 r(oak,155,134,202,25);write('SANTA  RITA',256,146,181,13,ivory,'Georgia')
}
function aisle(t,id){
 const {r,frame,write,oval}=t
 ashlar(t,0,0,512,256,id==='ermita-hastial'?128:74,21.4)
 r('#8064474d',0,238,512,18)
 if(id==='ermita-izquierda'){
   r(oak,255,86,138,69);frame(walnut,255,86,138,69,4)
   write('ERMITA',324,105,107,14,ivory,'Georgia')
   for(let j=0;j<5;j++)r(ivory,277,119+j*6,72+(7*j)%21,1)
 }else if(id==='ermita-derecha'){
   oval(ash,341,175,29,17);oval(walnut,341,175,20,12)
   for(let j=-1;j<2;j++)r(iron,339+j*9,162,4,26)
 }
}
function house(t){
 const {wall,pane,r,doors,frame}=t
 wall('#efdfbf')
 ashlar(t,0,185,512,71,26,17)
 for(const x of [65,242,421]){
   pane(x-32,55,64,116,slate,2)
   frame('#bda886',x-35,52,70,122)
   r(ash,x-38,173,76,8)
   for(let j=0;j<8;j++)r(iron,x-29+j*8,57,1.6,112)
   for(let j=0;j<6;j++)r(iron,x-30,65+j*19,60,2)
 }
 doors(302,51,78,205,wood)
}
function plaster({wall,r}){
 wall('#f2e5c7')
 for(let j=0;j<10;j++)r('#bd965c0d',(j*53)%501,16+j*18,53,8)
 r('#70503526',0,0,512,17)
}
function oculus(t){
 const {oval,c,glass,r}=t
 plaster(t)
 for(const [color,d] of [[oat,107],[ash,95],[walnut,84]])oval(color,256,129,d,d*.514)
 c.save();c.beginPath();c.ellipse(256,129,79,40,0,0,Math.PI*2);c.clip()
 glass(175,88,162,82)
 for(let i=-3;i<=3;i++)r(iron,253+22*i,84,6,91)
 for(const v of [-1,1])r(iron,168,128+v*15,175,3)
 c.restore()
}
function shutters(t){
 const {r,pane,blind,frame}=t
 plaster(t)
 for(const x of [65,242,421]){
   pane(x-26,52,52,159,oak,2)
   frame('#c8ac89',x-30,49,60,166)
   for(const k of pair)blind(x+k*42-12,54,24,156,wood,19)
   for(let v=0;v<8;v++)r(iron,x-30+v*8.6,157,1.8,61)
   for(const y of [153,161,205,214])r(iron,x-33,y,66,2.4)
 }
}

function greenBand({wall,r,beam}){
 wall('#e5e3d8');r('#a0a9a0',0,227,512,29)
 beam(0,0,512,46,green)
 r(lime,0,39,512,4);r(chalk,0,36,512,2)
 r('#47433a4d',0,46,512,9)
}
function market(t,id){
 const {r,pane,doors,write,stock,frame,bright}=t
 const small=id==='montecasim-ii'
 greenBand(t)
 const x=small?125:16,door=small?330:207
 bright('bp',43,20,56,24,chalk,'Arial','normal')
 write('tienda',257,18,151,23,chalk,'Arial','normal')
 pane(x,65,494-x,148,slate,small?5:7)
 for(let j=0;j<6;j++){
   const a=x+5+j*67
   if(a+62>=493||a+57>door&&a<door+91)continue
   stock(a,113+(j%2)*12,56,84,goods)
   r('#d4edff21',a-2,72,61,125)
 }
 doors(door,64,92,190,slate)
 r(green,door+3,130,86,13)
 write('Bienvenidos',door+46,136,82,9,chalk)
 if(small){
   r(blue,17,85,81,134);frame(slate,17,85,81,134)
   r('#c2d6d5',25,120,64,32);r(ink,42,166,43,9)
   write('Café',58,102,69,15,chalk)
 }else{
   r(chalk,400,82,65,64);r(lime,404,120,57,21)
   write('Market',432,99,61,12,pine);write('CAFÉ',432,130,48,9,green)
 }
}
function service(t){
 greenBand(t)
 const {r,blind,write}=t
 for(const x of [38,244]){
   blind(x,64,147,189,'#afb6b4',11)
   r(green,x+38,109,71,31)
   write(x===38?'ASEOS':'WC',x+74,124,59,13,chalk)
   r(iron,x+123,157,10,6)
 }
}
function repair(t){
 greenBand(t)
 t.blind(18,56,477,197,'#a9afaa',22)
 t.r('#425151',225,206,62,7)
}
function rear(t){
 greenBand(t)
 t.blind(176,82,168,48,'#999d98',6)
}
function stoneBay(t,x,w){ashlar(t,x,0,w,256,w*.58,23)}
function whiteBand({r,wall}){
 wall('#f3f0e5');r('#a09b91',0,228,512,28)
 r('#71675e46',0,29,512,19)
 r('#bcb7ab',0,28,512,3)
}
function shop(t){
 const {doors,write,pane,r,stock,frame}=t
 whiteBand(t)
 stoneBay(t,0,29);stoneBay(t,476,36)
 r(blue,39,70,59,90);r('#536581',43,105,51,32)
 write('Tienda',68,89,49,13,chalk)
 doors(115,43,92,210,slate)
 pane(216,47,194,139,slate,3)
 stock(222,94,58,86,goods);stock(286,89,54,89,goods)
 r('#bfdfff2e',220,51,184,128)
 r(blue,352,76,52,67);write('Café',378,95,43,12,ivory)
 r('#788f97',359,109,37,8);r('#bc6239',359,123,33,6)
 pane(433,66,30,133,slate)
 r(blue,192,6,108,20);frame(ink,192,6,108,20,1.4)
 write('REPSOL',247,16,92,13,chalk,'Arial','bold italic')
}
function corner(t){
 whiteBand(t)
 stoneBay(t,0,69);stoneBay(t,454,58)
 t.pane(148,68,227,119,slate,2)
 t.r(blue,173,82,170,35);t.write('Lavado',260,99,141,21,chalk)
}
function gable(t){
 whiteBand(t)
 stoneBay(t,432,80)
 t.blind(44,59,135,194,'#ada599',12)
 t.pane(236,76,148,76,slate,3)
 for(let j=0;j<4;j++)t.r(iron,239,83+20*j,145,3)
}
function exit(t){
 whiteBand(t)
 stoneBay(t,0,87)
 t.blind(183,54,219,200,slate,11)
 t.r('#d3ccc2',333,157,49,6)
}

export function clotTrim(id,b,depth){
 const {posts,header,knob,light}=displayTrim(b,depth)
 if(id==='santa-rita'){
   // Match the voussoirs to the painted round arch. The width and height
   // of a pixel differ by a factor of two on this narrow wall.
   for(let j=0;j<15;j++){
     const a=(j+.5)*Math.PI/15
     b(stonework[(j+2)%6],256+171*Math.cos(a),112-87*Math.sin(a),.111,34,21,.14,a-Math.PI/2)
   }
   for(const k of pair){
     for(let j=0;j<6;j++)b(stonework[j],256+171*k,123+j*23,.108,43,22,.133)
     b('#b6915f',256+k*19,171,.106,11,6,.081)
   }
   b(oat,256,251,.123,394,9,.25)
 }else if(id==='ermita-casa'){
   header(ash,185,256,512,.07)
   for(const x of [65,242,421]){
     header(oat,175,x,71,.16)
     for(let k=0;k<8;k++)b(iron,x-29+k*8,115,.085,1.3,112,.024)
   }
   posts(walnut,[303,378],51,255,3);knob(346)
 }else if(id.startsWith('ermita-')){
   b('#c6b59b',256,249,.077,511,14,.075)
   if(id==='ermita-izquierda')light([321],74)
 }else if(id.startsWith('montecasim-')){
   header(pine,46,256,512,.224)
   if(id==='montecasim-i'||id==='montecasim-ii'){
     const small=id==='montecasim-ii',x=small?330:207
     posts(slate,[small?127:18,492],65,213,3)
     posts(slate,[x,x+92],66,255,4)
     knob(x+39);knob(x+53)
     light([133,388],51)
   }else if(id==='montecasim-taller')posts(slate,[16,495],55)
   else if(id==='montecasim-servicios')for(const x of [161,367])knob(x,155,iron)
 }else{
   // Leave the central plaque visible beneath the projecting white lip.
   header(ivory,30,256,512,id==='repsol'?.592:.316)
   for(const x of id==='repsol'?[15,494]:id==='mas-frares-angulo'?[35,484]:[id==='mas-frares-piedra'?475:40]){
     for(let j=0;j<10;j++)b(stonework[(j+1)%6],x,43+j*22.4,.109,id==='repsol'?28:56,21.8,.136)
   }
   if(id==='repsol'){
     posts(slate,[117,207],43);knob(163)
     posts(slate,[218,407],48,187)
     header(oat,188,313,196)
     light([58,435],38)
   }
 }
}
export function clotBalcony({id,panel},slab,length,level,floor){
 if(id!=='santa-rita')return false
 const y=level*floor
 slab(ivory,0,y+.045,.082,length,.09,.16)
 if(panel==='ermita-casa'){
   const w=length*.134
   for(const u of [65,242,421]){
     const x=length*(u/512-.5)
     slab(oat,x,y+level*.155,.164,w+.14,.129,.333)
     for(const a of [.18,.39])slab(iron,x,y+a*level,.29,w,.039,.036)
     for(let j=0;j<9;j++)slab(iron,x+(.125*j-.5)*w,y+level*.285,.29,.023,level*.218,.029)
     for(const k of pair)slab(iron,x+k*w*.484,y+level*.39,.168,.034,.036,.24)
   }
 }else if(!panel){
   const radius=length*.196
   for(let j=0;j<18;j++){
     const a=Math.PI*j/9
     slab(stonework[j%6],radius*Math.cos(a),y+level*.496+radius*Math.sin(a),.093,.237,.119,.086,0,a+Math.PI/2)
   }
 }
 return true
}
