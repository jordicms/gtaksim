import {displayTools,displayTrim} from './shopDraw.js'

const white='#fbfaf3',cream='#ede1c8',stone='#bbb4a9',iron='#343339',black='#17191d',
 red='#c13b34',brick='#ac4935',oak='#956849',gold='#ceaa64',blue='#163e77',ice='#b7d5da',
 silver='#adb6ba',green='#264539',leaf='#649451',sand='#d6b582',grey='#786e65',plum='#4f2924'
const pair=[-1,1]
const blueGrey='#7793b3',fruit=['#da522b','#e59726','#76a34f','#9a4f56','#ffce47']
const fabric=['#cf7564','#dbb98d','#889c98','#d6d3c8','#5f5773','#935954']

export const marketRow={'el-xiquet':dining,'the-phone-shop':phone,'phone-side':phoneWindow,
 multiopticas:optics,'mi-rinconcito':dining,'a-mitges':dress,'bazar-nuevo-siglo':textiles,
 'fruteria-carmen':fruiter,degusto:takeaway,'atmosfera-sport':trainers,amore:tables,
 roots:studio,'roots-side':studio}

export function paintMarketRow(id,tools){
 marketRow[id](displayTools(tools),id)
}

// The two terraces covered in light canvas belong to different blocks.
function dining({wall,r,pane,doors,bright,table,oval,menu,tile,lamp,leaves,write},id){
 const local=id==='el-xiquet'
 wall(local?'#d89678':'#c3c6a9')
 r('#8a7256',0,198,512,58)
 tile(0,198,512,58,27,19,'#4e4b4530')
 if(local){
   pane(11,60,101,176,cream,2);doors(125,57,116,194,oak)
   pane(254,60,232,174,cream,4)
 }else{
   r('#604537',19,43,86,213)
   for(let j=0;j<7;j++)r('#3e3028',25+j*12,56,1.9,197)
   oval(gold,91,157,6,5);write('28',63,32,28,13,iron)
   pane(126,65,215,154,iron,3);doors(352,62,132,188,oak)
 }
 const x=local?254:304
 r(white,x-176,10,352,41)
 bright(local?'El Xiquet':'Mi Rinconcito',x,25,281,28,local?'#8f3227':green,'Georgia','italic')
 write(local?'BAR   RESTAURANTE':'MENÚ   DEL   DÍA',x,42,183,11,oak)
 for(const i of [0,1,2]){
   const u=(local?284:159)+i*75
   table(u,168,56,50,cream);oval(white,u,164,9,3)
   r(green,u+12,146,6,19);r(green,u+14,139,3,7)
 }
 for(const u of [9,502])lamp(u,83)
 leaves(local?50:136,231)
 menu(local?407:240,132,68,106,local?'El Xiquet':'Menú')
}

function phoneCases({r,oval},x,y,w,h,rows=4){
 for(let j=0;j<rows;j++){
   const v=y+h*(j+1)/rows
   for(let k=0;k<6;k++){
     const u=x+w*(k+.5)/6,sw=w/9,sh=h/rows*.83
     r(black,u-sw/2,v-sh,sw,sh)
     r([ice,cream,'#f3dbe5','#7ea6c1','#ad9556','#b18f82'][(j*3+k)%6],u-sw/2+1.3,v-sh+1.6,sw-2.6,sh-4)
     oval(iron,u-sw*.22,v-sh+3.6,1.8,1.8)
   }
   r(silver,x,v,w,2)
 }
}
function phone(t){
 const {wall,r,doors,pane,bright,write,frame}=t
 wall(white);r('#e1ded1',0,2,512,32)
 r('#4c4946',15,29,482,46)
 bright('THE PHONE SHOP',257,50,419,36,'#f05943','Impact')
 pane(53,78,122,162,silver)
 doors(177,77,136,177,iron);pane(314,78,152,163,silver)
 for(const [x,w] of [[56,115],[319,141]]){
   phoneCases(t,x+5,91,w-9,108)
   r(white,x,202,w,36);write('ACCESORIOS',x+w*.5,218,w-10,10,blue)
 }
 for(const x of [6,472])for(let i=0;i<5;i++){
   const y=95+i*28
   frame(silver,x,y,34,25,2)
   r([red,blue,leaf,iron][i%4],x+4,y+3,26,8)
   r(black,x+5,y+15,24,2)
 }
}
function phoneWindow(t){
 const {wall,r,pane,write}=t
 wall(white)
 pane(64,78,399,147,silver,3)
 r('#e5dfd1',0,227,512,29)
 for(const x of [70,203,336])phoneCases(t,x,98,118,110,4)
 write('Telefonía',258,57,243,22,iron)
}

function optics({r,wall,pane,bright,oval,line,tile}){
 wall('#dfdad1');tile(0,0,512,256,59,42,'#72584a2a',false)
 r('#232429',0,14,512,52)
 bright('MULTIÓPTICAS',185,41,302,26,white)
 bright('mō',444,40,74,45,white,'Arial','normal')
 pane(61,67,392,186,black)
 r('#eee5cf',68,75,170,135);r('#dcc8aa',69,210,168,27)
 r('#eadfc34f',335,71,112,178)
 for(let row=0;row<8;row++){
   const y=91+row*14.9
   r('#f8f2dd',69,y+5,166,4)
   for(let j=0;j<5;j++){
     const x=86+j*33
     line(iron,x-5,y-2,x+5,y-2,1.7)
     for(const a of pair){
       oval([iron,black,oak,'#913c3a'][(j+row)%4],x+a*6,y,6,4)
       oval(row%3===0?grey:'#f4e8d8',x+a*6,y,4.2,2.4)
     }
   }
 }
 r(iron,338,67,5,186);r(iron,381,67,4,186)
 r(black,362,99,69,67);r(ice,365,102,63,61)
 oval('#a9917e',399,128,16,19);r(iron,379,121,39,7)
 r('#748741',354,195,79,43);bright('mō',394,215,58,26,white)
}

function dress({wall,r,pane,doors,bright,write,tile,rack,oval,line}){
 wall('#d9c4a4')
 tile(0,0,512,256,75,35,'#68492720',false)
 r(black,13,52,98,200)
 for(let i=0;i<8;i++)r('#45423c',18+i*11,59,2.2,183)
 for(let j=0;j<4;j++)line(iron,18,134+17*j,104,161+17*j,3)
 write('30',62,31,42,19,iron,'Georgia')
 bright('A Mitges',231,29,183,27,white,'Georgia','italic')
 bright('Moda',399,29,118,23,white,'Georgia','italic')
 pane(131,57,126,180,grey);doors(261,57,105,187,grey);pane(367,57,122,180,grey)
 for(const x of [141,373]){
   rack(x,110,101,78,5)
   for(let k=0;k<4;k++){
     const u=x+k*24
     r(fabric[k],u,210-k*3,23,18+k*3)
     r(cream,u,209-k*3,23,3)
   }
 }
 for(const x of [207,429]){
   oval('#dbc19f',x,113,12,16)
   r(oak,x-4,120,8,98)
   const ink=x>315?'#384d45':'#b1815b'
   oval(ink,x,140,19,16);r(ink,x-14,140,28,37);oval(ink,x,171,20,19)
 }
 for(let i=0;i<7;i++)oval('#fff1bd',157+i*52,68,4,3)
}
function textiles({wall,r,pane,doors,bright,write,frame,stock,oval}){
 wall('#a1927f')
 r(red,0,12,512,58)
 bright('BAZAR NUEVO SIGLO',252,30,466,31,cream,'Georgia')
 write('DROGUERÍA    REGALOS    JUGUETES    MENAJE    FERRETERÍA',256,56,485,11,cream)
 doors(27,71,143,180,iron);pane(175,70,234,160,silver,2)
 stock(184,82,216,137,fabric)
 r(red,421,74,76,144);frame(cream,424,77,70,138,1.5)
 for(const [i,t] of ['BOLSOS','MENAJE','REGALOS','JUGUETES','PAPELERÍA','MERCERÍA'].entries())write(t,459,91+i*23,62,10,cream)
 for(const x of [64,278]){
   r(iron,x-2,220,149,22)
   for(let j=0;j<5;j++){
     const y=209-j*12,col=fabric[(x+j)%6]
     r(col,x,y,143,13)
     for(let k=0;k<6;k++)oval('#fbe5be99',x+10+24*k,y+6,3,4)
     r('#3019164f',x,y+11,143,2)
   }
 }
}

function fruiter({r,oval,wall,pane,doors,bright,leaves,line,frame,write}){
 wall('#dfc490')
 r('#ab865e',0,208,512,48)
 doors(389,73,102,181,white);pane(43,71,333,184,cream)
 r('#eee6ca',13,17,486,50)
 bright('FRUTERÍA Y VERDULERÍA',175,45,272,18,'#5b8149')
 bright('CARMEN',397,42,158,29,'#5b8149')
 write('11',470,9,24,12,iron)
 for(let row=0;row<5;row++){
   const y=114+row*24
   for(let j=0;j<4;j++){
     const x=88+j*60
     r('#96704f',x,y,56,28)
     for(let k=0;k<11;k++){
       const u=x+6+k%6*8.6,v=y+5+(k/6|0)*7
       oval(fruit[(row*2+j)%5],u,v,5,5)
       oval('#fffcdc7c',u-2,v-2,1.8,1.7)
     }
     frame(sand,x,y,56,22,2.1)
     r(cream,x+34,y+10,15,9)
   }
 }
 for(const x of [51,359]){
   line(iron,x,132,x,250,6)
   oval(green,x,118,23,23);leaves(x,130)
   for(let i=0;i<3;i++){
     const v=133+i*43
     if(i)for(let k=0;k<5;k++)oval(fruit[k],x-18+k*9,v-4,6,6)
     r(oak,x-25,v,50,21);r(sand,x-25,v,50,4)
   }
 }
}
function takeaway({r,wall,pane,bright,write,diamond,menu,leaves,oval,line}){
 wall('#3f3730')
 pane(12,65,68,186,black)
 for(let j=0;j<6;j++)r(iron,19+j*11,70,2,172)
 for(let i=0;i<25;i++){
   const v=27+9*i
   r(i%4?'#976546':'#a97e5b',98,v,404,8)
   r('#f3c09755',98,v,404,1.1)
 }
 pane(204,70,184,181,iron)
 for(let i=0;i<4;i++){
   const y=102+i*28
   r(oak,210,y,87,28)
   r('#5c3c29',211,y,84,6)
   for(let j=0;j<4;j++)oval(i%2?gold:cream,222+20*j,y,8,4)
 }
 pane(401,70,83,180,black);diamond(405,76,75,159,iron,4)
 bright('DeGusto',281,46,216,34,white,'Georgia','italic')
 write('PARA LLEVAR',280,63,109,9,cream)
 for(let j=0;j<24;j++)r(j%2?white:black,99+j*16.8,9,16.9,13)
 for(const x of [102,488])for(let i=0;i<5;i++)line(i%2?black:white,x,23+i*7,x,29+i*7,8)
 leaves(153,215);menu(322,142,69,106,'Hoy')
}
function trainers({r,wall,tile,bright,write,pane,diamond,oval,line}){
 wall('#a39885');tile(0,0,512,256,57,38,'#55544c49',false)
 pane(14,79,107,172,black);diamond(17,82,101,168,'#80817e71',3)
 write('15',67,72,29,13,iron)
 r(blueGrey,138,20,365,48)
 bright('Atmósfera',222,45,149,25,white,'Arial','normal')
 bright('Sport',339,45,78,25,white,'Arial','normal')
 oval(white,299,43,14,15);line(blueGrey,284,46,310,49,2)
 for(const [j,label] of ['FERMÍN','SPORTS'].entries())write(label,441,36+j*17,91,16,white)
 pane(151,75,342,176,iron);r(grey,272,80,5,165)
 for(let j=0;j<6;j++){
   const y=107+20*j
   r(sand,287,y,131,3)
   for(let k=0;k<3;k++){
     const x=309+k*43
     oval(fabric[(k+3*j)%6],x,y-6,16,5)
     r(white,x-16,y-3,32,2)
   }
 }
 oval(silver,450,116,13,17)
 r(cream,429,132,42,54)
 for(const a of pair){
   line(cream,450+a*19,136,450+a*30,179,10)
   line(blue,450+a*10,185,450+a*13,230,14)
 }
}
function tables({wall,r,pane,doors,tile,write,bright,table,oval,leaves}){
 wall('#c7845f')
 tile(0,0,512,84,13,6,'#eee0bc50')
 r(cream,0,77,412,179)
 pane(26,79,211,172,iron,3);doors(240,78,92,173,iron)
 pane(424,93,76,163,black)
 r('#492e26',0,6,405,63)
 write('CAFETERÍA · RESTAURANTE',202,25,198,13,white)
 bright('AMORE',202,48,176,29,white)
 for(const x of [51,354]){
   oval(gold,x,33,13,17);oval(plum,x,33,11,14);write('A',x,33,16,16,white,'Georgia')
 }
 for(let j=0;j<3;j++){
   oval('#fffef28b',58+69*j,124,11,15)
   table(57+j*69,177,43,57,oak)
 }
 for(const x of [14,359])leaves(x,201)
}
function studio({r,wall,bright,pane,doors,write,line,oval,leaves,tile},id){
 const side=id==='roots-side'
 wall('#dad3c8');tile(0,0,512,256,93,43,'#82776544',false)
 r('#84796e',26,18,460,43)
 if(side){
   pane(26,62,460,186,'#79756b')
   r('#869c967d',31,66,450,178)
   write('ACTIVIDAD FÍSICA  ·  SALUD',256,40,359,15,white,'Arial','normal')
   write('ROOTS',256,155,152,28,cream,'Arial','normal')
   for(let k=-4;k<=4;k++){
     const d=k*9
     line(green,256,135,256+d*1.65,109-Math.cos(k*.8)*10,2.8)
     oval(green,256+d*1.65,108-Math.cos(k*.8)*10,7,5)
     line(green,256,172,256+d*1.86,189+Math.cos(k*.47)*21,3.8)
     line(green,256+d,184,256+d*1.7,210-Math.cos(k)*11,1.8)
   }
 }else{
   doors(27,62,459,190,grey);r('#ece6d471',32,80,448,158)
   bright('ROOTS',256,34,219,30,cream,'Arial','normal')
   write('actividad física y salud',256,52,216,10,cream,'Arial','normal')
   write('17',100,125,37,23,white)
   for(const x of [75,437])leaves(x,216)
 }
}

export function marketTrim(store,b,depth){
 const id=store.panel||store.id,{posts,light,header,shade,knob}=displayTrim(b,depth)
 if(id==='el-xiquet'||id==='mi-rinconcito'){
   const bar=id==='el-xiquet'
   const w=bar?504:382,x=bar?256:315,d=Math.min(depth,1.43)
   posts(bar?cream:iron,bar?[11,112,125,241,254,486]:[126,341,352,484],62,235,5)
   shade(cream,54,d,x,w,'#efe5d2',.154)
   // Rails at the edges of the enclosure. The centre is the path in.
   for(const a of pair){
     b(white,x+w*.486*a,161,d,5,188,.067)
     b(cream,x+w*.46*a,144,d-.05,14,154,.079)
     b(oak,x+w*.46*a,131,d,19,4,.079)
     const end=bar||a===-1
     if(end){
       b(white,x+w*.33*a,232,d-.012,w*.307,43,.063)
       b(white,x+w*.18*a,161,d,5,188,.067)
       b(white,x+w*.33*a,82,d,w*.307,15,.063)
     }
   }
   knob(bar?174:409)
 }else if(id==='the-phone-shop'||id==='phone-side'){
   if(id==='phone-side'){
     posts(silver,[64,197,330,463],77,225,6);header(stone,222,263,401)
   }else{
     posts(silver,[53,174,314,466],77,239)
     header(white,28,255,484,.28);header(iron,75,255,484,.32)
     knob(235);knob(254)
     for(const x of [112,389])header(white,202,x,121,.19)
   }
 }else if(id==='multiopticas'){
   posts(black,[61,341,384,453],66,253,4)
   header(black,65,256,512,.27);header(iron,14);light([101,208,395],7)
   knob(372,168)
 }else if(id==='a-mitges'){
   posts(iron,[13,111],52,252,4)
   posts(grey,[130,256,367,490],58,239,5)
   header(sand,49,312,374,.48)
   for(let j=0;j<7;j++)b('#fff8c4',157+j*52,54,.36,9,5,.084)
   knob(307)
 }else if(id==='bazar-nuevo-siglo'){
   header(red,13);header(red,68);posts(silver,[27,169,410],71,245)
   for(const x of [136,352]){
     b(iron,x,221,.286,149,5,.47)
     for(const a of pair)b(iron,x+63*a,232,.472,4,28,.044)
     for(let j=0;j<5;j++){
       b(fabric[(x+j)%6],x-j%2*4,213-j*12,.287,143-j*3,11,.438-j*.016)
       for(let i=0;i<5;i++)b(cream,x-57+i*26,213-j*12,.506-j*.008,6,6,.007,.57)
     }
   }
   light([87,253,419],6)
 }else if(id==='fruteria-carmen'){
   shade(cream,65,1.27,255,486,cream)
   for(let j=0;j<18;j++)b(cream,26+j*27,82,1.27,19,4,.059)
   posts(white,[390,441,491],72,250,6)
   for(const x of [48,360]){
     for(let j=0;j<3;j++){
       const y=141+j*44
       b(oak,x,y,.245,51,19,.33)
       for(let n=0;n<3;n++)b(j?fruit[j+n]:green,x+n*13-13,y-12,.268,14,j?8:17,.165)
     }
     b(iron,x,192,.186,6,118,.085)
   }
   for(let j=0;j<4;j++){
     const x=117+j*60
     b(oak,x,213,.337,58,47,.564)
     for(let k=0;k<8;k++){
       const v=k%4,u=x-18+12*v
       b(fruit[(j+1)%5],u,187+(k<4?0:-6),k<4?.511:.312,10,9,.122,v%2?.24:-.146)
     }
     b(sand,x,197,.615,59,8,.046)
     b('#614129',x,211,.62,58,4,.048)
     b(cream,x,188,.595,21,8,.029)
   }
 }else if(id==='degusto'){
   header(black,9);posts(iron,[12,80,204,388,401,485],69,248,4)
   for(const [x,w] of [[151,104],[394,12],[498,24]]){
     for(let n=0;n<18;n++)b(n%3?oak:'#855133',x,78+9*n,.101,w,6,.073)
   }
   for(let j=0;j<24;j++)b(j%2?white:black,108+j*16.8,19,.27,16.9,13,.446)
   for(const x of [102,491])for(let i=0;i<4;i++)b(i%2?black:white,x,29+i*7,.112,9,7,.13)
 }else if(id==='atmosfera-sport'){
   header(blueGrey,68,321,365,.296)
   light([152,234,343,461],53)
   posts(iron,[14,121,151,275,492],74,249);knob(256)
 }else if(id==='amore'){
   header(plum,7,203,405,.213);header(plum,68,203,405,.293);light([79,201,321],55)
   posts(iron,[26,95,167,240,331,425,500],79,249,3)
   knob(280);knob(293)
   for(const x of [397,499])b(cream,x,165,.112,9,171,.165)
 }else if(id==='roots'||id==='roots-side'){
   header('#958676',62,256,463,.237);posts(stone,[15,497],14,252,25)
   if(id==='roots'){
     knob(234,167);knob(276,167)
   }else header(grey,246,256,461,.206)
 }
}

// Round off the end of the white balcony as it turns the corner of the
// street. Each strip forms the outside of a quarter-circle.
export function marketBalcony(store,slab,length,bays,level,floor){
 const y=level*floor
 if(store.id==='the-phone-shop'){
   const d=.87,r=.78,edge=length*.5
   const side=store.corner,w=side?store.right-store.left:length
   const x=side?-edge+w*.5:0
   slab(white,x,y+.019,d*.5,w,.148,d)
   slab('#f5f2e7',x,y+.519,d-.043,w,.941,.103)
   slab(white,x,y+1.032,d-.037,w,.053,.141)
   if(!side)for(let j=0;j<8;j++){
     const a=(j+.5)*Math.PI/16
     slab(white,edge+Math.sin(a)*r,y+.5,Math.cos(a)*r,.176,1.007,.161,0,0,a)
   }
 }else if(['a-mitges','amore','roots','fruteria-carmen'].includes(store.id)){
   const flat=store.id==='fruteria-carmen',g=store.id==='amore',width=length-.114
   slab(flat?'#d8c493':g?'#c98662':cream,0,y+.137,.349,width,.252,.78)
   if(flat){
     for(const side of pair)slab('#e6d4ad',side*width*.49,y+level*.5,.34,.11,level,.69)
     slab('#decfa1',0,y+.537,.647,width,.552,.185)
     slab(silver,0,y+level-.3,.5,width,.52,.057)
   }else{
     const posts=Math.ceil(width/.197)
     for(let j=0;j<=posts;j++)slab(iron,width*(j/posts-.5),y+.651,.694,.029,.826,.029)
     for(const h of [.31,.975,1.071])slab(iron,0,y+h,.694,width,.046,.048)
     if(store.id==='roots')for(const s of [-.32,-.07,.26]){
       slab(oak,width*s,y+.402,.52,.36,.25,.25)
       slab(green,width*s,y+.598,.53,.42,.22,.28)
     }
     if(g)slab('#b67355',0,y+.411,.699,width,.33,.109)
   }
 }else return false
 return true
}
