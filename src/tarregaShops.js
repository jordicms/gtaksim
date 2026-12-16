import {displayTrim,railing} from './shopDraw.js'

const white='#fffdf7',ivory='#f2e7d6',stone='#b5ac99',aluminium='#b7bec1',
 clay='#a05233',timber='#79432d',iron='#343130',black='#1f1f22',brass='#ceaa6f',
 pink='#df6896',rose='#bb4379',sage='#588242',lime='#97b44e',blue='#429cb6'
const pair=[-1,1]
export const tarregaPanels={
 'acm-nails':nails,'fruteria-tarrega':fruit,'tarrega-portal':porch,
 'karlos-torres':ink,'el-rincon-creativo':crafts,'tattoo-entry':studio,
 'tarrega-eighteen':house,'tarrega-twenty':gate,'tarrega-white':plinth
}

function lotus({oval,line},x,y){
 for(let k of pair){
   oval(white,x+k*9,y,7,5)
   oval(rose,x+k*10,y-2,5,4)
   line(white,x+k*19,y+6,x+k*5,y+7,2)
 }
 oval(white,x,y-4,5,9);oval(rose,x,y-4,3,7)
}
function nails(t){
 const {wall,pane,r,write,frame,oval,shade,bright}=t
 wall(white);pane(21,77,265,170,white);pane(294,77,196,175,white,2)
 r(shade('#f7d9deab','#d6c6c1cc',130,237),27,136,253,105)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const x=48+i*74,y=95+j*40
   const c=['#efc5b8','#d7aea0','#efe3da'][(i+j)%3]
   r(['#2d292e','#b68d89','#a69b94'][(i+j*2)%3],x,y,69,37)
   for(let f=0;f<4;f++){
     const a=x+12+15*f,b=y+12+(f%3)*3
     oval(c,a,b+7,6,12)
     oval([pink,ivory,'#a11c31',rose,'#784a73'][(i+j+f)%5],a,b,5,6)
     oval(white,a-1,b-2,1.3,1.3)
   }
   frame(ivory,x,y,69,37,2)
 }
 r('#fffbe159',298,143,189,25)
 write('ACM',388,156,78,17,white,'Georgia')
 r(white,310,118,37,23)
 for(let j=0;j<4;j++)r(rose,315,122+j*4,22,1.5)
 r(pink,0,0,512,70)
 oval(white,36,35,30);oval(rose,36,35,28);lotus(t,36,38)
 bright('ACM',157,35,149,48,white,'Georgia','italic')
 write('Nails & Beauty',360,26,231,28,white,'Georgia','italic')
 write('B E N I C À S S I M',365,52,216,12,white,'Arial','normal')
 r(rose,0,69,512,3)
}

// The striped canvas and the open display are the 2018 view of 2C.
function fruit(t){
 const {wall,r,beam,write,pane,oval,line,shade}=t
 wall(ivory);pane(13,42,486,210,iron,3)
 r(shade('#2c2621','#564a39',98,244),167,75,179,174)
 for(let i=0;i<3;i++){
   const y=108+18*i
   r(timber,181,y,149,3)
   for(let j=0;j<10;j++)r([lime,'#b24835',brass][(j+i)%3],183+j*15,y-11,12,10)
 }
 for(let x of [18,354])for(let j=0;j<3;j++){
   const v=124+39*j
   for(let i=0;i<2;i++){
     const a=x+72*i,b=[sage,'#ec9036','#bf342b','#e2c34b',lime,'#db6e41'][(j*2+i+(x>20?2:0))%6]
     r(timber,a,v,69,31)
     for(let k=0;k<8;k++){
       const u=a+11+(k%4)*15,h=v+6+13*Math.floor(k/4)
       oval(b,u,h,8,7);oval('#fff8c551',u-2,h-2,4,2)
       if(k%2===0)line(sage,u,h-4,u+3,h-10,2.1)
     }
     r(black,a+10,v,29,9);r(white,a+15,v+4,15,2)
     r('#b98250',a,v+26,70,6)
   }
   beam(x,v+32,144,6,'#765031')
 }
 for(let j=0;j<20;j++){
   const x=6+j*25,c=j%2?white:sage
   r(c,x,18,25,42);oval(c,x+12.5,59,12.5,6)
 }
 r(ivory,160,40,192,22)
 write('FRUTERÍA',256,51,169,17,sage)
}
function porch({wall,pane,r,doors,frame,write}){
 wall('#dfc7ab');pane(50,27,410,228,aluminium)
 r('#242321',63,32,386,221);doors(133,58,252,185,ivory)
 frame(white,53,24,408,230,9);r(iron,68,124,51,48)
 for(let j=0;j<4;j++)r(aluminium,74,130+10*j,38,5)
 write('2',255,44,55,18,white)
 r(stone,62,241,383,10)
}
function plinth({wall,r,tile}){
 wall('#f6f2e9');r('#d6c4a4',0,188,512,68)
 tile(0,188,512,68,53,17,'#947c613f')
 r(stone,0,248,512,8);r('#e6dccb',0,184,512,4)
}
function mark({oval,r,line},x,y,s,color,bg){
 for(let k of pair){
   line(color,x-k*24*s,y-15*s,x+k*28*s,y+19*s,2.2*s)
   oval(color,x-k*24*s,y-15*s,4*s,3*s)
 }
 oval(color,x,y-4*s,16*s,13*s);r(color,x-8*s,y+4*s,16*s,9*s)
 for(let k of pair)oval(bg,x+k*6*s,y-4*s,4*s,4*s)
 for(let j=-1;j<2;j++)r(bg,x+4*j*s,y+7*s,1.2*s,6*s)
}
function ink(t){
 const {pane,blind,write,r}=t
 plinth(t)
 pane(42,48,421,146,aluminium,2)
 r('#c2c7bdcb',48,83,410,106)
 blind(43,48,418,34,'#e1ded1',6)
 write('Tattoo',254,119,283,49,black,'Georgia','italic')
 mark(t,253,163,1.23,black,'#cacfc8')
 r(ivory,33,194,438,6);r(stone,32,200,440,3)
}
function crafts(t){
 const {pane,r,frame,write,line}=t
 plinth(t)
 pane(26,52,405,141,ivory,2)
 for(let i=0;i<2;i++){
   const x=49+206*i
   frame('#ead8ba',x,70,146,104,4)
   r(i?ivory:blue,x+5,75,136,94)
   const ink=i?rose:white
   write(i?'CREATIVO':'RINCÓN',x+74,93,119,18,ink,'Georgia')
   for(let j=0;j<7;j++){
     const a=x+16+j*17
     line([pink,brass,sage,rose][j%4],a,156,a+10,109+j%3*8,9)
   }
 }
 r(stone,17,192,420,9);t.lamp(454,81)
}
function studio(t){
 const {r,pane,write,oval,line}=t
 plinth(t)
 pane(64,58,388,192,white,2)
 r('#1f1d20',82,64,179,182)
 for(let y of [83,139,200])r('#7a6252',91,y,146,3)
 r('#d4ded2b0',274,105,159,87)
 r(white,274,145,159,7);r(white,20,7,236,48);r(black,256,7,236,48)
 for(let i=0;i<6;i++)oval([rose,'#e27b36',brass,sage,blue,white][i],65,34,41-i*6,20-i*3)
 r(white,23,34,84,21);line(rose,37,35,96,35,2)
 write('El Rincón',177,24,134,17,iron,'Georgia')
 write('Creativo',167,40,147,16,rose,'Georgia','italic')
 mark(t,298,31,.99,white,black)
 write('Tattoo',407,29,145,27,white,'Georgia','italic')
 r(stone,27,246,459,10)
}
function gate(t){
 plinth(t)
 t.pane(54,48,404,206,iron,2)
 for(let j=0;j<13;j++)t.r(j%4===0?brass:black,69+31*j,53,6,195)
 for(let v of [75,144,206,238])t.r(brass,61,v,388,3)
 t.frame(iron,50,45,414,209,8)
 t.write('20',254,32,86,19,black,'Georgia')
}
function house(t){
 const {wall,r,tile,pane,frame,write}=t
 wall('#ebcf99');r('#d9bf92',0,202,512,54)
 for(const [x,w,h] of [[43,131,196],[262,194,112]]){
   r(clay,x,46,w+29,h+19);tile(x,46,w+29,h+19,21,9,'#e5bd94a1')
   pane(x+14,58,w,h,timber,2)
   for(let j=0;j<w;j+=13)r(iron,x+14+j,62,3,h-5)
   frame(black,x+14,58,w,h,4)
 }
 r(timber,58,169,129,85);frame('#c3905e',64,179,117,65)
 write('18',122,35,32,19,iron,'Georgia')
}

export function tarregaTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 switch(id){
 case 'acm-nails':
   header(white,71,256,512,.163);posts(white,[20,286,391,489],77,249,6)
   light([109,411],4,white);knob(376)
   b(white,485,38,.416,7,4,.793)
   break
 case 'fruteria-tarrega':
   posts(iron,[13,165,347,499],63,251,5)
   for(let x of [90,426]){
     for(let j=0;j<3;j++)b(timber,x,159+j*39,.189,144,6,.366)
     for(let k of pair)b(timber,x+k*67,203,.291,5,99,.054)
     b(iron,x,36,.406,3,3,.764,0,.315)
   }
   break
 case 'tarrega-portal':
   header(white,26,256,424,.292);posts(white,[53,460],26,254,12)
   b(stone,256,250,.178,407,10,.352);break
 case 'karlos-torres':
   header(stone,198,252,447,.171);header(ivory,46,252,432)
   posts(aluminium,[44,462],47,193)
   break
 case 'el-rincon-creativo':
   header(stone,196,225,422,.184);posts(ivory,[30,229,430],52,193)
   b(iron,454,72,.19,7,3,.322);break
 case 'tattoo-entry':
   header(white,7,256,479,.166);posts(white,[64,262,451],57,249,9)
   b(stone,255,252,.18,462,7,.35,0,.101);knob(298);break
 case 'tarrega-white':
   header(stone,187);posts(ivory,[473],0,184,39);break
 case 'tarrega-twenty':
   header(iron,48,256,419)
   for(let j=0;j<13;j++)b(j%4===0?brass:black,71+j*31,149,.119,7,202,.031)
   knob(225,163,brass);break
 case 'tarrega-eighteen':
   header(clay,47,122,162);header(clay,47,374,223)
   posts(clay,[45,201],46,253,11);knob(76,166,brass)
   for(let x=282;x<469;x+=13)b(black,x,114,.111,3,113,.031)
   break
 }
}

export function tarregaBalcony({id,panel},slab,length,level,floor){
 if(id==='karlos-torres'||id==='el-rincon-creativo'){
   const y=floor*level
   slab('#e6bb8e',0,y+.021,.124,length,.174,.241)
   if(panel!=='tattoo-entry')slab(timber,0,y+.127,.117,length,.048,.253)
 }else if(id==='acm-nails'||id==='fruteria-tarrega'){
   railing(slab,length,floor*level,.826,iron,ivory,.259)
 }else return false
 return true
}
