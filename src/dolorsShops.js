// The continuous run between the fruit shop and Nou Café. The closed
// shutters at 9B predate the office. Its wood, green and typography
// come from the business, the open glazing is an interpretation.
import {displayTools,displayTrim} from './shopDraw.js'
const paper='#fffdf4',stone='#ded3c1',slate='#343237',cream='#e9dcba',brass='#d5b269'
const umber='#5b4034',oak='#bd8d5a',moss='#508566',frost='#cbd8d6',ochre='#e4b35e'
const black='#191b1d',clay='#976247',iron='#575456',sea='#2b70ad',red='#b53049'

export const frontage={
 dinamic:office,'dinamic-side':office,
 'nou-cafe':cafe,'nou-side':cafe,
 'clinica-miriam-arbas':dentist,'arbas-side':dentist,
 'casa-moldova':produce
}
export function paintFront(id,tools){
 frontage[id](displayTools(tools),id.endsWith('-side'))
}
function office({r,wall,bright,write,pane,leaves,frame,table,beam,tile,oval,line},wing){
 wall(stone);tile(0,0,512,256,wing?114:69,34,'#54473755',false)
 r('#96725d',0,0,512,55);tile(0,0,512,55,wing?88:51,27,'#f3ded763',false)
 const inside=(x,w)=>{
   pane(x,64,w,189,black,1)
   r('#21524d',x+6,72,w-12,102)
   for(let i=0;i<2;i++){
     const a=x+w*(.23+.46*i)
     r(black,a-1,70,2,31);oval('#eec485',a,101,8,6)
     r('#ecd3a255',a-14,108,28,2)
     r(slate,a-14,147,29,25);r(iron,a-1,171,2,8)
     r('#cfdbd648',a-10,149,22,18)
   }
   table(x+15,179,w-32,49,oak)
   for(const u of [.31,.72]){
     const a=x+w*u
     for(const side of [-1,1])line(umber,a+side*7,203,a+side*12,232,3)
     oval(black,a,190,17,14);r(slate,a-16,199,32,8)
   }
   r('#f3f5dc22',x+w*.59,72,w*.18,168)
   frame(iron,x,64,w,189,3)
 }
 if(wing){
   inside(43,425)
   for(let i=0;i<7;i++)r(oak,56+i*11,71,6,171)
   r(black,255,67,5,184)
   leaves(416,226)
   r('#fbfaf1bc',49,122,413,28)
   write('D I N A M I C',260,136,260,19,black)
   beam(30,12,451,32,slate)
   write('E S P A I S    D E    T R E B A L L',254,28,412,16,paper)
   return
 }
 inside(18,189)
 pane(207,64,78,190,black)
 r('#d4e5e2a6',211,132,70,36)
 write('D I N A M I C',247,150,61,9,black)
 r(brass,218,156,3,33)
 for(let j=0;j<7;j++)r(j%2?oak:clay,286+6*j,64,5,185)
 leaves(313,220);leaves(301,232)
 beam(11,5,318,51,paper)
 write('C O W O R K I N G',171,22,286,18,black)
 write('D I N A M I C',168,43,229,21,black)
 r(moss,242,49,72,2)
 // The residential entrance shares the tile band, with a deeper brown reveal.
 r('#4d3830',353,58,140,196)
 r('#816950',356,63,12,179);r('#b39c7c',473,62,18,181)
 r(umber,371,79,98,149)
 for(let j=0;j<10;j++)r('#38291f78',373+j*10,82,1,145)
 r(brass,379,142,3,32)
 for(let j=0;j<5;j++)r(j%2?'#b9a58b':'#dfcfb4',354,230+j*5,137,5)
 bright('9 B',422,32,68,22,paper)
 r(iron,338,121,10,26);r(stone,340,126,6,5)
}
function cafe({c,r,wall,write,beam,pane,glass,line,frame,table,menu,oval,tile},wing){
 wall(ochre);r('#594c40',0,211,512,45);tile(0,211,512,45,wing?117:43,46,'#ded3be57')
 r('#f6d69d',0,208,512,3)
 const window=(x,w)=>{
   pane(x,87,w,91,umber)
   r('#4e382d',x+6,96,w-12,40)
   for(let j=0;j<5;j++)r(j%2?'#ab5837':'#6d8767',x+w*(.16+.141*j),115-j%3*3,4,19)
   table(x+7,146,w-16,27,oak);r('#c0cfc62a',x+5,91,w-10,82)
   frame('#c4b197',x+3,90,w-6,85,2)
   oval(paper,x+w*.4,141,7,5);oval(umber,x+w*.4,139,6,2)
 }
 if(wing){window(49,416);return}
 // A small bevelled café sign follows the slope of the raised metal letters.
 c.save();c.translate(269,77);c.rotate(-.166)
 write('Nou Café',1.8,3,215,48,'#84552e','Georgia','italic bold')
 write('Nou Café',0,0,215,48,'#474342','Georgia','italic bold')
 c.restore()
 window(397,89)
 r('#453124',21,49,128,203);r('#b37b3c',24,53,118,180)
 r('#694322',24,154,115,76);r('#edad59',24,55,15,168)
 glass(46,66,79,145)
 beam(82,66,4,146,iron);line(stone,68,106,65,161,3)
 menu(115,82,35,111,'NC')
 line(slate,25,156,44,138,4)
 for(let i=0;i<3;i++){
   r(i===1?'#8f7658':'#c6af8a',22,211+i*14,94+i*9,13)
   r(cream,22,211+i*14,94+i*9,3)
 }
 for(const x of [65,245,446]){r(black,x-6,18,13,6);r(paper,x-4,20,9,3)}
}
function dentist({r,wall,bright,write,beam,pane,glass,blind,tile,c},wing){
 wall(cream)
 if(wing){
   pane(11,39,164,215,slate)
   r(stone,41,38,26,208);r('#201d1c',21,241,150,12)
   blind(210,69,279,182,'#4e4b49')
   write('9',191,46,22,17,iron)
   return
 }
 r('#a79a87',0,157,512,99);tile(0,157,512,99,49,22,'#6045332f',false)
 pane(59,63,274,185,'#d9cab0')
 for(let j=0;j<3;j++){
   r(oak,67,138+j*34,259,3)
   for(let k=0;k<8;k++)r([paper,'#a4ccc4','#758486'][k%3],71+k*32,118+j*34,23,20)
 }
 for(let j=0;j<7;j++)r('#eaeada55',80+j*36,68,5,173)
 r('#f0efdc28',68,75,259,165)
 r('#262426',333,78,108,170);glass(341,85,83,147)
 r('#bac9bf',341,182,85,22);r(iron,421,131,5,75)
 r(slate,49,243,400,11)
 beam(11,9,489,48,'#211f20')
 bright('Clínica Dental',257,25,359,32,paper,'Georgia','normal')
 write('MIRIAM ARBAS CENTELLES',258,47,286,13,brass,'Georgia')
 for(const x of [45,467]){
   c.strokeStyle=paper;c.lineWidth=2.8;c.beginPath();c.moveTo(x,19)
   c.bezierCurveTo(x-31,-2,x-21,49,x-11,49);c.bezierCurveTo(x-7,49,x-7,31,x,31)
   c.bezierCurveTo(x+7,31,x+5,49,x+11,49);c.bezierCurveTo(x+21,49,x+31,-2,x,19);c.stroke()
 }
}
function produce({r,wall,write,beam,pane,oval,blind,stock}){
 wall(red);r('#544c44',0,195,512,61)
 blind(9,65,82,186,'#a7a69f')
 pane(152,64,298,187,'#242123')
 stock(162,86,159,117,['#c85026','#cfae58',moss,paper,clay])
 for(let i=0;i<3;i++){
   r(umber,245,150+i*34,187,13)
   for(let j=0;j<11;j++)oval([moss,brass,'#e88d24'][i],256+j*16,144+i*34,8,7)
 }
 beam(101,12,393,47,sea);r(paper,104,15,387,40)
 write('ALIMENTACIÓN',251,36,279,35,sea)
 write('CASA',438,27,73,14,sea);write('MOLDOVA',438,43,86,14,sea)
 beam(103,84,53,91,sea)
 for(let i=0;i<7;i++)r(paper,109,91+i*11,39,2)
}

// Give the upstairs rooms the same divisions as the bays in the atlas.
export function dolorsBalcony(store,slab,length,bays,level,floor){
 const y=floor*level,span=length/bays
 if(store.id==='nou-cafe'){
   // Smooth white front with a deep first slab, black window frames and
   // the small breeze-block screen at the corner of Les Oliveres.
   slab('#dfd9cf',0,y+.046,.297,length,.174,.624)
   slab('#a9a49a',0,y-.045,.595,length,.048,.077)
   for(let j=0;j<bays;j++){
     const x=length*((j+.5)/bays-.5)
     slab('#908674',x,y+level*.36,.11,span*.547,.084,.198)
   }
   if(store.panel)for(let i=0;i<5;i++){
     const x=length*(i*.036-.457)
     slab('#f5edda',x,y+level*.5,.204,.062,level,.165)
     for(let j=0;j<10;j++)slab('#e4dfcb',x+.046,y+(j+.53)*level*.1,.213,.186,.062,.157)
   }
 }else if(store.id==='dinamic'){
   for(let j=0;j<bays;j++){
     const x=length*((j+.5)/bays-.5),w=span*.754
     slab('#928787',x,y+.012,.391,w+.18,.135,.842)
     slab('#5f6161',x,y+.085,.79,w+.129,.058,.091)
     slab(frost,x,y+.603,.782,w-.11,.776,.042)
     for(const side of [-1,1]){
       slab('#ede8d9',x+side*w*.5,y+.583,.794,.043,1.046,.042)
       slab('#c5d3d4',x+side*w*.5,y+.576,.41,.035,.823,.764)
       slab('#a79985',x+side*w*.5,y+1.106,.402,.052,.054,.805)
     }
     slab('#afaa9b',x,y+1.096,.796,w+.068,.064,.057)
   }
 }else if(store.id==='clinica-miriam-arbas'){
   const width=store.panel?length:length*.386,x=(length-width)*.5
   slab('#f1ece2',x,y+.081,.418,width,.118,.838)
   slab('#484e59',x,y+.56,.75,width,.854,.161)
   for(const a of [-.47,0,.47])slab(iron,x+a*width,y+1.063,.78,.035,.181,.036)
   slab('#999b99',x,y+1.168,.78,width,.059,.059)
 }else return false
 return true
}

export function trimFront(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 if(id==='dinamic'){
   header('#856953',55);header(paper,6,170,316,.133)
   posts(black,[20,206,285],64);posts(stone,[350,495],55)
   for(let j=0;j<7;j++)b(j%2?oak:clay,288+6*j,155,.084,4,185,.106)
   light([67,263],2);knob(218)
   header(cream,242,422,143,.287)
 }else if(id==='dinamic-side'){
   posts(black,[42,256,469],64);header('#856953',55)
   for(let j=0;j<7;j++)b(oak,58+j*11,156,.083,6,175,.115)
 }else if(id==='nou-cafe'||id==='nou-side'){
   const side=id==='nou-side'
   header('#4a403a',210,256,510,.099)
   for(const y of [86,178])header(umber,y,side?257:441,side?420:93,.124)
   posts(umber,side?[49,464]:[397,485],87,179)
   if(!side){
     light([65,245,446],17);header(ochre,48,84,133,.18)
     posts('#c0823f',[21,148],48)
     for(let i=0;i<3;i++)header(cream,212+14*i,78,108+i*6,.127+i*.091)
     knob(66)
   }
 }else if(id==='arbas-side'){
   posts(iron,[212,487],71);header(cream,69,352,278)
 }else if(id==='clinica-miriam-arbas'){
   posts(stone,[59,333,443],62);header(black,57);header(slate,247,247,393,.196)
   light([123,382],4);knob(420)
 }else{
   header(sea,59,296,399,.134)
   posts('#4e4040',[150,450],63)
   b(stone,461,64,.212,47,19,.315)
   for(let k=0;k<5;k++)b(iron,458,58+k*3,.375,31,1,.018)
 }
}
