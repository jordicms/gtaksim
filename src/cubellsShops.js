import {displayTrim,grille,railing} from './shopDraw.js'

const white='#fbfaf3',cream='#f2e7d5',sand='#e2c6a2',clay='#ae6543',steel='#bfc3c0',
 zinc='#788184',iron='#353638',black='#232022',oak='#935b37',wood='#633920',blue='#165384',
 red='#992734',wine='#762330',gold='#e2b660',green='#387347',pale='#cae3c2'
const pair=[-1,1]
export const cubellsPanels={
 'els-llauradors':meson,'llauradors-gallery':gallery,'llauradors-side':side,
 'llauradors-bars':windows,'cubells-doors':doors,
 tarrega:materials,'cubells-garage':garage,'inter-disseny':interiors,
 'hs-fincas':office,'cubells-twenty':ochre,origen:massage
}

function tiledBase({r,wall,diamond}){
 wall('#9e393a')
 r('#d4baa0',0,157,512,99)
 diamond(0,157,512,99,'#8e674a8c',32)
 r(oak,0,156,512,5);r(cream,0,159,512,2);r('#866953',0,243,512,13)
}
function bars({pane,r,frame},x,y,w,h,n){
 r(cream,x-2,y-2,w+4,h+5)
 pane(x,y,w,h,wood,2)
 frame(black,x+1,y+1,w-2,h-2,3)
 for(let i=1;i<n;i++)r('#211e1b',x+w*i/n-1,y,2.4,h)
 for(let v of [.09,.78,.92])r(black,x,y+v*h,w,3)
 r(sand,x-3,y+h,w+6,5)
}
function plaque({sign},n,x,y){
 sign(n,x,y,17,17,cream,blue,'Georgia')
}
function meson(t){
 const {r,pane,write,lamp,menu,frame,oval}=t
 tiledBase(t)
 for(let x of [38,208]){
   bars(t,x,54,121,133,12)
   for(let j=0;j<6;j++)r('#8f201e',x+2+j*20,63,18,22)
 }
 pane(390,52,101,193,wood,2)
 for(let x of [393,443]){
   r(oak,x,188,46,53);frame(wood,x+5,194,35,41)
   for(let j=0;j<3;j++)r(oak,x,97+j*31,45,3)
   r(oak,x+22,57,3,132)
 }
 for(let x of [434,446])oval(gold,x,168,2,4)
 r('#b49a7d',386,241,108,15);r(cream,387,241,106,3);r(cream,387,248,106,3)
 lamp(182,97);lamp(364,77);menu(344,108,34,81,'Carta');plaque(t,'35',324,85)
 for(let [x,w,s] of [[24,152,'Mesón'],[195,147,'Restaurante'],[380,123,'Els Llauradors']]){
   r(red,x,19,w,45);r(wine,x,19,w,3);r('#e75b56',x,39,w,2)
   write(s,x+w/2,52,w*.91,18,white,'Georgia','italic')
   r(cream,x,62,w,1.3)
 }
}
function gallery(t){
 tiledBase(t)
 for(const x of [34,290])bars(t,x,64,185,119,12)
 t.lamp(255,81);t.menu(231,112,50,73,'Menú')
}
function side(t){
 tiledBase(t)
 for(const x of [49,191,341])bars(t,x,68,106,115,9)
 for(const x of [33,182,329,459])t.lamp(x,53)
}
function windows(t){
 tiledBase(t)
 for(const x of [34,111,188])bars(t,x,69,55,107,5)
 bars(t,309,61,163,122,13)
 for(const x of [26,107]){
   t.r(white,x,7,67,44);grille(t,x+3,11,45,34,steel,zinc)
   t.oval(steel,x+55,28,8,11)
 }
}
function doors(t){
 tiledBase(t)
 for(const [x,n] of [[29,'31'],[300,'33']]){
   t.pane(x,45,166,208,black,2)
   for(let j=0;j<11;j++)t.r(black,x+6+j*15.3,46,4,202)
   for(let y of [81,166,198])t.r(black,x,y,166,6)
   t.r(iron,x,202,166,49);plaque(t,n,x+172,94)
 }
}

// No shop lettering is visible at the warehouse. The clerestory,
// folded doors and a small no-parking plaque identify it from Cubells.
function folding({r,frame},x,y,w,h,color,n){
 r(color,x,y,w,h)
 for(let j=0;j<n;j++){
   const u=x+w*j/n
   r('#25282c73',u,y,3,h);r('#f1fff42d',u+4,y,2,h)
 }
 frame(iron,x,y,w,h,5)
}
function materials(t){
 const {wall,pane,r,write,oval,frame}=t
 wall('#a09d94');r('#8b8981',0,176,512,80)
 pane(18,49,359,38,iron,9)
 grille(t,18,49,359,38,zinc,iron)
 folding(t,18,86,359,166,'#565b5e',12)
 frame(steel,227,100,100,149,2);r(black,241,157,7,15)
 r(cream,390,93,47,52)
 oval(red,413,111,18,15);oval(blue,413,111,14,12)
 t.line(red,399,100,427,122,4)
 write('VADO',413,136,35,9,iron)
 r(steel,410,168,44,32);frame(zinc,410,168,44,32)
 for(const x of [4,480])r('#8e8984',x,0,13,256)
 for(const y of [7,29])r('#b7b6ac',0,y,512,4)
}
function garage(t){
 t.wall('#b7ada1');t.r('#716e66',0,201,512,55)
 folding(t,54,58,397,195,'#303435',14)
 grille(t,65,66,375,18,zinc,black)
 t.frame(iron,308,90,120,156);t.oval(steel,327,165,3)
}
function interiors(t){
 const {wall,pane,r,blind,diamond,beam,write,frame,oval}=t
 wall('#c9c7bc');r('#807e74',0,201,512,55)
 r(white,81,46,223,208);pane(90,58,208,190,white,2)
 r('#383530',106,89,101,159)
 for(let j=0;j<6;j++)r(['#ccc6ad',oak,zinc,cream,clay,green][j],112+j*14,139,12,71)
 r('#d9bc97',110,208,94,5)
 frame(cream,227,104,47,54,4);oval('#e2a577',250,131,12,15)
 beam(73,40,238,17,white)
 blind(340,81,134,113,cream,15)
 diamond(336,74,142,124,iron,7);frame(iron,336,74,142,124)
 r(cream,332,197,151,6)
 r(pale,298,46,73,49)
 write('inter',334,61,59,19,green,'Arial','normal')
 write('DISSENY',334,82,61,10,iron)
}
function office(t){
 const {wall,r,frame,pane,blind,write}=t
 wall('#f6f5ee')
 r('#dad6c9',0,221,512,35)
 for(const x of [19,383]){
   pane(x,55,96,199,iron)
   r('#404143',x+4,84,88,165)
   for(let i=1;i<=5;i++)r('#666462',x+4,84+i*26,87,1.6)
   r(steel,x+13,137,3,38)
 }
 blind(152,97,186,98,'#a5a8a2',19)
 for(let x=156;x<337;x+=14)r(black,x,91,3,110)
 frame(black,149,91,192,109,3)
 for(let x of [124,344])frame(zinc,x,178,24,33)
 r(blue,345,46,87,46)
 write('HS',388,62,47,23,white,'Georgia')
 write('FINCAS',388,81,60,10,white)
 plaque(t,'10',119,93)
}
function ochre(t){
 t.wall('#dfa970');t.r('#73413d',0,207,512,49)
 for(const x of [47,151,256]){
   t.frame(white,x-4,69,72,121,5);bars(t,x,74,64,110,7)
   t.r(clay,x+14,175,31,13)
   for(let j=0;j<6;j++)t.oval(j%2?'#527640':'#364728',x+15+j*6,174-j%3*3,5,7)
 }
 folding(t,373,54,129,201,'#75412e',10)
 t.r(oak,367,50,141,7)
}
function massage(t){
 const {wall,r,pane,blind,write,beam}=t
 wall('#e5b292');r('#bba18e',0,189,512,67)
 blind(14,53,178,199,'#939491',32)
 pane(220,48,66,206,black,2);r(iron,222,159,63,91)
 for(let x=224;x<284;x+=9)r(iron,x,49,3,115)
 pane(326,67,138,178,white,2)
 blind(396,69,66,172,steel,28)
 for(let j=0;j<6;j++)r('#f7eee3b1',331,126+j*11,60,6)
 beam(316,35,159,32,white)
 write('Masaje Profesional',395,51,144,16,'#a73039','Georgia','italic')
 plaque(t,'37',293,93)
 for(let y of [243,249])r(cream,319,y,154,5)
}

export function cubellsTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 const wrought=(x,w,n)=>{
   header(sand,186,x,w+6,.162)
   for(let j=0;j<=n;j++)b(black,x+w*(j/n-.5),122,.111,1.3,123,.031)
   for(let y of [69,169])b(iron,x,y,.114,w,2.7,.039)
 }
 switch(id){
 case 'els-llauradors':
   for(const [x,w] of [[100,152],[268,147],[441,123]]){
     header(wine,18,x,w,.166)
     for(const k of pair)b(iron,x+k*w*.47,40,.443,1.6,2.9,.813,0,.33)
   }
   for(const x of [98,268])wrought(x,119,12)
   posts(wood,[390,441,490],58,241,3);knob(435,163,gold)
   for(let j=0;j<2;j++)b(j?sand:cream,440,252-j*7,.18,108,7,.36-.16*j)
   for(const k of pair)b(wood,361+k*18,148,.12,2,85,.066)
   for(let x of [182,364]){
     b(iron,x,72,.19,2,4,.34)
     b(iron,x,82,.31,12,4,.17)
     b('#fff0bc',x,90,.31,8,12,.118)
   }
   break
 case 'llauradors-gallery':
   for(let x of [126,382])wrought(x,184,12)
   break
 case 'llauradors-side':
   for(let x of [102,244,394])wrought(x,106,9)
   break
 case 'llauradors-bars':
   for(let x of [61,138,215])wrought(x,55,5)
   wrought(390,163,13)
   for(const x of [59,140])header(white,50,x,68,.353)
   break
 case 'cubells-doors':
   posts(black,[29,111,194,300,382,465],44)
   for(let x of [111,382])header(cream,42,x,170)
   break
 case 'tarrega':
   header(steel,9,256,512,.174);header(steel,30,256,512,.112)
   posts(zinc,[482],0,255,11);posts(iron,[18,377],48)
   header(iron,86,197,360);knob(239,162,black)
   break
 case 'cubells-garage':
   posts(iron,[54,449],55);header(zinc,52,252,408)
   break
 case 'inter-disseny':
   header(white,44,191,239,.298);posts(white,[88,205,296],53)
   header(cream,199,407,151,.155);knob(201)
   b(white,312,43,.35,4,4,.676)
   break
 case 'hs-fincas':
   posts(iron,[18,115,383,480],54,254,5);header(cream,201,244,198,.121)
   for(let x=155;x<337;x+=14)b(black,x,146,.118,2.4,110,.037)
   b(iron,374,47,.374,4,4,.737);knob(33);knob(397);break
 case 'cubells-twenty':
   for(const x of [79,183,288]){
     wrought(x,64,7)
     b(clay,x,181,.169,37,13,.29)
     b(green,x,170,.15,36,14,.241)
   }
   posts(wood,[373,502],53,255,4)
   break
 case 'origen':
   header(iron,52,102,181);posts(black,[220,286],47)
   posts(white,[326,394,463],67,241,4)
   header(white,35,395,164);light([333,458],28)
   for(let j=0;j<2;j++)b(cream,396,252-j*6,.218-j*.084,156,6,.45-.16*j)
   break
 }
}

export function cubellsBalcony({id,panel},slab,length,level,floor){
 const y=floor*level
 if(id==='els-llauradors'){
   slab('#ab3832',0,y-.089,.479,length,.284,.973)
   railing(slab,length,y,.984,iron,cream,.229)
   if(floor%2||panel==='llauradors-gallery')for(let k of pair){
     const x=k*length*.31
     slab(clay,x,y+1.092,.935,.769,.147,.228)
     slab('#426737',x,y+1.207,.943,.742,.191,.215)
   }
 }else if(panel==='cubells-twenty'){
   for(let j=0;j<4;j++){
     const x=length*((j+.5)/4-.5)
     slab(white,x,y+.09,.163,1.81,.16,.3)
     slab(black,x,y+.85,.29,1.8,.044,.04)
     for(let i=-5;i<=5;i++)slab(iron,x+i*.17,y+.473,.29,.031,.75,.029)
   }
 }else if(id==='hs-fincas'){
   railing(slab,length,y,.432,black,clay,.163)
   for(let k of pair){
     const u=k*length*.285
     slab(oak,u,y+1.025,.368,.851,.169,.241)
     slab('#57703b',u,y+1.153,.372,.784,.185,.228)
     for(let i=0;i<5;i++)slab(red,u-.31+i*.155,y+1.263,.396,.061,.071,.099)
   }
 }else if(id==='inter-disseny'){
   slab(white,0,y+.045,.183,length,.41,.364)
   slab(clay,0,y+.26,.202,length,.09,.401)
 }else if(id==='origen'){
   slab('#dddcd4',0,y,.404,length,.399,.81)
   if(floor===1)slab(zinc,0,y-.154,.82,length,.103,.057)
   railing(slab,length,y,.813,iron,white)
 }else return false
 return true
}
