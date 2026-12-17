import {displayTrim} from './shopDraw.js'

const ivory='#f6f1e4',chalk='#d6d1c6',ink='#242733',night='#191a24',slate='#505462',
 bronze='#b48b55',reed='#c09060',wood='#644736',mist='#b3afbe'
export const salaPanels={
 'buddha-benicassim':front,'buddha-mural':mural,'buddha-alto':loft,
 'buddha-bar':bar,'buddha-canas':bamboo,'buddha-puerta':service
}

function front(t){
 const {r,wall,pane,doors,bright,frame,line}=t
 wall(ink)
 r('#18171e',0,11,512,232)
 for(const x of [14,340]){
   pane(x,61,158,150,wood,3)
   r('#211e29bf',x+3,64,152,146)
   t.stock(x+7,68,142,135,['#7b5740','#b1c8b5','#dfc898','#5e8898','#d7a977'])
   frame(bronze,x,60,158,153,3)
 }
 doors(188,53,136,203,wood)
 for(const x of [0,170,325,496]){
   r(chalk,x,5,16,251)
   line(wood,x+1,19,x+1,245,2)
 }
 r(ink,0,9,512,41)
 bright('Buddha',256,29,127,32,ivory,'Georgia','italic')
 for(const x of [43,378])line(bronze,x,29,x+91,29,2.4)
 for(let i=0;i<128;i++)r(i%2?chalk:ivory,4*i,0,4,8)
}

// The white figure is painted on the right half of the very dark
// band. The raised hand is also visible from the service road.
function mural(t){
 const {c,r,wall,bright,line,oval}=t
 wall('#f1e8d9')
 r(ink,0,0,393,256)
 r('#282836',4,6,386,244)
 r('#242434',8,9,378,238)
 bright('Buddha',135,137,182,56,ivory,'Georgia','italic')
 bright('B E N I C À S S I M',137,173,149,12,chalk)
 line(bronze,61,193,211,193,1.8)
 // Three concentric arcs running from the nape to the robe.
 for(const [x,y,w,h,col] of [[374,213,66,74,mist],[372,148,29,44,mist],[375,231,51,73,'#d7d4da']]){
   c.save();c.beginPath();c.rect(212,2,180,254);c.clip();oval(col,x,y,w,h);c.restore()
 }
 for(let j=0;j<4;j++)line(mist,328+j*10,240,386,163+j*19,3.8)
 c.save();c.translate(347,92);c.rotate(-.27)
 oval(mist,0,-12,39,56)
 oval('#d7d4da',-8,3,33,49)
 oval(mist,28,12,8,24)
 oval('#8c899a',-3,-36,38,19)
 oval(mist,0,-57,16,14)
 for(let i=0;i<3;i++)for(let j=-4+i;j<=4-i;j++)
   oval('#b6b3be',7.9*j,Math.abs(j)*1.51-31-i*8,3.7,4.7)
 for(const x of [-29,-3]){
   line('#787382',x,-7,x+14,-3,3)
   line('#8b8796',x,3,x+12,6,2.2)
 }
 line(mist,-13,4,-17,23,3.6)
 line('#8b8796',-18,33,-7,34,2.6)
 c.restore()
 oval(mist,273,215,16,54);oval('#d7d4da',264,173,17,25)
 for(let i=0;i<4;i++)oval('#d7d4da',251+7*i,153,3.38,17-i*.94)
 line(mist,275,177,280,161,7.6)
 r(chalk,0,0,512,6)
}

function loft(t){
 t.wall(ivory)
 for(const x of [52,290]){
   t.pane(x,58,170,88,slate,4,true)
   t.r(chalk,x-3,146,176,7)
 }
 t.r(chalk,0,236,512,20)
}
function bar(t){
 const {wall,pane,stock,r,bright}=t
 wall(slate)
 pane(9,43,494,132,ink,4)
 r('#1a1b29aa',12,47,488,125)
 for(let j=0;j<4;j++)stock(14+j*122,49,116,119,[reed,'#becdbc','#e9d8b7','#b3775d'])
 r(wood,4,171,504,85)
 for(let j=0;j<48;j++)r('#312f3299',5+j*10.4,177,1.8,79)
 r(chalk,0,170,512,10)
 bright('B U D D H A',256,23,139,22,ivory)
}
function bamboo(t){
 t.wall(wood)
 for(let j=0;j<91;j++){
   const x=j*5.7
   t.r([bronze,'#977854',reed,'#b09876'][j%4],x,0,4.89,256)
   for(let i=0;i<4;i++)t.r('#5d513f99',x,67*i+(j*13%56),4.89,2.9)
 }
 for(const v of [13,229])t.r(wood,0,v,512,9)
}
function service(t){
 t.wall(slate)
 for(const x of [41,364]){
   t.r(ink,x,64,108,46)
   for(let j=0;j<6;j++)t.r('#787781',x+2,66+j*7.4,104,2.6)
 }
 t.blind(169,40,175,216,ink,26)
 t.r(bronze,231,157,17,5)
 t.r(chalk,0,0,512,12)
}

export function salaTrim(id,b,depth){
 const {header,shade,light}=displayTrim(b,depth)
 header(ivory,6,256,512,.163)
 if(id==='buddha-benicassim'){
   shade(ivory,17,1.49,256,511,chalk,.186)
   for(let i=0;i<62;i++)b('#9999a4',5+i*8.15,17,.796,1.81,5.91,1.481,0,.186)
 }else if(id==='buddha-bar')header(chalk,177,256,512,.337)
 else if(id==='buddha-puerta')light([255])
 else for(const x of [5,506])b(wood,x,127,.097,6,248,.09)
}
export function salaBalcony(store,slab,length,level,floor){
 if(!Object.hasOwn(salaPanels,store.panel||store.id))return false
 const y=level*floor
 slab(ivory,0,y+level-.051,.36,length+.1,.146,.79)
 slab(chalk,0,y+.031,.147,length,.148,.315)
 if(store.panel==='buddha-puerta'){
   for(const x of [137,375])slab(chalk,(x/512-.5)*length,y+level*.419,.146,length*.35,.088,.24)
 }
 return true
}
