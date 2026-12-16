import {displayTrim,grille} from './shopDraw.js'

const white='#fbfaf3',cream='#eadbc6',sand='#d5bc9b',stone='#92857b',bronze='#4c4136',
 zinc='#7e888c',iron='#36393f',coal='#23232a',gold='#e6b24f',wine='#992f3f',
 clay='#b66345',navy='#06478d',blue='#1360aa',sky='#62c7ed',pale='#bdeafe'

export const oliveresPanels={
 lacolada:laundry,'tucolada-glass':laundry,'tucolada-gate':garage,'oliveres-21':twentyOne,
 decomadera:woodwork,'cris-ela':hair,'oliveres-19':nineteen,'oliveres-17':birdShop,
 'oliveres-15':fifteen,'la-seta-azul':studio,'oliveres-sheds':sheds,'oliveres-utility':utility
}

// The same dark stone door, intercom and frame appear at the odd numbers.
function portal({r,doors,line,tile,sign},x,w,n){
 r(stone,x,0,w,256);tile(x,0,w,256,w/3,37,'#e1d7ce41',false)
 for(let i=0;i<6;i++)line('#f8dfc433',x,12+i*38,x+w,41+i*38,2)
 r(coal,x+w*.14,44,w*.66,208);doors(x+w*.18,54,w*.58,189,bronze)
 r('#e2d9ce',x+w*.15,242,w*.64,10);r(white,x+w*.13,250,w*.68,4)
 r(zinc,x+w*.827,130,w*.093,20)
 sign(n,x+w*.8,67,w*.17,18,cream,coal,'Georgia')
}
function bubbles({oval},x,y){
 for(let j=0;j<7;j++){
   const k=[5,14,7,10,5,4,8][j],a=x+18*Math.sin(j*2.35),v=y-j*15
   oval('#71cced8e',a,v,k,k*.87)
   oval('#ffffffde',a-k*.29,v-k*.36,k*.29,k*.17)
 }
}
function laundry(t,id){
 const {r,wall,pane,doors,write,bright,oval}=t,side=id==='tucolada-glass'
 wall(navy)
 r(blue,0,4,512,232);r('#efe9dc',0,236,512,20)
 for(const x of [30,259]){
   if(!side&&x===30)doors(x,59,223,191,white)
   else{
     pane(x,59,223,177,white)
     // Circular doors of the washing machines show through the lower glass.
     for(const u of [x+17,x+112]){
       r('#b6c8c9b8',u,143,89,87);r('#253c5cb7',u+4,147,81,12)
       oval('#d6d7cd',u+45,193,35,31);oval('#153355',u+45,193,30,26)
       oval('#80c4ef',u+48,200,23,11);oval('#f5fcffab',u+32,184,9,7)
     }
   }
   bubbles(t,x+42,207);bubbles(t,x+193,189)
   r('#7cc0de60',x+5,114,213,23)
   write(x===30?'LAVANDERÍA':'AUTOSERVICIO',x+111,126,180,13,white)
 }
 r(white,10,3,492,50)
 bright('TuColada',252,23,413,39,'#2388bf','Verdana','italic bold')
 write('LAVANDERÍA AUTOSERVICIO',256,45,272,10,navy)
}
function garage({wall,blind,tile,r}){
 wall('#ebe1cf');tile(0,0,512,256,57,23,'#9977595c')
 blind(24,46,464,205,'#868582',24)
 r(cream,0,41,512,7)
}
function twentyOne(t){
 const {r,wall,write,oval}=t
 wall(navy);portal(t,0,230,'21')
 r(blue,230,4,282,228);r(white,244,12,65,58)
 oval(sky,276,39,23);oval(white,276,41,16);oval(blue,276,45,12,7)
 write('TU',366,67,66,34,white)
 write('COLADA',386,101,217,35,white)
 grille(t,279,179,73,34,'#e4e6ed',iron)
 r(stone,231,236,281,20)
}
function woodwork(t){
 const {r,wall,doors,pane,frame,write,sign,tile,line}=t
 wall('#505156');tile(0,0,512,256,41,25,'#aba69026',false)
 r('#38373c',27,51,160,197);r('#e1e4dc',32,62,149,185)
 doors(47,68,119,162,white);r('#76abc644',51,72,110,156)
 for(let j=0;j<3;j++)r('#958675',25-j*4,231+j*8,164+j*8,4)
 pane(214,57,281,179,iron,3)
 for(let i=0;i<3;i++){
   const x=244+i*78
   r('#8a522b',x,122-i%2*35,72,106+i%2*35)
   for(let j=0;j<2;j++)frame('#e3a560',x+4+j*32,127-i%2*35,30,94+i%2*35,2)
   r('#ffcd8b',x-3,119-i%2*35,79,6)
 }
 for(let x of [218,471])for(let j=0;j<4;j++){
   r(cream,x+j*5,60,2,172)
   for(let k=0;k<6;k++)line(white,x+j*5,60+k*27,x+5+j*5,84+k*27,1.3)
 }
 sign('DECOMADERA',182,5,75,27,wine,white,'Georgia')
 r(white,22,10,148,53);r('#eee7d9',22,37,148,24)
 write('DECOMADERA',111,50,106,14,'#5e3f26','Georgia','italic bold')
 r('#aba18e',213,234,282,16)
}
function hair(t){
 const {r,wall,doors,pane,tile,write,oval,shade}=t
 wall('#d18c66');tile(0,0,512,256,55,15,'#974d3754')
 r('#593c34',42,51,406,204);r(cream,51,64,391,178)
 doors(85,71,144,167,white);pane(229,71,111,167,white)
 r(white,341,63,92,177)
 const copy=['PELUQUERÍA','CABALLEROS','SEÑORAS','SIN CITA','PREVIA']
 copy.forEach((s,j)=>write(s,386,94+j*21,81,13,wine))
 r('#fed69f',52,239,395,9);r('#83503c',44,249,411,6)
 r(shade(white,'#dfd2c1',12,49),47,12,390,45)
 for(let x=109;x<432;x+=63)r('#aa8e6e60',x,14,2,21)
 write('CRISTINA',242,48,258,19,'#b65554','Georgia')
 r(white,444,26,65,46);grille(t,448,32,36,32,'#d7dcde',zinc)
 oval(zinc,496,49,9,11)
}
function nineteen(t){
 t.wall(cream);portal(t,0,512,'19')
}
function birdShop(t){
 const {r,wall,blind,write,oval,line}=t
 wall('#c9bcaa');portal(t,0,123,'17')
 r('#7b8893',131,38,172,212)
 for(let x=134;x<301;x+=8)r('#384652',x,40,1.3,207)
 for(let v of [45,68,226])r('#4b5155',131,v,172,5)
 t.frame(iron,240,74,59,172,3);r(white,247,153,6,2)
 blind(314,58,187,190,'#b7b9b3')
 r('#f5e5bb',314,9,187,48)
 write('PAJARERÍA',415,33,144,24,'#8e5940','Georgia')
 oval('#be7b36',332,34,11,8);oval('#e5b055',340,28,5)
 for(let j=0;j<7;j++){
   const x=325+23*j,y=144+Math.sin(j)*18
   line('#535358',x,y,x+16,y-20,3);line('#535358',x+16,y-20,x,y+34,3)
 }
}
function fifteen(t){
 t.wall('#c7b9a1');portal(t,64,80,'15')
 for(const [x,w] of [[4,56],[152,105],[263,124],[392,113]]){
   t.blind(x,49,w,203,x<160?'#999890':'#bcb9ac',24)
   t.r('#666461',x,37,w,12)
   for(let j=0;j<17;j++)t.r('#ada999',x+w*(j+.5)/17,38,2,10)
 }
}
function base({wall,r,tile}){
 wall('#dfa077');tile(0,0,512,256,61,23,'#9b61482e',false)
 r('#b17457',0,226,512,30);r(cream,0,27,512,4)
}
function studio(t){
 const {r,blind,pane,sign}=t
 base(t)
 pane(14,79,99,102,cream,2,true)
 r(stone,131,10,162,246)
 pane(153,45,118,204,iron,2)
 for(let i=0;i<9;i++)r(coal,156+i*14,48,3,200)
 for(let y of [81,211])r(coal,154,y,117,6)
 sign('23',252,52,29,25,white,iron,'Georgia')
 blind(308,51,190,199,'#9e9c92')
 for(let j=0;j<6;j++){
   const x=322+j*24,y=156+18*Math.cos(j)
   t.line('#435b68',x,y,x+17,y+14,4);t.line('#455d69',x+17,y+14,x+11,y-15,4)
 }
}
function sheds(t){
 base(t)
 for(let x of [18,268])t.blind(x,48,227,201,'#97958e',24)
}
function utility(t){
 base(t)
 for(let x of [42,254]){
   t.r('#837f78',x,71,206,175)
   grille(t,x+14,196,178,38,stone,iron)
 }
}
export function oliveresTrim(id,b,depth){
 const {posts,header,light,knob}=displayTrim(b,depth)
 const surround=(x,w)=>{
   posts('#ae9b8a',[x+w*.11,x+w*.83],35,251,w*.046)
   header(cream,42,x+w*.47,w*.786);knob(x+w*.48)
   b(cream,x+w*.47,251,.167,w*.73,9,.29)
 }
 const blind=(x,w)=>{
   header(iron,43,x,w)
   posts('#8f887c',[x-w*.491,x+w*.491],44,250,3)
 }
 switch(id){
 case 'lacolada':case 'tucolada-glass':
   header(white,4,256,500);header(white,54,256,500)
   posts(white,[30,252,482],60,235);posts('#1961aa',[11,503],52,234,16)
   if(id==='lacolada')knob(147)
   break
 case 'tucolada-gate':blind(256,464);break
 case 'oliveres-21':
   surround(0,230)
   posts(navy,[235,507],0,234,9);header(sky,5,369,268)
   for(let i=0;i<6;i++)b(iron,293+i*9,196,.11,2,31,.04)
   break
 case 'decomadera':
   posts(white,[47,106,166],66,231);knob(98)
   posts(iron,[213,308,401,494],56,234,3)
   header(white,9,96,150)
   b(cream,96,49,.078,146,23,.026)
   for(let x of [28,162])b(zinc,x,31,.502,2,2,1.026,0,.37)
   for(let j=0;j<3;j++)b(j===2?stone:sand,108,252-j*8,.239-.065*j,180-8*j,8,.456-.13*j)
   break
 case 'cris-ela':
   posts(white,[82,158,228,341,431],63,236,4)
   header('#d8c6b8',12,242,391)
   b(cream,242,47,.078,388,23,.026)
   for(let x of [49,434])b(zinc,x,34,.465,4,3,.867,0,.41)
   b(white,476,25,.187,68,4,.34);b(white,476,72,.187,68,4,.34)
   knob(169);b(cream,250,248,.143,393,12,.254)
   break
 case 'oliveres-19':surround(0,512);break
 case 'oliveres-17':
   surround(0,123);posts(iron,[131,240,301,315,500],58,249,3);header(wine,11,408,188)
   break
 case 'oliveres-15':
   surround(64,80)
   for(const [x,w] of [[32,56],[204,105],[325,124],[448,113]])blind(x,w)
   break
 case 'la-seta-azul':
   posts(iron,[153,212,271],48,248,3)
   for(let j=0;j<=8;j++)b(iron,17+11.5*j,130,.135,1.35,107,.039)
   header(cream,183,63,106);blind(403,190)
   break
 case 'oliveres-sheds':blind(131,227);blind(381,227);break
 case 'oliveres-utility':posts(iron,[42,252,461],71,246);header(zinc,72,252,428);break
 }
}
export function oliveresBalcony({id},slab,length,level,floor){
 const y=floor*level
 if(['lacolada','cris-ela','decomadera'].includes(id)){
   slab('#e2e0d7',0,y+.031,.301,length,.215,.64)
   slab('#ada9a0',0,y-.056,.62,length,.035,.049)
   // Each pair of openings sits in the same run of white cast stone.
   // Keep the side lintels aligned even on the long wall of the block.
   const n=Math.max(1,Math.round(length/5.38)),span=length/n
   for(let i=0;i<n;i++){
     const x=length*((i+.5)/n-.5),w=Math.min(3.13,span*.78)
     slab('#efebdd',x,y+1.049,.463,w,.098,.179)
     slab('#eee9dd',x,y+.318,.463,w,.146,.19)
     for(let j=0;j<=10;j++){
       const u=x+(w-.144)*(j/10-.5)
       slab('#e2dbce',u,y+.674,.47,j%5===0?.146:.071,.654,.119)
       if(j%5)slab(white,u,y+.607,.47,.128,.203,.143)
     }
   }
 }else if(id==='la-seta-azul'){
   slab('#dfa67d',0,y+.023,.244,length,.174,.512)
   slab('#f5e4ce',0,y+.157,.261,length,.099,.531)
   for(let j=0;j<=6;j++)slab('#b87654',(length-.32)*(j/6-.5),y+level*.5,.102,.283,level,.163)
 }else return false
 return true
}
