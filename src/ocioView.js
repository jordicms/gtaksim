import {cone,gable,Surface,texture} from './art.js'
import {random} from './geo.js'
import {offset} from './ratlla.js'
import {kit} from './hotelGardens.js'
import {streetFrame,cafeSet} from './coastProps.js'
import {streetPlates} from './streetPlates.js'
import {tileRoofs} from './tileRoofs.js'
import {bolera,fraresKerb,fraresBays,onFrares} from './ocio.js'
import {chaletGardens} from './fraresView.js'

const ivory='#f9f6ec',milk='#f7f6f1',wall='#f3e7d4',sand='#d9b893',tan='#ddac8d',
 timber='#875b3e',oak='#603d31',gilt='#c7a86c',reed='#b68f65',iron='#615858',
 green='#436333',grass='#53906a',dark='#333033',steel='#aeb5b4',black='#262325',
 ink='#302222',ruby='#c73c37',lemon='#ffd357'
const half=Math.PI/2

// One sheet for the roadside box, the sloping letters and the two
// outdoor counters. Empty corners let the pediment keep its outline.
function signs(view){
 const sheet=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const disc=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
   const word=(color,font,x,y,w,value,a=0)=>{
     c.save();c.translate(x,y);c.rotate(a)
     c.fillStyle=color;c.font=font;c.fillText(value,0,0,w);c.restore()
   }
   rect(milk,0,0,512,512)
   for(const [j,l] of [...'KR STAL'].entries()){
     const x=56+67*j,y=142+(j%2?7:-1)+Math.sin(j*.5)*13
     word(ink,'bold 132px Arial',x+3,y+5,73,l,j%2?.15:-.17)
     word(ruby,'bold 132px Arial',x,y,73,l,j%2?.15:-.17)
   }
   c.save();c.translate(185,112);c.rotate(.19);c.beginPath()
   c.moveTo(-26,85);c.bezierCurveTo(-50,30,-9,4,-14,-58)
   c.bezierCurveTo(-21,-97,21,-97,14,-58);c.bezierCurveTo(9,4,50,30,26,85)
   c.closePath();c.fillStyle=lemon;c.fill();c.strokeStyle=iron;c.lineWidth=4;c.stroke()
   rect(ruby,-13,-39,26,9);disc(iron,0,27,13);c.restore()
   for(const [j,l] of [...'B LERA'].entries()){
     const x=102+64*j,y=283+(j%2?8:-4)
     word(ink,'bold 114px Arial',x+3,y+5,68,l,-.14)
     word(lemon,'bold 114px Arial',x,y,68,l,-.14)
   }
   disc(ruby,164,293,39)
   for(const [x,y] of [[152,278],[168,277],[164,292]])disc(ink,x,y,4.2)
   word(iron,'bold 25px Arial',256,427,375,'B E N I C À S S I M')
   c.fillStyle=ivory;c.beginPath()
   c.moveTo(518,254);c.lineTo(768,4);c.lineTo(1018,254);c.closePath();c.fill()
   word(iron,'30px Georgia',676,157,187,'KRISTAL',-.783)
   word(iron,'30px Georgia',860,157,187,'BOLERA',.783)
   disc(gilt,768,179,35);disc(ivory,768,179,32)
   disc(iron,768,178,22)
   for(const [x,y] of [[758,172],[769,169],[768,179]])disc(ivory,x,y,3)
   rect(ivory,512,256,512,256)
   word(ink,'bold 74px Georgia',768,354,434,'EL BARKO')
   word(ink,'29px Georgia',768,428,293,'B E N I C À S S I M')
 },1024,512)
 const tiles=streetPlates(view,sheet,i=>i===0?[0,0,512,512]:[512,256*(i-1),512,256])
 return {panel:tiles.panel,finish:()=>{tiles.flush().material.alphaTest=.48}}
}

// The high glass corner is visible from both parking areas. Continue the
// veranda across the recessed right wing, with vines framing the lobby.
function porch(view,roofs,signs){
 const {q,b,t,o,instance,point}=kit(view,bolera)
 const sun=new Surface()
 const clay='#b25d42',slate='#345172'
 for(const [x,z,w,d] of [[-8.16,-5.43,10.22,10.98],[2.43,-6.86,14.18,7.99]]){
   roofs.hip(q(x,z),w+.54,d+.6,6.627,1.24)
   b(ivory,x,z,6.523,w+.48,.191,d+.51)
 }
 // The lanes run lengthwise behind the foyer. The panel rows lie
 // just above the eastern pitch, all the way to its short end.
 const d=16.78,w=30.37,lift=1.97
 const pitch=lift/(d*.5)
 const deck=q(-1.22,-25.65,half)
 roofs.hip(deck,w,d,3.664,lift)
 b(wall,-1.22,-25.65,3.564,d-.13,.187,w-.11)
 function solar(u,v,du,dv,h,color){
   const a=(x,z)=>point(-1.22+x,-25.65-z,3.664+lift-x*pitch+h,true)
   sun.quad(a(u,v),a(u+du,v),a(u+du,v+dv),a(u,v+dv),color)
 }
 for(let i=0;i<3;i++){
   solar(2.134+i*1.93,-6.936,1.828,14.119,.061,steel)
   for(let j=0;j<13;j++){
     solar(2.16+i*1.93,-6.912+j*1.083,1.773,1.049,.081,(i+j)%3?slate:'#3c5778')
     solar(2.16+i*1.93,-6.403+j*1.083,1.773,.019,.092,steel)
   }
 }
 sun.flush(view.scene,null,true)
 b(wall,-3.87,1.557,3.175,19.65,.23,3.315)
 b(wall,5.844,-.046,3.175,8.52,.23,6.54)
 b(sand,-1.64,3.225,3.101,24.26,.301,.145)
 b(clay,-1.64,3.313,3.221,24.26,.094,.084)
 for(let i=0;i<16;i++){
   const x=-13.23+i*1.539
   b(iron,x,3.16,3.829,.031,1.041,.039)
 }
 for(const y of [3.495,3.772,4.049,4.343]){
   b(iron,-1.689,3.159,y,23.14,.033,.039)
   b(iron,9.854,-.045,y,.039,.037,6.444)
 }
 for(const s of [-1,1]){
   for(const z of [.32,2.77]){
     t(sand,s*1.78,z,4.95,.141,3.18,.141)
     for(const y of [3.462,6.379])t(wall,s*1.78,z,y,.195,.197,.195)
   }
   for(let i=0;i<3;i++)b(ivory,s*1.245,1.24,2.988-i*.021,.079,.023,1.884)
   for(const y of [3.86,6.284])view.lights.push(point(s*1.816,2.86,y,true))
 }
 // The roof is textured on top, with a solid gable at each end.
 b(ivory,0,1.466,6.523,4.653,.229,3.427)
 roofs.saddle(q(0,1.476,half),3.676,4.827,6.637,1.438)
 for(const z of [-.25,3.192])instance(gable,ivory,0,z,6.602,4.728,1.461,1)
 for(const s of [-1,1]){
   b(ivory,s*1.197,3.305,7.356,2.832,.13,.215,0,0,-s*.55)
   o(gilt,s*2.186,2.927,3.008,.109,.109,.109)
 }
 signs.panel(bolera,1,0,3.265,7.338,4.692,1.484)
}

// Subdivide the sloped apron separately from the level pool deck.
// The path, parking stripes and gate are all measured from the same line.
function garden(view){
 const {strip,paint}=view
 const {q,floor}=kit(view,bolera)
 const apron=kit(view,onFrares(10,4.36))
 apron.floor('#96928b',0,0,55.76,8.52,.045)
 for(const x of fraresBays){
   const {q}=kit(view,onFrares(x,3.519))
   for(const k of [-1,1])strip(paint,q(1.476*k,-2.841),q(1.476*k,2.788),.095,0,.087,milk)
   strip(paint,q(-1.476,2.798),q(1.476,2.798),.094,0,.088,milk)
 }
 for(let j=0;j<5;j++)apron.floor(ivory,-10.07,1.3+(j-2)*.752,2.563,.303,.094)
 floor('#ccc2a9',-7.92,12.266,15.92,24.557,.039,'#c7bdab')
 floor('#e2c6a9',11.9,-8.121,56.04,55.721,.028)
 floor('#d9c39d',14.39,-.673,9.96,5.095,.049)
 floor('#d4be9e',19.871,-4.519,1.49,5.603,.047)
 // Green carpet finishes precisely at the reed screens.
 for(let i=0;i<10;i++)for(let j=0;j<8;j++){
   const p=(u,v)=>{
     const x=1.872+u*3.431
     const z=.209+(fraresKerb(x)-.267)*v/8
     const [a,b]=q(x,z)
     return [a,view.height(a,b)+.059,b]
   }
   view.paving.quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),i%2?grass:'#558d68')
 }
 floor('#c2b6a4',0,14.334,3.396,25.374,.065)
 for(let j=0;j<25;j++)floor(j%2?'#e1ba91':'#deb690',0,j*1.012+.562,2.809,1.003,.078)
 for(const k of [-1,1])floor(milk,k*1.457,12.75,.101,25.408,.087)
 floor('#e5d7c6',-1.397,1.622,24.4,3.254,.067)
 floor('#e4d7c4',5.612,-1.533,8.698,3.133,.063)
 floor('#779352',15.148,-16.89,10.278,20.441,.045,'#789159')
 floor('#d4c7a8',28.726,-30.37,18.963,6.248,.053)
 for(const x of [22.231,27.807,33.382]){
   for(let j=0;j<7;j++)floor('#aa8861',x-1.654+j*.549,-29.65,.53,3.576,.068)
 }
}
function poolside(view){
 const {t,b,o}=kit(view,bolera)
 // Two stainless ladders fitted to the long straight sides of the pool.
 for(const [x,z,s] of [[25.35,-19.67,-1],[36.46,-10.73,1]]){
   for(const k of [-1,1]){
     const v=z+k*.315
     t(steel,x+s*.407,v,.428,.03,.771,.03)
     t(steel,x-s*.142,v,.453,.03,.718,.03)
     for(let j=0;j<7;j++){
       const a=Math.PI*j/6
       o(steel,x+s*(.132+Math.cos(a)*.275),v,.795+Math.sin(a)*.221,.084,.057,.032,0,0,-s*a)
     }
     t(steel,x+s*.407,v,.079,.081,.054,.081)
   }
   for(const y of [.262,.51])b(steel,x-s*.138,z,y,.076,.058,.642)
 }
}
function enclosure(view,item,signs){
 const {p,type,w}=item
 const {b,t}=kit(view,p)
 if(type==='sign'){
   t(steel,0,0,1.12,.117,2.393,.117)
   for(const x of [-.637,.637])b(iron,x,0,2.146,.079,.519,.096)
   b(milk,0,0,3.419,2.35,2.166,.259)
   signs.panel(p,0,0,.135,3.423,2.323,2.138)
   signs.panel(p,0,0,-.135,3.423,2.323,2.138,Math.PI)
   t(steel,0,0,1.892,.05,1.348,.05,0,0,.711)
   return
 }
 const leaf=type==='gate',slide=type==='slide',solid=type==='service',reeds=type==='reeds'
 const panels=Math.ceil(w/(solid?4.05:2.86)),pitch=w/panels
 // Segment long walls to follow the road grade. Only the woven screens
 // have alternating natural cane. White metal stays exposed by the palms.
 for(let i=0;i<panels;i++){
   const frame=offset(p,(i+.5)*pitch-w/2,0)
   const {b,t}=kit(view,frame)
   const low=leaf||slide?.085:solid?1.961:.827
   const high=solid?1.947:leaf?1.874:slide?1.853:1.829
   if(!leaf&&!slide){
     b(solid?ivory:tan,0,0,low/2-.117,pitch+.01,low+.229,.201)
     b(solid?milk:sand,0,0,low,pitch+.01,.072,.237)
   }
   if(solid){
     b(wall,-pitch*.5,0,.997,.195,2.215,.279)
     continue
   }
   for(const k of [-1,1])t(milk,k*(pitch-.092)*.5,0,(low+high)*.5,.034,high-low,.034)
   for(const y of [low+.049,high])b(milk,0,0,y,pitch-.067,.062,.065)
   const n=Math.ceil(pitch/(reeds?.119:.164))
   if(reeds)b('#92734e',0,0,1.349,pitch,.885,.061)
   for(let j=0;j<n;j++){
     const x=(j+.5)*pitch/n-pitch/2
     if(reeds){
       const h=.982+.081*Math.sin(i+j*73)
       b((j+i)%3?reed:'#c19d71',x,.053,1.362,.094,h,.056,0,0,.074*Math.sin(i*42+j*119))
     }else t(milk,x,0,(high+low)*.5,.016,high-low,.016)
   }
   if(leaf||slide)for(const x of [-.387,.387])t(iron,x*pitch,0,.093,.069,.061,.069,0,half)
 }
}

function planting(view,{type,p,w,j}){
 const {b,t,o,seto,instance}=kit(view,p)
 if(type==='palm'){
   const h=[7.72,7.23,7.59,6.82,5.97,7.137,6.18][j]
   view.palm(p[0],p[1],h,.963,random(917+j))
   instance(view.stamp,0xffffff,0,0,.083,3.84,1,3.84)
   t(ivory,0,0,.133,1.213,.294,1.213)
   t('#948261',0,0,.291,1.12,.047,1.12)
 }else if(type==='column'||type==='vine'){
   t(sand,0,0,1.607,.13,3.194,.13)
   t(wall,0,0,.176,.175,.352,.175)
   if(type==='vine'){
     t(timber,0,0,1.833,.098,3.535,.092)
     for(let k=0;k<8;k++){
       const z=.202*Math.cos(k*2.39),x=j*(.171*Math.sin(k*2.39)+.153)
       seto(k%3?green:'#638047',x,z,.971+k*.459,.558,.858,.524,k*.544)
     }
     for(let k=0;k<7;k++)seto(k%2?'#496431':'#5c7935',k*j*.637,.453,3.177+.137*Math.sin(k),1.163,.581,.721)
     for(let k=0;k<10;k++)o('#f7ecd9',j*(k*.39),.782,3.144+.161*Math.cos(k*7),.056,.058,.063)
   }
 }else{
   const deep=type==='boxwood',n=Math.ceil(w/1.215)
   const h=deep?1.974:.521,d=deep?1.623:.482
   b(milk,0,0,.153,w,.267,d+.053)
   for(let i=0;i<n;i++){
     const x=w*((i+.5)/n-.5)
     seto(i%2?green:'#4d682d',x,0,h*.5+.121,w/n*1.24,h,d)
   }
 }
}

function drinks({t,b},j){
 const color=[ruby,lemon,'#537952','#d28342'][j%4]
 t(ivory,-.164,0,.801,.128,.021,.128)
 t(color,-.164,0,.829,.087,.033,.087)
 t('#9da296',.163,.057,.893,.047,.209,.047)
 t(color,.163,.057,.902,.049,.107,.049)
 b(wall,.02,-.181,.816,.134,.035,.092,.271)
}
// Ten seams and a scalloped skirt follow the existing ten-sided cone.
// Use the same ribs for the table parasols and the canopy over the bar.
function parasol({b,o,t,instance},r,base,h){
 const pitch=Math.atan2(h,r),len=Math.hypot(r,h)
 instance(cone,ivory,0,0,base+h*.5,r,h,r)
 const halfStep=Math.PI/10,w=r*Math.sin(halfStep)*2,edge=r*Math.cos(halfStep)
 for(let i=0;i<10;i++){
   const a=i*halfStep*2,u=a+halfStep,x=Math.sin(u)*edge,z=Math.cos(u)*edge
   b('#e5d6c1',.5*r*Math.sin(a),.5*r*Math.cos(a),base+h*.5+.011,.031,.026,len,a,pitch)
   b(i%2?milk:ivory,x,z,base-.077,w+.006,.185,.022,u)
   b('#dac3a0',x,z,base-.155,w+.014,.021,.027,u)
   b(steel,.45*r*Math.sin(a),.45*r*Math.cos(a),base-.116,.026,.023,r*.926,a,-.141)
 }
 t(steel,0,0,base-.136,.089,.29,.089)
 o(gilt,0,0,base+h+.031,.071,.074,.071)
}

// Suspended strings between the porch and the two garden lights.
// The four nearest bulbs still use the same light budget as the street.
function garlands(view){
 const {q,t,o,b,point,y0}=kit(view,bolera)
 function string(x0,z0,y0,x1,z1,y1,n,dip){
   const dx=x1-x0,dz=z1-z0,step=Math.hypot(dx,dz)/n
   const yaw=Math.atan2(dx,dz)
   const level=u=>y0+(y1-y0)*u-dip*4*u*(1-u)
   for(let j=1;j<=n;j++){
     const v=j/n,u=(j-.5)/n,y=level(v),h=level((j-1)/n)
     b(dark,x0+dx*u,z0+dz*u,(h+y)/2,.022,.021,Math.hypot(step,h-y)+.012,yaw,Math.atan2(h-y,step))
     if(j===n)continue
     const x=x0+dx*v,z=z0+dz*v
     t(iron,x,z,y-.064,.029,.127,.029)
     const pos=point(x,z,y-.175,true)
     o('#ffedc1',x,z,y-.175,.074,.083,.074)
     view.lights.push([...pos,'terrace','globe'])
   }
 }
 const pole=x=>view.height(...q(x,25.72).slice(0,2))-y0+4.643
 string(2.71,2.77,3.54,11.2,25.72,pole(11.2),9,.246)
 string(8.46,2.77,3.33,21.67,25.72,pole(21.67),10,.249)
 string(11.2,25.72,pole(11.2),21.67,25.72,pole(21.67),5,.493)
}

function terrace(view,item,signs){
 const {p,type,j,w}=item
 const frame=kit(view,p),{q,b,t,o,instance,point}=frame
 if(type==='table'){
   const local=(origin,shape,c,x,z,y,...args)=>view.local(origin,shape,c,x,z,y+.067,...args)
   cafeSet(local,p,j%4?ivory:sand,j%3?milk:'#efe7d6',steel,.595,true)
   instance(view.stamp,0xffffff,0,0,.069,2.1,1,1.34)
   drinks(frame,j)
 }else if(type==='parasol'){
   t(steel,0,0,1.426,.036,2.798,.036)
   t(milk,0,0,.135,.255,.204,.255)
   parasol(frame,2.273,2.401,.714)
 }else if(type==='bar'){
   t(iron,0,0,.565,2.11,1.073,2.11)
   t(ivory,0,0,.621,2.133,.855,2.133)
   for(let j=0;j<24;j++){
     const a=j*half/6
     b(timber,Math.sin(a)*2.12,Math.cos(a)*2.12,1.029,.21,.221+(j*13%7)*.043,.056,a)
   }
   t(oak,0,0,1.171,2.214,.118,2.214)
   t(timber,0,0,1.254,2.226,.054,2.226)
   t('#493b32',0,0,1.297,1.616,.091,1.616)
   t(steel,0,0,2.026,.061,1.941,.061)
   for(const a of [-half,0,half,Math.PI]){
     const v=q(0,0,a+Math.PI/4)
     const {b}=kit(view,v)
     b(ivory,0,2.138,.646,1.676,.727,.073)
     signs.panel(v,2,0,2.18,.647,1.637,.71)
   }
   for(let i=0;i<11;i++){
     const a=i*.917
     t(i%2?green:ruby,1.761*Math.sin(a),1.761*Math.cos(a),1.406,.047,.294,.047)
     t(steel,1.761*Math.sin(a),1.761*Math.cos(a),1.568,.023,.091,.023)
   }
   parasol(frame,2.876,2.806,.823)
   view.lights.push(point(0,0,2.594,true))
 }else if(type==='booth'){
   // The DJ desk faces the open tables. Two large drivers sit at each end.
   b(ivory,0,0,.513,2.48,.887,5.673)
   b(timber,0,0,.984,2.669,.163,5.951)
   b(ivory,0,0,.678,2.937,.137,6.019)
   // Two decks, cue buttons, four fader channels and a tilted display.
   b(black,.61,0,1.119,.754,.138,2.382)
   for(const k of [-1,1]){
     const z=.801*k
     t(steel,.65,z,1.196,.248,.041,.248)
     t(black,.65,z,1.227,.216,.031,.216)
     t('#61b8b2',.65,z,1.249,.083,.013,.083)
     for(let j=0;j<4;j++)b([ruby,lemon,milk,'#69c9bb'][j],.927,z+(j-1.5)*.117,1.21,.074,.042,.083)
     b(steel,.355,z,1.277,.081,.217,.453,0,0,.273)
     b('#285268',.4,z,1.284,.026,.186,.388,0,0,.273)
   }
   for(let j=0;j<4;j++){
     const z=(j-1.5)*.157
     b(iron,.778,z,1.201,.351,.023,.043)
     b(milk,.692+(j*7%5)*.047,z,1.223,.037,.031,.082)
     for(let k=0;k<3;k++)t(k===1?'#67cfd4':steel,.307+.1*k,z,1.229,.028,.064,.028)
   }
   signs.panel(p,2,-1.249,0,.467,1.219,.398,-half)
   for(let j=0;j<5;j++)b(reed,.517,-1.69+j*.34,.367,1.836,.524,.048)
 }else if(type==='speaker'){
   b(black,0,0,.623,.581,1.126,.553)
   for(const y of [.341,.849]){
     t(iron,0,.28,y,.205,.048,.205,0,half)
     t(black,0,.314,y,.154,.034,.154,0,half)
     o(steel,0,.34,y,.067,.067,.019)
   }
 }else if(type==='lounger'){
   b(ivory,0,0,.386,1.923,.106,.735)
   for(const k of [-1,1])for(const s of [-1,1])b(milk,k*.773,s*.282,.211,.065,.331,.067)
   b(sand,.376,0,.493,1.189,.137,.749)
   b(sand,-.607,0,.669,.845,.144,.749,0,0,-.55)
   b(ivory,-.826,0,.916,.408,.126,.543,0,0,-.55)
   if(j%2)b('#43878e',.604,0,.58,.464,.03,.758)
 }else if(type==='canopy'){
   b(ivory,0,0,2.865,4.35,.143,3.61)
   for(const k of [-1,1])for(const s of [-1,1]){
     b(milk,k*2.045,s*1.7,1.454,.083,2.781,.084)
     b(ivory,k*1.914,s*1.699,1.535,.32,2.581,.223)
     b(sand,k*1.914,s*1.699,1.376,.343,.193,.24)
   }
   for(const k of [-1,1]){
     b(timber,k*.872,0,.277,1.491,.323,2.844)
     b(ivory,k*.872,0,.507,1.492,.193,2.861)
     b(milk,k*.872,-.886,.711,1.342,.227,.612)
   }
 }else if(type==='lamp'){
   t(iron,0,0,2.38,.074,4.7,.074)
   b(iron,0,0,4.667,1.015,.082,.135)
   for(const x of [-.421,.421]){
     t(iron,x,0,4.727,.084,.173,.084)
     o(milk,x,0,4.967,.166,.197,.166)
     view.lights.push(point(x,0,4.963,true))
   }
 }else if(type==='bench'){
   for(let j=0;j<5;j++)b(timber,0,-.237+.123*j,.494,w,.069,.109)
   for(let j=0;j<3;j++)b(timber,0,-.245,.657+.129*j,w,.119,.078)
   for(const x of [-w*.368,w*.368])b(iron,x,0,.267,.083,.466,.528)
 }else if(type==='bin')instance(view.props.Papelera,0xffffff,0,0,.079,1,1,1)
}

export function ocioView(input,items){
 const view=streetFrame(input)
 const roofs=tileRoofs(view),badges=signs(view)
 garden(view)
 poolside(view)
 porch(view,roofs,badges)
 garlands(view)
 for(const item of items){
   if(['service','slide','rail','reeds','gate','sign'].includes(item.type))enclosure(view,item,badges)
   else if(['palm','column','vine','hedge','boxwood'].includes(item.type))planting(view,item)
   else terrace(view,item,badges)
 }
 chaletGardens(view,roofs)
 roofs.finish()
 badges.finish()
}
