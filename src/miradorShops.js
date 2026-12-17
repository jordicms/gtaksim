import {displayTrim} from './shopDraw.js'

const ivory='#fff9e9',cream='#eee6d0',blush='#e7c2ae',clay='#a85439',
 chestnut='#87513a',iron='#433f39',ink='#302825',blue='#294976',stone='#b69976'

export const miradorPanels={
 'desierto-de-las-palmas':entry,'palmes-comedor':salon,'palmes-lado':salon,
 'palmes-piedra':windowBay,'palmes-planta':windowBay,
 bruno:porch,'bruno-ventanal':porch,'bruno-comedor':salon,'bruno-lateral':windowBay,
 'bruno-letras':upper,'bruno-planta':upper,
 'el-refugio':refugi,'refugi-ventana':bars,'refugi-lateral':bars,'refugi-almacen':bars,'refugi-canto':rock
}

function shape(c,col,points){
 c.fillStyle=col
 c.beginPath()
 for(const [i,[x,y]] of points.entries())i?c.lineTo(x,y):c.moveTo(x,y)
 c.closePath()
 c.fill()
}

// The lintel of the original entrance is visible under a half-round
// ivory fabric awning. Draw the lettering on its hanging valance.
function entry({wall,r,pane,frame,write,beam,line,lamp}){
 wall('#dfb98e')
 r('#ab865e',34,79,448,177)
 r('#4c3930',47,85,419,171)
 pane(120,79,313,173,cream,3)
 for(let j=0;j<3;j++){
   const x=126+j*103
   r('#433a34af',x,92,95,21)
   r(cream,x,220,95,6)
   r('#f2e7d4b8',x+3,218,87,1)
 }
 for(const x of [295,338])beam(x,151,4,34,ivory)
 r('#675240',53,94,58,150)
 lamp(81,126)
 r('#74523b',18,12,477,15)
 r(cream,23,25,467,64)
 r('#d4cbb9',23,30,467,2)
 frame('#e2d7bd',23,25,467,64,3)
 for(let i=0;i<2;i++){
   const x=98+i*17
   line(iron,x,41,x,72,3.8)
   line(iron,x-5,41,x-5,51,2.1)
   line(iron,x+5,41,x+5,51,2.1)
 }
 write('Restaurante',245,44,198,23,iron,'Georgia')
 write('Desierto de las Palmas',291,69,301,25,iron,'Georgia','bold')
}

function salon({r,wall,pane,frame,line},id){
 const side=id==='palmes-lado',b=id==='bruno-comedor',n=side?2:b?5:3
 wall(b?blush:'#dfb98e')
 const span=483/n
 for(let j=0;j<n;j++){
   const x=16+j*span,w=span-6
   pane(x,42,w,164,ivory,2)
   r(cream,x,151,w,7)
   r('#ebe3d0',x+4,46,w-8,20)
   if(b){
     for(const k of [1,-1]){
       const u=x+w*.5+k*(w*.5-6)
       r('#f3ece0ce',u-(k>0?8:0),49,8,152)
     }
   }
   for(let i=0;i<2;i++){
     const u=x+(i+.5)*w/2
     r('#dddad589',u-w*.109,165,w*.22,29)
     r('#4e6f825d',u-w*.087,153,w*.171,31)
   }
   frame('#e8dbc4',x,42,w,164,3)
   line('#f4ead77a',x+7,85,x+w*.4,66,2.2)
 }
 r(iron,10,26,492,9)
 r(cream,9,20,494,8)
 r('#a47f61',0,230,512,26)
 if(!b)for(let k=0;k<11;k++)r('#c6ad90',k*47+7,232,44,21)
}

function windowBay({r,wall,pane,frame},id){
 const b=id==='bruno-lateral',n=id==='palmes-planta'?3:b?4:2
 wall(b?blush:'#dfb98e')
 for(let j=0;j<n;j++){
   const w=301/n,x=(j+.5)*512/n-w*.5
   pane(x,56,w,122,ivory,2)
   frame(b?chestnut:stone,x-4,52,w+8,130,5)
   r(cream,x-8,177,w+16,7)
   for(let i=1;i<7;i++)r('#423c35ba',x+w*i/7,60,2,114)
 }
 r(cream,0,9,512,7)
 r('#976344',0,223,512,33)
}

// The two wings of the lower porch flank a recessed glass entrance.
// Thin diagonals inside the glass continue into the arched metal grille.
function porch({r,wall,pane,frame,write,line},id){
 const end=id==='bruno-ventanal'
 wall(blush)
 const n=end?1:3
 for(let j=0;j<n;j++){
   const door=!end&&j===1
   const x=j*512/n+16,w=512/n-32,h=door?202:155
   pane(x,52,w,h,ivory,door?2:3)
   frame('#ae795a',x-6,45,w+12,h+12,5)
   r(cream,x,84,w,4)
   for(let i=0;i<4;i++){
     const u=x+w*(i+.5)/4
     line('#eee6d3',u-9,171,u+9,103,1.8)
     line('#eee6d3',u+9,171,u-9,103,1.8)
   }
   if(door){
     for(const k of [-1,1])r(iron,x+w*.5+7*k,157,2.7,21)
     r(cream,x+27,96,w-54,18)
     write('BRUNO',x+w/2,105,w-61,15,iron,'Georgia')
   }else r(cream,x-8,211,w+16,7)
 }
 for(let j=0;j<=n;j++){
   const x=j*512/n
   for(let k=0;k<18;k++)r(k%3?'#b9815b':'#c89072',x-8,30+k*12,16,11)
 }
 r(chestnut,0,12,512,9)
 r('#82523f',0,219,16,37)
}

function upper({r,wall,pane,write,frame},id){
 const front=id==='bruno-letras'
 wall(blush)
 const n=front?3:4
 for(let j=0;j<n;j++){
   const x=(j+.5)*512/n-42
   pane(x,85,84,123,cream,2)
   frame('#a2664e',x-6,78,96,137,6)
   r(cream,x,118,84,6)
   for(let k=0;k<8;k++)r(iron,x+4+k*10.8,170,2.1,42)
   r(ink,x-3,168,90,4)
   r(clay,x-6,213,96,6)
 }
 if(front){
   write('RESTAURANT',257,40,287,38,'#95634f')
   write('RESTAURANT',256,38,287,38,iron)
 }
 r(chestnut,0,0,512,9)
}

function rock({c,wall,line},id){
 wall('#dbc9aa')
 const palette=['#c2a789','#bda283','#b29673','#a58b6a','#d2ba92']
 const w=id==='refugi-canto'?119:44
 for(let j=0;j<10;j++)for(let i=-1;i<512/w;i++){
   const x=w*(i+(j%2)*.5),y=j*27-5,u=Math.sin(j*51+i*67)*4
   const col=palette[(i+13+3*j)%5]
   shape(c,col,[[x+2,y+5],[x+w*.55,y+1],[x+w-3,y+3-u*.4],[x+w-2,y+19+u],[x+w*.82,y+25],[x+3,y+22+u]])
   line('#efddbc73',x+4,y+6,x+w*.53,y+2,1.37)
 }
}
function bars(t,id){
 const {r,pane,frame}=t
 rock(t)
 const n=id==='refugi-lateral'?2:1,span=512/n
 for(let i=0;i<n;i++){
   const x=span*(i+.18),w=span*.64
   if(id==='refugi-almacen'){
     r(chestnut,x,59,w,197)
     for(let j=0;j<11;j++)r('#89533d',x+5+j*w/11,65,w/11-4,184)
     frame(ink,x,59,w,197,6)
   }else{
     pane(x,67,w,97,ivory,2)
     r(ink,x-4,59,w+8,9)
     r(cream,x-6,166,w+12,6)
     for(let j=0;j<12;j++)r(iron,x+(j+.5)*w/12-2,66,4,99)
     r(ink,x,142,w,3)
   }
 }
}

function refugi(t){
 const {c,r,frame,write,pane,menu}=t
 rock(t)
 shape(c,chestnut,[[22,43],[256,6],[490,43],[490,89],[22,89]])
 shape(c,ivory,[[31,45],[256,11],[481,45],[481,84],[31,84]])
 for(let j=0;j<9;j++)r('#d9cdb9',46+j*53,43,1,39)
 write('REFUGIO',256,41,289,31,blue,'Georgia')
 write('PARRILLA',256,70,308,26,blue,'Georgia')
 r(chestnut,26,88,463,11)
 r('#3a2322',78,94,235,162)
 pane(102,105,159,151,chestnut,2)
 r('#231d25b8',106,109,151,144)
 pane(336,107,99,87,chestnut,2)
 frame(ink,332,105,107,92,4)
 for(let j=0;j<6;j++)r(iron,342+j*16,109,3.1,82)
 menu(268,129,54,61,'MENÚ')
 r('#af3826',48,109,38,44)
 write('BAR',67,130,30,13,cream)
}

export function miradorTrim(id,b,depth){
 const {posts,header,light,shade}=displayTrim(b,depth)
 if(id==='desierto-de-las-palmas'){
   shade(cream,16,.91,256,478,cream,.128)
   posts('#af8362',[30,482],69,256,14)
   for(let i=0;i<12;i++)b(clay,33+i*40,6,.168,37,8,.265)
 }else if(id==='el-refugio'){
   header(chestnut,90,256,470,.275)
   for(const k of [-1,1])b(chestnut,256+117*k,24,.114,239,5.46,.112,k*.156)
   posts(stone,[15,497],39,256,18)
   light([87,427],95)
 }else if(id.startsWith('bruno')){
   header(chestnut,18,256,512,.207)
   if(id==='bruno'){
     posts(blush,[15,170,342,497],23,256,13)
     light([168,344],48)
   }else header(cream,210)
 }else if(id.startsWith('refugi')){
   header(clay,18)
   if(id==='refugi-ventana'||id==='refugi-lateral')header(cream,167,256,348)
 }else{
   header(cream,22)
   header(cream,207)
 }
}

export function miradorBalcony(store,slab,length,level,floor){
 if(!floor||!['bruno','desierto-de-las-palmas'].includes(store.id))return false
 const y=floor*level,n=store.id==='bruno'?4:3
 for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*length,w=length/n*.593
   slab(cream,x,y+level*.18,.078,w,.095,.193)
   slab(iron,x,y+level*.32,.146,w,.046,.048)
   for(let j=-4;j<=4;j++)slab(iron,x+w*j/8.15,y+level*.246,.146,.022,level*.14,.028)
 }
 return true
}
