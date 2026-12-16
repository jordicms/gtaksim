import {centreTrim} from './centreShops.js'
import {centreShops,centreSides} from './shopStyle.js'
import {bayerTrim} from './bayerShops.js'
import {tomasTrim} from './tomasShops.js'
import {pinarTrim} from './pinarShops.js'
import {nordTrim} from './nordShops.js'
import {plazaTrim} from './plazaShops.js'
import {ribaltaTrim} from './ribaltaShops.js'
import {hotelTrim} from './hotelShops.js'
import {eurosolTrim} from './eurosolShops.js'
import {summerTrim} from './summerShops.js'
import {musicTrim} from './musicShops.js'
import {avenueTrim} from './avenueShops.js'
import {townTrim} from './oldTownShops.js'
import {shoreShops,townShops,avenueShops,musicShops,summerShops,eurosolShops,hotelShops,ribaltaShops,plazaShops,nordShops,pinarShops,tomasShops,bayerShops} from './shopStyle.js'
import {shoreTrim} from './shoreShops.js'

// Convert the scaled artwork into projecting frames and hardware. At
// greater distances the painted leaf, arch and jambs remain in the shell.
export function profileTrim(store,block,width,h){
 const {id}=store
 const [back,,,stone]=store.palette
 const blockAt=(c,u,y,z,w,t,d,roll=0,tilt=0)=>block(c,(u/512-.5)*width,(1-y/256)*h,z,w/512*width,t/256*h,d,tilt,roll)
 const white='#f9f2df',iron='#3a3632',gold='#c6a066'
 const front=id==='veintiseis'?'#ca887a':id==='la-taverna'?'#f7f3e8':id==='carmelitano'?'#e5d7b4':stone
 block(front,0,h*.5,.014,width-.006,h,.055)
 const post=(x,y)=>{
   blockAt(iron,x,y,.245,2,12,.442)
   blockAt(iron,x,y-9,.446,9,5,.203)
   blockAt('#edc272',x,y+1,.446,6,16,.146)
   blockAt(iron,x,y+11,.446,7,3,.163)
   for(const k of [-1,1])blockAt(iron,x+k*3,y+1,.527,.85,18,.018)
 }
 const depth=Math.min(1.48,store.reach)
 if(centreShops.includes(id)||Object.hasOwn(centreSides,store.panel)){
   centreTrim(store,blockAt,depth,width,h)
 }else if(bayerShops.includes(id)){
   bayerTrim(store,blockAt,depth,width,h)
 }else if(tomasShops.includes(id)){
   tomasTrim(store,blockAt,depth,width,h)
 }else if(pinarShops.includes(id)){
   pinarTrim(store,blockAt,depth,width,h)
 }else if(nordShops.includes(id)){
   nordTrim(store,blockAt,depth,width,h)
 }else if(plazaShops.includes(id)){
   plazaTrim(store,blockAt,depth,width,h)
 }else if(ribaltaShops.includes(id)){
   ribaltaTrim(store,blockAt,depth,width,h)
 }else if(hotelShops.includes(id)){
   hotelTrim(store,blockAt,depth,width,h)
 }else if(eurosolShops.includes(id)){
   eurosolTrim(store,blockAt,depth,width,h)
 }else if(summerShops.includes(id)){
   summerTrim(store,blockAt,depth,width,h)
 }else if(musicShops.includes(id)){
   musicTrim(store,blockAt,depth,width,h)
 }else if(avenueShops.includes(id)){
   avenueTrim(store,blockAt,depth,width,h)
 }else if(townShops.includes(id)){
   townTrim(store,blockAt,depth,width,h)
 }else if(shoreShops.includes(id)){
   shoreTrim(store,blockAt,depth,width,h)
 }else if(id==='restaurante-azahar'){
   for(const x of [287,449])post(x,103)
   for(const x of [17,107,197])blockAt(white,x+40,208,.117,86,6,.173)
   for(let j=0;j<20;j++){
     const a0=j*Math.PI/20,a1=a0+Math.PI/20
     const x=a=>368+69*Math.cos(a),y=a=>121-76*Math.sin(a)
     const dx=width*(x(a1)-x(a0))/512,dy=h*(y(a0)-y(a1))/256
     block(white,((x(a0)+x(a1))/1024-.5)*width,(1-(y(a0)+y(a1))/512)*h,.11,Math.hypot(dx,dy)+.01,.087,.134,0,Math.atan2(dy,dx))
   }
   for(const x of [299,437])blockAt(white,x,187,.107,5,131,.136)
   block('#a65c44',0,.012,depth*.5,width,.185,depth)
   for(let i=0;i<3;i++){
     block(i%2?'#376080':white,0,.013+i*.036,depth,width,.032,.04)
   }
   const w=width*.32,x=-width*.29
   for(const y of [.23,1])block(white,x,y,depth,w,.126,.159)
   for(let i=0;i<=11;i++){
     const u=x+w*(i/11-.5)
     block(white,u,.56,depth,.073,.82,.08)
     block(white,u,.48,depth,.143,.26,.136)
     block(white,u,.82,depth,.127,.087,.12)
   }
 }else if(id==='intelier-bonaire'){
   for(const x of [8,106,206,305,404,505])blockAt('#af5b3e',x,148,.125,8,214,.188)
   for(const x of [107,405])post(x,90)
   block('#984733',0,h-.172,.463,width,.094,.864,.151)
   const n=Math.ceil(width/.197)
   for(let j=0;j<n;j++)
     block(j%3?'#b4573b':'#c26741',width*((j+.5)/n-.5),h-.141,.515,width/n*.73,.084,.945,.151)
   block('#b4684d',0,.016,.65,width,.16,1.3)
   for(let j=1;j<28;j++)block('#e7c7aa',width*(j/28-.5),.097,.65,.014,.006,1.3)
 }else if(id==='hotel-albades'||id==='hotel-sunna'){
   const albades=id==='hotel-albades',frame=albades?'#3e3830':white
   for(const x of albades?[213,271,326,381,436,484]:[247,300,407,472])
     blockAt(frame,x,156,.111,4,201,.114)
   blockAt(frame,albades?349:361,55,.117,albades?277:230,6,.137)
   for(const x of albades?[317,335]:[350,366])blockAt('#b4956f',x,167,.169,2,47,.09)
   if(albades)for(let k=0;k<52;k++)blockAt(k%3?'#b09f8a':'#bcad92',5+k*9.82,18,.198,6,34,.314)
   else blockAt('#eeeae0',256,22,.222,512,33,.371)
   block('#d2c3ad',0,.014,depth/2,width,.154,depth)
 }else if(id==='camping-florida'){
   for(const x of [121,391])blockAt(white,x,149,.14,9,206,.24)
   for(const k of [-1,1]){
     const x=k*width*.414
     block(white,x,.488,.38,width*.159,1,.508)
     block('#47704b',x,1.13,.377,width*.146,.346,.43)
     for(let j=0;j<8;j++){
       const u=x+(j-3.5)*width*.015
       block(j%3?'#618252':'#7b9b52',u,1.512+(j%3)*.043,.386,.168,.529,.172,0,j*.252-.88)
     }
   }
   for(let j=0;j<3;j++){
     const u=-width*.466+j*.988
     block('#c5c6c1',u,2.4,.833,.054,4.7,.054)
     const colors=[['#bd3830','#f4be44','#bd3830'],['#e3ce44','#b93431','#eece43'],['#255a91','#255a91','#255a91']]
     for(let n=0;n<3;n++)block(colors[j][n],u+.388,4.61-.157*n,.886,.79,.162,.042,0,-.091,.109)
   }
   for(let j=0;j<2;j++){
     const u=width*.261+j*.726
     block('#ac8049',u,.569,1.05,.645,1.113,.069,-.138)
     block('#263133',u,.612,1.081,.57,.918,.032,-.138)
     for(let n=0;n<7;n++)block(n%3?white:gold,u,1.02-n*.112,1.05+n*.016,.42,.019,.018)
   }
 }else if(id==='servigroup-trinimar'){
   // Glazed dining room, flush with the five balconies above.
   for(const x of [9,151,361,501])blockAt(white,x,160,.12,6,193,.225)
   blockAt('#e2d0b1',256,56,.27,512,9,.53)
   blockAt('#8a7f6d',256,191,.083,495,2,.076)
 }else if(id==='veintiseis'){
   for(const x of [90,422]){
     const rx=52*width/512,ry=58*h/256
     for(let k=0;k<32;k++){
       const a=2*Math.PI*k/32
       const span=Math.hypot(rx*Math.sin(a),ry*Math.cos(a))*Math.PI/16
       const tilt=Math.atan2(ry*Math.cos(a),-rx*Math.sin(a))
       block(k%2?'#b87969':'#b77a6c',(x/512-.5)*width+Math.cos(a)*rx,(1-145/256)*h+Math.sin(a)*ry,.096,span+.01,.079,.095,0,tilt)
     }
   }
   for(const x of [191,319])blockAt('#af7364',x,170,.088,7,180,.059)
   blockAt(gold,226,175,.12,3,36,.077)
   blockAt(iron,481,26,.17,34,32,.194)
   blockAt(iron,256,12,.108,509,2,.026)
 }else if(id==='la-taverna'){
   for(let j=0;j<9;j++)blockAt('#9b8865',58+j*16,152,.168,1.8,161,.034)
   for(const y of [81,166,208,225])blockAt('#937951',122,y,.175,135,2.4,.046)
   blockAt('#534228',124,175,.13,146,6,.45)
   for(const x of [295,443])blockAt('#887349',x,150,.091,6,206,.076)
   blockAt('#312a24',252,18,.108,481,6,.136)
   blockAt('#463c32',257,23,.148,66,8,.182)
 }else if(id==='carmelitano'){
   for(const x of [20,137,374,494]){
     blockAt('#b76f50',x,160,.12,18,194,.214)
     blockAt(white,x,61,.132,22,9,.29)
     for(let k=0;k<15;k++)blockAt('#d8aa88',x,77+k*12,.231,18,1.6,.02)
   }
   for(const x of [168,344])blockAt('#ecdab7',x,179,.102,10,151,.112)
   blockAt(iron,256,181,.103,2,146,.104)
 }else if(id==='la-vina'){
   for(const x of [8,449])blockAt(back,x,148,.105,9,203,.13)
   // Barrel in front of the wine display.
   if(store.reach>.67){
     for(let i=0;i<8;i++){
       const a=i*Math.PI/4
       block(i%2?'#885637':'#714126',-.82+.22*Math.sin(a),.59,.41+.22*Math.cos(a),.196,1.01,.087,0,0,a)
     }
     for(const y of [.22,.88,1.07])block(iron,-.82,y,.41,.536,.042,.537)
     block('#855030',-.82,1.094,.41,.521,.048,.52)
   }
 }else{
   const c=id==='4-bis-bistro'?'#53aaa7':'#61252d'
   blockAt('#252626',256,58,.122,448,6,.164)
   for(const x of [43,467])blockAt(c,x,157,.111,14,195,.127)
   if(store.reach>.73&&id==='antonio-mata'){
     for(const k of [-1,1])block(iron,-width*.406,.55,.49+.169*k,.556,1,.03,-.31*k)
     block(white,-width*.406,1.05,.49,.59,.056,.055)
     for(let i=0;i<6;i++)block(white,-width*.406,.863-.063*i,.585+.02*i,.35-i%2*.13,.012,.02)
   }
 }
}
