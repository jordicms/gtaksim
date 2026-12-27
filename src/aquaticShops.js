import {displayTrim} from './shopDraw.js'

const white='#fbfaf3',silver='#c5cbca',steel='#696f6e',iron='#343c42',coal='#232529',
 ochre='#e5b34a',navy='#163b77',blue='#246bae',sea='#2c91ae',red='#b53538',
 wine='#873140',rose='#a62057',umber='#584339',clay='#b9543c',lemon='#debb79'

export const aquaticPanels={
 'piscina-municipal':pool,'piscina-letras':letters,'piscina-retorno':inset,
 'piscina-panel':inset,'piscina-lamas':vents,'piscina-discos':decals,
 'cafeteria-piscina':cafe,'piscina-ladrillo':vents,'piscina-menu':menu,
 'piscina-bar':counter,'piscina-salida':sideDoor,'pabellon-municipal':hall,
 'pabellon-ventanas':court,'pabellon-testero':court,
 'lavamac-benicassim':laundry,'elies-portal':doorway,'elies-persiana':shutter,
 'elies-vidrio':loggia,'elies-balcon':balcony,'elies-arcos':arches,
 'elies-casa':cottage,'elies-zaguan':cottage,'elies-reja':cottage
}

const claywork=['#e4caa2','#dfbd8f','#e3c296','#e7cda5','#dab889','#ead1a8']
const bloque=['#f3f1ea','#eceae2','#f6f4ee','#e8e6de','#f0eee7','#f5f3ec']
function brick({wall,r},dx=11,tonos=claywork){
 wall(tonos===bloque?'#f0eee8':'#eddabb')
 for(let j=0;j<40;j++)for(let k=0;(k-.5)*dx<512;k++){
   const x=(k-j%2*.5)*dx
   r(tonos[(k*7+j*3+k*j)%6],x,j*6.4,dx-.71,5.63)
 }
 r('#a79e86',0,235,512,21)
 r('#bcb7ab',0,2,512,8)
}
function notice({r,frame,write},x,y,w,h,title){
 r(white,x,y,w,h)
 frame(steel,x,y,w,h,2)
 r(blue,x+2,y+2,w-4,h*.21)
 write(title,x+w/2,y+h*.121,w*.84,h*.116,white)
 for(let i=0;i<6;i++)r(i===4?sea:silver,x+w*.12,y+h*(.32+i*.103),w*(.74-.093*(i%3)),h*.042)
}
function pool(t){
 const {r,wall,pane,doors,write}=t
 wall('#c9c7bc')
 pane(11,51,490,192,white,5)
 doors(147,50,218,196,white)
 r(white,15,86,482,5)
 for(const x of [154,263]){
   r(iron,x,163,98,8)
   r(red,x,162,94,5)
   r(white,x+43,129,12,6)
 }
 for(const x of [14,369])for(let i=0;i<3;i++)r(i===2?sea:white,x,149+i*6,127,3)
 r(white,0,0,512,49)
 pane(11,3,490,43,steel,4)
 r(silver,0,47,512,5)
 notice(t,53,102,57,38,'HORARIS')
 r(white,453,92,42,29);write('41',474,106,38,19,navy)
 r(steel,0,245,512,11)
}
function letters(t){
 const {write}=t
 brick(t,10.1)
 write('PISCINA  MUNICIPAL  BENICÀSSIM',255,53,478,32,'#967456')
 write('PISCINA  MUNICIPAL  BENICÀSSIM',254,51,478,32,iron)
}
function inset(t,id){
 const {r,pane}=t
 t.wall('#c7ad86')
 pane(0,39,512,196,steel,4)
 r(silver,0,77,512,5)
 if(id==='piscina-panel')notice(t,82,94,304,119,'ACTIVITATS')
 else{
   for(let j=0;j<7;j++)r('#dadfd448',3,63+j*21,506,9)
   r(white,0,157,512,4)
 }
 r(iron,0,235,512,21)
}
function vents(t,id){
 const {r,pane,blind}=t
 brick(t)
 if(id==='piscina-lamas'){
   pane(32,59,448,158,steel,9)
   blind(39,66,434,144,'#4d5552',22)
 }else{
   pane(14,22,487,40,steel,13)
   r('#dedec999',21,27,474,30)
   for(let i=0;i<=12;i++)r(silver,17+i*40,24,2.4,36)
 }
}
// The three printed circles face the sidewalk. Their radii correct for
// the width of the entire window run in the 2:1 atlas.
function decals(t){
 const {r,pane,wall,oval,write,line}=t
 wall('#ccc8b7')
 pane(0,20,512,204,steel,5)
 r(silver,0,48,512,4)
 for(const [j,label] of ['Cafetería','Saunas y Jacuzzi','Sala Fitness'].entries()){
   const x=(j+.5)*512/5
   oval('#fffef3ed',x,124,34.8,43.4)
   write(label,x,142,58,12,iron,'Georgia')
   if(!j){
     oval(iron,x+14,105,6,9);oval(white,x+14,105,4,6)
     r(iron,x-14,99,27,12);oval(iron,x,111,13.4,11);oval(iron,x,124,19,2.7)
   }else if(j===1){
     for(const a of [-9,0,9])for(let i=0;i<10;i++)line(iron,x+a+Math.sin(i*.68)*2,91+i*3,x+a+Math.sin((i+1)*.68)*2,94+i*3,2)
     r(iron,x-16,123,32,3)
   }else{
     r(iron,x-24,104,48,6)
     for(const k of [-1,1]){r(iron,x+k*15-2,90,4,34);r(iron,x+k*20-2,96,3,22)}
   }
 }
 r('#937e66',0,226,512,30)
}
function cafe(t){
 const {r,pane,doors,wall,write}=t
 wall(umber)
 pane(9,57,494,194,iron,4)
 doors(141,56,230,193,iron)
 r('#fbf0d7',0,5,512,48)
 for(let i=0;i<5;i++)r('#93785d',i*104,5,3,48)
 r(white,276,117,43,33);write('ABIERTO',298,129,34,8,wine)
 notice(t,42,123,73,53,'MENÚ')
 for(const x of [9,374])r('#e4be778c',x,149,128,5)
 r(iron,0,247,512,9)
}
function menu(t){
 const {r,oval,write,frame}=t
 brick(t,49)
 t.c.save();t.c.translate(241,114);t.c.scale(.412,.487)
 r(red,80,54,352,174)
 frame(white,85,56,342,168)
 write('HELADOS',256,74,275,19,white)
 for(const j of [0,1,2])for(const i of [0,1,2]){
   const x=i*93+161,y=j*44+104
   r(lemon,x-4,y,8,22)
   oval([wine,white,'#f48551'][(i+j*2)%3],x,y,22,13)
   r(white,x-24,y+22,48,2)
 }
 t.c.restore()
}
function counter(t){
 const {pane,r,write,stock}=t
 brick(t,26)
 pane(17,49,478,118,iron,3)
 stock(40,84,151,72,[wine,ochre,sea,white,navy])
 r(umber,0,166,512,10)
 r('#eee4d0',99,14,314,35)
 write('cafetería',256,29,227,29,wine,'Georgia','italic')
}
function sideDoor(t){
 brick(t,22)
 t.pane(29,48,454,172,steel,4)
 t.doors(147,44,217,207,iron)
 for(const x of [26,365])t.r(white,x,142,121,5)
}

// The glass stair enclosure is to the left when approaching from the road.
function hall(t){
 const {r,pane,doors,wall}=t
 wall('#d7a254')
 pane(27,87,83,151,iron,2)
 for(let j=0;j<9;j++){
   r('#957359',97-j*8,223-j*10,10,15)
   r(white,97-j*8,220-j*10,10,5)
 }
 t.line(steel,30,95,107,183,3)
 for(const x of [16,194,365])pane(x,1,x===194?124:135,47,iron,3)
 for(const x of [119,194,256,339]){
   doors(x,84,59,172,'#1c3e80')
   r(navy,x,166,59,7)
   for(const shift of [11,39]){
     r(white,x+shift,123,8,15)
     r('#466698',x+shift,127,7,2)
   }
 }
 notice(t,407,85,80,143,'POLIESPORTIU')
 r(white,491,96,16,24);t.write('43',499,109,14,15,navy)
}
function court(t,id){
 const {pane,r}=t
 brick(t,id==='pabellon-testero'?8.1:5,bloque)
 const n=id==='pabellon-testero'?6:11
 for(let j=0;j<n;j++){
   const x=(j+.26)*512/n,w=512/n*.52
   pane(x,69,w,57,steel,2)
   r(silver,x-2,126,w+4,6)
 }
}
function laundry(t){
 const {r,wall,pane,doors,write,bright,oval}=t
 wall('#c7b9ac')
 pane(12,61,488,181,white,2)
 doors(18,65,220,183,white)
 r(white,233,54,10,199)
 r(rose,0,4,512,55)
 bright('LAVAMAC',198,26,364,27,'#f8e7dc')
 write('LAVANDERÍA AUTOSERVICIO',203,47,368,11,white)
 oval(white,455,30,39,20);oval(rose,455,32,27,13);oval(white,461,33,16,8)
 r(white,423,13,63,3)
 for(let j=0;j<2;j++){
   const x=258+118*j
   r('#dddcd3',x,153,107,74)
   r(steel,x+4,158,99,10);r(white,x+25,160,50,5);r(rose,x+81,159,12,5)
   oval(steel,x+52,194,44,22);oval(iron,x+52,194,38,19);oval('#7898a3',x+53,193,31,15)
   oval('#c4d2d7',x+42,186,15,4)
 }
 notice(t,51,93,107,50,'HORARIO')
 r(white,257,117,231,15);write('AUTOSERVICIO',371,125,216,10,rose)
 r(steel,0,247,512,9)
}
function stoneBase({r}){
 r('#866f59',0,177,512,79)
 for(let i=0;i<7;i++)for(let j=0;j<10;j++)
   r(claywork[(i+j*5)%6],j*57-i%2*22,179+i*12,54,10.6)
}
function doorway(t){
 const {r,pane,write}=t
 t.wall(lemon)
 stoneBase(t)
 pane(42,44,422,210,white)
 for(let j=0;j<12;j++)r(white,54+j*36,45,9,201)
 for(const y of [65,110,210,232])r(white,51,y,404,5)
 r(white,184,8,144,26);write('6',256,21,102,22,navy)
 r(iron,9,134,41,17)
}
function shutter(t){
 const {r,blind,wall}=t
 wall(lemon)
 stoneBase(t)
 blind(32,71,454,181,'#313b52',37)
 for(const x of [72,279]){
   r(white,x,12,162,43);r(silver,x+6,15,101,37)
   for(let i=0;i<15;i++)r('#727578',x+11+i*6,18,3,30)
   r(blue,x+117,20,31,4)
 }
 r('#a3a095',0,251,512,5)
}
function loggia({r,wall,pane}){
 wall(lemon)
 pane(8,23,496,190,white,6)
 r(white,8,149,496,6)
 for(let j=0;j<28;j++)r(j%2?'#f8e6d6':clay,j*18.3,9,18.3,18)
 r(clay,0,236,512,20)
}
function balcony({r,wall,pane}){
 wall(lemon)
 pane(65,49,388,190,white,4)
 r('#ece3cb',54,32,411,21)
 r('#f3e7d3b0',74,52,154,181)
 r(clay,0,236,512,20)
}
function arches({r,wall,pane,oval}){
 wall('#ecd2b2')
 oval(white,256,79,158,52)
 oval('#6d5350',256,80,137,45)
 pane(103,71,306,134,white,3)
 for(let i=0;i<12;i++)r(white,112+26*i,79,4,126)
 r(white,87,206,338,10)
}
function cottage(t,id){
 const {r,pane,doors}=t
 t.wall('#ecd2b2');r('#a5816a',0,191,512,65)
 if(id==='elies-zaguan'){
   doors(83,38,346,218,white)
   t.oval(white,256,39,174,26)
 }else{
   const h=id==='elies-casa'?131:153
   pane(71,45,370,h,white,2)
   for(let i=0;i<18;i++)r(white,86+i*20,49,5,h-6)
   for(let i=0;i<4;i++)r(white,73,55+i*36,362,4)
   r(white,63,45+h,386,7)
 }
}

// All ground-floor frames use the same metre-to-panel scale as the
// printed artwork. The free-standing visor is built in aquaticView.
export function aquaticTrim(id,b,depth){
 const {posts,header,knob}=displayTrim(b,depth)
 if(id==='piscina-municipal'){
   posts(white,[13,146,256,366,499],47,247,6)
   header(steel,48,256,512,.26)
   for(const x of [203,309])b(red,x,165,.138,94,5,.076)
 }else if(id==='pabellon-municipal'){
   for(const x of [119,194,256,339]){
     posts(navy,[x+1,x+29,x+58],84,254,1.67)
     knob(x+24);knob(x+36)
   }
   header(white,85,447,82,.118)
 }else if(id==='cafeteria-piscina'){
   posts(coal,[12,142,256,370,500],55,248,7)
   header(umber,54,256,512,.56);knob(235);knob(276)
 }else if(id==='piscina-discos'||id==='piscina-panel'||id==='piscina-retorno'){
   const n=id==='piscina-discos'?5:4
   for(let j=0;j<=n;j++)posts(silver,[4+504*j/n],23,230,3)
   header(steel,226,256,512,.133)
 }else if(id==='piscina-letras'||id==='piscina-ladrillo'){
   header(silver,5,256,512,.172)
   if(id==='piscina-ladrillo')header(steel,62,256,496,.115)
 }else if(id==='piscina-salida'){
   posts(steel,[28,146,256,366,484],45,242,5)
   knob(235);knob(276)
 }else if(id==='piscina-bar'){
   header(umber,167,256,512,.37)
   posts(iron,[17,175,334,493],48,167,5)
 }else if(id==='piscina-lamas'){
   for(let j=0;j<19;j++)b(steel,256,71+j*7.4,.136,432,3,.181,0,-.7)
 }else if(id==='piscina-menu'){
   header(red,139,347,145,.14)
   posts(iron,[280,413],224,253,5)
 }else if(id.startsWith('pabellon-')){
   const n=id==='pabellon-testero'?6:11
   for(let j=0;j<n;j++)header(steel,126,(j+.51)*512/n,288/n,.15)
 }else if(id==='lavamac-benicassim'){
   header(rose,59,256,512,.214)
   posts(white,[14,126,236,498],61,248,6)
   knob(107);knob(144);header(steel,244,256,512,.163)
 }else if(id==='elies-persiana'){
   header(iron,72,256,461,.169)
   for(const x of [153,360]){
     b('#dad9d1',x,35,.212,162,43,.266)
     for(let j=0;j<5;j++)b(steel,x-12,20+j*7,.353,119,1,.022)
   }
 }else if(id==='elies-portal'){
   posts(white,[54,449],38,251,13)
   knob(411)
 }else if(id.startsWith('elies-')){
   header(white,44,256,403,.151)
   header(white,244,256,481,.206)
 }
}
export function aquaticBalcony({id,panel},slab,length,level,floor){
 if(id!=='lavamac-benicassim')return false
 const y=floor*level
 if(['elies-casa','elies-zaguan','elies-reja'].includes(panel)){
   slab(white,0,y+.61,.159,length*.66,.122,.251)
   for(let j=-4;j<=4;j++)slab(white,j*length*.062,y+1.412,.123,.027,1.53,.031)
   return true
 }
 // A single slab spans the shutter, portal and two short reveals.
 // Anchor it on the shutter so the drainpipe never splits the rail.
 if(panel==='elies-portal')return true
 const enclosed=!panel
 if(!enclosed){
   const put=slab,extra=2.087
   slab=(c,x,...args)=>put(c,x+extra*.5,...args)
   length+=extra
 }
 const d=enclosed?.476:.894
 slab('#ad5940',0,y+.043,d*.5,length+.048,.19,d)
 slab('#f7dc9b',0,y+.141,d*.5,length+.05,.047,d)
 for(const h of [.202,1.105])slab(iron,0,y+h,d-.021,length,.052,.044)
 // Outward bend at the level of the planter, tight return at the foot.
 const n=Math.max(2,Math.round(length/.153))
 for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*length
   for(const [h,z,len,a] of [[.348,.065,.331,.56],[.755,.066,.716,-.257]])
     slab(iron,x,y+h,d+z,.024,len,.027,a)
 }
 if(enclosed){
   for(let i=0;i<6;i++)slab(i===1?'#99a5a4':'#c6c6b6',(-.41+.164*i)*length,y+level*.531,.069,length*.152,level*.78,.035)
   for(let j=0;j<=6;j++)slab(white,(j/6-.5)*length*.977,y+level*.51,.093,.053,level*.784,.083)
   slab(white,0,y+level*.408,.121,length,.061,.084)
   slab(clay,0,y+level-.216,.143,length,.094,.248)
 }else if(floor===2){
   slab('#9e6347',0,y+level-.243,.282,length,.251,.55)
   for(let j=0;j<12;j++)slab('#e4dace',(-.45+j*.082)*length,y+level-.298,.568,length*.046,.107,.049)
   slab('#e4dfcd',.473,y+.792,d+.198,1.312,.613,.054)
   for(let i=0;i<5;i++)slab('#72848c',.486,y+.562+.093*i,d+.237,1.301,.038,.033)
 }else if(floor===1){
   for(let j=0;j<6;j++)slab(j%2?'#4b7f59':'#518961',-.812+j*.173,y+.62,d+.204,.181,.984,.046,j*.007)
   slab('#e1e6d1',-.386,y+.305,d+.235,1.028,.051,.035)
 }
 return true
}
