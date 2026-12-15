// The fronts along the sunken galleries use the same local coordinates
// as their relief, in a 512 × 256 design grid seen from the courtyard.
const white='#fbfaf3',cream='#f3e7d2',ocean='#175482',sea='#2a7f75',ink='#24282b',crimson='#bd313b'
const leaf='#527638',pink='#ce4a71',teal='#158b87',ochre='#e6ae4f',wood='#ae683b'
const colours=['#ec9341','#e44859','#17a698','#733466','#e7c657','#2875b3','#faf3dc','#6e9340']
const clothes=['local-souvenirs','360-on-air','regalos-eva','souvenirs','dolores-cortes-playa','bazar-pinilla','isa','la-costa-souvenirs']
const cool=['stivan','angelo-eurosol','los-jijonencos-ferrandis-salvador']
const picnic=['pizzeria-san-luis','la-rosa-de-los-vientos','pinguin-s','villalmar','belumar','la-goldonera']
export function eurosolElevation(id,{c,paint,window,text,oval,leaves}){
 const write=(s,x,y,w,k,col,weight='bold',face='Arial')=>text(s,x,y,w,weight+' '+k+'px '+face,col)
 const band=(col,top,h)=>paint(col,0,top,512,h)
 const fill=col=>band(col,0,256)
 const frame=(x,w,metal=white,y=72,h=184)=>{
   paint(metal,x,y,w,h)
   window(x+4,y+5,w-8,h-8)
   paint('#181d2444',x+4,y+6,w-8,8)
 }
 const entry=(x=209,w=94,col=white)=>{
   frame(x,w,col)
   const m=x+w/2
   paint(col,m-2,75,4,179)
   for(const k of [-1,1])paint('#eadcc2',m+6*k-1,151,2.4,29)
   paint(col,x+2,228,w-4,9)
 }
 const bulbs=(x,y,n,gap)=>{
   for(let j=0;j<n;j++){
     oval('#f5b65722',x+j*gap,y,9,10)
     oval('#ffe8a6',x+j*gap,y,4,4.2)
   }
 }
 const poly=(col,...p)=>{
   c.beginPath();c.moveTo(...p[0])
   for(const q of p.slice(1))c.lineTo(...q)
   c.closePath();c.fillStyle=col;c.fill()
 }
 const drinks=(x,y,n)=>{
   for(let j=0;j<n;j++){
     const a=x+j*10,col=colours[(j+y)%8]
     paint(col,a,y-18,8,18);paint(col,a+2,y-23,4,7)
     paint(cream,a,y-12,8,7)
   }
   paint('#ce9960',x-3,y,n*10+6,3)
 }
 const menu=(x,y,w,cap='MENÚ')=>{
   paint('#906341',x,y,w,84);paint('#263b3b',x+3,y+3,w-6,78)
   write(cap,x+w/2,y+16,w-12,14,'#ffe49e','bold','Georgia')
   for(let j=0;j<6;j++){
     paint(j%3?cream:'#e88657',x+9,y+29+j*8,w*(.48+j%3*.052),1.6)
     paint(cream,x+w-14,y+29+j*8,6,1.6)
   }
 }
 const sale=(x,y,name,col)=>{
   paint(col,x,y,69,55)
   write(name,x+34,y+19,61,14,white)
   write('%',x+34,y+39,61,22,white)
 }
 const sun=(x,y,r,k=ochre)=>{
   for(let j=0;j<16;j++){
     const a=j*Math.PI/8
     const edge=(t,f)=>[x+r*f*Math.cos(t),y+r*f*Math.sin(t)]
     poly(k,edge(a-.136,.55),edge(a+.1,1),edge(a+.13,.53))
   }
   oval(k,x,y,r*.54)
 }
 const villa=(a,b,w,h,j)=>{
   paint('#faf1e3',a,b,w,h)
   paint(j%2?'#87c5d5':'#729bb3',a+3,b+3,w-6,h*.51)
   paint('#ece0c5',a+w*.175,b+7,w*.66,h*.34)
   for(let i=1;i<=3;i++)paint('#527886',a+w*.204*i,b+10,w*.137,5)
   paint(ink,a+3,b+h*.68,w*.61,1.7)
   paint(ocean,a+3,b+h*.82,w*.42,2.1)
 }
 const hats=(x,y,n)=>{
   for(let j=0;j<n;j++){
     const u=x+j*37,t=j%2?'#c79358':'#e0c383'
     oval(t,u,y,18,6);oval(t,u,y-5,10,9);paint('#59392a',u-10,y-4,20,3)
   }
 }
 const garments=(a,n,dy,step,pool=false)=>{
   paint('#dac59d',a-step*.55,dy-9,n*step,3)
   for(let j=0;j<n;j++){
     const x=a+j*step,col=colours[(j+a+2)%8],r=step*.42
     paint('#dbc6a0',x,dy-8,1,7)
     if(pool){
       oval(col,x-r*.51,dy+13,r*.47,10);oval(col,x+r*.51,dy+13,r*.47,10)
       for(const k of [-.61,.61])paint(col,x+k*r,dy,2,11)
       poly(col,[x-r,dy+30],[x+r,dy+30],[x,dy+48])
     }else{
       poly(col,[x-r*.36,dy],[x+r*.36,dy],[x+r*1.12,dy+7],[x+r*.82,dy+21],[x+r*.58,dy+16],
         [x+r*.71,dy+47],[x-r*.71,dy+47],[x-r*.58,dy+16],[x-r*.82,dy+21],[x-r*1.12,dy+7])
       oval('#344043',x,dy,4.2,3.8)
       paint('#fff9dc70',x-r*.54,dy+23,r*1.08,4)
     }
   }
 }
 const goods=(x,n,veg)=>{
   for(let k=0;k<3;k++){
     const y=219-k*39
     paint('#79422c',x,y-26,n*15,34)
     for(let j=0;j<n;j++)for(let r=0;r<2;r++){
       const a=x+j*15+7,b=y-r*13
       oval(veg?[crimson,'#f28a2e',leaf,'#dfba46','#9aa735'][Math.floor(j/4+k)%5]:colours[(j+r+k)%8],a,b,7.2,7)
       oval('#fff1ca6f',a-2,b-2,2.8,1.61)
     }
     paint('#bc844a',x-1,y+1,n*15+2,7)
     for(let j=0;j<2;j++)paint('#fff2d6',x+j*n*7+6,y-4,22,11)
   }
 }
 const glass=()=>{for(const x of [13,305])frame(x,194);entry()}
 fill(white)
 if(id==='boca-pez'){
   const cocoa='#382930',light='#e8ca91'
   fill('#44332c')
   for(let j=0;j<62;j++)paint(j%2?'#845635':'#b97453',j*8.4,4,5.6,244)
   for(const x of [19,327]){
     frame(x,164,cocoa,67,179)
     paint('#826246',x+3,163,158,73)
     for(let i=0;i<5;i++)paint(light,x+6,172+i*12,154,2)
     drinks(x+9,157,15)
     drinks(x+8,124,14)
     bulbs(x+17,86,4,42)
     leaves(x+6,211)
   }
   entry(194,124,cocoa)
   band(cocoa,7,53)
   write('· P · E · Z ·',256,32,197,35,light,'bold','Georgia')
   write('BOCA PEZ',79,33,124,19,light,'normal','Georgia')
   write('MEDITERRÁNEO',431,33,122,16,light,'normal','Georgia')
   for(const k of [-1,1])for(let i=0;i<5;i++){
     const x=256+k*(108+i*6)
     poly(i%2?light:wood,[x,56],[x+k*10,49-i*8],[x+5*k,55])
   }
 }else if(id==='el-punto'){
   fill('#373238')
   paint('#f4ba4e',64,9,384,49)
   paint('#502e28',169,12,174,42)
   write('EL PUNTO',256,25,151,24,white,'900')
   write('C A F É      B A R',256,46,116,11,white)
   for(const x of [32,469])paint(cream,x,27,13,22)
   frame(169,172,'#80674f',70,186)
   for(const x of [173,253,333])paint('#c09c6d',x,72,4,184)
   for(let k=0;k<3;k++)drinks(185,124+k*25,6)
   menu(386,135,81,'CAFÉ')
   bulbs(36,86,12,40)
   leaves(72,243)
 }else if(id==='tacos-3-mexicanos'){
   fill('#974054')
   for(let y=5;y<254;y+=24)for(let x=3;x<512;x+=19)
     paint(['#d06651','#c45552','#ae4151'][(x+y)%3],x,y,17,22)
   band('#6f2e79',3,63)
   paint('#9850a3',82,7,345,54)
   write('TACOS',217,32,205,47,'#ffe196','900','Georgia')
   write('3',355,30,51,59,'#efbb43','900','Georgia')
   write('M E X I C A N O S',236,57,197,11,white)
   for(const x of [48,463]){
     oval('#fff0c1',x,30,25,20)
     paint('#fff0c1',x-15,37,30,18)
     for(const k of [-1,1]){
       oval(teal,x+10*k,31,9);oval('#38283a',x+10*k,31,5)
       oval('#ee7258',x+21*k,21,5)
     }
     oval('#372a3e',x,41,3,2)
     for(let j=-2;j<=2;j++)paint('#673071',x+j*5-1,48,2,6)
   }
   for(const x of [24,285])frame(x,201,'#327c72')
   for(const y of [136,170,205])drinks(40,y,12)
   entry(218,76,'#ecc25c')
   menu(349,125,94,'TACOS')
   for(let x=9;x<508;x+=27){
     const y=83+13*Math.sin(x/512*Math.PI)
     paint(colours[Math.floor(x/27)%8],x,y,22,19)
     oval('#fce0a7',x+11,y+9,4,4)
   }
   leaves(17,250);leaves(495,250)
 }else if(id==='orca-services'||id==='marydor'){
   const orca=id==='orca-services',dark=orca?'#152f63':'#fff7e6'
   fill(dark)
   for(const x of [14,302]){
     frame(x,196,orca?'#223c72':ink,76,151)
     for(let j=0;j<4;j++)for(let k=0;k<3;k++)villa(x+11+44*j,96+41*k,41,38,j+k)
     paint(orca?'#183461':'#85955e',x,224,196,26)
     write(orca?'ORCA SERVICES':'MARYDOR',x+98,237,157,15,cream)
   }
   entry(210,92,orca?'#213f72':'#453932')
   if(orca){
     for(const x of [126,386]){
       write('ORCA',x,26,162,28,'#ecce82','bold','Georgia')
       write('S E R V I C E S',x,50,175,15,'#edcc76')
     }
     oval('#edcf83',256,34,27,20);oval('#102c5e',264,29,25,14)
   }else{
     sun(42,33,26)
     write('inmobiliaria',215,20,232,21,ink,'normal','Georgia')
     write('MARYDOR',204,48,274,35,'#253246','bold','Georgia')
     write('www.marydor.es',422,49,146,17,ocean)
     write('venta · alquiler',422,26,143,16,leaf)
   }
 }else if(clothes.includes(id)){
   const entries={
     'dolores-cortes-playa':['Dolores Cortés',white,ink,'italic bold','Georgia'],
     'souvenirs':['SOUVENIRS','#e7b665',ink],
     'local-souvenirs':['LOCAL   SOUVENIRS','#155e77',white],
     '360-on-air':['360° ON AIR','#e3dfce','#473632','italic bold'],
     'bazar-pinilla':['P I N I L L A',white,'#39736b'],
     'isa':['Isa','#a5ac47',white,'italic bold','Georgia'],
     'la-costa-souvenirs':['LA COSTA','#f3e2cb','#cc6047'],
     'regalos-eva':['Regalos Eva','#4487b0',white,'italic bold','Georgia']
   }
   const [label,bg,fg,weight,face]=entries[id]
   fill(id==='360-on-air'?'#665143':id==='isa'?'#dce4a5':cream)
   band(bg,5,62)
   if(id==='bazar-pinilla'){
     write('moda',47,32,83,25,pink)
     write('complementos',134,36,82,13,'#76955b')
     write(label,258,33,159,35,fg,'900')
     write('souvenirs',390,36,82,15,'#7b9f68')
     write('playa',469,36,64,23,'#d67541')
   }else if(id==='360-on-air'){
     for(const x of [21,78,134,365,424,485])poly('#8d8073',[x-9,24],[x+9,24],[x,39])
   }else if(id==='isa'){
     write(label,151,33,171,47,fg,weight,face)
     write('regalos y souvenirs',347,37,283,24,white,'italic')
   }else{
     write(label,256,id==='la-costa-souvenirs'?27:36,442,id==='360-on-air'?39:37,fg,weight,face)
     if(id==='la-costa-souvenirs')write('ARTÍCULOS DE PLAYA',256,54,258,15,ink)
   }
   glass()
   const swim=id==='dolores-cortes-playa'
   garments(40,5,113,35,swim);garments(328,5,117,36,swim||id==='regalos-eva')
   if(swim||id==='regalos-eva'||id==='360-on-air'){
     for(const x of [54,113,365,442]){
       for(let j=0;j<5;j++)paint(colours[(j+x)%8],x-19,212-7*j,42,6)
     }
     if(id==='360-on-air'){
       paint('#534034',179,8,157,54)
       write('360° ON AIR',256,34,143,21,white,'italic bold')
       paint(white,482,68,24,164)
       for(let j=0;j<6;j++)write('OUTLET'[j],494,83+24*j,17,17,ink)
     }
   }else{
     hats(38,199,5)
     for(let j=0;j<4;j++){
       const a=328+j*44
       oval(ochre,a,195,11,12);oval(ink,a,195,8,10)
       paint(colours[(j+2)%8],a-19,195,37,31);paint('#ffe3a2',a-18,204,36,7)
     }
   }
   for(const x of [15,304])paint(bg,x,224,192,24)
   if(id==='local-souvenirs'||id==='la-costa-souvenirs')sale(35,89,'PLAYA',crimson)
 }else if(cool.includes(id)){
   const ang=id==='angelo-eurosol',st=id==='stivan'
   const col=ang?'#ce3a52':st?'#398cad':'#ae4239'
   fill(st?'#e4f0e2':ang?white:'#cbad93')
   band(white,6,54)
   if(ang){
     write('H e l a d e r í a',125,32,194,30,col,'900')
     write('A n g e l o',384,32,191,34,col,'900')
     paint('#d96394',21,54,470,5)
   }else if(st){
     write('Stivan',160,31,182,46,col,'italic bold','Georgia')
     write('Heladería',363,33,217,33,col,'italic','Georgia')
   }else{
     write('HELADOS',66,32,98,17,ocean)
     write('JIJONENCOS',254,33,253,32,'#952b39','bold','Georgia')
     write('desde 1972',439,32,104,17,ink,'italic')
   }
   for(const x of [14,284]){
     frame(x,212,ang?'#e4b7c1':white,66,190)
     paint('#7199a1',x+5,189,201,57)
     paint('#f3e6cf',x+5,199,201,46)
     for(let j=0;j<6;j++){
       const u=x+8+j*33
       paint('#f2e3cc',u,173,32,14)
       oval([pink,ochre,'#774134',white,'#a4be5c','#d3544f'][j],u+16,175,14,9)
       paint(white,u+8,177,16,11)
       paint(ink,u+11,181,9,1.5)
     }
     bulbs(x+17,86,6,34)
     if(!ang)write(st?'Stivan':'Helados',x+104,218,162,24,col,'italic bold','Georgia')
   }
   const cone=(x,y)=>{
     poly('#e7a449',[x-19,y],[x+19,y],[x,y+51])
     for(const [k,h,bg] of [[-12,0,'#e3869c'],[11,0,cream],[0,-19,'#b5cd74']])oval(bg,x+k,y+h,15,16)
   }
   paint(ang?'#f3bfd1':'#c8dcd7',225,68,59,186)
   cone(255,131)
   if(!ang)cone(417,122)
   else write('HELADOS',254,211,52,11,col)
 }else if(id==='el-sol-ferrandis-salvador'){
   fill('#e4dad0')
   glass()
   band('#b69c8c',54,13)
   paint('#181a21',113,8,288,48);sun(151,31,20)
   write('El Sol',270,32,164,39,white,'bold','Georgia')
   for(const a of [42,337]){
     garments(a,4,125,43)
     hats(a+4,201,4)
   }
 }else if(id==='estanco-benisol'){
   fill('#f7ebd8');glass()
   for(const a of [22,314])for(let i=0;i<7;i++)for(let j=0;j<5;j++){
     const x=a+i*25,y=96+25*j
     paint(colours[(i+j*3)%8],x,y,22,22)
     paint(white,x+1,y+1,19,4)
     paint('#eee6c9',x+3,y+10,11,7)
   }
   paint('#812a32',8,8,255,52);paint('#1c5792',263,8,242,52)
   write('TABACOS',136,34,216,35,'#efca58','bold','Georgia')
   write('LOTERÍAS',384,34,204,29,white)
   band('#b48644',232,24);write('B E N I S O L',256,243,192,17,white)
 }else if(id==='merca-benisol'||id==='frutas-verduras'){
   const market=id==='merca-benisol'
   fill(market?'#e1e4d7':cream);glass()
   for(const x of [19,310]){
     if(!market)goods(x,12,true)
     else for(let j=0;j<4;j++)drinks(x+3,119+30*j,18)
   }
   for(const x of [13,305])paint(market?sea:leaf,x,229,193,23)
   band(market?'#3b7866':'#76934d',4,55)
   if(market){
     write('MERCA',212,25,206,35,white)
     write('B E N I S O L',385,28,139,17,'#e3cf68')
     write('S U P E R M E R C A D O',256,49,222,12,'#f8e696')
     sun(72,32,23)
   }else{
     write('FRUTAS Y VERDURAS',256,32,390,31,white)
     for(const x of [32,478]){
       oval('#f4982c',x,35,16,16);oval('#e5d276',x+8,18,8,4)
     }
   }
 }else if(id==='cabanero'){
   fill('#dad5c6');glass()
   for(const x of [48,152,352,453]){
     oval('#a9885d',x,131,36,49);oval('#acbdb9',x,131,31,44)
     paint('#8c6841',x-36,173,72,5)
     paint('#343338',x-27,182,54,31)
     paint('#baa991',x-4,212,8,18)
     paint('#b3b0a7',x-26,229,52,4)
   }
   band('#27272b',4,56)
   write('CABAÑERO',193,32,301,39,white,'normal')
   write('P E L U Q U E R O S',420,35,132,15,'#f4dbbf')
 }else if(id==='iberian-kebab'){
   fill(ink);glass()
   for(let j=0;j<14;j++)paint('#434145',9+j*36,0,1.5,72)
   write('IBERIAN',286,24,292,34,white,'900')
   write('KEBAB',283,54,202,25,white,'italic bold')
   for(let j=0;j<4;j++)paint(white,68+j*5,12+12*j,51-j*10,8)
   paint(white,91,5,4,60)
   for(let j=0;j<14;j++){
     paint(j%2?'#be7a49':'#d69260',83+j,114+j*5,63-j*2,4.6)
     paint('#f4b170',70,107+j*6,7,5)
   }
   paint('#d5c7ae',110,95,4,16)
   paint('#c5b19c',57,189,111,10)
   menu(348,111,96,'KEBAB')
   bulbs(36,87,9,55)
 }else if(picnic.includes(id)){
   const rosa=id==='la-rosa-de-los-vientos',ping=id==='pinguin-s',bel=id==='belumar',
     san=id==='pizzeria-san-luis',vill=id==='villalmar',gold=id==='la-goldonera'
   const metal=gold?sea:san?ink:white
   fill(rosa?cream:ping?'#c79358':gold?'#426f5a':white)
   for(let i=0;i<8;i++){
     const x=6+i*62.5
     frame(x,62.5,metal,66,190)
     if(i===3||i===4)paint('#dfc389',x+(i===3?53:8),139,3,28)
     else{
       bulbs(x+17,99+i%2*4,2,27)
       paint('#936746',x+11,163,40,44)
       paint(cream,x+3,181,57,13)
       paint('#fff8d5',x+26,162,9,18)
       oval(i%2?pink:leaf,x+29,156,9,6)
     }
     if(ping&&i%2===0)paint('#fffbdd',x,61,6,191)
     if(bel||vill){
       paint(bel?'#e1e7db':'#dee6ed',x,216,63,38)
       for(let j=0;j<31;j++)paint(bel?'#1a8ca1':'#3e76a1',x+2*j,226+Math.sin(j*.209)*5,2.1,13)
     }
   }
   if(rosa){
     band(white,0,61)
     write('La Rosa dels Vents',254,28,272,37,'#24538a','italic bold','Georgia')
     write('PIZZERIA',70,32,101,17,ocean)
     write('RESTAURANT',447,32,99,16,ocean)
     for(const x of [16,495])leaves(x,233)
   }else if(gold){
     paint(white,39,7,432,47)
     write('La Goldonera',256,31,355,36,'#aa4b48','italic bold','Georgia')
     menu(367,99,90,'CAFÉ')
   }else if(san){
     band(ink,3,56)
     oval(crimson,48,31,19);oval(ochre,48,32,14)
     write('SAN LUIS',177,29,209,35,white,'normal','Georgia')
     write('restaurante y pizzería',382,32,193,21,white,'italic')
     menu(42,114,106,'PIZZA')
   }else if(ping){
     band('#ab7343',0,59)
     for(let i=0;i<4;i++)band('#7c5039',i*15,1.5)
     write('RESTAURANTE',151,31,177,19,white,'bold','Georgia')
     write('EL PALMERAL',365,31,172,18,white,'bold','Georgia')
   }else{
     band(bel?'#244f64':white,5,54)
     write(bel?'RESTAURANTE':'VILLALMAR',254,30,301,bel?27:35,bel?white:ocean,'bold','Georgia')
     const word=bel?'MAR':'RESTAURANTE'
     write(word,62,34,92,14,bel?'#b0d7df':ink)
     write(bel?'PLAYA':'ARROCES',448,34,83,14,bel?'#b0d7df':ink)
   }
 }
}

export function eurosolTrim({id},b,depth,width){
 const post=(x,clr=white,y=162,h=185,w=5)=>b(clr,x,y,.113,w,h,.148)
 const rule=(c,y,w=508,z=.109,t=3.4)=>b(c,256,y,z,w,t,.153)
 const blind=(color,end=235,n=2,breaks=false)=>{
   const w=(end*2)/n
   for(let j=0;j<n;j++){
     const x=256-end+w*(j+.5)
     const d=Math.min(depth,id==='el-punto'||id==='orca-services'?.67:.883)
     if(d<.48)continue
     const m=breaks?Math.max(3,Math.floor(width/n/.26)):1
     for(let i=0;i<m;i++)b(i%2?white:color,x+w*((i+.5)/m-.5),72,d*.5+.109,w/m-.72,4.22,d,0,.189)
     b(color,x,80,d+.094,w-1.6,9,.068)
     for(const k of [-1,1])b('#d6d1bc',x+k*(w*.5-2),73,d*.5+.09,2.6,3,d+.03,0,.219)
   }
 }
 const side=id==='pizzeria-san-luis'||id==='iberian-kebab'?ink:id==='la-goldonera'?sea:white
 for(const x of [5,507])post(x,side,130,248,9)
 rule(side,4,505,.15,5.6)
 if(id==='tacos-3-mexicanos'){
   for(const x of [20,218,292,488])post(x,teal)
   rule('#613161',64)
   const n=20
   for(let j=0;j<n;j++){
     const s=(j+.5)/n
     b(colours[(j+3)%8],15+s*482,78+12*Math.sin(s*Math.PI),.326,19,13,.024,Math.cos(s*Math.PI)*.06)
   }
 }else if(id==='el-punto'){
   blind('#9d3440',204,1)
   for(const x of [170,256,340])post(x,wood)
   for(let j=0;j<12;j++)b('#fff3bc',36+j*40,84+Math.sin(j*.39)*5,.48,4.6,5,.051)
 }else if(id==='orca-services'||id==='marydor'){
   if(id==='orca-services')blind(white,237,2)
   for(const x of [12,210,302,500])post(x,id==='orca-services'?'#213c71':ink)
   for(const x of [112,400])b(cream,x,225,.19,193,4,.318)
 }else if(cool.includes(id)){
   for(const x of [12,225,284,500])post(x,white)
   if(id==='stivan')blind('#245c4e',126,1)
   if(id==='angelo-eurosol'){
     for(const x of [25,256,482])for(let j=0;j<6;j++)b('#b2afab',x,19+j*3,.125,25,1.34,.106)
   }else rule(cream,58,503)
 }else if(id==='iberian-kebab'){
   for(const x of [15,208,302,497])post(x,ink)
   for(const x of [34,474])for(let i=0;i<6;i++)b('#a9a798',x+(i-3)*6,164,.135,2.42,179,.049)
 }else if(picnic.includes(id)){
   for(let i=0;i<=8;i++)post(6+i*62.5,side,162,188,4)
   rule(side,63,504,.134,6)
   if(id==='la-goldonera')blind('#289870',250,2)
   if(id==='pinguin-s'){
     rule(wood,4,509,.421,8)
     rule(white,217,506,.137,6)
   }
   if(id==='belumar'||id==='villalmar')rule(ocean,244)
 }else{
   const edge=id==='cabanero'?ink:white
   for(const x of [13,208,302,499])post(x,edge)
   if(id==='dolores-cortes-playa')blind(ink,211,1,true)
   if(id==='isa')blind('#abb944',232,1)
   if(id==='frutas-verduras')blind('#31794b',225,1,true)
   if(id==='regalos-eva')blind('#2967a0',220,1)
   if(id==='estanco-benisol')rule(ochre,58)
   if(id==='360-on-air')rule('#776155',65)
   if(id==='boca-pez'){
     rule('#3c2b26',62,511,.276,5.6)
     for(const x of [9,185,322,501])post(x,'#543728',153,196,9)
   }
   for(const x of [111,400])b(edge,x,225,.113,194,5,.166)
 }
}
