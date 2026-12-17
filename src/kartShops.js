import {displayTrim} from './shopDraw.js'

const white='#fbfaf3',stone='#deddd5',grey='#adaea8',slate='#50565c',iron='#252831',
 night='#161a20',red='#b6322d',blue='#165098',yellow='#f8c938',orange='#ef7222'
export const kartPanels={
 benikarts:front,'karts-cafe':cafe,'karts-motor':workshop,'karts-taller':upstairs,
 'karts-grada':side,'karts-ojo':upstairs,'karts-puertas':pits,'karts-bar':bar,
 'karts-servicio':annex,'karts-caseta':annex,'karts-cierre':side
}

// Narrow welded bars stand out in front of the glass, which is painted
// on the same pair of day/night masks as the other shop fronts.
function barred({r,pane,frame},x,y,w,h,n){
 r('#5f52475f',x+2,y+7,w+3,h+7)
 pane(x,y,w,h,slate,2)
 r('#1a23287c',x+4,y+4,w-8,h-8)
 frame(iron,x,y,w,h,3)
 for(let j=1;j<n;j++){
   const k=x+j*w/n
   r(iron,k,y,1.9,h)
   r('#818388',k+.1,y,.52,h)
 }
 for(const v of [.34,.78])r(iron,x,y+v*h,w,2)
 r(stone,x-2,y+h,w+4,4)
}

function front(t){
 const {r,wall,write,frame,oval,line}=t
 wall(white)
 // Front of the bar, below the four upstairs windows. Only the small
 // motor and three vents interrupt the wall beside the reserved bay.
 r(stone,0,234,512,22)
 r(grey,0,51,512,3)
 r(white,0,54,512,2)
 r('#58484140',55,65,41,48)
 r('#e9e9df',52,59,39,47)
 for(let j=0;j<12;j++)r(grey,54,61+3.45*j,33,1.9)
 frame(grey,52,59,39,47,1.75)
 oval('#737b7a',69,82,9,18)
 for(let j=-2;j<=2;j++)r('#dbded7',60,81+6*j,18,1.4)
 for(let i=0;i<3;i++){
   const x=139+12*i
   frame(grey,x,84,10,9,1.6)
   r('#a5a399',x+2,86,6,5)
 }
 for(const x of [180,279])line(grey,x,253,x,1,1.5)
 r(iron,249,131,12,16)
 t.pane(263,129,15,16,grey)
 r(blue,39,111,12,23)
 write('P',45,123,8,18,white)
}

const cafeGlass=[[34,82,39,74,7],[147,78,82,97,13],[406,91,47,88,9]]
function cafe(t){
 const {r,wall,line,oval,write}=t
 wall(white)
 r(stone,0,0,512,7)
 for(const w of cafeGlass)barred(t,...w)
 r('#dad7cd',0,247,512,9)
 for(const x of [11,98,382])r(stone,x,33,13,22)
 r(grey,122,0,1.6,256)
 write('Café-Bar',293,145,116,43,red)
 // Cup, saucer and two wisps of steam on the limewashed wall.
 oval(red,378,139,7,10);oval(white,378,139,5,7)
 oval(red,367,146,11,13);r(red,356,135,22,12)
 oval('#783728',367,135,11,3.8)
 oval(red,367,163,19,3)
 for(const x of [364,370])line(red,x,128,x+2,115,1.66)
}

function chequer(t,x,y,size,cols,rows,scale=1){
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)
   t.r((i+j)%2?white:night,x+i*size,y+j*size*scale,size+.4,size*scale+.42)
}

// A helmet, rear tyre and two speed lines made from paint shapes.
// The blue visors over the workshop doors project from this side only.
function workshop(t){
 const {r,wall,blind,frame,line,oval,write}=t
 wall(white)
 r(iron,0,234,512,22)
 blind(16,54,211,197,'#deded6',30)
 blind(249,54,143,197,'#e1e3df',30)
 barred(t,420,59,68,101,12)
 r(blue,10,37,221,17)
 r(blue,244,37,156,17)
 for(const x of [70,92,116])line(red,x,118,x-36,162,5)
 oval(iron,128,134,37,59)
 oval(red,130,131,31,53)
 oval(white,132,137,29,44)
 oval(blue,135,128,23,36)
 line(white,120,105,143,95,5)
 line(iron,128,136,164,119,15)
 line('#8dbfcd',133,133,164,118,3)
 line(iron,156,138,169,159,9)
 line(red,56,180,158,174,11)
 for(const x of [65,170]){
   oval(night,x,186,20,37)
   oval(grey,x,186,12,24)
   oval(slate,x,186,7,15)
   oval(white,x,186,3,7)
 }
 write('KARTING',317,154,124,39,red,'Arial Black')
 chequer(t,266,82,12,9,2,1.96)
 line(iron,267,185,368,185,7)
}

function annex(t,id){
 const {r,wall,line,frame,write,blind}=t
 wall(white)
 r(slate,0,212,512,44)
 r(grey,0,6,512,7)
 if(id==='karts-caseta'){
   blind(342,37,79,37,stone,9)
   frame(iron,342,37,79,37,2)
   for(const col of [iron,'#ce952c']){
     const y=col===iron?166:161
     for(const [x1,z1,x2,z2] of [[283,22,307,-21],[307,-21,319,17],[302,2,364,-13],[358,-18,324,13],[332,10,369,23],[370,12,412,-24],[394,-2,435,14],[419,4,451,-16],[277,34,467,21]])
       line(col,x1,y+z1,x2,y+z2,col===iron?11:8)
   }
 }else{
   r(iron,175,88,82,168)
   for(let j=0;j<9;j++)r(slate,181+j*8,90,2,163)
   r(iron,179,128,73,4)
   barred(t,302,129,137,68,11)
 }
}
function pits(t){
 const {r,wall,blind,write}=t
 wall(stone)
 for(let j=0;j<4;j++){
   const x=10+j*125
   blind(x,49,111,205,white,33)
   r(iron,x,25,111,25)
   write('0'+(4-j),x+55,37,26,21,white)
   r(yellow,x,46,111,4)
 }
}
function bar(t){
 const {r,wall,stock,write,doors}=t
 wall(white)
 doors(28,66,59,186,iron)
 barred(t,117,57,72,109,14)
 r(iron,222,48,169,135)
 stock(226,51,160,119,[red,blue,orange,white,yellow,slate])
 r(slate,215,173,184,13)
 write('CAFETERÍA',305,35,111,16,red)
 barred(t,418,63,71,102,13)
}
function side(t,id){
 t.wall(white)
 if(id==='karts-cierre')t.blind(45,45,420,211,'#d9dcd4',30)
 else{
   barred(t,94,58,324,113,11)
   t.r(slate,0,241,512,15)
 }
}
function upstairs(t,id){
 t.wall(white)
 for(const [x,y,w,h,n] of id==='karts-taller'?[[38,39,66,105,9],[192,34,121,125,18],[388,44,82,109,11]]:
   [[102,49,308,113,10]])barred(t,x,y,w,h,n)
 t.r(stone,0,0,512,11)
}

export function kartTrim(id,b,depth){
 const {header,shade,light}=displayTrim(b,depth)
 header(white,5,256,512,.134)
 if(id==='benikarts'){
   b(stone,71,61,.182,39,6,.366)
   b(stone,71,108,.182,39,6,.366)
   for(const x of [53,90])b(grey,x,85,.182,3,44,.366)
   light([264],24,slate)
   // Exposed conduits running down the wall of the ticket office.
   for(const x of [45,48])b(grey,x,67,.085,1.2,125,.065)
 }else if(id==='karts-motor'){
   for(const [x,w] of [[120,225],[322,155]])shade(blue,32,.63,x,w,'#0e3574',.29)
 }else if(id==='karts-puertas'){
   for(let j=0;j<4;j++)b(white,7+j*125,132,.12,7,242,.21)
 }else header(slate,222,256,512,.084)
}

export function kartBalcony(store,slab,length,level,floor){
 const id=store.panel||store.id
 if(!Object.hasOwn(kartPanels,id))return false
 const y=floor*level
 const put=(col,x,z,v,w,h,d)=>slab(col,(x/512-.5)*length,y+(1-v/256)*level,z,w,h,d)
 slab(white,0,y+level-.031,.09,length,.185,.161)
 if(id==='benikarts'){
   for(const [x,v,w,h,n] of cafeGlass){
     const span=length*w/512
     put(stone,x+w*.5,.135,v+h+5,span+.18,.075,.227)
     for(let j=1;j<n;j++)put(iron,x+w*j/n,.11,v+h/2,.017,h*level/256,.028)
     for(const t of [.34,.78])put(iron,x+w*.5,.119,v+t*h,span,.024,.029)
   }
 }else if(id==='karts-puertas'){
   put(iron,307,.297,176,7.46,.125,.577)
   put(orange,306,.128,187,6.98,.074,.122)
 }
 return true
}
