import {displayTools,displayTrim} from './shopDraw.js'

const white='#fbfaf3',cream='#eee3ce',stone='#bbb4a9',iron='#343339',black='#17191d',
 red='#c53138',brick='#ac4935',oak='#956849',gold='#ceaa64',blue='#163e77',ice='#b7d5da',
 silver='#afb7b3',green='#264539',leaf='#649451',sand='#d6b582'
const pair=[-1,1]
export const crossroads={mapfre:office,'hotel-avenida':reception,'da-capo':pizza,
 nibu:patio,'beni-blanc':star,'soul-feet':shoes,'silvia-guirado':salon,
 'coaliment-av-castello-3':market,kailani:decor,'kailani-side':sideWindows,'joyeria-alvaro':jewels}
export function paintCrossroads(id,tools){
 crossroads[id](displayTools(tools))
}

// Quatre Camins. The red canopy stops where the ribbed fascia starts.
function office({wall,r,tile,beam,doors,bright,oval,line,pane,write,blind}){
 wall(stone);tile(0,0,512,256,52,61,'#57565c33',false)
 r('#959894',0,226,512,31);blind(17,92,28,139,'#777876',4)
 r('#766e63',57,50,157,191)
 doors(102,61,73,179,black)
 beam(58,18,176,39,red)
 bright('MAPFRE',148,38,86,26,white)
 oval(white,89,37,5.1,13);oval(red,89,37,4.4,11)
 line(white,89,36,89,43,1.4);oval(white,89,34,3.2,4.7)
 r(red,183,116,17,21);r(white,187,123,9,2)
 r(white,214,11,298,54)
 for(let x=215;x<512;x+=4)r('#cfc5b2',x,12,1.55,52)
 pane(222,66,286,165,iron,5)
 for(let j=0;j<20;j++)r('#f4f3e72d',226,71+j*5.2,278,2.1)
 for(let i=0;i<4;i++){
   const x=256+i*65
   r(i%2?white:'#bdd4d7',x,127,33,78)
   r(red,x,127,33,11)
   write('MAPFRE',x+16,133,26,7,white)
   oval(i%2?gold:blue,x+17,160,9,15)
   r(iron,x+6,186,22,3)
 }
}
function reception({wall,r,tile,bright,pane,doors,lamp,write,beam,oval}){
 wall('#dfd9c9');tile(0,0,512,256,81,39,'#544e4336',false)
 r('#746a57',0,221,512,35)
 for(const x of [18,134]){
   pane(x,61,104,161,iron,2)
   r('#f6e8d436',x+4,65,21,153);r('#f6e8d436',x+79,65,21,153)
   r(oak,x+6,157,91,59);r(sand,x+5,154,94,5)
 }
 r('#6c5a51',277,46,195,198)
 doors(292,60,162,183,black)
 beam(271,15,209,38,'#503332')
 bright('HOTEL  AVENIDA',376,34,178,21,white,'Georgia')
 for(const s of pair)lamp(374+s*118,81)
 for(const y of [114,133])oval(cream,386,y,6,6)
 write('H',386,114,10,9,black)
 for(const x of [300,318,336])write('★',x,86,14,15,gold)
 r(white,257,115,14,23);write('2',264,126,11,15,iron)
}
function pizza({wall,r,tile,bright,pane,doors,table,menu,leaves,write,oval}){
 wall(cream);tile(0,0,512,256,63,29,'#7c613520')
 r('#35302b',0,206,512,50)
 pane(15,57,171,168,oak,3);doors(202,57,108,193,iron)
 pane(326,57,172,168,oak,3)
 for(const x of [48,158,358,467])table(x,166,43,58,cream)
 r('#faf2dd',5,0,502,60)
 bright('Da Capo',256,22,288,36,'#a43029','Georgia')
 write('P I Z Z A    R O M A N A',256,46,200,11,green)
 for(const x of [53,459]){
   oval(gold,x,28,19,21);oval(brick,x,28,15,16)
   for(let j=0;j<4;j++)oval(white,x+(j%2?7:-7),22+11*(j>>1),3,3)
   leaves(x,238)
 }
 menu(326,136,51,101,'Pizza')
}

// White portico to the left, patterned screen, cane and blue mural arch.
// The foliage is drawn from simple silhouettes inside the curved glazing.
function patio({c,wall,r,glass,oval,bright,line,write}){
 wall(white)
 r('#dfd6bf',0,235,512,21)
 for(const [x,w] of [[3,73],[169,209]]){
   glass(x,21,w,170)
   for(let i=x+1;i<x+w;i+=3.8)r(i%2>1?oak:'#caa576',i,52,2.65,128)
   r(white,x,163,w,93)
   for(let j=0;j<2;j++)for(let u=x;u<x+w-6;u+=6.4){
     const y=165+j*19,up=(Math.round(u/6)+j)%2===0
     c.beginPath();c.moveTo(u,y+(up?18:0));c.lineTo(u+3.1,y+(up?0:18))
     c.lineTo(u+6.2,y+(up?18:0));c.closePath();c.fillStyle=brick;c.fill()
   }
 }
 r(white,76,15,93,241)
 r('#e9e3dc',79,31,86,225)
 oval(white,129,111,28,69);r(white,101,110,56,146)
 oval(oak,138,111,18,51);r(oak,120,110,36,146)
 for(let x=122;x<155;x+=4.2)r('#60452d',x,114,1.1,135)
 oval(blue,97,135,8,21);oval(brick,97,184,8,21)
 bright('nibu',97,135,13,16,white,'Georgia')
 write('N I B U',121,21,56,22,blue,'Georgia')
 for(const [x,y] of [[42,121],[191,95],[273,128],[349,81]]){
   for(let k=0;k<8;k++){
     const a=k*.8
     line(green,x,162,x+13*Math.cos(a),y+23*Math.sin(a),1.2)
     c.save();c.translate(x+13*Math.cos(a),y+23*Math.sin(a));c.rotate(-.27*Math.cos(a))
     oval(k%2?green:leaf,0,0,3.7,22);c.restore()
   }
 }
 const arch=(x,y,u,v)=>{
   c.beginPath();c.ellipse(x,y,u,v,0,Math.PI,2*Math.PI)
   c.lineTo(x+u,239);c.lineTo(x-u,239);c.closePath()
 }
 arch(447,163,51,129);c.fillStyle=brick;c.fill()
 arch(447,163,48,122);c.save();c.clip()
 glass(397,38,99,202)
 for(let i=0;i<11;i++)oval([cream,'#a2432d','#252232',black][i%4],403+(i*49)%86,62+(i*23)%74,22,19)
 for(let i=0;i<9;i++){
   const x=407+i*10.8,y=155+(i*13)%44
   c.save();c.translate(x,y);c.rotate((i-4)*.105);oval(i%3?'#9ea95c':'#5d9990',0,0,9,46)
   line(blue,0,49,0,-26,1);c.restore()
 }
 for(let x=399;x<496;x+=24)r(blue,x,38,1.65,208)
 for(const y of [98,154,204,234])r(blue,397,y,98,4)
 c.restore()
}

function star({wall,r,pane,doors,rack,stock,write,bright,line,lamp}){
 wall('#f6f0e2')
 r('#c2b9ae',0,230,512,26);r(black,7,3,498,49)
 bright('★',85,27,64,43,white)
 bright('Beni Blanc',286,29,312,43,white,'Trebuchet MS')
 r('#f1e7ce',7,54,497,32)
 write('★   Beni Blanc Moda',256,70,263,18,'#8e333e','Georgia')
 pane(27,87,136,157,white);doors(177,88,157,166,cream);pane(347,87,139,157,white)
 rack(37,111,118,92,6)
 stock(359,118,112,105,[cream,oak,'#d59d94','#bfdad8',iron])
 for(const side of pair)for(let i=0;i<8;i++){
   const x=256+side*(42+4*i)
   line(i%2?'#e7d9c4':'#c6b59b',x,92,x+side*25,161,5)
   line(i%2?'#eee1c9':'#d6c6ab',x+side*25,161,x+side*6,232,5)
 }
 for(const x of [18,493])lamp(x,122)
}
function shoes({wall,r,pane,doors,bright,oval,line,write,diamond}){
 const cocoa='#955b43',pink='#f9c9b0'
 wall(cream)
 r(cocoa,0,0,512,68)
 bright('SOUL & FEET',255,26,395,39,white,'Georgia','normal')
 write('C a l z a d o  y  C o m p l e m e n t o s',255,53,324,12,cream)
 pane(14,72,221,166,white);doors(241,72,142,180,white)
 pane(392,72,107,178,white);diamond(397,78,97,163,'#fffdf2bc',5)
 for(let row=0;row<3;row++){
   const y=140+row*40
   r(sand,28,y,191,4)
   for(let j=0;j<4;j++){
     const x=53+j*46,col=[pink,cocoa,cream,gold,iron][(j+row*2)%5]
     if(row){
       oval(col,x,y-6,17,5);oval(col,x-10,y-12,7,7)
       r(cream,x-18,y-5,35,3)
     }else{
       oval(col,x,y-24,9,10);oval(iron,x,y-24,6,8)
       r(col,x-15,y-23,30,22);r(gold,x-3,y-17,6,6)
     }
   }
 }
 line(oak,25,158,51,78,3);line(oak,51,78,206,81,3)
 for(let i=0;i<44;i++){
   const x=i<18?28+13*Math.cos(i*2):38+(i-18)*7.4,y=i<18?151-i*4:84+8*Math.sin(i*2)
   oval(i%3?pink:white,x,y,9,8);oval(i%5?gold:green,x,y,4,3)
 }
}
function market({wall,r,pane,doors,bright,write,blind,stock,oval,line}){
 wall('#e5dfcb')
 r(green,0,219,512,37)
 r('#212021',0,3,512,50)
 bright('CARNISSERIA',108,28,149,24,white)
 write('XARCUTERIA',236,28,94,15,cream)
 bright('CASA RAMÓN',418,26,121,22,gold,'Georgia')
 line(oak,332,42,347,12,4);oval('#ad5c33',335,33,8,13);oval(sand,334,33,5,9)
 blind(9,65,58,162,silver)
 pane(78,61,125,158,white,3);doors(215,60,78,190,white)
 pane(305,61,134,158,white,4)
 const fill=[cream,'#b02c24',leaf,'#af8858','#c48f3e']
 stock(82,91,117,131,fill);stock(310,88,123,128,fill)
 for(const x of [77,305]){
   r(white,x,105,135,32);r(leaf,x,132,134,4)
   write('Coaliment',x+69,119,95,21,'#227135')
   oval('#eece3c',x+16,118,5,8)
 }
 r(red,453,67,48,162);r(white,457,76,40,87);r(iron,462,123,30,29)
 r(ice,467,127,20,13);write('24h',477,95,31,17,red)
 for(const x of [98,135,172,323,360,397]){
   r('#669537',x-16,186,32,55);r(green,x-16,206,32,4)
   for(let i=0;i<12;i++)oval(['#db6e29','#c82f25','#dfbd50','#79a535'][(i+Math.round(x/12))%4],
     x-10+i%4*6.6,178+5*(i>>2),3.7,5.2)
 }
 for(const x of [5,208,298,506]){
   r(white,x-4,56,8,198);r(green,x-5,210,10,46)
 }
}

// The two listings at 7 share a cornice and a plinth. The division is
// approximate. Only the left hand unit is specified in the directory.
const sage='#8b9183',trim='#e1ddd1'
function moulding({wall,r,tile}){
 wall(sage)
 r(trim,0,3,512,11);r('#575f59',0,15,512,4);r(trim,0,20,512,5)
 r('#bba281',0,192,512,64);tile(0,193,512,63,64,29,'#673c232b',false)
 r('#f1e5d1',0,189,512,5)
}
function fretwork({r,oval,line},x,w,n){
 for(const y of [146,158,178,186])r(white,x,y,w,2)
 for(let j=0;j<n;j++){
   const u=x+(j+.5)*w/n
   line(white,u,145,u,187,1.8)
   for(const a of pair){
     oval(white,u+a*w/n*.22,168,w/n*.235,9);oval('#706b5f',u+a*w/n*.22,168,w/n*.135,7)
   }
 }
}
function tallWindow(tools,x,w,n=6){
 const {r,pane}=tools
 r(trim,x-w*.57,43,w*1.14,151);pane(x-w/2,51,w,136,'#606558',2,true)
 r(white,x-w*.59,39,w*1.18,6);r(white,x-w*.61,187,w*1.22,6)
 fretwork(tools,x-w/2,w,n)
}
function decor(tools){
 const {r,pane,frame,write,oval,line,beam}=tools
 moulding(tools)
 tallWindow(tools,144,108)
 r(trim,306,41,134,215);pane(315,49,116,200,iron,2)
 r(white,317,97,112,4);frame(white,315,50,116,202)
 for(let i=0;i<7;i++){
   const x=325+16*i
   r(white,x,51,2,44);oval(white,x,76,8,12);oval(iron,x,76,6,10)
 }
 for(let i=-1;i<=1;i++){
   const x=373+27*i,y=i?34:27
   line(white,x-15,44,x,y,5);line(white,x,y,x+15,44,5);oval(white,x,y,4,4)
 }
 r(oak,323,197,101,47);r(gold,381,139,4,38)
 beam(223,95,67,55,oak)
 oval('#e7dec5',256,109,8,7);oval(oak,259,109,7,6)
 write('Kailani',256,124,58,16,white,'Georgia')
 write('D E C O',256,139,41,8,cream)
}
function salon(tools){
 const {r,write,oval}=tools
 moulding(tools)
 tallWindow(tools,212,237)
 r('#eee4d3',100,89,222,39)
 write('Silvia Guirado',212,103,206,16,iron,'Georgia')
 write('E S T É T I C A',212,118,123,8,oak)
 oval(cream,416,107,27,12);write('7',416,107,23,17,iron)
}
function sideWindows(tools){
 moulding(tools)
 for(const x of [173,280])tallWindow(tools,x,46,5)
 // Small enamel plaque near the corner.
 tools.r(iron,63,104,27,16);tools.write('7',77,112,15,12,cream)
}
function jewels({wall,r,pane,bright,tile,write,diamond,line,oval,frame}){
 wall('#ecddc6')
 tile(0,0,512,256,109,42,'#58473330',false)
 r('#dfcda8',5,9,502,64)
 bright('Álvaro',256,35,283,45,white,'Georgia','italic')
 write('J O Y E R O',256,62,182,12,white)
 pane(35,81,161,166,'#665a4d');diamond(40,84,151,157,'#9b8e7699',8)
 pane(226,89,258,133,'#6d5640')
 frame(gold,231,93,248,125)
 r(oak,238,193,235,20)
 for(let i=-1;i<=1;i++){
   const x=355+i*74,y=135+15*Math.abs(i)
   r('#fbf0e4',x-16,y-14,32,40)
   oval('#f5ead7',x,y+23,34,26)
   for(const a of pair)line(gold,x+a*20,y+4,x,y+30,3)
   oval('#b9842a',x,y+32,5,4)
   r(iron,x-29,y+45,58,4)
 }
}

export function trimCrossroads(store,b,depth){
 const id=store.panel||store.id
 const {posts,header,light,shade,knob}=displayTrim(b,depth)
 if(id==='mapfre'){
   header(red,18,146,176,.55);header(red,57,146,176,.55)
   posts(black,[102,175],61,240,1.9);knob(143)
   header(white,65,363,298,.38)
   for(let x=215;x<512;x+=8)b(cream,x,37,.141,1.55,52,.136)
   for(let x=224;x<510;x+=56)b(iron,x,148,.125,1.72,164,.163)
   b(red,203,40,.367,2.4,29,.626);b(white,203,40,.391,2.9,17,.372)
 }else if(id==='hotel-avenida'){
   posts(iron,[18,122,134,238,292,454],61,222,3)
   header('#503332',53,375,209,.51);light([307,371,434],9);knob(365);knob(385)
   for(const x of [70,186])header(stone,221,x,108,.223)
   b(blue,24,51,.398,5,39,.613);b(white,24,49,.409,5.2,21,.264)
 }else if(id==='da-capo'||id==='joyeria-alvaro'||id==='beni-blanc'){
   const pizza=id==='da-capo',shop=id==='beni-blanc'
   const top=pizza?56:shop?80:68,color=shop?'#f7f0dd':'#e6d5b3',d=Math.min(depth,pizza?1.46:1.04)
   shade(color,top,d,256,498,color,.17)
   for(let i=0;i<24;i++)b(color,(i+.5)*20.7+7,top+9+d*6,d,15,4,.055)
   if(pizza){
     posts(oak,[15,186,326,498],62,226);posts(iron,[202,310],62,249)
     knob(248);knob(264)
   }else if(shop){
     posts(white,[27,163,177,334,347,486],87,245);knob(241);knob(263)
   }else{
     posts(gold,[226,484],89,222,6);posts(iron,[35,196],81,247)
     header(oak,221,355,257,.25)
   }
 }else if(id==='nibu'){
   posts(white,[76,169],18,256,3);header(white,16,122,96,.31)
   posts(blue,[397,495],164,238,2.1)
   for(const [x,w] of [[40,71],[273,207]]){
     header(white,162,x,w,.31);header(white,203,x,w,.295)
     shade(cream,31,1.33,x,w,cream,.135)
     for(let j=0;j<w/28;j++)b(sand,x-w*.45+j*27,107,.157,1.88,109,.132)
     const bulbs=Math.round(w/12),step=w/bulbs
     for(let j=0;j<bulbs;j++){
       const t=(j+.5)/bulbs,u=x+w*(t-.5),y=51+12*Math.sin(Math.PI*t)
       b(iron,u,y,.696,step+.1,1.7,.039,-.14*Math.cos(Math.PI*t))
       b('#ffe7a7',u,y+5,.696,2.4,8,.112)
     }
   }
   b(brick,97,184,.127,8,14,.111)
 }else if(id==='soul-feet'){
   posts(white,[13,234,244,381,392,499],70,248,5)
   header(cream,69);header('#764535',4);light([67,253,443])
   knob(301);knob(322)
 }else if(id==='coaliment-av-castello-3'){
   header(black,52,256,511,1.22);header(gold,3)
   for(const x of [5,208,298,506]){
     b(white,x,132,1.12,8,157,.245);b(green,x,232,1.12,10,46,.307)
   }
   for(const x of [136,360]){
     b('#6d9338',x,228,.193,104,28,.32)
     b('#8da94b',x,202,.287,102,9,.211)
   }
   posts(red,[453,501],66,231,3);header(red,67,477,51,.32)
 }else if(id==='kailani'||id==='silvia-guirado'||id==='kailani-side'){
   header(trim,9,256,512,.315);header(trim,23,256,512)
   const balcony=(x,w)=>{
     posts(trim,[x-w*.54,x+w*.54],49,187,w*.055)
     header(white,42,x,w*1.18,.23);header(white,190,x,w*1.22,.24)
     b(white,x,146,.202,w*1.07,3.8,.081)
     for(let j=-2;j<=2;j++)b(white,x+j*w*.195,167,.18,w*.018,41,.04)
   }
   if(id==='kailani'){
     posts(trim,[310,435],42,255,8)
     header(white,40,373,145,.25)
     balcony(144,108)
     header(oak,94,256,67,.166);knob(381,159,gold)
   }else if(id==='kailani-side'){
     for(const x of [173,280])balcony(x,46)
   }else balcony(212,237)
 }
}

// Build the rail and the projecting upper windows in metres. The shop
// drawings also remain on the distant version of each block.
export function crossingBalcony(store,slab,length,bays,level,floor){
 const y=floor*level
 if(store.id==='beni-blanc'){
   const w=length*.644
   slab(cream,0,y+.34,.356,w,.68,.728)
   slab(white,0,y+level-.11,.354,w,.229,.758)
   for(const a of pair){
     slab(white,a*w*.489,y+level*.5,.37,.11,level,.783)
     slab('#92a5a9',a*w*.504,y+level*.54,.367,.037,level*.62,.593)
   }
   for(let i=0;i<4;i++){
     const x=w*((i+.5)/4-.5)
     slab(i%2?'#7b939b':'#9ba6a2',x,y+level*.54,.65,w*.25-.034,level*.646,.067)
     slab(white,x-w*.124,y+level*.54,.698,.05,level*.687,.085)
     slab(cream,x,y+level*.836,.681,w*.25,.159,.124)
   }
   slab(white,0,y+level*.216,.729,w+.092,.11,.096)
 }else if(['hotel-avenida','soul-feet','joyeria-alvaro','da-capo'].includes(store.id)){
   const hotel=store.id==='hotel-avenida',terrace=store.id==='da-capo'
   const count=hotel||terrace?1:bays,width=length/count-(hotel?.176:.511)
   for(let j=0;j<count;j++){
     const x=length*((j+.5)/count-.5),d=hotel?.993:.584,rail=hotel||terrace?white:iron
     slab(cream,x,y+.015,d*.48,width,.15,d+.082)
     for(const h of [.176,.924,1.064])slab(rail,x,y+h,d,width,.043,.039)
     const n=Math.max(6,Math.ceil(width/.172))
     for(let k=0;k<=n;k++)slab(rail,x+(k/n-.5)*width,y+.606,d,.027,.917,.028)
     for(const a of pair)slab(rail,x+a*(width*.5-.017),y+1.064,d*.5,.047,.045,d)
     if(store.id==='soul-feet'&&(floor+j)%2===0){
       slab(oak,x,y+.233,d+.108,.592,.19,.218)
       for(let k=-1;k<=1;k++)slab(k===0?green:leaf,x+k*.167,y+.423,d+.116,.198,k===0?.311:.206,.226)
     }
   }
   if(hotel)for(const x of [length*.243,length*.47]){
     slab('#bd7657',x,y+level*.49,.426,.345,level*.97,.676)
     for(let i=1;i<level/.145;i++)slab('#e4c4a8',x,y+i*.143,.768,.346,.013,.019)
   }
 }else return false
 return true
}
