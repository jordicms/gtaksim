// The light timberwork of the reading room and the fabric canopy of
// the café are drawn in 3D. Here the artwork follows their recessed wall.
const white='#fbfaf1',navy='#183f72',aqua='#208889',sky='#27689d',wine='#ad2825',clay='#ae5b3e'
const books=['#b35b38','#43808e','#d89b37','#86a452','#275161','#b44b68','#ecd98c']
export function summerElevation(id,{paint,window,text,oval,shade,leaves}){
 const write=(s,x,y,w,k,col,weight='bold',face='Arial')=>text(s,x,y,w,weight+' '+k+'px '+face,col)
 const fill=(c)=>paint(c,0,0,512,256)
 const shelf=(x,y,n,gap=5)=>{
   paint('#bfa677',x-3,y,n*gap+6,3)
   for(let j=0;j<n;j++){
     const h=12+Math.round(11*Math.abs(Math.sin(j+y)))
     paint(books[(j*3+y)%7],x+j*gap,y-h,gap-1,h)
     paint('#f4ebd899',x+j*gap,y-6,gap-1,2)
   }
 }
 if(id==='biblioteca-del-mar-heliopolis'){
   fill('#faf4dc')
   paint(sky,0,0,512,12)
   paint(sky,0,227,512,29)
   for(const x of [3,485])paint(sky,x,0,24,256)
   for(const x of [39,323]){
     paint(navy,x,74,151,134)
     window(x+6,79,139,123)
     for(const y of [111,141,171,200])shelf(x+12,y,21,6)
     paint(white,x+74,76,6,128)
     paint('#98613e',x-7,207,166,6)
   }
   paint(navy,202,69,108,187);window(210,76,93,174)
   paint(white,255,76,4,175);paint(white,208,183,96,6)
   paint('#dfc797',267,147,4,27)
   write('BIBLIOTECA DEL MAR',256,44,394,29,navy)
   write('H E L I Ò P O L I S',256,64,195,13,sky)
   for(const x of [44,468]){
     oval(navy,x,46,21,18)
     paint(white,x-13,33,12,16);paint(white,x+1,33,12,16)
   }
   leaves(17,248);leaves(495,248)
 }else if(id==='supermercado-kon-tiki'){
   fill(clay)
   for(let y=0;y<226;y+=7)for(let x=(y%2?-13:0);x<512;x+=26){
     paint(['#af5941','#b66144','#c27252','#ad513b'][(x+13+y)%4],x,y,25,6)
   }
   for(const x of [24,121,298,395]){
     paint(white,x,79,92,131)
     window(x+3,84,86,121)
     for(const y of [123,157,191]){
       for(let j=0;j<12;j++){
         const u=x+6+j*6.66
         paint(books[(j+y)%7],u,y-19,5.9,17)
         paint('#fbde8b',u,y-13,5.6,6)
       }
       paint('#ceb494',x+2,y,87,3)
     }
     for(let j=0;j<10;j++)paint('#c2c7bd',x+4+j*9.38,80,1.9,132)
     for(const y of [102,147,190])paint('#d0d5cf',x,y,91,2)
   }
   paint(white,223,76,69,180)
   window(226,83,63,172)
   paint('#c5d0bc',257,84,3,172)
   paint(wine,225,171,67,13)
   paint(wine,7,18,498,52)
   write('SUPERMERCADO   KON-TIKI',256,45,464,38,white,'900')
   for(const x of [2,211,291,496])paint(white,x,72,14,193)
 }else if(id==='bora-bora'){
   fill('#f7eee1')
   paint(aqua,0,206,512,50)
   for(let x=0;x<512;x+=8)paint('#2f7475',x,207,2,49)
   for(const x of [15,135,255,375]){
     paint('#65685e',x,56,112,185)
     window(x+3,59,106,177)
     for(const u of [0,37,74,109])paint(white,x+u,56,3,185)
   }
   for(const x of [14,379]){
     paint('#936746',x,142,117,91)
     for(let j=0;j<16;j++)paint(j%2?'#b0895c':'#d3a875',x+7.28*j,160,6.12,71)
     paint(white,x-2,146,119,11)
     paint(shade('#aed8d2','#658b85',100,142),x,112,116,31)
     for(let j=0;j<10;j++)oval(['#ffd898','#a76952','#fcc3ac','#9fc67f'][j%4],x+6+j*11.57,131,5.76,8)
   }
   write('BORA  ~  BORA',256,28,253,41,navy,'bold','Georgia')
   write('CAFETERÍA',73,34,97,18,aqua)
   write('HELADERÍA',433,34,97,18,aqua)
   for(const x of [131,368])leaves(x,250)
 }else if(id==='2000'){
   fill('#e7e1d3')
   // The lettering at the far end of the white frame is repeated on
   // the glass below. Two neighbouring entrances share the terrace.
   for(let j=0;j<11;j++){
     const x=5+j*46
     window(x,52,43,198)
     paint('#98bfc11f',x+3,63,38,172)
     paint(white,x,151,43,4)
     if(j%3===0)paint('#ded1bc',x+34,137,3,41)
   }
   write('Pizzería  Arrocería',163,24,176,25,navy,'italic bold','Georgia')
   write('2000',287,22,76,31,navy,'bold','Georgia')
   write('TASCA',409,13,70,13,navy)
   write('EL POLLO',409,32,115,22,wine)
   for(const x of [51,453])leaves(x,241)
 }else if(id==='il-tartufo'){
   fill('#f1eee0')
   for(const x of [9,136,263,390]){
     paint('#5c5343',x,63,116,188)
     window(x+5,70,106,177)
     for(const u of [0,36,72])paint('#5d5643',x+4+u,66,2,183)
     for(const u of [28,79]){
       oval('#efbe6b',x+u,103,7,13)
       paint('#815938',x+u-1,70,2,27)
     }
     paint('#f4ecce',x+4,176,107,27)
     for(let j=0;j<12;j++)paint(j%2?'#37674f':'#a1be91',x+6+j*8.6,176,8,7)
   }
   write('Il Tartufo',256,28,192,42,'#913c2b','italic bold','Georgia')
   for(const x of [79,421])write('RISTORANTE  ITALIANO',x,37,129,15,'#272b2c')
   paint('#879768',0,57,512,7)
 }else if(id==='sara-tiendas'){
   fill('#dfc7a2')
   paint('#6d3e2e',12,62,482,190)
   window(18,70,471,176)
   for(let i=0;i<5;i++){
     paint(['#d77831','#deb65f','#afd2bf','#b73d2b','#92755b'][i],322+i*31,101,28,72)
     write('PRENSA',335+i*31,109,26,8,navy)
   }
   for(const y of [146,176,208])shelf(40,y,23)
   paint('#e0c799',22,208,158,37)
   paint(white,310,175,182,71)
   for(const x of [353,445]){
     oval('#a16b37',x,206,29,25);oval('#e2a53a',x,206,27,22)
     for(let i=0;i<17;i++)oval(books[i%7],x+18*Math.cos(4*i),206+12*Math.sin(i),3,3)
   }
   paint('#b64351',6,5,500,58)
   write('Sara Tiendas',137,30,242,39,white,'italic bold','Georgia')
   write('Pescados   ·   Mariscos   ·   Bodega',379,24,214,16,white)
   write('Comidas para llevar   ·   Prensa',379,46,216,16,white)
   paint('#332a28',189,66,73,137);write('PAELLAS',225,81,69,14,white)
   for(let i=0;i<6;i++)paint('#ded7c7',202,100+i*16,i%2?34:49,4)
 }else if(id==='acta2'){
   fill('#e8dbc1')
   paint('#7a6a4d',8,60,496,191)
   for(const x of [19,176,336]){
     window(x,73,149,167)
     for(const y of [98,136,174])for(let i=0;i<4;i++){
       const t=x+7+i*34
       paint('#eae4d7',t,y,28,32);paint('#91a6b0',t+3,y+3,22,13)
       paint('#534d48',t+4,y+20,20,2);paint('#534d48',t+4,y+25,14,2)
     }
   }
   paint('#334863',28,6,448,49)
   write('acta2',135,30,153,42,white,'bold')
   write('ADMINISTRACIÓN DE FINCAS',339,39,239,14,white)
   leaves(36,246);leaves(471,246)
 }else if(id==='orange-costa-sl'){
   fill('#244686')
   window(19,63,263,152)
   paint(shade('#97cfe2','#6993bc'),31,73,235,114)
   for(let j=0;j<7;j++){
     paint(j%2?'#dbc9b2':'#eee7ce',33+j*33,80+j%3*8,32,69)
     for(let k=0;k<5;k++)paint('#466681',35+j*33,98+k*9,26,5)
   }
   paint('#38a6ce',31,149,235,45);oval('#93ddee',160,173,81,13)
   window(313,61,125,190)
   paint('#d3d9d3',374,61,5,196);paint('#ef852c',453,40,59,172)
   write('APARTAMENTOS  PLAYA',145,38,211,16,white)
   write('orangecosta',375,26,183,31,white)
   oval('#ee7724',463,11,6)
   paint('#ed8537',285,130,21,24);paint(white,286,91,19,30)
   write('Benicàssim',376,46,132,11,white)
 }else if(id==='columbretes'){
   fill(white)
   window(13,57,486,129)
   for(let i=0;i<36;i++){
     const x=20+13*i
     paint([aqua,'#847558','#458256','#cfaa73'][i%4],x,101-i%3*4,9,23+i%3*4)
     paint(white,x,111,9,6)
   }
   for(const y of [123,165])paint('#ba855c',12,y,488,6)
   for(let x=0;x<512;x+=13)paint(x%2?'#e1ccac':'#cfae82',x,184,12,72)
   paint(white,0,180,512,11)
   write('Columbretes',256,29,357,47,'#20667c','italic bold','Georgia')
   for(const x of [76,268,450]){
     paint('#8d6035',x,56,2,18)
     oval('#b3895a',x,81,26,13)
     for(let k=0;k<3;k++)paint('#735038',x-24,78+k*4,49,2)
   }
 }else if(id==='alemi'){
   fill('#e2d6c4')
   for(const x of [19,204,315])window(x,72,x===204?101:176,178)
   for(const x of [34,331]){
     for(let j=0;j<6;j++){
       const c=['#d09a66','#efe6cf','#ca6749','#e3bc9c','#657b77','#e8d099'][j]
       paint(c,x+j*24,101,23,106-j%3*9);paint('#28180524',x+j*24+16,101,5,102-j%3*9)
     }
   }
   paint('#49716b',7,12,498,49)
   write('Alemi',256,36,192,43,white,'italic bold','Georgia')
 }else if(id==='tasca-el-pollo-186'){
   fill('#e6e1d8')
   write('Tasca',172,38,115,34,navy,'bold','Georgia')
   write('EL POLLO',318,38,165,33,wine,'bold','Georgia')
   for(let i=0;i<3;i++){
     const x=12+166*i
     window(x,78,155,161)
     for(let j=0;j<40;j++)paint(j%2?'#abaeac':'#bcbdb8',x,78+j*4,156,3.8)
     paint('#7c806d',x,234,155,6)
   }
 }else if(id==='peluqueria-estetica-unisex'){
   fill('#eee9dd')
   for(const x of [12,201,321]){
     const w=x===201?111:179
     window(x,61,w,187)
     if(x===201)continue
     oval('#d1d1c5',x+89,129,47,51)
     oval('#739098',x+89,129,41,46)
     paint('#282628',x+49,175,77,39);paint('#b9ad9c',x+80,214,14,25)
   }
   paint('#512d40',5,5,502,45)
   write('PELUQUERÍA  ·  ESTÉTICA UNISEX',256,27,447,26,white)
 }else if(id==='cesar-ruiz'){
   fill('#eadac2')
   paint('#233650',8,9,497,48)
   write('CÉSAR RUIZ',148,34,261,40,white)
   write('INMOBILIARIA',387,37,154,22,'#ecc582')
   window(20,68,295,170);window(327,68,163,188)
   for(const x of [38,127,216])for(const y of [83,132,181]){
     paint(white,x,y,76,46);paint('#46889f',x+5,y+5,65,21)
     paint('#5e4943',x+5,y+29,66,3);paint('#5e4943',x+5,y+36,54,3)
   }
   paint('#cdad7f',340,125,6,57)
 }
}
export function summerTrim({id},b){
 const post=(x,c=white,w=6)=>b(c,x,132,.13,w,248,.204)
 if(id==='biblioteca-del-mar-heliopolis'){
   for(const x of [13,499])post(x,sky,21)
   for(const x of [203,309])b(navy,x,162,.131,6,183,.146)
   for(const x of [115,397]){
     b('#ab734e',x,210,.223,161,7,.37)
     b(white,x,140,.111,5,129,.119)
   }
   b(sky,256,7,.116,510,9,.212)
 }else if(id==='supermercado-kon-tiki'){
   for(const x of [9,215,295,503])b(white,x,163,.246,13,185,.46)
   for(const x of [69,166,344,441]){
     b('#d5c3a9',x,212,.165,97,8,.296)
     for(let j=-4;j<=4;j++)b('#afb9b5',x+j*9.4,143,.148,1.38,124,.048)
   }
   b('#772e27',256,12,.222,505,6,.367)
   b(wine,256,71,.153,502,3,.18)
 }else if(id==='bora-bora'){
   for(const x of [9,132,253,372,500])b(white,x,149,.119,5,190,.149)
   for(const x of [73,437]){
     b(white,x,148,.281,115,8,.46)
     b('#5a9290',x,239,.124,114,10,.149)
   }
   b(navy,256,5,.159,511,9,.255)
 }else if(id==='2000'){
   for(let i=0;i<12;i++)b(white,4+45.8*i,152,.124,3,204,.16)
   b(white,256,51,.127,507,6,.16)
 }else if(id==='acta2'||id==='cesar-ruiz'){
   for(const x of id==='acta2'?[13,171,332,492]:[14,321,496])b('#aba598',x,157,.12,6,184,.174)
   b(white,256,64,.103,509,6,.139)
 }else if(id==='sara-tiendas'){
   for(const x of [10,185,304,495])b('#6e4534',x,156,.166,7,189,.212)
   b('#a33c46',259,6,.186,501,8,.214)
   b(white,256,64,.184,511,4,.228)
 }else if(id==='il-tartufo'){
   for(const x of [7,130,257,384,507])b('#56483e',x,156,.116,6,197,.156)
   b('#3b5639',256,59,.152,510,4,.229)
 }else if(id==='columbretes'){
   for(const x of [7,506])post(x,white,13)
   b('#caaf87',256,189,.242,499,9,.443)
   b(white,256,179,.273,497,7,.494)
 }else if(id==='orange-costa-sl'){
   for(const x of [12,289,307,444])b('#1a3871',x,152,.151,9,196,.213)
   b('#b5bdcc',375,157,.128,4,183,.125)
   b(white,379,250,.16,142,8,.219)
 }else{
   for(const x of [9,502])post(x,white,11)
   b(white,256,66,.122,511,5,.173)
   if(id==='tasca-el-pollo-186')for(const x of [175,337])b(white,x,161,.148,7,177,.18)
   if(id==='peluqueria-estetica-unisex'||id==='alemi')for(const x of [199,315])b('#bcafa2',x,158,.118,5,179,.128)
 }
}
