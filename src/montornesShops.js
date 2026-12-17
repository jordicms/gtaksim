import {displayTrim} from './shopDraw.js'

const white='#fbfaf3',chalk='#eeeae1',shadow='#d7d1c5',oak='#7a4432',wood='#a45137',
 iron='#383939',slate='#505759',sand='#d5bc9b'

export const montornesPanels={
 'club-montornes':club,'club-galeria':gallery,'club-patio':garden,'club-piedra':basement,
 'club-fronton':windowBay,'club-superior':upper,
 'masia-rodriguez':portal,'ebre-garaje':shutter,'ebre-puerta':gardenDoor,
 'ebre-estancia':room,'ebre-planta':upper
}

// The lettering is on the wall over the mailboxes, next to the open
// double door. One silhouette persists under the close-up relief.
function club({c,r,wall,write,frame,pane,line,lamp}){
 wall(white)
 r(shadow,0,234,512,22)
 r(iron,301,7,187,78)
 pane(307,11,175,69,iron)
 c.fillStyle=white
 c.beginPath();c.moveTo(290,0);c.lineTo(501,0);c.lineTo(290,51);c.closePath();c.fill()
 line(chalk,296,49,492,3,7)
 write('Club',191,70,78,23,'#827871','Georgia','italic')
 write('Montornés',222,93,135,28,'#786d64','Georgia','italic')
 r('#54483a',26,126,259,106)
 const colors=['#b8b2a1','#c4beb0','#90928b','#cac6bb','#a29e8f']
 for(let j=0;j<6;j++)for(let i=0;i<10;i++){
   const x=29+i*25.39,y=130+j*16.5
   r(colors[(i*3+j+(i+j)%3)%5],x,y,24.3,15)
   r(iron,x+3,y+3,18,1.71)
   r('#f3eee1',x+2,y+8,11,3.8)
   r('#54514a',x+18,y+9,2,2)
 }
 frame('#635c51',24,126,263,106,4)
 r('#483025',292,95,205,161)
 r('#382b26',335,105,155,146)
 r('#75513a',335,203,132,52)
 for(let i=0;i<4;i++)r('#c2a887',332,205+i*16,136,6)
 pane(424,112,58,86,oak,2)
 r(wood,296,100,64,156)
 for(let j=0;j<4;j++)frame(oak,302,105+j*36,52,32,3)
 r('#dfa962',347,165,5,21)
 lamp(500,76)
}

function basement({r,wall,frame,pane}){
 wall('#b69b76')
 for(let j=0;j<13;j++)for(let i=0;i<16;i++){
   const x=-35+(j%2?19:0)+i*36,y=j*20
   r(['#ccb088','#bba37d','#c7aa82','#d5ba95'][(i*29+j*41+i*j)%4],x,y,34.4,18.7)
   r('#9f8262',x,y+18,34,1.5)
 }
 for(const x of [71,206,364]){
   frame(white,x,53,66,98,5)
   pane(x+1,54,64,96,iron)
   r(white,x-3,148,72,5)
 }
}

function windowBay({r,wall,pane,frame}){
 wall(white)
 pane(285,41,131,156,oak,2)
 for(let i=0;i<4;i++){
   const x=291+i*30
   r('#fff9ecbb',x,48,28,141)
   for(let j=0;j<4;j++)r('#fffff858',x+j*7,48,3,141)
 }
 frame('#9f8568',282,38,137,162,4)
 r('#d4c7ad',277,198,148,6)
 for(const x of [172,383]){
   r(shadow,x,9,16,12)
   for(let i=0;i<3;i++)r('#9d9587',x+2+i*4.77,11,2,8)
 }
}

function gallery({r,wall,pane,doors}){
 wall(chalk)
 for(const x of [14,181,345]){
   if(x===181)doors(x,38,153,218,oak)
   else pane(x,38,152,189,oak,3)
 }
 r(iron,0,11,512,16)
 r(shadow,0,241,172,15);r(shadow,339,241,172,15)
}

function garden(t){
 const {r,pane}=t
 basement(t)
 r(white,0,0,512,19)
 r(white,11,27,118,229)
 pane(19,31,102,225,iron,2)
 r(white,149,35,111,138)
 pane(155,41,99,126,iron,2)
}

function upper({r,wall,pane,beam},id){
 const ebre=id==='ebre-planta'
 wall(ebre?chalk:white)
 for(const x of [43,177,315,397]){
   const w=x===43||x===177?107:74
   pane(x,40,w,134,ebre?slate:iron,2)
   beam(x-4,173,w+8,7,'#e1d8c8')
   if(ebre){
     const n=x===177?9:4
     for(let j=0;j<n;j++)r('#969188',x+3,44+10*j,w-6,9)
   }
 }
}

// The directory describes home deliveries. The street has a residential
// entrance with a number, not a second shop window or an invented logo.
function portal({wall,pane,r,write,frame}){
 wall(white)
 r(shadow,9,235,499,21)
 r('#3a3b3a',97,34,311,222)
 r(slate,109,38,209,211)
 for(let i=0;i<14;i++)r(iron,110,43+i*15,207,1.3)
 pane(324,38,74,210,iron)
 frame('#e2dacf',90,31,324,231,7)
 r('#c2bcac',263,117,6,69)
 write('5',54,104,42,38,iron)
 r('#797773',437,108,36,19)
 r(iron,441,111,28,2)
 r('#f2eede',439,118,14,4)
}

function shutter({wall,r}){
 wall(white)
 r(iron,18,43,476,213)
 for(let j=0;j<18;j++){
   const y=49+j*11.5
   r('#a3a5a0',25,y,462,10.43)
   r('#bbbdb6',25,y,462,2.1)
 }
}

function gardenDoor({wall,doors,r}){
 wall(chalk)
 doors(115,37,278,219,iron)
 r('#cdbb9f',5,227,110,29)
 r('#cdbb9f',393,227,110,29)
}
function room({wall,pane,r}){
 wall(white)
 for(const x of [35,294]){
   pane(x,61,181,119,slate,2)
   r(shadow,x-4,179,189,8)
   for(let i=0;i<6;i++)r('#c4bcb0',x+4,65+i*8,173,7)
 }
}

export function montornesTrim(id,b,depth){
 const {posts,header,shade,knob}=displayTrim(b,depth)
 if(id==='club-montornes'){
   posts(oak,[297,492],95,256,7)
   header(oak,96,394,206,.146)
   b(iron,156,119,.165,273,5,.268)
   for(let j=0;j<7;j++)b(iron,155,128+j*16.6,.083,256,1.29,.072)
   b(wood,317,178,.287,64,151,.079,0,0,.78)
   knob(343,167,sand)
 }else if(id==='masia-rodriguez'){
   posts(iron,[102,404],39,256,7)
   knob(263,152,white)
   shade(chalk,30,.574,253,353,white,.071)
 }else if(id==='ebre-garaje'){
   posts(white,[14,498],33,256,12)
   header(chalk,40,256,494,.222)
 }else if(id==='club-galeria'){
   posts(oak,[12,171,339,500],33,256,7)
   header(iron,19)
 }else if(id==='ebre-puerta'){
   header(white,31,254,342)
   knob(235)
 }else{
   header(id==='club-piedra'?sand:white,9)
 }
}
