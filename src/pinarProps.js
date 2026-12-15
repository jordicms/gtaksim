import {kit,ivory,sand,white,ink,wood,green,light,clay} from './hotelGardens.js'
import {fixture} from './ribaltaGardens.js'

const brick='#c37c4a',iron='#394242',cream='#f3dfb9',leaf='#557840',sky='#338ab1'
const mint='#167a52',ivoryGlaze='#fff8e4',steel='#9da4a3',red='#c43838',half=Math.PI/2

function planted({t,o,b,seto},kind,w,d,h){
 if(kind==='boxWhite'){
   b(white,0,0,h*.53,w,h,d)
   b('#726347',0,0,h+.033,w-.117,.035,d-.123)
   for(let j=0;j<5;j++)seto(j%2?light:green,w*(j-2)*.183,0,h+.22,.659,.467,d*.815)
   return
 }
 if(kind==='topiary'){
   t(wood,0,0,h*.357,.092,h*.698,.082)
   o(leaf,0,0,h*.659,w*.73,h*.25,d*.727)
   o(green,.017,0,h*.922,w*.461,h*.155,d*.454)
   t('#744d32',0,0,.252,w*.46,.472,d*.46)
   return
 }
 t(clay,0,0,.328,w*.496,.589,d*.496)
 t(brick,0,0,.531,w*.551,.109,d*.551)
 for(let j=0;j<9;j++){
   const a=j*2.39,r=j%3*.13+.131,y=h*(.627+.039*(j%3)),c=j%2?light:leaf
   const x=r*Math.cos(a),z=r*Math.sin(a)
   o(c,x,z,y,.109,y*.532,.157,-a,.094,-r*1.521)
   t(leaf,x*.49,z*.49,.438+y*.269,.024,y*.794,.024,-a,0,-r*.891)
 }
}

function partition({b,t,o},kind,w,d,h){
 const col=kind==='darkRim'?iron:mint
 if(kind==='redRail'){
   for(let i=0;i<8;i++)t(red,w*(i/7-.5),0,h*.483,.059,h,.058)
   for(const y of [.217,.92])b(red,0,0,h*y,w,.096,.071)
   b('#ffd338',0,0,h*.683,w,.093,.058)
 }else if(kind==='slats'||kind==='iron'||kind==='picket'){
   const picket=kind==='picket',col=picket?white:kind==='slats'?'#8497a4':ink
   const base=picket?.051:h*.38
   if(!picket){
     b(kind==='iron'?sand:ivory,0,0,base*.478,w,base*.955,d)
     b(white,0,0,base,w,.091,d+.061)
   }
   for(const y of [base+.144,h-.118])b(col,0,0,y,w,.056,.069)
   if(kind==='slats'){
     for(let i=0;i<11;i++)b(col,0,0,base+.052+i*.098,w,.069,.056)
   }
   const n=Math.ceil(w/(picket?.153:kind==='iron'?.127:1.817))
   for(let j=0;j<=n;j++)b(col,(j/n-.5)*w,0,(base+h)*.5,picket?.091:.036,h-base,.047)
 }else if(kind==='ceramic'){
   b('#dbbc9b',0,0,.383,w,.786,d)
   for(const y of [.17,.351,.527,.693])b('#b1916e',0,0,y,w,.025,d+.032)
   for(const y of [.813,1.103,1.433,h])b(ivoryGlaze,0,0,y,w,.088,d+.013)
   for(let i=0;i<12;i++){
     const x=((i+.5)/12-.5)*w
     for(const s of [-1,1])b(white,x,0,1.32,.058,1.064,.131,0,0,s*.341)
   }
   b(white,w*.483,0,1.337,.171,1.061,.312)
 }else if(kind==='ramp'){
   b('#e1c59c',0,0,h*.483,w,h*.965,.23)
   b(white,0,0,h,w,.118,.296)
   b(mint,0,0,h+.26,w,.067,.088)
   for(const x of [-.47,0,.47])b(mint,x*w,0,h+.144,.066,.288,.062)
 }else if(kind==='brick'){
   b(brick,0,0,h*.471,w,h*.951,d)
   b(cream,0,0,h*.962,w+.104,.116,d+.096)
   b(white,0,0,h,w+.142,.063,d+.138)
   for(let j=.1;j<h*.92;j+=.123)b('#dfac7b',0,0,j,w+.013,.018,d+.011)
 }else{
   b(brick,0,0,.246,w,.49,d)
   for(let j=0;j<4;j++)b(cream,0,0,j*.119+.087,w,.018,d+.011)
   const n=Math.ceil(w/.412)
   for(let j=0;j<n;j++)for(let row=0;row<2;row++)
     b('#dea575',w*((j+.21*row)/n-.5),0,.166+row*.239,.016,.119,d+.019)
   b(cream,0,0,.523,w,.085,d+.08)
   for(const y of [.644,h])b(col,0,0,y,w,.067,.076)
   const bays=Math.ceil(w/1.49)
   for(let j=0;j<=bays;j++)b(col,w*(j/bays-.5),0,h*.722,.058,.718,.061)
   for(let j=0;j<bays;j++){
     const r=w/bays,x=r*(j+.5)-w*.5
     for(let i=0;i<10;i++){
       const a=i*Math.PI/5,dx=.452*r*Math.cos(a),dy=.21*Math.sin(a)
       b(col,x+dx,0,h-.271,.646*Math.hypot(.452*r*Math.sin(a),.21*Math.cos(a)),.044,.044,0,0,Math.atan2(.21*Math.cos(a),-.452*r*Math.sin(a)))
     }
   }
 }
}

function accessory({b,t,o,sign},kind,w,d,h){
 if(kind==='tap'){
   t(ink,0,0,.531,.067,.99,.067)
   t(iron,0,0,1.041,.41,.073,.41)
   t(ink,0,0,.09,.241,.096,.241)
   for(const x of [-.568,.568]){
     t(iron,x,0,.408,.051,.723,.051)
     t(wood,x,0,.774,.194,.06,.194)
     t(iron,x,0,.093,.162,.09,.162)
   }
 }else if(kind==='fruit'){
   for(const s of [-1,1])b(ink,s*w*.478,0,.638,.064,1.189,d)
   const count=3
   for(let j=0;j<3;j++){
     const z=.36-j*.344,y=.573+j*.273
     b(iron,0,z,y-.125,w,.183,.367)
     for(let i=0;i<count;i++){
       const x=((i+.5)/count-.5)*w
       b('#816043',x,z,y,w/count-.03,.162,.346)
       for(let n=0;n<6;n++)o(['#e4ab35','#c94935','#8faa38','#edc960'][(j*2+i)%4],x+(n-2.5)*w/20,z,y+.106,.089,.092,.127)
     }
   }
 }else if(kind==='juice'){
   b(white,0,0,.834,.56,.061,.564)
   t(steel,0,0,.452,.037,.758,.037)
   for(const z of [-.512,.512]){
     b(leaf,0,z,.477,.429,.073,.404)
     b(leaf,0,z*1.382,.693,.429,.486,.057)
     for(const x of [-.161,.161])b(steel,x,z,.245,.045,.489,.048)
   }
   t('#eec74b',0,0,.944,.058,.153,.058)
 }else if(kind==='bench'){
   for(const x of [-.42,.42])b(iron,x*w,0,.296,.091,.515,d*.88)
   for(let j=0;j<4;j++)b(wood,0,(j-1.5)*.136,.519,w,.051,.121)
   for(let j=0;j<3;j++)b(wood,0,-.268,.634+j*.137,w,.115,.056)
 }else if(kind==='rack'){
   b(steel,0,0,.098,w,.071,.074)
   const n=Math.ceil(w/.511)
   for(let j=0;j<n;j++){
     const x=(j/n-.5)*w+.206
     b(steel,x,0,.689,.048,.048,d*.837)
     for(const s of [-1,1])b(steel,x,d*.362*s,.362,.048,.676,.048)
   }
 }else if(kind==='basin'){
   b('#455654',0,0,.5,w*.61,1,d*.619)
   t(steel,0,.19,h,.263,.093,.248)
   t(ink,0,.193,h+.05,.214,.016,.207)
   b(steel,0,-.063,h+.113,.071,.225,.074)
   b(steel,0,.047,h+.221,.065,.044,.248)
 }else if(kind==='marker'||kind==='bollard'){
   const c=kind==='marker'?white:steel
   t(c,0,0,h*.541,w*.488,h,w*.488)
   t(kind==='marker'?sky:ink,0,0,h*.693,w*.537,.073,w*.537)
   o(c,0,0,h,w*.49,.068,w*.49)
 }else if(kind==='bus'){
   for(const x of [-1.742,1.742])b(iron,x,-.518,1.291,.121,2.553,.126)
   b(sky,0,0,h,w+.361,.171,d+.372)
   b(white,0,-.539,1.39,w,.633,.118)
   sign('VILAMAR',0,-.467,1.396,w-.11,.582,white,sky)
   sign('BUS',1.181,.931,2.537,.933,.234,sky,ivory)
   b(iron,0,-.153,.546,2.892,.093,.531)
   for(const x of [-1,1])b(iron,x,-.156,.267,.115,.534,.474)
  }
}

function roadSign({b,o,t,sign},kind,w,d,h,x){
 if(kind==='meetingFlag'){
   const i=x<0?(x< -18?2:x< -14?0:1):x<3?1:x<4?0:2
   const c=[[red,'#f6d042',red],['#efa823',red,'#efa823'],[sky,sky,sky]][i]
   t(steel,0,0,h*.5,.047,h,.047)
   o(cream,0,0,h,.078,.078,.078)
   for(let j=0;j<7;j++){
     const x=.116+j*.197,z=.112*Math.sin(x*5+i)
     for(let k=0;k<3;k++)b(c[k],x,z,h-.31-.366*k-x*.129,.248,.373,.046,-.52*Math.cos(5*x+i),0,-.116)
   }
 }else if(kind==='market'){
   b('#126948',0,0,h*.5,w*.976,h,d)
   sign('MERCADONA',0,.112,h-.456,w-.07,.762,'#117245',white)
   sign('P',0,.114,h-1.602,1.281,1.299,'#224e92',white)
   sign('ENTRADA',0,.113,h-2.565,w-.081,.443,'#117245',white)
 }else if(kind==='burgerSign'){
   b(ink,0,0,h*.491,.384,h,.294)
   for(const s of [-1,1])o('#eaaa3e',0,0,h+.514*s,1.116,.637,.225)
   sign('BURGER',0,.231,h+.221,1.826,.457,'#ffecbe','#ad271a')
   sign('KING',0,.232,h-.223,1.8,.452,'#ffecbe','#ad271a')
 }else{
   const hotel=kind==='board',c=hotel?'#2d7462':'#15797a'
   for(const s of [-.439,.439])b(iron,w*s,0,h*.511,.086,h,.094)
   b(c,0,0,h,w,.876,d)
   sign(hotel?'HOTEL VISTA ALEGRE':kind==='resort'?'BONTERRA RESORT':'BONTERRA',0,d*.5+.009,h+.113,w-.052,.537,c,ivory)
   sign(hotel?'BENICÀSSIM':kind==='resort'?'C A M P I N G':'RECEPCIÓN',0,d*.5+.009,h-.25,w*.816,.211,c,ivory)
 }
}

function play({b,t,o},kind,x){
 const sun='#f7b939',coral='#dc5741',cyan='#3289a0'
 if(kind==='slide'){
   for(const i of [-1,1])for(const j of [-1,1]){
     b(wood,1.235+.681*i,.68*j,1.187,.101,2.351,.106)
   }
   for(const i of [-1,1]){
     b(sun,1.245,.439*i,2.461,1.882,.101,.963,0,.387*i)
     b(cyan,1.257,.676*i,1.751,1.406,.718,.061)
     b(coral,-.864,.391*i,.844,3.126,.215,.08,0,0,.453)
     b(iron,2.166,.35*i,.746,.079,1.62,.083,0,0,.425)
   }
   b(white,-.859,0,.742,3.217,.066,.788,0,0,.453)
   b(wood,1.222,0,1.391,1.448,.128,1.459)
   for(let j=0;j<5;j++)b(cyan,2.416-.107*j,0,.245+j*.262,.13,.076,.833)
 }else if(kind==='swing'){
   for(const i of [-1,1]){
     for(const s of [-1,1]){
       b(coral,i*2,.575*s,1.284,.141,2.759,.149,0,-s*.425)
       t(iron,.943*i+.312*s,.043,1.518,.021,1.942,.021)
     }
     b(cyan,i*.943,.043,.534,.707,.085,.401)
   }
   b(sun,0,0,2.487,4.323,.159,.178)
 }else{
   const c=x<7?coral:cyan
   for(let i=0;i<5;i++)t(iron,0,0,i*.078+.138,.152,.04,.16)
   o(c,0,0,.597,.512,.227,.211)
   o(c,.376,0,.811,.177,.263,.166)
   b(wood,-.057,0,.782,.415,.066,.373)
   b(sun,.312,0,.916,.062,.07,.477)
 }
}

export function pinarProp(view,item){
 const {kind,p,w,d,h,x,name}=item
 const k=kit(view,p),{b}=k
 if(kind==='stairRail')return // Sloped handrails share the landing datum.
 if(kind==='canopy'){
   b(name==='lavalu'?red:ivory,0,0,h*.489,w,h*1.065,d)
   b(name==='lavalu'?red:steel,0,0,.148,w+.05,.296,d+.056)
 }else if(kind==='screen'){
   if(name==='lavalu'){
     b('#bcc6c6',0,0,h*.486,w,h*.967,d)
     b(white,0,0,h,w+.047,.121,d+.024)
   }else{
     fixture(view,{...item,kind:'glass'})
     for(let j=0;j<3;j++)b(cream,0,0,.271+j*.814,w+.011,.041,d+.015)
     const n=Math.ceil(Math.max(w,d)/.843)
     for(let j=0;j<n;j++){
       const u=(j+.5)/n-.5
       b(cream,w>d?u*w:0,d>w?u*d:0,h*.5,w>d?.044:w+.017,h,d>w?.044:d+.017)
     }
     b(iron,0,0,.14,w+.018,.254,d+.022)
   }
 }else if(kind==='carport'){
   b(steel,0,0,h*.5,w,h,d)
   for(const s of [-1,1])b(iron,0,s*.735,2.479,.115,1.867,.13,0,s*1.062)
   b(steel,0,0,h,.151,.117,5.641)
 }else if(['banana','topiary','boxWhite'].includes(kind))planted(k,kind,w,d,h)
 else if(['rim','darkRim','iron','slats','picket','redRail','ceramic','ramp','brick'].includes(kind)){
   const turn=kind!=='brick'&&w<d
   partition(turn?kit(view,[p[0],p[1],p[2]+half]):k,kind,turn?d:w,turn?w:d,h)
 }else if(['tap','fruit','juice','bench','rack','bus','basin','marker','bollard'].includes(kind))accessory(k,kind,w,d,h)
 else if(['market','board','camp','meetingFlag','resort','burgerSign'].includes(kind))roadSign(k,kind,w,d,h,x)
 else if(['slide','horse','swing'].includes(kind))play(k,kind,x)
 else fixture(view,item)
}
