import {displayTrim} from './shopDraw.js'

const ivory='#fbf6ec',cream='#eee6d6',sand='#e2ccae',
 ink='#302923',ash='#a39889',bronze='#976847',oak='#785038',steel='#5e5853',
 cherry='#b63730',gold='#ffd132',teal='#34776f'

export const ocioPanels={
 'kristal-bolera':entrance,'kristal-porche':underpass,'kristal-banco':underpass,
 'kristal-jardin':underpass,'kristal-torre':underpass,'kristal-pistas':lanes,
 'kristal-piso':gallery,'kristal-esquina':gallery,'kristal-lateral':gallery,
 'el-barko':club
}

// Bowling pins and polished balls behind the two small display windows.
function pin({oval:o,r},x,y){
 o(ivory,x,y,8,14)
 r(ivory,x-3,y-22,6,26);o(ivory,x,y-22,4.2,6)
 r(cherry,x-3.5,y-17,7,2);r(cherry,x-3.5,y-13,7,2)
 o('#af9d9166',x+3,y+1,2.4,10)
}
function entrance(t){
 const {wall,pane,r,write,bright,oval,doors,frame}=t
 wall(cream)
 r('#655040',18,22,476,234)
 r(ink,29,30,454,226)
 for(const x of [37,361]){
   pane(x,78,114,141,sand)
   for(let j=0;j<3;j++)pin(t,x+24+32*j,139+Math.abs(j-1)*7)
   oval(x===37?cherry:teal,x+53,155,16,15)
   for(const [u,v] of [[49,147],[53,151],[57,145]])oval(ink,x+u,v,1.9,2.1)
   r(ash,x,170,114,3)
   r(oak,x,216,114,32)
   for(let j=0;j<9;j++)r(bronze,x+4+j*12,217,2,30)
   frame(sand,x,78,114,171,4)
 }
 doors(153,78,206,176,cream)
 r('#fbfaf59c',161,170,190,8)
 write('B O L E R A',256,174,128,10,ink)
 r(ivory,36,32,440,41)
 bright('K R I S T A L',256,52,299,32,cherry)
 for(const x of [98,414]){
   oval(gold,x,52,13,13)
   oval(oak,x,48,3,3);oval(oak,x-6,52,3,3)
 }
}

function underpass(t,id){
 const {r,wall,pane,frame,write,tile,menu}=t
 const bench=id==='kristal-banco'
 wall(bench?'#eee7d8':'#e5dac6')
 r('#45362f45',0,0,512,35)
 r('#44221920',0,35,512,27)
 r('#c2ac8b',0,237,512,19)
 if(bench||id==='kristal-porche'){
   tile(0,170,512,67,bench?28:51,26,'#b5a68b66')
   if(bench){
     r('#f8f2e7',291,39,221,198)
     write('Eres Arte',403,98,195,46,ink,'cursive','italic')
     write('mi amor',403,143,183,42,ink,'cursive','italic')
     write('EL BARKO',403,186,98,17,ink,'Georgia','bold')
     menu(218,71,49,78,'Bar')
     pane(27,65,161,96,ivory,3)
   }else{
     pane(60,63,212,105,ivory,2)
     r('#c8af88',334,46,127,210)
     for(let j=0;j<14;j++)r(bronze,340+8.64*j,53,3,199)
     frame(cream,330,43,135,213,6)
   }
 }else{
   const n=id==='kristal-torre'?2:3
   for(let j=0;j<n;j++){
     const x=256+(j-(n-1)*.5)*149
     pane(x-55,63,110,88,ivory,2,true)
     r(ash,x-59,151,118,5)
   }
   for(let j=0;j<3;j++)r('#eadecf',0,171+22*j,512,2)
 }
}

function gallery({r,wall,pane,line},id){
 wall(ivory)
 const edge=id==='kristal-lateral'
 const w=id==='kristal-esquina'?246:493
 const x=edge?8:504-w,n=w>400?7:4
 pane(x,31,w,190,ivory,n)
 r('#f1ece2',x,63,w,5)
 for(let j=0;j<n;j++){
   const u=x+w*j/n
   r('#f5eee678',u+4,37,w/n-7,25)
   r(j%2?'#eae3db31':'#4250643a',u+4,68,w/n-6,149)
   line('#fcfada66',u+9,73,u+w/n-5,106,3)
   if(j===0||j===n-1)r('#ded3bc9c',u+5,68,w/n*.55,149)
 }
 r(cream,0,226,512,30)
 r('#4f392e40',0,0,512,27)
 r('#af957e',0,24,512,3)
 if(id==='kristal-esquina'){
   r(cream,17,24,215,201)
   for(let j=0;j<3;j++)r('#d6c9b9',18,62+j*46,211,2)
 }
}
function lanes({wall,r,pane,blind,frame}){
 wall('#f6ebd6')
 r(ash,0,214,512,42)
 r(cream,0,9,512,15)
 for(let j=0;j<6;j++){
   const x=27+j*82
   r(sand,x-11,23,4,191)
   if(j===2){
     blind(x,67,63,188,ash,28);frame(steel,x,67,63,188,3)
   }else pane(x,53,62,54,ivory,3)
 }
}
function club({r,wall,pane,frame,write,line,menu}){
 wall('#f7f0e2')
 r(cream,0,239,512,17)
 r('#57402e26',0,1,512,7)
 // Shaded timber opening between the short wing and the lettering.
 r(oak,0,25,156,231)
 for(let j=0;j<38;j++)r(j%3?'#ac8662':'#9a7354',j*4.1,26,3.4,230)
 pane(14,65,129,114,'#47342b',2)
 r(ink,10,178,138,7)
 menu(102,95,34,64,'Bebidas')
 frame(steel,0,24,156,232,3)
 r('#e9dabb',178,40,307,168)
 write('EL BARKO',331,108,257,72,ink,'Georgia','bold')
 write('B E N I C À S S I M',331,164,152,18,ink,'Georgia','normal')
 line(ash,230,164,246,164);line(ash,416,164,432,164)
 for(let j=0;j<4;j++){
   const x=198+85*j
   r('#60442f32',x,24,13,12);r(ink,x,17,12,6);r(ivory,x+1,22,10,2)
 }
}

export function ocioTrim(id,b,depth){
 const {posts,light,header,knob}=displayTrim(b,depth)
 if(id==='kristal-bolera'){
   posts(cream,[27,151,256,361,485],31,254,5)
   header(bronze,26,256,474,.225)
   b(ivory,256,75,.114,439,4,.065)
   for(const x of [241,271])knob(x,163,steel)
   for(const x of [91,419])b(sand,x,219,.116,113,5,.159)
 }else if(id==='el-barko'){
   light([204,289,374,459],19)
   b(oak,78,180,.204,152,6,.37)
   for(const x of [8,147])b(bronze,x,141,.13,6,228,.128)
   header(cream,4)
 }else if(id==='kristal-pistas'){
   for(let j=0;j<6;j++)b(sand,16+j*82,121,.113,2.5,231,.149)
 }else{
   header(cream,18,256,510,.151)
   if(id==='kristal-banco')b(cream,107,164,.122,171,4,.169)
   if(id==='kristal-porche')b(cream,165,168,.128,219,4,.177)
 }
}
export function ocioBalcony(store,slab,length,level,floor){
 const id=store.panel||store.id
 if(!Object.hasOwn(ocioPanels,id))return false
 const y=floor*level
 const half=id==='kristal-jardin',n=half?4:7
 for(let j=0;j<=n;j++){
   const f=half?.5+j*.476/n:.021+j*.958/n
   slab(ivory,(f-.5)*length,y+level*.51,.089,.056,.74*level,.074)
 }
 for(const v of [.134,.75])slab(cream,0,y+v*level,.097,length,.074,.123)
 return true
}
