import {frontTools} from './frontTools.js'

const white='#fffdf2',sand='#e9d7bb',iron='#363b3e',slate='#6d7476',pale='#ced3cb',ink='#292529'
const bronze='#956b46',oak='#9e6541',wood='#5d3426',gold='#e4b458',lime='#79ae55',pine='#195637'
const red='#ba4237',fire='#ef7337',plum='#774a85',pink='#e76f99',sea='#2e798f',blue='#2257a1'

export function plazaElevation(id,tools){
 const {c,r,write,beam,wall,bright,pane,doors,lamp,stock,glass,shade,oval,leaves}=frontTools(tools)
 const sorbet=[gold,pink,'#a4bf70',red,white,oak,'#b67a9e',fire]
 function gelato(x,y,w){
   r(slate,x,y,w,97)
   glass(x+4,y+3,w-8,43)
   for(let j=0;j<7;j++){
     const u=x+w*(j+.5)/7
     oval(pale,u,y+31,w*.067,11)
     oval(sorbet[j],u,y+28,w*.062,9)
     r(white,u+4,y+16,2,12);oval(sand,u+5,y+14,6,4)
   }
   r(white,x,y+44,w,3)
   r(sand,x+2,y+50,w-4,38)
   for(let j=0;j<17;j++)r('#8f633f88',x+w*(j+.5)/17,y+50,2,38)
 }
 function housing(x,y,w,h,n){
   r(iron,x,y,w,h)
   for(let j=0;j<n;j++){
     const u=x+(j+.1)*w/n
     r(white,u,y+2,w/n*.8,h-4)
     r('#95b8c2',u+3,y+5,w/n*.8-6,h*.5)
     r('#a69473',u+3,y+h*.4,w/n*.8-6,h*.17)
     r(blue,u+3,y+h*.7,w/n*.53,2)
     r('#978d82',u+4,y+h*.82,w/n*.32,1.4)
   }
 }
 function louvre(x,y,w,h,col){
   r(iron,x,y,w,h)
   for(let i=0;i<19;i++)r(col,x+2,y+2+i*(h-4)/19,w-4,(h-4)/19-1.6)
 }
 function ceramics(x,y,w,h,tile){
   r(white,x,y,w,h)
   for(let j=0;j<Math.floor(h/tile);j++)for(let k=0;k<Math.floor(w/tile);k++){
     const u=x+(k+.5)*tile,v=y+(j+.5)*tile
     c.save();c.translate(u,v);c.rotate(Math.PI*.25)
     r((k+j)%2?slate:'#99a5a4',-tile*.32,-tile*.32,tile*.64,tile*.64)
     oval(white,0,0,tile*.226);oval(slate,0,0,tile*.104);c.restore()
   }
 }
 if(id==='b-v'||id==='audire'){
   // The two offices share the garden entrance of number 36.
   const bv=id==='b-v'
   wall('#d2c4ac')
   pane(11,63,489,170,white,bv?5:3)
   doors(bv?18:336,72,151,183,white)
   if(bv){
     for(const y of [88,139,190])housing(188,y,295,41,5)
     beam(12,10,488,50,'#2d3340')
     write('B & V',140,36,185,42,white,'Georgia')
     write('OPORTUNIDADES',355,36,218,16,gold)
   }else{
     louvre(20,70,148,151,pale)
     beam(53,15,402,41,white)
     write('AUDIRE',171,36,198,30,sea)
     write('CONSULTORÍA',349,36,149,15,iron)
     write('36 · II',247,132,88,24,white)
   }
 }else if(id==='farmacia-saura'){
   wall(white)
   r('#b7c8b3',0,232,512,24)
   pane(262,76,226,147,pale,2)
   stock(272,95,205,114,[sea,white,lime,'#5aada1',white])
   doors(32,67,207,188,white)
   r('#40945f',37,162,195,11)
   beam(13,9,487,53,pine)
   bright('FARMACIA',237,36,391,45,white,'Georgia')
   r(white,451,29,39,13);r(white,464,16,13,39)
   write('EL TORREÓN',373,86,180,13,white)
   lamp(477,121)
 }else if(id==='centro-veterinario-maria-pardo'){
   wall('#92908f')
   r('#b44537',0,0,143,256)
   for(let j=0;j<4;j++)for(let k=0;k<=j;k++){
     r(sand,9+k*9,56+j*11,9,11)
     glass(10+k*9,57+j*11,7,9)
   }
   r('#efe2c9',48,21,95,235)
   r('#5d4e44',62,46,66,201)
   pane(70,53,55,176,ink)
   for(let j=0;j<8;j++)r(pale,75+6*j,92,1.4,116)
   r(iron,55,107,4,27)
   write('20',135,49,13,9,iron)
   r('#d4c8b3',144,207,367,49)
   pane(155,102,59,80,pale)
   doors(226,86,62,143,iron)
   pane(344,88,149,137,pale,2)
   for(const [text,x,y,w]of [['maría',183,30,62],['pardo',196,55,66]]){
     write(text,x+2,y+2,w,28,ink)
     bright(text,x,y,w,28,white)
   }
   write('veterinaria',262,69,82,20,'#5a2756')
   for(const u of [178,409]){
     oval(white,u,141,7,6)
     for(const a of [-1.23,-.42,.42,1.23])oval(white,u+11*Math.sin(a),140-11*Math.cos(a),2.6,3.8)
   }
   r(plum,215,97,9,29)
 }else if(id==='consum-torre-sant-vicent'){
   wall('#b6b5b0')
   for(let y=0;y<240;y+=68)r('#898783',0,y,512,1)
   doors(66,72,247,184,slate)
   for(let j=0;j<3;j++)r('#e6ead1aa',76,89+j*8,226,2)
   r('#88999c8f',121,133,132,72)
   beam(0,27,512,43,'#969895')
   bright('Bienvenidos | Benvinguts',205,48,298,23,'#d38349')
   write('hola',182,168,76,29,white)
   r(iron,443,194,23,61);r(slate,440,188,29,9)
 }else if(id==='giulianis-beach'){
   // Historical stop. Keep the shutter down.
   wall(white)
   louvre(22,74,468,159,'#e1e3d9')
   for(let j=0;j<24;j++)r(j%2?blue:white,j*21.35,0,21.38,70)
   beam(65,14,382,48,'#224074')
   write('GIULIANI’S',256,36,340,36,white,'Georgia')
   beam(179,140,154,27,wood)
   write('BEACH',256,154,113,19,white)
 }else if(id==='heladeria-lolin'){
   wall('#f6ecd4')
   pane(13,67,306,177,white,2)
   gelato(22,147,287)
   doors(334,65,156,190,white)
   beam(9,3,494,55,'#fff6df')
   bright('Lolín',125,31,154,47,'#446743','Georgia','italic')
   write('Helados Artesanales',336,32,284,25,'#446743','Georgia','italic')
   lamp(324,85)
 }else if(id==='el-sol-torre-sant-vicent'){
   wall('#d2eeec')
   pane(12,60,258,173,white)
   doors(279,59,219,196,white)
   for(let i=0;i<5;i++){
     const u=41+i*47
     oval(sorbet[i],u,115,21,32)
     r(sorbet[(i+2)%8],u-19,149,38,53)
     r(white,u-16,175,32,9)
   }
   beam(25,6,458,47,'#4eafc0')
   oval(gold,107,28,18)
   bright('El Sol',260,29,204,43,white,'Georgia','italic')
   write('PLAYA',407,31,93,15,white)
 }else if(id==='la-garnatxa-del-mar'){
   wall(wood)
   pane(8,70,496,172,oak,4)
   doors(186,78,147,176,white)
   for(let j=0;j<9;j++)r('#d6ab72',18+j*59,0,2,61)
   beam(7,6,498,52,'#79472c')
   bright('La Garnatxa del Mar',256,33,461,35,white,'Georgia')
   for(const x of [49,106,409,462]){
     r(ink,x,78,2,28);oval(sand,x+1,109,14,7)
   }
   for(const x of [66,456])leaves(x,226)
 }else if(id==='angelo-torre-sant-vicent'){
   wall('#f0d4ab')
   r(red,0,67,512,180)
   pane(21,74,267,166,white,2)
   gelato(25,139,258)
   doors(297,71,194,184,white)
   beam(0,3,512,55,red)
   bright('Ángelo',185,32,258,47,white,'Georgia','italic')
   write('HELADERÍA',403,34,153,19,white)
 }else if(id==='torreon'){
   wall('#cfb391')
   pane(11,70,490,164,white,6)
   doors(182,72,148,183,oak)
   for(const u of [10,345]){
     for(let j=0;j<20;j++)r(j%2?sand:'#c8ae8a',u+j*7.9,153,7.8,84)
     r(white,u,147,157,8)
   }
   beam(2,10,508,54,'#fbf2da')
   write('RESTAURANTE',256,22,260,15,bronze)
   bright('TORREÓN',256,45,304,33,wood,'Georgia')
   for(const x of [37,90,144,370,422,477]){
     r(ink,x,67,2,23+x%7)
     oval(gold,x,97+x%7,11,8)
   }
 }else if(id==='hotel-tramontana'){
   // The glass lobby and the curved staircase are behind the garden,
   // between the two runs of balconies. Dark profiles and two safety bands.
   wall('#f9efdd')
   beam(0,20,512,24,ink)
   for(const x of [32,205,381,481])oval('#fff8dd',x,40,5,2)
   r(iron,2,43,508,213)
   glass(8,48,496,194)
   r('#6e634e',16,61,126,146)
   for(let j=0;j<12;j++){
     const x=184+j*16,y=205-9*j
     r('#775443',x,y,128-j*4.4,11)
     r('#ebd6b7',x,y,128-j*4.4,3)
     r('#84442f',x+3,y-66,4,66)
     r('#81402d',x,y-66,18,6)
   }
   r('#8fabc266',7,49,495,199)
   for(const x of [6,127,254,379,504])r(ink,x-3,46,6,210)
   for(const y of [146,151])r('#fffef6ab',7,y,496,2)
   bright('Tramontana',396,147,153,16,'#ebeee5','Georgia')
 }else if(id==='secretos-de-india'){
   wall(white)
   pane(9,65,494,135,white,4)
   doors(195,65,118,190,white)
   for(const u of [14,326]){
     for(let j=0;j<5;j++){
       const x=u+j*34,col=sorbet[j+(u===14?2:0)]
       r(sand,x+12,69,2,13)
       r(col,x+5,82,18,56)
       r(col,x,86,28,12)
       r(col,x+2,126,24,49)
       r(sand,x+6,115,16,6)
       r(sand,x+2,166,24,6)
     }
     louvre(u,189,168,53,pale)
   }
   beam(61,6,390,51,'#aa8036')
   // The yellow valance, lettering and hangers are on the awning at
   // the outer edge of the porch. Inside, keep the smaller shop name.
   bright('INDIA',256,32,113,18,'#fff0c1','Georgia')
 }else if(id==='saona'){
   wall('#e5d7c2')
   pane(3,63,506,185,bronze,8)
   doors(194,64,124,191,wood)
   for(const x of [22,85,155,359,418,477]){
     r(oak,x,60,1.8,42)
     oval('#c89865',x,104,15,12);oval(sand,x,110,14,5)
   }
   for(const x of [2,326]){
     r(sand,x,178,180,69)
     for(let i=0;i<27;i++)r('#866649',x+2+6.6*i,183,2,58)
   }
   beam(0,0,512,58,white)
   bright('SAONA',256,30,212,41,sea)
 }else if(id==='cosa-mia'){
   // Cosa Mia, Ferrandis Salvador 16. The lettering sits on a pale
   // salmon-painted band above the white grilles facing the garden.
   wall('#f6e8d6')
   pane(11,63,490,179,white,8)
   doors(209,65,94,189,white)
   for(const a of [12,309]){
     for(let i=0;i<24;i++)r('#f3ece0',a+8*i,63,1.79,174)
     for(const y of [83,181,222])r(white,a,y,190,2)
     r('#dbcaae',a,237,190,13)
   }
   beam(2,4,508,53,'#efcabb')
   write('RISTORANTE',81,31,123,20,wood,'Georgia')
   write('ITALIANO',174,31,63,15,wood,'Georgia')
   bright('COSA MIA',301,31,152,31,'#633229','Georgia')
   write('PIZZERIA',443,31,100,21,wood,'Georgia')
 }else if(id==='habanero'){
   wall('#353234')
   pane(17,68,470,169,iron,4)
   doors(168,72,177,183,iron)
   beam(1,9,510,52,'#242022')
   bright('HABANERO',208,36,357,39,'#e1bc8e','Georgia')
   write('BEACH',441,36,85,18,white)
   for(const x of [14,354])for(let i=0;i<13;i++)r('#77604d',x+11*i,137,8.5,118)
   lamp(152,109);lamp(356,109)
 }else if(id==='hanei-kibin'){
   // No street advertising visible at the studio's listed address.
   wall('#e8d0bc')
   louvre(15,86,224,145,'#e1dbcd')
   pane(304,54,170,196,white,2,true)
   lamp(279,87)
   beam(252,103,43,35,white)
   write('10',273,121,36,26,sea,'Georgia')
   for(const x of [11,137,223,493])leaves(x,232)
 }else if(id==='viceversa'){
   wall('#94634c')
   for(let j=0;j<13;j++){
     r('#d4aa83',0,20*j,512,1)
     for(let k=0;k<12;k++)r('#d4aa83',k*44+j%2*22,20*j,1,20)
   }
   doors(21,62,136,193,wood)
   pane(166,65,331,159,'#6a4132',5,true)
   beam(6,23,200,30,'#785744')
   write('GÉMINIS II',106,38,177,20,white,'Georgia')
   r('#f2dcba',0,0,512,18)
   lamp(229,40);lamp(463,40)
 }else if(id==='rogesmar-gran-av-jaume-i-17'){
   wall(white)
   pane(9,69,195,148,blue)
   for(const y of [83,121,159])housing(20,y,172,34,4)
   doors(214,65,114,190,white)
   r(blue,331,65,64,179)
   pane(404,73,87,82,blue)
   beam(4,4,504,55,blue)
   r(white,9,9,310,45)
   bright('ROGESMAR',164,32,293,39,blue,'Georgia')
   write('INMOBILIARIA',415,22,164,17,white)
   write('ADMINISTRACIÓN',415,42,164,15,white)
   r(blue,405,168,71,34);r(pale,412,177,57,4)
 }else if(id==='vicente-bayo'){
   wall('#e9d7c3')
   pane(30,81,273,158,iron,2)
   for(let j=0;j<3;j++)housing(43,92+44*j,248,39,5)
   doors(313,81,164,174,slate)
   beam(17,13,477,59,white)
   for(const [x,y,col] of [[52,43,iron],[72,27,slate],[72,59,slate],[92,43,iron]]){
     c.save();c.translate(x,y);c.rotate(Math.PI/4);r(col,-10,-10,20,20);c.restore()
   }
   write('VICENTE BAYO',294,34,345,34,iron)
   r(ink,249,51,245,21);write('INMOBILIARIA',372,62,207,14,white)
 }else if(id==='pizzeria-l-etrusquino'){
   wall('#fcf5e4')
   pane(4,51,504,185,iron,4)
   ceramics(9,153,247,90,17)
   r(wood,2,143,266,10)
   doors(316,66,167,189,iron)
   for(const x of [53,123,192,261]){
     r(ink,x,52,2,41)
     oval('#dbc08c',x+1,91,16,13);oval(sand,x+1,96,16,5)
   }
   beam(10,4,492,52,'#332c28')
   write('PIZZERÍA',256,18,144,15,white)
   bright('L’ETRUSQUINO',256,37,335,28,white,'Georgia')
   oval(red,57,28,17);oval(lime,450,28,17)
 }else if(id==='maui-sup-surf'){
   wall('#f8f6e8')
   r('#56b9b3',38,35,242,219)
   beam(18,42,480,12,white)
   r('#f8f6e8',278,54,32,201)
   pane(71,79,107,126,white,2)
   for(let j=0;j<13;j++)r(iron,75+8*j,81,1.7,128)
   doors(307,55,142,201,'#dbd7c8')
   beam(193,83,60,58,white)
   r('#238b90',196,85,54,54)
   write('SUP',223,105,47,19,white)
   write('SURF',223,124,49,12,white)
   for(let j=0;j<3;j++){
     const x=15+j*19
     oval('#20303366',x+2,170,11,81)
     oval([fire,white,gold][j],x,165,10,82)
     r(blue,x-7,143,14,9)
     r(white,x-7,161,14,7)
   }
   for(let j=0;j<5;j++)r(pale,281,64+29*j,16,6)
   r('#56b9b3',38,2,242,42)
   write('ESCUELA DE SURF',157,25,181,15,white)
   write('308',380,32,63,22,slate)
   leaves(480,237)
 }else if(id==='mares-benicassim'){
   wall('#f6f0dc')
   doors(34,54,156,201,slate)
   pane(188,58,86,172,iron)
   r('#314c2f',275,14,222,230)
   for(let j=0;j<72;j++){
     const x=283+j%12*18,y=33+36*Math.floor(j/12)
     oval(j%3?'#3e5a36':'#253923',x,y,6,12)
   }
   oval('#cfb680',386,111,65,62)
   write('Mares',386,111,114,36,wood,'Georgia','italic')
   r(wood,265,54,3,44);oval(sand,266,99,19,17)
   leaves(306,232);leaves(479,231)
 }
}

export function plazaTrim({id},b,depth){
 const post=(color,xx,top=64,w=5)=>{for(const x of xx)b(color,x,(top+255)/2,.098,w,255-top,.131)}
 const sill=(col,x,y,w,z=.24,h=6)=>b(col,x,y,z*.5,w,h,z)
 function canopy(color,y,d,x=256,len=500){
   const z=Math.min(d,Math.max(depth,.32))
   b(color,x,y,z*.5,len,5,z,0,.115)
   b(color,x,y+9,z-.017,len,10,.041)
   for(const k of [-1,1])b(white,x+k*(len*.5-5),y-2,z*.5,4,4,z,0,.115)
 }
 sill(white,256,2,511,.186,4)
 if(id==='b-v'||id==='audire'){
   post(white,[11,499],62,7)
   sill(white,256,61,499,.271,4)
   if(id==='b-v')sill(white,338,234,303,.232)
   else sill(pale,89,222,159,.262)
 }else if(id==='farmacia-saura'){
   post(white,[26,246,493],68,6)
   sill(pine,256,61,491,.187,4)
   sill(pale,375,225,233,.249)
   for(const u of [121,151])b(slate,u,155,.181,5,46,.086)
 }else if(id==='centro-veterinario-maria-pardo'){
   post('#efe2c9',[55,135],36,12)
   post(iron,[227,287],86,4)
   sill('#efe2c9',95,36,95,.194,14)
   for(const [x,y,w] of [[184,182,63],[418,225,154]])sill(pale,x,y,w,.197,5)
 }else if(id==='consum-torre-sant-vicent'){
   post(slate,[65,314],71,6);sill('#909391',256,67,512,.207)
   b(slate,454,222,.263,30,69,.477)
 }else if(id==='giulianis-beach'){
   post(white,[17,492],72,10);sill(blue,256,69,512,.295)
 }else if(id==='heladeria-lolin'){
   post(white,[7,321,496],60,6)
   sill(lime,256,59,509,.268,4)
   sill(white,166,196,291,.517)
 }else if(id==='el-sol-torre-sant-vicent'){
   post(white,[11,273,496],60,6)
   sill(sea,255,53,457,.42,4)
   sill(white,140,232,258,.289)
 }else if(id==='la-garnatxa-del-mar'){
   post(oak,[6,181,337,506],60,7)
   sill(wood,256,60,510,.36)
   for(const u of [57,121,393,457])b(sand,u,115,.192,22,12,.276)
 }else if(id==='angelo-torre-sant-vicent'){
   post(red,[11,292,503],62,9)
   canopy(red,67,1.19)
   sill(white,155,185,267,.465)
 }else if(id==='torreon'){
   post(sand,[8,180,334,503],66,9)
   sill(white,256,65,511,.36)
   for(const u of [87,424])sill(white,u,151,157,.347,7)
 }else if(id==='hotel-tramontana'){
   post(ink,[6,127,254,379,504],42,4)
   sill(iron,256,32,511,.588,17)
   sill(pale,256,254,508,.371,4)
 }else if(id==='secretos-de-india'){
   post(white,[6,188,320,506],62)
   sill(gold,256,56,397,.209,4)
   for(const u of [98,411])sill(white,u,189,173,.228)
 }else if(id==='saona'){
   post(bronze,[3,193,319,506],61)
   sill(white,256,58,509,.317,5)
   for(const u of [91,415])sill(sand,u,179,174,.304)
 }else if(id==='cosa-mia'){
   post(white,[8,204,308,504],61,7)
   sill(white,256,57,510,.24,5)
   for(const x of [104,408])sill(sand,x,237,183,.229)
 }else if(id==='habanero'){
   post(iron,[11,161,352,493],66,9)
   sill(iron,256,63,512,.303)
   for(const u of [85,426])sill(wood,u,137,156,.302)
 }else if(id==='hanei-kibin'){
   post(white,[300,477],54,7)
   sill(white,125,83,234,.197)
   canopy('#dbcbb1',45,.814,386,189)
 }else if(id==='viceversa'){
   post(wood,[18,161,498],62,6)
   sill('#e4d1aa',256,16,511,.41)
   sill(wood,329,223,341,.231)
 }else if(id==='rogesmar-gran-av-jaume-i-17'){
   post(blue,[8,202,331],61)
   sill(blue,256,58,506,.29)
   sill(blue,106,218,196,.244)
   b(blue,440,187,.173,70,37,.321)
 }else if(id==='vicente-bayo'){
   post(slate,[27,306,480],80,7)
   sill(iron,256,75,488,.292,4)
   sill(white,165,240,279,.239)
 }else if(id==='pizzeria-l-etrusquino'){
   post(iron,[2,308,503],60,5)
   sill(iron,256,56,497,.246,4)
   sill(wood,135,147,264,.453,10)
 }else if(id==='maui-sup-surf'){
   post(white,[34,281,452],55,7)
   sill(white,255,41,390,.26,6)
   sill(white,125,208,117,.37,7)
 }else if(id==='mares-benicassim'){
   post(slate,[31,191,273],54,5)
   sill(white,149,51,257,.29)
   for(const x of [304,470])b(wood,x,225,.2,39,45,.345)
 }
}
