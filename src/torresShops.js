import {bicycle} from './albenizShops.js'
import {displayTrim,grille} from './shopDraw.js'
const milk='#f8f6ec',bone='#ead8ae',wheat='#f4d492',ash='#a3a09a',slate='#505357',
 coal='#272a2e',glass='#92a6ac',pine='#20433b',mint='#446b5a',stone='#92877a',
 red='#c9362b',brick='#c57551',zinc='#c4c6c3',honey='#e9bf48',navy='#225786',blue='#397eb7'
const pair=[-1,1]
export const torresPanels={
 enredados:salon,'masia-rincon':lowGlass,'masia-bajo':lowGlass,'33studio':masia,
 'masia-garaje':shutter,'masia-lamas':lowGlass,'masia-pisos':sashes,
 'evian-zocalo':cellar,'evian-chaflan':cellar,'evian-terrazas':terraces,
 mitacci:atelier,'evian-garaje':shutter,'evian-cierre':shutter,'evian-portal':hall,
 'evian-ventanas':panes,'tintoreria-les-torres':laundry,'torres-lunas':laundry,
 'torres-portal':hall,'torres-persiana':shutter,'torres-pisos':apartments,
 'aigua-sens':spa,'spa-lamas':spa,'spa-placa':spa,
 ujibike:cycles,'uji-tienda':cycles,'uji-banda':cycles,'uji-vado':shutter,'uji-lateral':cycles
}
function render({wall,r,tile},width=54){
 wall(bone)
 r('#e2c89b',0,141,512,102)
 r('#c2ac86',0,135,512,6)
 tile(0,145,512,95,width,33,'#88765a66',false)
 r(stone,0,231,512,25)
 for(const y of [8,17,26])r(slate,0,y,512,5)
}
function salon(t){
 const {r,doors,bright,oval,line,write}=t
 render(t,128)
 r('#5d6260',4,43,504,209)
 doors(23,91,456,161,milk)
 for(const x of [126,379]){
   r('#818b8dd6',x-94,96,194,148)
   oval('#607678',x,153,41,37);oval('#b8c2bd',x,153,35,31)
   r('#e9d8bd',x-70,183,140,4)
   for(let j=0;j<4;j++)r([mint,zinc,brick,milk][j],x-62+j*23,167+j*2,16,16-j*2)
   r('#cedeeb4f',x-94,192,185,44)
   for(const s of pair)line(milk,x-s*28,227,x+s*24,199,3)
   for(const s of pair){oval(milk,x+s*21,224,13,6);oval(slate,x+s*21,224,7,3)}
 }
 bright('Enredados',256,61,440,39,milk,'Georgia','italic')
 write('P E L U Q U E R Í A',257,84,290,9,milk)
}
function lowGlass(t,id){
 const {r,pane,frame,write,blind,line,oval}=t
 const corner=id==='masia-rincon',long=id==='masia-lamas'
 render(t,long?38:61)
 if(corner){
   for(const [x,w] of [[11,137],[167,169]]){
     pane(x,48,w,181,milk)
     r('#757e80ec',x+4,52,w-8,173)
     line('#948f822b',x+13,164,x+w-24,70,21)
     r(milk,x,218,w,5)
   }
   write('Peluquería',79,81,122,22,milk,'Georgia','italic')
   for(const s of pair){
     line(milk,55-s*22,203,55+s*15,166,2)
     oval(milk,55+s*17,198,8,7);oval(slate,55+s*17,198,6,5)
   }
   line(milk,92,197,122,170,3)
   for(let i=0;i<11;i++)line(milk,92+i*2.9,197-i*2.6,98+i*2.9,207-i*2.6,1.3)
   blind(356,48,140,203,'#9b9a91',27)
 }else if(long){
   for(let i=0;i<3;i++){
     const x=12+91*i
     pane(x,61,83,166,milk,2)
     r('#d4d7d2c1',x+3,66,77,157)
     grille(t,x,36,83,21,slate,coal)
     frame(milk,x,61,83,166,2)
   }
   for(const x of [303,345]){
     grille(t,x,61,33,125,mint,pine)
     for(let i=0;i<5;i++)r('#5e7664',x+3+6*i,63,1.7,121)
   }
   r('#a3a193',400,121,94,105)
   frame(slate,400,121,94,105,2)
   grille(t,408,129,78,26,zinc,slate)
   r(slate,482,173,6,4)
 }else{
   for(let j=0;j<3;j++){
     const x=33+j*158,w=125
     grille(t,x,43,w,35,mint,pine)
     pane(x,94,w,73,pine,3)
     r('#687370ae',x+5,99,w-10,63)
     r(milk,x-2,166,w+4,6)
     if(j===0)grille(t,x+9,186,w-18,24,mint,pine)
   }
 }
}
function masia(t){
 const {r,pane,doors,oval,write}=t
 render(t,82)
 r('#826448',87,63,338,193)
 r('#51483a',107,66,298,190)
 r('#f2dda8',104,31,304,33)
 pane(126,65,260,32,pine)
 doors(126,96,260,154,pine)
 for(const x of [135,264]){
   r('#163c33c2',x,101,110,132)
   r(mint,x+4,111,102,64)
   r('#c7ddc867',x+13,113,83,60)
 }
 for(const [word,x,y,w,h] of [['E D I F I C I O',256,38,190,10],['L A   M A S I A',256,54,258,19]]){
   write(word,x+1,y+1,w,h,'#987456','Georgia')
   write(word,x,y,w,h,coal,'Georgia')
 }
 oval(milk,256,80,19,15);write('7',256,80,26,25,coal,'Georgia')
 r(zinc,54,151,35,24)
 for(let j=0;j<4;j++)r(coal,60,154+j*5,23,2)
 for(let i=0;i<2;i++)r('#dbd5c1',110-14*i,241+i*7,292+28*i,7)
}
function shutter(t,id){
 const {r,wall,blind,tile}=t
 const garage=id==='masia-garaje',vado=id==='uji-vado',grey=id==='evian-cierre'||id==='torres-persiana'
 if(garage)render(t,82)
 else{
   wall(grey?'#dedbd0':'#b8ab9d')
   tile(0,0,512,254,64,28,'#655f532b',false)
   r(slate,0,238,512,18)
 }
 r(coal,25,48,462,208)
 blind(35,59,442,192,grey?ash:mint,32)
 for(const x of [18,480])r(garage?pine:slate,x,45,17,210)
 if(vado||garage||id==='evian-garaje'){
   const {oval,write}=t
   r(milk,51,106,65,61)
   oval(red,84,130,24,22);oval(navy,84,130,18,16)
   t.line(red,68,115,98,145,4)
   write('VADO',83,158,53,9,coal)
 }
}
function sashes({wall,pane,r,blind}){
 wall(wheat)
 r(bone,0,216,512,40)
 for(const x of [53,300]){
   pane(x,37,156,146,pine,3)
   blind(x+4,40,148,x===53?47:23,'#ddcfaa',7)
   r('#dbd8b7',x-6,183,168,7);r('#80684c73',x-4,190,166,5)
 }
 for(const v of [3,12,22])r(slate,0,252-v,512,4)
}
function cellar({wall,r,tile,pane},id){
 const n=id==='evian-zocalo'?4:1
 wall(brick)
 tile(0,0,512,113,45/n,8,'#efdacb94')
 r(milk,0,111,512,145);r('#dbd6cd',0,222,512,34)
 for(let j=0;j<n;j++){
   const x=512*(j+.5)/n,w=354/n
   pane(x-w/2,135,w,53,ash,2)
   for(let k=0;k<11;k++)r(slate,x-w*.45+w*.09*k,134,6/n,56)
   for(const v of [142,179])r(slate,x-w/2,v,w,3)
   r(zinc,x-w*.52,190,w*1.04,5)
 }
}
function terraces({wall,r,tile,pane,blind}){
 wall(brick);tile(0,0,512,256,22,9,'#ffded580')
 pane(27,27,246,213,milk,3);pane(310,27,160,139,milk,2)
 blind(32,32,237,42,milk,7);blind(315,32,150,79,milk,12)
 r('#c8d1c5ae',0,173,512,60)
 for(let j=0;j<17;j++)r(milk,10+j*30.4,164,4,72)
 for(let y of [161,221,236])r(milk,0,y,512,6)
 r('#e8e4de',0,239,512,17)
}
// Dark stone around two portals, a short run of clothes rails between
// the jambs. Only half the shutter is rolled up in the street view.
function stonework({wall,r,tile}){
 wall('#8d8882')
 tile(0,0,512,256,66,34,'#3b353158',false)
 r('#4d4946',0,238,512,18)
}
function atelier(t){
 const {r,pane,doors,write,blind,rack,leaves}=t
 stonework(t)
 r(slate,25,48,168,208)
 blind(36,60,146,193,ash,28)
 r('#473d34',218,41,227,215)
 pane(224,51,121,186,milk);doors(347,51,92,198,milk)
 rack(231,108,105,124,5)
 rack(352,117,43,122,3)
 blind(220,42,224,69,zinc,12)
 r(milk,224,103,214,11)
 r(slate,449,91,59,54)
 r('#faf2dd',451,93,55,50)
 write('Mitacci',478,110,53,13,coal,'Georgia','italic')
 write('MODISTERÍA',478,127,51,6,coal)
 r('#955339',462,134,30,1.6)
 leaves(451,217);r('#984c33',439,220,23,27)
}
function panes(t){
 const {r,pane,frame}=t
 stonework(t)
 for(let j=0;j<2;j++){
   const x=32+235*j
   pane(x,64,200,99,slate,3)
   r('#a3b2afb9',x+5,69,190,88)
   frame(zinc,x,64,200,99,6)
   r(ash,x-6,165,212,7)
   grille(t,x+42,30,116,22,zinc,slate)
 }
}
function hall(t,id){
 const {r,doors,pane,write}=t,main=id==='torres-portal'
 stonework(t)
 const x=main?68:29,w=main?294:150
 r('#56504d',x-11,39,w+22,217);pane(x,46,w,40,milk)
 doors(x,86,w,161,milk)
 r('#b8cbcb8e',x+6,91,w-12,145)
 write(main?'60':'6',x+w*.5,66,46,22,milk)
 if(main){
   for(let j=0;j<3;j++)grille(t,399,38+j*28,89,21,ash,slate)
   for(const v of [180,214])r(navy,377,v,135,12)
 }else{
   grille(t,224,29,235,26,zinc,slate)
   pane(212,69,259,92,slate,4);r('#d7dedcb8',218,77,247,78)
 }
}
function bubbles({oval,r},x,y,w){
 for(let j=0;j<14;j++){
   const u=x+w*(.1+((j*11)%14)/17),a=y+12*Math.sin(j*1.3),b=4+2*(j%4)
   oval(j%3?honey:blue,u,a,b,b)
   oval('#c6d9db',u,a,b*.67,b*.68)
   r(milk,u-b*.31,a-b*.53,b*.51,1.8)
 }
}
function laundry(t,id){
 const {r,wall,pane,doors,write,bright,blind,oval,line}=t
 const side=id==='torres-lunas'
 wall('#fbfaf6')
 r('#c2c6c5',0,214,512,42)
 for(let i=0;i<2;i++)r('#5e7789',0,196+15*i,512,8)
 if(side){
   pane(24,62,231,168,zinc,3);blind(278,54,93,197,ash,27);doors(381,57,99,195,zinc)
   for(let j=0;j<3;j++){
     const x=43+j*75
     r('#ded7c9',x,72,1.4,32)
     r(milk,x-3,102,47,38)
     r(blue,x+1,109,38,5)
     for(let i=0;i<4;i++)r('#6a807c',x+4,118+4*i,28-i*2.9,1)
   }
   bubbles(t,31,187,209)
   return
 }
 for(const x of [18,339]){
   pane(x,66,155,165,zinc,2)
   r('#ebf0ec8e',x+5,139,145,86)
   for(let i=0;i<5;i++){
     const u=x+18+30*i,v=99+4*(i%3)
     line(milk,u,86,u,v,1.4);line(milk,u-11,v+6,u,v);line(milk,u,v,u+11,v+6)
     r([honey,ash,blue,glass,milk][i],u-11,v+7,22,45)
   }
   bubbles(t,x,179,156)
 }
 doors(198,64,116,186,'#818987')
 r('#d4e4e6ac',204,157,104,51)
 write('TINTORERÍA',256,169,94,10,navy)
 write('LES TORRES',256,187,97,11,navy)
 bright('LES TORRES',292,40,265,24,navy,'Georgia')
 write('T I N T O R E R Í A',293,19,212,10,navy)
 for(const x of [104,131]){
   oval(x===104?blue:honey,x,33,23,22)
   oval(milk,x,33,15,14)
 }
}
function spa(t,id){
 const {wall,pane,r,write,frame,blind}=t
 const cut=id==='aigua-sens',plate=id==='spa-placa'
 wall('#f8f6f2');r('#e4e1d8',0,170,512,86)
 for(const y of [30,200])r('#959798',0,y,512,5)
 if(cut){
   pane(310,52,106,199,ash,2)
   r('#d8d6d1de',318,59,90,183)
   r(zinc,328,153,6,25)
   r(slate,193,90,68,78)
   r('#dce5e3',196,93,62,72)
   for(let i=0;i<3;i++){
     t.oval('#548290',227-11+i*11,116-i%2*5,6,11)
     t.oval('#dce5e3',226-11+i*11,112-i%2*5,4,8)
   }
   write('Aigua',227,136,54,13,pine,'Georgia','italic')
   write('Sens',227,151,53,13,pine,'Georgia','italic')
   pane(69,72,82,52,ash);blind(69,72,82,29,zinc,6)
   grille(t,56,182,117,28)
   return
 }
 if(plate){
   frame(slate,11,40,188,51,2)
   r(navy,15,42,180,47)
   write('CARRER DE',105,55,117,9,milk)
   write('CARLES SALVADOR',105,73,170,10,milk)
   grille(t,229,48,234,44,zinc,ash)
 }else{
   for(let i=0;i<2;i++){
     const x=63+234*i
     pane(x,60,159,99,ash,2)
     r('#dce5ddd3',x+5,64,149,91)
     frame(zinc,x,60,159,99,5)
   }
 }
}
function apartments({wall,r,pane,tile,blind}){
 wall('#eed5ae');tile(0,0,512,256,28,8,'#a489674f')
 for(let j=0;j<2;j++){
   const x=24+268*j
   pane(x,38,188,170,milk,2)
   blind(x+4,42,180,j?31:78,zinc,j?6:14)
 }
 r('#c7d7d6a4',5,163,502,73)
 for(let j=0;j<5;j++)r(ash,j*126,158,5,77)
 r(milk,0,155,512,6);r('#e4e1d3',0,232,512,24)
}
// Black board, red render, pale door. The glass continues along Évian
// behind the outdoor rental row. Repeat a smaller bike inside the bay.
function cycles(t,id){
 const {wall,pane,r,write,bright,blind,oval,line}=t
 wall(red)
 const main=id==='ujibike',turn=id==='uji-lateral'
 r('#9b2b26',0,235,512,21)
 if(id==='uji-banda'){
   r(coal,0,11,512,49)
   r('#871b18',0,66,512,6)
   return
 }
 if(turn){
   for(const x of [24,219]){
     blind(x,64,151,186,slate,29)
     r(zinc,x,58,151,8)
   }
   r(coal,390,11,122,49)
   return
 }
 r('#1a1b1b',0,11,512,49)
 if(main){
   pane(39,77,201,140,coal,2)
   pane(286,76,151,174,milk)
   r('#dbdedeb5',301,166,121,68)
   r('#83241b',319,111,82,35)
   write('ABIERTO',360,128,69,12,milk)
   r(zinc,303,164,5,35)
   bright('UJI',172,34,101,32,red,'Arial','italic bold')
   bright('BIKE',292,34,139,32,milk,'Arial','italic bold')
   bicycle(t,135,166,42,red)
 }else{
   pane(18,76,476,149,coal,4)
   for(let i=0;i<4;i++)bicycle(t,77+118*i,144+i%2*37,29,i%2?milk:red)
   for(const x of [70,438]){
     for(const a of pair){
       oval(red,x+17*a,39,11,13);oval(coal,x+17*a,39,9,10)
       line(red,x+a*17,39,x+a*11,23,2)
     }
     line(red,x-17,39,x,39,2);line(red,x,39,x-11,23,2);line(red,x,39,x+11,23,2)
     line(red,x-11,24,x+11,24,2)
   }
   bright('U J I B I K E',256,28,239,21,red,'Arial','italic bold')
   write('ALQUILER DE BICICLETAS',256,48,193,10,milk)
 }
}

export function torresTrim(id,b,depth){
 const {posts,header,knob,light,shade}=displayTrim(b,depth)
 const type=torresPanels[id]
 if(type===salon){
   posts(milk,[23,251,478],91,251,9)
   header(coal,44,255,503,.158);header(milk,244,251,461)
   knob(224);knob(283)
 }else if(type===masia||type===lowGlass||id==='masia-garaje'){
   for(let j=0;j<3;j++)header(slate,9+9*j,256,512,.216-.05*j)
   if(type===masia){
     posts(pine,[126,385],64,241,7)
     posts(pine,[256],97,241,7)
     header(milk,242,256,293,.188);header(zinc,250,256,326,.31)
     knob(240);knob(272)
   }else if(type===lowGlass){
     if(id==='masia-rincon'){
       posts(milk,[11,148,167,336],49,225)
       for(const x of [79,251])header(milk,224,x,x===79?138:169,.139)
       for(let j=0;j<14;j++)header(ash,58+14*j,425,136,.074)
     }else if(id==='masia-bajo'){
       for(const x of [95,253,411])header(milk,170,x,130,.175)
     }else{
       for(const x of [53,144,235])header(milk,225,x,85,.138)
       posts(ash,[400,494],121,226,2)
     }
   }
 }
 if(type===shutter){
   const frame=id==='masia-garaje'?pine:slate
   posts(frame,[20,490],41,255,23);header(frame,52)
   if(id==='masia-garaje')b(pine,12,135,.128,22,233,.158)
   for(let j=0;j<14;j++)header('#676762',64+13.5*j,256,448,.076)
 }else if(type===cellar){
   header(milk,110);header(zinc,224)
   const n=id==='evian-zocalo'?4:1
   for(let j=0;j<n;j++){
     const x=512*(j+.5)/n,w=354/n
     header(zinc,192,x,w*1.05,.172)
     for(let k=-5;k<=5;k++)b(slate,x+w*.09*k,161,.113,6/n,56,.042)
   }
 }else if(type===atelier){
   posts(ash,[35,183,219,443],50,251,9)
   posts(milk,[347,394],110,252,4)
   header(milk,111,332,230);header(ash,54,110,162)
   knob(390)
   b('#a86147',453,232,.218,25,32,.296)
   b('#516236',453,201,.22,31,37,.287)
 }else if(type===hall){
   const main=id==='torres-portal'
   posts(milk,main?[69,214,363]:[29,104,181],46,250)
   header(zinc,83,main?215:104,main?302:156)
   knob(main?196:96);knob(main?232:112)
 }else if(type===panes){
   for(const x of [132,367]){
     header(zinc,166,x,215);posts(zinc,[x-100,x,x+100],64,164)
   }
 }else if(type===laundry){
   const front=id==='tintoreria-les-torres'
   const cols=front?[19,172,198,256,314,339,493]:[24,100,177,255,381,431,480]
   posts(zinc,cols,65,231,4);header(milk,64);header(zinc,233)
   if(front){knob(247);knob(265);light([91,426],6)}
   else shade(milk,54,.31,250,478,zinc,.57)
 }else if(type===spa){
   if(id==='aigua-sens'){
     header(zinc,201,154,306,.125)
     header(zinc,201,465,92,.125)
   }else header(zinc,201,256,512,.125)
   header(milk,30)
   if(id==='aigua-sens'){
     posts(zinc,[310,365,416],52,250)
     posts(ash,[193,261],90,168,2)
     for(const y of [90,168])header(ash,y,227,69,.063)
     header(milk,125,110,91);knob(329)
   }else if(id==='spa-lamas')for(const x of [142,376])header(milk,158,x,167)
 }else if(type===cycles){
   header(coal,58);header('#892e25',67,256,510,.092)
   if(id==='ujibike'){
     posts(coal,[39,137,239],76,218)
     posts(milk,[286,436],74,249,8);knob(305)
   }else if(id==='uji-tienda'){
     posts(coal,[19,135,255,373,494],76,226,5)
     header(coal,225,256,480,.128);light([71,444],5)
   }
 }
}

export function torresBalcony(store,slab,length,level,floor){
 const id=store.panel||store.id
 if(!Object.hasOwn(torresPanels,id))return false
 const y=floor*level
 if(id.startsWith('masia-')||id==='enredados'||id==='33studio'){
   for(let i=0;i<3;i++)slab(i===1?ash:slate,0,y+.045+i*.08,.136,length,.052,.23-i*.04)
   return true
 }
 const white=id==='evian-zocalo'||id==='evian-chaflan'
 const n=Math.max(1,Math.round(length/5.48)),w=length/n
 const d=white?.848:.602,col=white?milk:zinc
 for(let j=0;j<n;j++){
   const x=(j+.5)*w-length*.5
   slab(milk,x,y+.015,d*.48,w,.196,d+.055)
   for(const h of [.233,1.01])slab(col,x,y+h,d,w,.044,.065)
   for(let k=0;k<=4;k++)slab(col,x+(w-.055)*(k/4-.5),y+.611,d,.039,.792,.054)
   if(!white)slab('#9caeac',x,y+.611,d-.034,w-.04,.698,.04)
   else for(let k=0;k<16;k++)if(k%4)slab(milk,x+w*(k/16-.5),y+.611,d,.022,.78,.024)
   if((j+floor)%3===1){
     slab('#ae563e',x+w*.1,y+.312,d-.061,.85,.25,.256)
     slab('#567046',x+w*.1,y+.514,d-.053,.86,.212,.242)
   }
 }
 return true
}
