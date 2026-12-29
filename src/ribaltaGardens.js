import {campPitch,campingGround} from './campingView.js'
import {cone,seto as macizo} from './art.js'
import {offset} from './ratlla.js'
import {ribaltaSites} from './ribalta.js'
import {kit,ivory,sand,white,ink,wood,green,light,clay} from './hotelGardens.js'

const pine='#306341',amber='#d99c4d',stone='#c8ad93',steel='#999d97',blue='#24457d'
const cream='#f9ebce',leaf='#649342',dusk='#626564',orange='#d55621'
const half=Math.PI*.5

export function fixture(view,item){
 const {kind,p,w,d,h}=item
 const {b,seto,t,o,sign,instance}=kit(view,p)
 if(kind==='camper'||kind==='tent'||kind==='bungalow'){campPitch(view,p,kind,item.x,item.z);return}
 if(kind==='pine'){view.pine(p[0],p[1],h);return}
 if(kind==='palm'){view.palm(p[0],p[1],h);return}
 // Fences work in either local axis. The rendered footprint must
 // include the same opening at the wall as the pedestrian navigation.
 const edge=w>d
 const span=edge?w:d
 const r=kit(view,[p[0],p[1],p[2]+(edge?0:half)]).b
 function flower(x,z,y,col){
   for(let j=0;j<5;j++)o(col,x+.061*Math.cos(j*1.257),z+.033*Math.sin(j*1.257),y+.061*Math.sin(j*1.257),.051,.055,.048)
   o(amber,x,z+.056,y,.044,.045,.037)
 }
 if(kind==='globe'||kind==='pair'){
   t(steel,0,0,h*.472,.058,h*.933,.058)
   t(ink,0,0,.371,.12,.713,.12)
   const pair=kind==='pair'
   b(dusk,0,0,h-.308,pair?1.011:.311,.087,.16)
   for(const x of pair?[-.444,.444]:[0]){
     t(steel,x,0,h-.247,.141,.174,.141)
     o('#fff6de',x,0,h,.243,.243,.243)
   }
 }else if(kind==='timber'||kind==='rail'||kind==='gate'){
   const timber=kind==='timber'
   const col=timber?wood:kind==='gate'?white:steel
   for(const y of [.15,h-.014])r(col,0,0,y,span,.06,.062)
   const n=Math.ceil(span/(kind==='rail'?1.39:timber?.153:.185))
   for(let j=0;j<=n;j++)r(timber&&j%3===0?'#ab7555':col,(j/n-.5)*span,0,h*.5,timber?.104:.041,h,timber?.041:.052)
   if(kind==='gate')for(let j=1;j<10;j++)r(col,0,0,h*j*.096,span,.017,.024)
 }else if(kind==='hedge'){
   instance(macizo,'#64854c',0,0,h*.438-.14,w-.057,h*.8+.28,d-.057)
   const n=Math.ceil(span/1.056),q=kit(view,[p[0],p[1],p[2]+(edge?0:half)])
   for(let j=0;j<n;j++)
     q.seto(j%2?'#719744':green,span*((j+.5)/n-.5),0,h*.776,span/n*1.123,.43*h+.089,Math.min(w,d)*1.028)
 }else if(kind==='stone'||kind==='cream'||kind==='pier'){
   const c=kind==='stone'?stone:ivory
   b(c,0,0,h*.489,w,h*.979,d)
   b(white,0,0,h,w+.095,.091,d+.098)
   if(kind==='stone'){
     const thickness=Math.min(w,d)
     for(let j=1;j<5;j++)r('#a88768',0,0,j*h*.197,span+.008,.016,thickness+.019)
     for(let j=1;j<17;j++)r(sand,(j/17-.5)*span,0,h*.488,.021,h*.963,thickness+.027)
   }
 }else if(kind==='latticeWall'){
   b(stone,0,0,.457,w,.919,d)
   for(let j=0;j<5;j++)b('#ede2c9',0,0,.101+j*.18,w,.029,d+.037)
   for(let i=0;i<Math.floor(w/.362);i++){
     const x=(i+.5)*.362-w*.5
     for(let j=0;j<3;j++){
       const z=.996+.257*j
       b(clay,x,0,z,.363,.093,.239)
       b(clay,x+.11,0,z+.147,.061,.284,.221,0,0,-.418)
       b(clay,x-.11,0,z+.147,.061,.284,.221,0,0,.418)
     }
   }
   b(white,0,0,h,w,.116,d+.086)
 }else if(kind==='gateLamp'){
   b(white,0,0,h*.414,w,h*.828,d)
   b(cream,0,0,h*.809,w+.12,.104,d+.072)
   b(ink,0,0,h-.322,.273,.388,.253)
   b('#ffe7aa',0,0,h-.329,.188,.277,.269)
   view.local(p,cone,ink,0,0,h-.083,.257,.197,.257)
 }else if(kind==='barrier'){
   b(orange,w/2,0,.559,.422,1.118,.46)
   b(white,0,0,h,w,.152,.093)
   for(let i=-5;i<=5;i++)b('#bd4038',i*.526,0,h,.241,.156,.101)
 }else if(kind==='box'){
   b(wood,0,0,h/2,w,h,d)
   for(let j=0;j<6;j++)b('#a26b49',0,0,(j+.51)*h/6,w+.012,.052,d+.028)
   b('#453c28',0,0,h,w-.098,.04,d-.098)
   for(let j=0;j<6;j++){
     const x=w*((j+.5)/6-.5),u=h+.293+(j%3)*.131
     seto(j%3?green:leaf,x,0,u,w*.204,.75,d*.84)
     if(j%2)flower(x,d*.32,u+.18,j===3?'#d45673':ivory)
   }
 }else if(kind==='plume'){
   for(let j=-4;j<=4;j++){
     const a=j*.131
     o(j%2?light:leaf,j*.043,0,h*.361,.044,h*.379,.059,0,.06*(j%3),-a)
     t(leaf,.251*j*.28,0,h*.52,.012,h,.013,0,0,-a*.814)
     o('#eddfbb',.123*j,0,h*(1.039-.014*Math.abs(j)),.036,.208,.061,0,0,-a*.728)
   }
 }else if(kind==='oleander'){
   for(let j=0;j<9;j++){
     const a=j*2.813,x=Math.cos(a)*.487,z=Math.sin(a)*.476,y=h*.586+.275*(j%3)
     o(j%2?leaf:green,x,z,y,.398,.717,.422)
     t(wood,x*.731,z*.713,.55,.032,1.65,.033,0,z*.673,-x*.677)
     for(let i=-1;i<=1;i++)flower(x+i*.253,z+.213,y+(i+.86)*.224,'#e57699')
   }
 }else if(kind==='arbour'){
   b(white,0,0,h/2,w,h,d)
   b(white,0,0,.224,w+.166,.447,d+.166)
 }else if(kind==='lattice'){
   for(const y of [.2,h])b(white,0,0,y,w,.073,.136)
   for(const s of [-1,1])b(white,w*s*.492,0,h/2,.095,h,.116)
   const count=21
   for(let i=-count;i<=count;i++){
     const x=i*w/count*.724
     const a=Math.max(x-h/2,-w/2),e=Math.min(x+h/2,w/2)
     if(e-a<.047)continue
     for(const side of [-1,1])
       b(white,(a+e)/2,.022*side,h/2+side*((a+e)/2-x),1.4142*(e-a),.035,.035,0,0,side*Math.PI/4)
   }
 }else if(kind==='shopsign'){
   b(steel,0,0,h*.47,.086,h,.112)
   b(orange,0,0,h,2.553,.973,.148)
   sign('Coaliment',0,.077,h+.156,2.467,.524,orange,white)
   sign('MONTEMAR',0,.077,h-.241,2.466,.293,orange,white)
 }else if(kind==='sign158'){
   b(ivory,0,0,h/2,w,h,d)
   b(ink,0,.261,1.43,.821,.593,.13)
   sign('158',0,.331,1.43,.789,.556,ink,white)
 }else if(kind==='pharmacy'){
   t(steel,0,0,h*.449,.094,h*.894,.094)
   for(const [w,height] of [[1.588,.574],[.574,1.588]]){
     b('#074737',0,0,h,w,height,.246)
     b('#0dbe64',0,0,h,w-.119,height-.119,.26)
   }
   b(white,0,0,2.912,2.938,.492,.232)
   sign('FARMACIA',0,.121,2.911,2.892,.483,white,pine)
 }else if(kind==='placard'){
   for(const k of [-1,1])b(wood,0,k*.128,.73,.812,1.438,.069,0,-k*.155)
   b('#2c312d',0,.19,.752,.731,1.232,.057,0,-.152)
   for(let j=0;j<11;j++)b(j%4?ivory:amber,0,.165+j*.012,1.183-j*.081,.538-(j%3)*.047,.015,.045)
 }else if(kind==='glass'){
   const pane=edge?p:[p[0],p[1],p[2]+half]
   view.local(pane,view.glass,'#a2dde5',0,0,h/2,span,h,.041)
   for(const y of [h,.114])r(steel,0,0,y,span,.052,.061)
   const n=Math.ceil(span/1.82)
   for(let j=0;j<=n;j++)r(steel,span*(j/n-.5),0,h/2,.061,h,.061)
 }else if(kind==='lounger'||kind==='poolChair'){
   b(white,-.311,0,.32,1.284,.096,.676)
   b(cream,.617,0,.487,.747,.103,.681,0,0,.514)
   for(const z of [-.322,.322]){
     b(white,-.223,z,.273,1.456,.081,.063)
     for(const x of [-.686,.326])b(white,x,z,.183,.068,.34,.058)
   }
 }
}
export function cover(view,{name,x,z,size,kind},sites=ribaltaSites){
 const r=offset(sites[name],x,z),{t,o,b}=kit(view,r)
 t(white,0,0,1.272,.052,2.553,.052)
 if(kind==='square'){
   for(const k of [-1,1]){
     b(white,k*size*.48,0,2.781,size*1.036,.084,2*size,0,0,-k*.216)
     b(cream,k*size*.991,0,2.463,.069,.202,2*size)
     b(white,0,k*size*.981,2.465,size*2,.194,.072)
   }
   for(let i=0;i<5;i++)b(dusk,0,0,2.349,.037,.041,size*1.576,i*Math.PI/5)
   return
 }
 const reed=kind==='reed',color=reed?'#b68b53':cream
 view.local(r,cone,color,0,0,2.611,size,.883,size)
 if(!reed){t(white,0,0,2.201,size,.123,size);return}
 for(let i=0;i<54;i++){
   const a=i/54*Math.PI*2
   o(i%2?'#bc965c':'#d0ae74',Math.cos(a)*size*.865,Math.sin(a)*size*.865,2.313,.417,.044,.116,-a,0,-.415)
 }
 t(wood,0,0,3.027,.049,.294,.049)
}

function portico(view,p,x,z,w,d,y){
 const {b}=kit(view,p)
 b(white,x,z,y,w,.073,d)
 for(const k of [-1,1]){
   b(white,x+k*w/2,z,y-.154,.115,.231,d)
   b(white,x,z+k*d/2,y-.151,w,.232,.13)
 }
 for(let j=0;j<15;j++)b(white,x-w*.47+j*w*.067,z,y-.121,.091,.175,d+.072)
}

function surfaces(view){
 const {montemar,lucuma,azulmar,tele,autoservicio,florida,trinimar}=ribaltaSites
 {
   const {floor,b}=kit(view,montemar)
   floor('#d9cdb6',0,11.86,8.241,23.71,.033,'#e1cfb8')
   floor('#946c52',0,11.96,4.728,23.912,.053,'#9b795a')
   for(const x of [-2.149,2.149])floor('#f0e2c7',x,11.632,.143,23.27,.064)
   b('#e9c68a',0,.213,3.668,6.958,.347,.573)
 }
 {
   const {floor,b,sign}=kit(view,lucuma)
   floor('#81a154',3.3,9.98,21.76,19.86,.03,'#859d57')
   floor('#8ea55f',-3.849,8.26,6.119,14.791,.072)
   floor('#d9ccb1',1.714,12.849,3.973,25.69,.062)
   floor('#dfd1b8',8.449,11.819,5.387,23.59,.058,'#e2d7c6')
   floor('#d2b292',4.955,20.894,11.31,4.061,.071)
   for(let j=0;j<14;j++)floor(sand,1.71,1.01+j*1.873,3.635,.049,.069)
   for(let j=0;j<8;j++)floor('#a98663',8.371,13.43+j*1.01,5.387,.071,.066)
   b(wood,4.279,-2.496,1.53,2.789,3.042,.193)
   for(let j=0;j<15;j++)b('#bf9069',2.995+j*.183,-2.374,1.48,.058,2.86,.047)
   b('#63402f',-3.838,15.477,.741,3.251,.481,.153)
   sign('LÚCUMA   BEACH',-3.838,15.558,.741,3.198,.43,'#63402f',cream)
 }
 {
   const {floor,sign,b}=kit(view,azulmar)
   floor('#dfc7a6',0,10.985,29.571,22.07,.031,'#dec1a3')
   for(const x of [-8.438,-2.256,2.256,8.438])floor('#bf9d7f',x,10.689,.16,21.46,.043)
   for(let j=1;j<=7;j++)floor('#c7a586',0,j*2.88,29.45,.102,.049)
   b('#eee2be',6.798,21.423,.481,3.842,.44,.092)
   sign('AZULMAR  -  I',6.798,21.481,.477,3.783,.405,'#eee2be','#645440')
   b(cream,-8.163,21.431,.461,.836,.467,.112)
   sign('174',-8.163,21.491,.461,.801,.426,cream,ink)
 }
 {
   const {floor,b,sign}=kit(view,tele)
   floor('#84a35c',0,9.443,18.783,18.875,.038,'#839c50')
   floor('#d9be98',0,5.15,13.203,10.3,.064)
   floor(ivory,0,14.02,3.202,8.44,.072)
   portico(view,tele,0,5.341,13.032,9.913,3.174)
   for(const k of [-1,1])b(white,k*1.97,10.107,1.593,.146,3.113,.176)
   b(white,0,10.218,2.876,5.628,.831,.146)
   sign('Tele y Salva',0,10.295,2.876,5.453,.817,white,blue)
 }
 {
   const {floor,b,sign}=kit(view,autoservicio)
   floor('#b68b68',.746,4.169,9.16,8.323,.031)
   floor(cream,0,4.788,3.127,9.575,.045)
   b(white,0,.131,3.317,4.465,.207,.396)
   sign('4',2.161,7.503,1.206,.294,.314,ivory,dusk)
 }
 {
   const {floor,b,sign}=kit(view,florida)
   floor('#d4c2a0',.472,1.303,23.923,2.751,.029)
   floor('#8a8a82',15.209,-9.207,5.728,23.53,.042)
   for(const x of [12.848,17.598])floor(white,x,-9.207,.083,23.49,.051)
   floor('#ddbf9e',-5.984,-23.913,10.017,11.061,.049)
   for(const k of [-1,1])b(white,15.238+k*3.13,.124,1.83,.259,3.661,.239)
   b(white,15.238,.124,3.411,6.862,.936,.196)
   sign('CAMPING FLORIDA',15.238,.227,3.418,6.644,.865,white,pine)
   b(blue,-15.977,.516,1.823,.577,.647,.152)
   sign('P',-15.977,.597,1.823,.562,.612,blue,white)
   portico(view,florida,-6.172,-23.915,7.791,4.813,3.23)
   for(const x of [-9.988,-2.268])for(const z of [-26.128,-21.693])b(white,x,z,1.568,.137,3.176,.138)
 }
 {
   const {floor}=kit(view,trinimar)
   // Keep the two polygonal pools intact. The paving is in narrow
   // strips around the basins and along the access between them.
   floor('#ce9470',.897,4.62,18.18,9.32,.081,'#c28760')
   floor('#d6ae88',3.876,18.602,5.632,19.84,.045,'#cd9572')
   floor('#c58c69',-1.621,27.511,12.429,4.29,.041)
   floor(ivory,4.282,17.056,2.294,29.11,.072)
   for(const z of [1.046,4.155,7.62,8.91])floor('#e5bba2',.898,z,18.16,.135,.091)
 }
}

export function ribaltaGardens(view){
 surfaces(view)
 campingGround(view)
 for(const p of view.plan.props)fixture(view,p)
 for(const s of view.plan.shades)cover(view,s)
}
