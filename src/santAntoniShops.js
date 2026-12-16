import {displayTrim,railing,grille} from './shopDraw.js'

const chalk='#fcf9eb',ivory='#f2e7d0',sand='#d6b787',ochre='#e4af53',steel='#a5a59b',ash='#625c58',
 grey='#40403d',coal='#252226',ink='#17171b',red='#b22f2b',apricot='#d79348',fuchsia='#dc7295',
 gold='#ffe594',cedar='#8e5637',umber='#4e352c',khaki='#aca18a',green='#4e682b',greenery='#7f943c'
const shop='siomara-carrer-de-sant-a'
export const santAntoniPanels={
 siomara:asador,'asador-pollos':oven,'asador-portal':hall,'asador-menu':photo,'asador-placa':circle,
 [shop]:produce,'siomara-cristal':windowBay,'siomara-puertas':gates,'siomara-carta':posters,
 'puente-de-hierro':hotel,'puente-rejas':bars,'puente-paves':blocks,'puente-11':garage
}

// The black tile base follows the return. The pale circle is also the
// printed face of the blade sign over the footpath.
function blackTile({wall,r,tile},step=87){
 wall('#2b2729')
 tile(0,0,512,256,step,37,'#e7ded622',false)
 r('#1110157a',0,0,512,10)
 r(ink,0,247,512,9)
}
function chicken({oval,line},x,y,w,h,body,gloss){
 oval('#411b2997',x,y+h*.51,w*.54,h*.42)
 oval(body,x,y,w*.473,h*.48)
 oval(gloss,x-w*.09,y-h*.183,w*.304,h*.214)
 for(const i of [-1,1]){
   line('#f4dec3',x+i*.283*w,y+.1*h,x+i*.509*w,y-.32*h,w*.065)
   oval(body,x+i*.303*w,y+.227*h,w*.191,h*.269)
   oval(gloss,x+i*.366*w,y+.11*h,w*.106,h*.108)
 }
}
function carvery(t,x,y,w,h){
 const {r,oval,c,line}=t
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
 r('#9b3d5d',x,y,w,h)
 for(let j=0;j<8;j++){
   const u=x+w*j/7
   oval(j%2?'#efa38f':fuchsia,u,y+8+(j%3)*3,w*.19,h*.21)
   line('#f9c0a3',u,y+2,u-w*.04,y+h*.48,2)
 }
 chicken(t,x+w*.52,y+h*.63,w*.92,h*.65,'#822b53','#f58e9f')
 for(let j=0;j<14;j++)line('#e77e9c98',x+j*w/14,y+h*.39,x+(j+.87)*w/14,y+h*.91,1.51)
 c.restore();r('#dabb9a',x,y,w,1.8);r('#e4aa93',x,y+h-2,w,2)
}
function roastSign({r,write,frame},s,x,y,w,h,size){
 r('#201e1c',x,y,w,h);frame('#beb09b',x,y,w,h,1.9)
 write(s,x+w/2,y+h*.506,w*.93,size,gold,'Georgia','bold')
}
function medal(t,x,y,a,b){
 const {oval,write}=t
 oval(ash,x,y,a,b);oval(chalk,x,y,a*.939,b*.93)
 chicken(t,x,y+.095*b,a*1.27,b*.87,'#a03522','#dd7a35')
 write('POLLO A L’AST',x,y-b*.56,a*1.37,Math.max(7,b*.252),umber)
 oval('#9e2f2c',x,y+b*.624,a*.58,.052*b)
}
function asador(t){
 const {r,pane,blind,frame,write}=t
 blackTile(t)
 // A small fanlight and the warm interior remain visible over the counter.
 pane(66,72,378,179,ash,3)
 r('#64312389',70,78,369,161)
 r(gold,98,90,302,4)
 for(let j=0;j<3;j++){
   r(ink,73,125+j*36,362,7)
   r(steel,74,126+j*36,359,2)
   for(let i=0;i<5;i++)chicken(t,112+i*68,112+j*36,46,19,'#9b452e','#f3be69')
 }
 r('#bdad99',67,207,375,43)
 r('#e8d8ba',71,211,362,5);frame(steel,66,74,377,176,6)
 blind(68,73,375,15,'#bbb7ac',3)
 roastSign(t,'ASADOR SIOMARA',24,8,463,35,28)
 roastSign(t,'COMIDA CASERA',40,43,430,29,21)
 write('ENCARGOS',256,228,125,13,grey)
 medal(t,32,118,27,17);carvery(t,446,92,65,57)
 r(sand,48,249,413,7)
}
function oven(t){
 const {r,blind,pane,frame,write}=t
 blackTile(t,71)
 pane(13,69,101,178,ink,2)
 r('#171419b5',18,73,90,169)
 for(const x of [27,42,82,96])r('#120f13',x,73,4,172)
 for(const y of [114,172,226])r(ink,17,y,94,5)
 r(steel,52,157,4,21)
 frame('#685f55',11,67,105,182,2)
 carvery(t,119,95,141,55)
 blind(269,68,227,182,'#c6c5bf',32)
 roastSign(t,'POLLOS A L’AST',259,31,246,38,24)
 r(ink,121,63,38,19);write('3',140,73,23,14,chalk)
}
function circle(t){
 blackTile(t,289)
 medal(t,256,109.5,153,20.5)
}
function photo(t){
 blackTile(t,259)
 carvery(t,0,95,512,55);medal(t,258,58,136,35)
}
function hall({wall,r,doors,tile,write}){
 wall('#e1d3bb');tile(0,0,512,256,149,42,'#85775c33')
 r(ash,27,32,457,224);doors(46,45,420,205,umber)
 for(let j=0;j<11;j++)r(ink,64+j*38,50,5,193)
 for(const y of [101,194])r(ink,56,y,399,4)
 r('#877865',53,247,407,6)
 write('5',254,69,102,18,chalk,'Georgia')
}

function mustard({wall,r}){
 wall('#e6b353')
 r('#d39e47',0,235,512,21)
 r('#9d6d2b56',0,0,512,9)
}
function products({r,write,stock,frame},x,y,w,h,col){
 r(col,x,y,w,h);frame('#b8b2a1',x+3,y+22,w-6,h-27,3)
 r(ink,x+7,y+25,w-14,h-35)
 stock(x+8,y+30,w-16,h-40,[gold,'#55903c',red,steel,apricot,chalk,red])
 write(col===red?'Refrescos':'AGUA',x+w*.49,y+12,w*.84,12,chalk,'Arial',col===red?'italic':'bold')
}
function produce(t){
 const {r,pane,frame,write,oval,line,shade}=t
 mustard(t)
 pane(29,38,451,217,umber,2)
 r('#4d3832a6',37,65,437,187)
 for(let i=0;i<4;i++){
   const x=177+i*42
   r('#ae7951',x,137,37,93)
   for(let j=0;j<4;j++)for(let k=0;k<4;k++)
     oval([apricot,'#ce3432','#a3ac39',gold][(i+j)%4],x+5+k*8,145+j*20,5,4)
 }
 products(t,57,122,116,124,'#292621')
 products(t,326,108,121,139,red)
 r('#857667',17,12,478,54)
 r(shade('#726350','#b6a48b',11,47),21,11,470,34)
 for(let i=1;i<27;i++)line('#dac3a326',29+i*16,13,21+i*17,44,2)
 r('#695e54',21,45,470,26);r(khaki,21,68,470,3)
 write('SIOMARA ALIMENTACIÓN',256,57,443,18,chalk,'Arial','bold')
 oval(chalk,459,113,38,22);oval(red,459,113,32,18)
 write('FRUTA',459,113,54,10,chalk)
 r(steel,29,247,450,9);frame(ash,34,72,443,176,4)
}
function mealPanel(t,x,y,w,h){
 const {r,write,oval,frame}=t
 r('#cb6733',x,y,w,h);frame('#8d4829',x,y,w,h,3)
 r('#f6e5ae',x+2,y+2,w-4,h*.13)
 write('MENÚ',x+w*.5,y+h*.08,w*.86,12,umber)
 for(let j=0;j<3;j++)for(let k of [-1,1]){
   const u=x+w*(.5+k*.212),v=y+h*(.304+j*.25)
   oval(chalk,u,v,w*.183,h*.109)
   oval(j===1?greenery:apricot,u,v,w*.157,h*.083)
   chicken(t,u,v,w*.222,h*.117,red,'#f3bc75')
 }
}
function windowBay(t){
 const {r,blind,pane,frame,write,line}=t
 mustard(t)
 blind(29,70,114,178,'#97958e',24)
 pane(173,66,149,182,steel,3)
 r('#191b1d96',177,70,141,174)
 for(const y of [104,196,226])r('#d3d0c0',174,y,145,3)
 for(const [j,label] of ['POLLO','ASADO','CONEJO'].entries())write(label,247,121+j*15,42,10,'#c6ed91')
 r('#a3ceda72',188,201,57,19)
 r('#c593457d',253,201,41,20)
 line(chalk,270,71,310,106,2);frame(steel,173,66,149,182)
 r('#c89440',162,55,176,13);r('#f1c065',161,54,177,6)
 for(const x of [164,332])line(ash,x,63,x+(x<200?7:-7),103,1.5)
 mealPanel(t,453,91,46,107)
}
function gates({wall,r,blind,pane,tile,frame,write}){
 wall('#e1c6a2');tile(0,0,512,256,64,28,'#b4947241',false)
 blind(25,58,185,188,'#a7a49d',26)
 pane(238,49,82,197,umber,2);frame(umber,237,50,84,196,6)
 r(ink,210,102,22,32);write('4',220,85,18,16,grey)
 blind(349,58,137,188,'#a8a8a2',24)
 r('#90705d',0,247,512,10)
}
function posters(t){
 const {r,blind,write,frame}=t
 mustard(t)
 mealPanel(t,37,73,139,149)
 blind(226,60,249,189,'#bfb6a3',24)
 frame('#775e46',207,27,288,38)
 r('#875d3b',212,29,278,33)
 write('FRUTAS SIOMARA',350,46,258,20,ivory,'Georgia')
}

// The white ground floor and the long rhythm of grilles run behind
// the projecting black vestibule on the Sant Antoni / Santa Rita corner.
function hotel({wall,r,frame,doors,write,bright,pane,tile}){
 wall('#f6f1e7');tile(0,0,512,256,59,39,'#dacbb937')
 r('#17181a',30,0,455,252)
 r('#332d2b',59,52,389,200)
 pane(81,71,350,28,ink,4)
 doors(81,97,350,148,ink)
 r('#251e1e70',88,103,333,136)
 r('#cfbd99',128,132,68,41)
 for(const y of [142,151,160])r('#9a8159',136,y,53,2)
 for(const x of [93,281,370])r('#b18f6159',x,100,6,137)
 frame('#0c0f12',78,68,355,180,8)
 r('#232123',10,6,492,77);r('#302e2e',62,18,388,53)
 frame('#443d39',61,17,390,55,2)
 bright('PUENTE DE HIERRO',256,37,338,23,'#f8eee0','Arial','normal')
 r(khaki,100,52,312,1.4)
 write('A P A R T A H O T E L',256,62,220,9,chalk,'Arial','normal')
 write('13',52,117,43,20,chalk,'Georgia')
 r('#2a5995',443,108,28,19);r('#da704b',443,129,28,20)
 r('#c4b8aa',38,247,440,9)
}
function blocks(t){
 const {wall,r,frame,pane,tile}=t
 wall('#f1eee5')
 pane(154,41,106,148,ivory)
 r('#899895ab',158,45,97,139)
 tile(156,44,100,141,25,15.7,'#eee8d8',false)
 frame('#c4bba9',150,37,114,156,4)
 grille(t,354,171,93,33,ash,grey)
 r('#b5aa9a',0,241,512,15);r(red,477,60,23,26)
}
function bars({wall,r,pane,frame}){
 wall('#f7f5eb')
 for(const x of [49,146,238,335]){
   pane(x,77,32,79,steel)
   for(let j=0;j<6;j++)r(chalk,x,84+12*j,32,4)
   frame('#e2dcd5',x,76,32,81,3)
   r('#aea18d',x-1,158,35,4)
 }
 r('#b9b1a3',0,242,512,14)
}
function garage({wall,r,tile,frame,pane,write}){
 wall('#e2c6a8');tile(0,0,512,256,51,27,'#f8e6d24a',false)
 r('#6c4938',14,69,326,181)
 for(let i=0;i<15;i++)r('#9b6b47',18+i*21,74,18,171)
 frame(umber,14,69,326,180,7)
 pane(374,60,115,188,umber,2);frame(umber,373,61,115,187,6)
 write('11',357,88,23,14,ash,'Georgia')
 r(khaki,0,248,512,8)
}

export function santAntoniTrim(id,b,depth){
 const {posts,header,knob}=displayTrim(b,depth)
 switch(id){
 case 'siomara':
   posts(ash,[67,441],73,252,6)
   header(ink,9,256,460,.19)
   header(khaki,72,256,423,.185)
   header('#b9a68c',249,256,409,.22)
   break
 case 'asador-pollos':
   posts(coal,[14,66,113],67,247,4)
   posts(ash,[269,493],65,250,5)
   header(coal,30,382,247,.152)
   header(steel,68,382,249,.134)
   knob(52);break
 case 'asador-placa':
   for(const y of [26,67])b(ink,208,y,.419,19,3.8,.738)
   b(ink,208,37,.271,17,5,.435,0,-.483);break
 case 'asador-menu':
   header(chalk,95,256,511,.049);break
 case 'asador-portal':
   header(umber,34,256,441);posts(umber,[48,256,462],41,249,12);knob(231);break
 case shop:
   posts(ash,[32,478],58,249,10)
   header(ash,11,256,470,.134)
   for(const x of [36,476])b(steel,x,52,.434,6,3,.867,0,-.46)
   for(const [x,w,col] of [[115,114,coal],[386,117,red]]){
     b(col,x,244,.146,w,8,.183)
     b(col,x,x===115?123:110,.148,w,6,.193)
   }
   header(steel,248,255,449,.172);break
 case 'siomara-cristal':
   header(ochre,58,250,177,.48)
   posts(steel,[175,224,272,320],67,248,2.1)
   header(ash,69,86,118,.141)
   for(const x of [166,333])b(steel,x,79,.261,1.8,2,.646,0,-.797)
   break
 case 'siomara-carta':
   posts(ash,[226,473],62,248);header(ash,64,351,281)
   posts(cedar,[36,176],73,222);break
 case 'siomara-puertas':
   posts(umber,[239,278,318],49,245,3)
   header(steel,57,116,197);header(steel,57,418,148);knob(271);break
 case 'puente-de-hierro':
   // A narrow box profile around the lit face leaves the lettering clear.
   posts(ink,[42,464],83,250,43)
   for(const x of [23,488])b(coal,x,46,.184,24,80,.288)
   header(coal,6,256,497,.377)
   header(ink,83,256,493,.338)
   for(const x of [86,426])b(ink,x,166,.108,10,162,.173)
   for(const x of [236,276])knob(x,167,'#dad1bd')
   header(khaki,249,256,440,.327);break
 case 'puente-paves':
   header(ivory,193,207,122,.146)
   posts('#dfd7c8',[152,260],37,194,5)
   b(red,488,70,.102,21,24,.084);break
 case 'puente-rejas':
   for(const x of [49,146,238,335]){
     header(chalk,159,x+16,36,.128)
     for(let j=0;j<6;j++)b(chalk,x+16,85+j*12,.101,32,3.6,.049)
   }
   header(steel,241,256,511,.073);break
 case 'puente-11':
   posts(umber,[16,339,375,430,487],68,248,4)
   header(cedar,70,177,324,.14);knob(419)
   for(const x of [54,121,188,255,317])b(umber,x,159,.09,3,169,.055)
   break
 }
}

export function santAntoniBalcony({id,panel},slab,length,level,floor){
 const y=level*floor
 if(id==='puente-de-hierro'){
   if(panel==='puente-11'){
     railing(slab,length-.33,y,.49,grey,sand,.164)
     for(const k of [-1,1])slab(umber,k*1.52,y+.93,.492,2.86,.049,.112)
     return true
   }
   railing(slab,length,y,.81,ink,chalk,.183)
   slab(ink,0,y+.867,.81,length,.033,.031)
   slab(chalk,0,y+level-.081,.259,length,.155,.539)
   if(!panel){
     for(const u of [-.336,0,.336]){
       const x=length*u
       for(const k of [-1,1])slab(ivory,x+k*.769,y+1.24,.05,.077,2.184,.101)
       slab(chalk,x,y+2.35,.067,1.66,.102,.136)
     }
   }
   slab(chalk,0,y-.112,.784,length,.103,.119)
   // Exposed white ends of the continuous balcony at the corner.
   if(!panel)slab(chalk,length*.5+.372,y-.038,.406,.79,.208,.81)
   if(panel==='puente-rejas'){
     for(const k of [-1,1])slab(ivory,k*length*.284,y+level*.5,.19,.132,level,.389)
   }
 }else if(id==='siomara'){
   if(panel==='asador-pollos')slab('#cea67a',0,y+.12,.094,length,.203,.194)
   else if(!panel){
     railing(slab,length,y,.488,grey,sand,.171)
     for(let k=0;k<4;k++){
       const u=(k-1.5)*.57
       slab(umber,u,y+.68,.513,.526,.232,.196)
       slab(k%2?green:greenery,u,y+.84,.53,.44,.142,.19)
     }
   }else slab(sand,0,y+.029,.063,length,.229,.129)
 }else if(id===shop){
   // The brass bars stop between windows rather than wrapping the block.
   const n=Math.max(1,Math.round(length/3.12))
   slab(ivory,0,y+.039,.094,length,.199,.204)
   for(let j=0;j<n;j++){
     const x=length*((j+.5)/n-.5),w=Math.min(1.7,length/n*.667)
     for(const h of [.11,.89,1.005])slab('#957a43',x,y+h,.166,w,.035,.037)
     for(let k=0;k<10;k++)slab('#a89158',x+w*(k/9-.5),y+.566,.163,.027,.91,.028)
   }
 }else return false
 return true
}
