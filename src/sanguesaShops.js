import {displayTrim,grille,railing} from './shopDraw.js'
const white='#fbfaf3',cream='#eee3ce',stone='#b7a99a',clay='#ae6645',
 steel='#aeb8b8',zinc='#777e82',iron='#34383b',black='#1f2326',bronze='#593e2f',
 blue='#005396',tooth='#8cd255',red='#e1673a',gold='#ecb349'

export const sanguesaPanels={
 'jardines-mica':garden,'mica-window':garden,
 'clinica-dental-zaldivar':dental,'sanguesa-ten':ten,
 'sanguesa-doors':doors,'sanguesa-blue':gate,
 'fisioterapia-y-osteopatia-maria-silvestre':clinic,'silvestre-side':clinic,
 'estacio-gate':shutter,'estacio-door':shutter,'estacio-land':shutter
}

// At 22 there is just the building entrance and a long white grille.
function garden(t,id){
 const {r,wall,pane,doors,tile,sign}=t
 wall('#ebcea3');tile(0,0,512,256,38,10,'#fff5dfa6')
 r(stone,0,221,512,35)
 const main=id==='jardines-mica'
 for(const [x,w] of main?[[16,130],[356,140]]:[[38,436]]){
   pane(x,68,w,101,white,main?2:6,true)
   const n=main?9:27
   for(let j=0;j<=n;j++)r(white,x+j*(w-3)/n,67,3,106)
   for(let y of [83,149])r(white,x-1,y,w,4)
   r(cream,x-5,170,w+10,5)
 }
 if(!main)return
 r(white,159,22,183,234);doors(182,46,136,193,bronze)
 r(white,182,85,136,5);r(white,186,52,5,183);r(white,306,52,5,183)
 r(stone,180,239,139,8);r(cream,171,248,158,8)
 sign('22',321,56,28,21,blue,white)
}
function smile({c,oval,line},x,y,s,color){
 c.save();c.translate(x,y);c.scale(s,s)
 c.beginPath();c.moveTo(0,-17)
 c.bezierCurveTo(-40,-39,-23,14,-14,22)
 c.bezierCurveTo(-6,31,-10,7,0,7)
 c.bezierCurveTo(10,7,6,31,14,22)
 c.bezierCurveTo(23,14,40,-39,0,-17)
 c.fillStyle=color;c.fill()
 for(let k of [-1,1])oval(blue,9*k,-10,2,2.4)
 line(blue,-8,-4,0,0,2);line(blue,8,-4,0,0,2)
 c.restore()
}
function dental(t){
 const {wall,pane,r,write,bright,line,doors,sign}=t
 wall('#ecece6')
 r(cream,13,34,281,218);pane(21,53,264,193,steel,2)
 r('#c2d5d8b8',27,58,252,179)
 for(let x of [154,259])r(white,x,57,4,179)
 grille(t,21,16,264,29,'#c7c9c4','#696b6a')
 for(let j=0;j<2;j++)smile(t,89+j*59,112,j?.76:.92,j?white:tooth)
 write('ZALDÍVAR',120,155,161,27,blue,'Georgia')
 write('CLÍNICA DENTAL',120,177,142,13,blue)
 r(blue,241,5,63,59);smile(t,273,28,.76,tooth);bright('ZALDÍVAR',273,54,51,9,white)
 r('#795948',315,0,197,256)
 for(let j=0;j<10;j++)line('#bb957c74',315,j*26,512,j*26-14,2)
 r(black,348,34,139,212);doors(361,54,112,186,black)
 r('#ccbfb6',347,243,140,11);sign('12',321,61,23,21,cream,black)
}
function ten({wall,r,tile,blind,sign}){
 wall(white);r('#7d7e7e',0,157,512,99)
 tile(0,157,512,99,51,19,'#dadad678')
 r(black,34,72,109,176)
 for(let x=45;x<140;x+=9)r('#414446',x,73,3,173)
 r(steel,122,158,7,5);sign('10',139,75,31,19,blue,cream)
 blind(180,46,301,205,'#292c2e')
}
function doors({wall,r,blind,tile}){
 wall('#aa9180');tile(0,0,512,256,54,29,'#67554744')
 for(let x of [10,266])blind(x,35,236,215,'#606269')
 r('#5f5249',0,15,512,12)
}
function gate({wall,pane,r,frame}){
 wall('#978578');pane(50,39,412,211,blue,2)
 r('#295d8b',57,97,399,147);frame('#14345b',72,108,363,123,6)
 for(let x=85;x<454;x+=34)r(blue,x,39,8,212)
}
function clinic(t,id){
 const {wall,pane,r,c,write,oval,doors}=t,side=id==='silvestre-side'
 wall('#eae9e6');r(stone,0,239,512,17)
 for(let [x,w] of side?[[19,221],[272,221]]:[[28,184],[237,246]]){
   if(!side&&x===28)doors(x,49,w,198,white)
   else pane(x,48,w,195,'#787f80')
   r('#e5eff0cc',x+5,53,w-10,184)
   for(let j=0;j<15;j++)oval(j%4===0?'#ab8754':'#e6bf77',x+14+(w-28)*j/14,158,3)
   r('#ffffff64',x+11,54,13,182)
 }
 if(side)return
 c.save();c.translate(458,145);c.rotate(-Math.PI/2)
 write('MARÍA SILVESTRE',0,0,163,17,iron,'Verdana','normal')
 c.restore()
 c.beginPath();c.moveTo(133,124);c.bezierCurveTo(90,139,161,157,126,185)
 c.strokeStyle=zinc;c.lineWidth=3;c.stroke()
 r(white,4,2,63,61)
 for(const [j,color] of [blue,red,gold].entries()){
   c.save();c.translate(35,42);c.rotate((j-1)*.86)
   oval(color,0,-14,7,14);c.restore()
 }
 write('SILVESTRE',35,52,58,8,iron)
}
function shutter(t,id){
 const {r,wall,blind}=t
 wall('#ebdcc4')
 r('#c9a989',0,0,512,37)
 if(id==='estacio-door'){
   r('#957d62',97,53,299,203)
   r(white,112,62,273,194)
   r('#4f4e45',124,66,249,15)
   for(let j=0;j<4;j++)r('#5e5e56',132+j*60,87,41,151)
 }else if(id==='estacio-gate'){
   r('#736458',57,62,400,194)
   r('#46443b',61,67,392,183)
   r(white,61,89,392,161)
   for(let x=69;x<452;x+=16){
     r(white,x,67,4,22)
     r('#bdb7ac',x,89,3,162)
   }
   r('#87847b',254,65,4,188)
 }else{
   r('#524839',45,57,422,21)
   for(let x=53;x<466;x+=25)r('#c2bfb7',x,57,7,21)
   blind(45,76,422,178,'#ece8de')
 }
}

export function sanguesaTrim(id,b,depth){
 const {posts,header,knob}=displayTrim(b,depth)
 switch(id){
 case 'jardines-mica':case 'mica-window':
   for(const [x,w] of id==='jardines-mica'?[[16,130],[356,140]]:[[38,436]]){
     const n=w>400?27:9
     for(let i=0;i<=n;i++)b(white,x+(w-3)*i/n,119,.131,2,106,.036)
     for(let y of [83,149])b(white,x+w*.5,y,.13,w,3,.041)
     header(cream,171,x+w*.5,w+8)
   }
   if(id==='jardines-mica'){
     posts(white,[179,250,319],47,238);header(white,44,250,142);knob(261)
     b(cream,250,249,.167,158,10,.34)
   }
   break
 case 'clinica-dental-zaldivar':
   posts(white,[19,154,285],53,245)
   posts(bronze,[348,486],36,241,9);header(bronze,33,419,144)
   header(steel,47,146,253);knob(245);knob(424,164,bronze)
   b(cream,418,249,.212,154,13,.328)
   break
 case 'sanguesa-ten':
   header(white,43,331,306);posts(black,[33,143,180,481],71,250);knob(122)
   break
 case 'sanguesa-blue':
   header(iron,37);posts(blue,[52,256,462],40,248,11)
   break
 case 'sanguesa-doors':
   header(bronze,21);posts(iron,[11,245,267,499],35,249)
   break
 case 'fisioterapia-y-osteopatia-maria-silvestre':case 'silvestre-side':
   header(white,42);posts(steel,id==='silvestre-side'?[19,240,272,493]:[28,212,237,483],47,239,3)
   if(id!=='silvestre-side'){
     b(steel,125,155,.128,3,44,.093,.23)
     for(let j of [-1,1])b(steel,129,155+j*24,.129,3,17,.097,-.58)
   }
   break
 default:
   header('#c8af97',31)
   const gap=id==='estacio-door'?107:id==='estacio-gate'?57:44
   posts(cream,[gap,512-gap],59,252)
   if(id==='estacio-door')knob(134)
 }
}

export function sanguesaBalcony({id},slab,length,level,floor){
 const y=floor*level
 if(id==='jardines-mica'){
   railing(slab,length,y,.621,white,cream,.216)
 }else if(id==='fisioterapia-y-osteopatia-maria-silvestre'){
   railing(slab,length,y,.421,steel,cream,.179)
   slab(clay,0,y+.142,.23,length,.27,.437)
   slab('#deaa80',length*.483,y+level*.5,.204,.201,level,.45)
 }else if(id==='clinica-dental-zaldivar'){
   slab('#dbd5c9',0,y+.059,.199,length,.21,.401)
   slab('#e8e7df',0,y+.202,.199,length,.09,.416)
 }else return false
 return true
}
