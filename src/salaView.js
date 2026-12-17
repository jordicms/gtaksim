import {streetFrame,cafeSet} from './coastProps.js'
import {kit} from './hotelGardens.js'
import {brickwork} from './brickwork.js'
import {random} from './geo.js'
import {salaBase,salaBays,terrace,flight,foot} from './sala.js'
import {monument} from './bronze.js'

const ink='#1c1c25',slate='#4c515e',granite='#65636a',ivory='#fffaef',stone='#cec0a3',
 amber='#f5cb70',gold='#c39a62',red='#bb5442',salmon='#de8a6c',wood='#775542',
 dark='#50352e',reed='#c29562',leaf='#557741',lime='#9cb054',wine='#832549',metal='#96979c'
const half=Math.PI/2

function courtyard(view){
 const {floor,b,q,point}=kit(view,salaBase)
 const {strip,paint}=view
 floor('#c69274',-.14,12.39,34.98,24.37,.047,'#ca977d')
 floor('#e3d1ba',-4.03,11.04,13.4,8.75,.053)
 floor('#dbb698',4.26,3.38,11.95,6.13,.052)
 floor('#dad0c1',-17.24,17.12,6.18,7.88,.059)
 for(let i=0;i<15;i++)for(let j=0;j<10;j++){
   const x=-10.64+i*.89,z=6.72+j*.86
   b((i+2*j)%5===0?'#d9b8a0':'#e0c3aa',x+.445,z+.43,.054,.879,.019,.849)
 }
 // Public car park, on the outside of the low black barrier.
 floor('#beb8b3',-29.1,10.48,19.69,28,.044)
 for(const p of salaBays){
   const {q:v}=kit(view,p)
   strip(paint,v(-1.295,-2.62),v(-1.295,2.62),.068,0,.056,ivory)
   strip(paint,v(-1.295,-2.62),v(1.295,-2.62),.083,0,.056,ivory)
 }
 for(const x of [-35.195,-19.655])strip(paint,q(x,6.26),q(x,16.8),.071,0,.062,ivory)
 for(const x of [-29.81,-24.29]){
   strip(paint,q(x,19.04),q(x,21.95),.174,0,.063,ivory)
   for(const k of [-1,1])strip(paint,q(x,19.04),q(x+k*.5,19.65),.176,0,.063,ivory)
 }
 // The open centre of the canopy over the bar preserves the view
 // of the painted figure. Carry the wires from beam to beam.
 for(const x of [-3.88,3.88])b(dark,x,2.41,3.93,.134,.146,4.81)
 for(const z of [.32,4.58])b(wood,0,z,z<1?3.518:3.894,8.13,.152,.135)
 for(const z of [4.33]){
   for(let j=0;j<18;j++){
     const x=-3.685+.432*j,y=3.882-.37*Math.cos(x*.404)
     b(ink,x,z,y,.452,.021,.022,0,0,.143*Math.sin(x*.404))
     if(j%3!==1)continue
     b(ink,x,z,y-.062,.063,.151,.064)
     view.lights.push([...point(x,z,y-.173,true),'terrace'])
   }
 }
 // The side wall seen through the timber supports is in deep shade.
 b(slate,-10.959,4.296,1.58,12.756,3.154,.078)
 for(let i=0;i<87;i++)b(i%3?wood:'#a37952',-17.26+.146*i,4.378,1.62,.079,3.199,.074)
 for(const x of [-12.76,-9.538,-6.269]){
   b(ink,x,4.46,2.42,.321,.413,.225)
   b(ivory,x,4.472,2.326,.332,.062,.243)
   view.lights.push([...point(x,4.664,2.291,true),'terrace'])
 }
 // Plane trees and oleanders sit on the narrow strip between the
 // access lane and the highway, outside both drivable envelopes.
 for(let i=0;i<27;i++){
   const k=i-12,f=kit(view,q(1.34+k*3.67,35.27))
   f.floor('#908652',0,0,3.673,2.38,.043)
   if(i===9||i===15)continue
   f.seto('#aec07d',0,.055,.761,2.84,1.483,1.536,.05)
   if(i%3!==1)continue
   f.t(wood,0,0,1.65,.18,3.342,.18)
   for(let j=0;j<4;j++)f.seto(j%2?'#b9bf76':'#b0c484',1.26*Math.sin(j*1.57),1.26*Math.cos(j*1.57),3.76+.509*(j%3),2.889,2.677,2.724,j)
 }
 for(const z of [1.046,3.39])b(wood,-10.51,z,6.378,11.8,.115,.145)
 for(let i=0;i<21;i++)b(wood,-16.16+i*.557,2.236,6.49,.117,.127,3.227)
 for(const x of [-16.145,-10.52,-5.015])for(const z of [.889,3.52]){
   b(wood,x,z,5.021,.108,2.884,.108)
   b(ivory,x,z,4.071,.254,1.032,.267)
 }
}

function upperDeck(view,bricks){
 const frame=kit(view,salaBase),{b}=frame
 const {x,w,run,n}=flight,{top,front,left,right,back}=terrace
 const rise=top/n,width=right-left,span=front-back
 const cx=(left+right)*.5,cz=(front+back)*.5
 b(slate,cx,cz,top*.5-.006,width,top-.12,span)
 bricks.at(frame)(cx,cz,top-.032,width+.015,.064,span+.036)
 b(ivory,cx,front,top-.188,width+.076,.274,.197)
 for(let i=0;i<n;i++){
   const z=foot-(i+.5)*run,h=rise*(i+1)
   b(red,x,z,h*.5,w,h,run+.008)
   b(salmon,x,z+run*.49,h-.031,w,.064,.033)
   b('#873e35',x,z+run*.491,h-.081,w,.023,.02)
 }
}

function railing(view,{p,type,w}){
 const {b}=kit(view,p),{top}=terrace
 if(type==='handrail'){
   const slope=Math.atan(top/w),length=Math.hypot(w,top)
   for(let i=0;i<=4;i++){
     const h=i*top/4
     b(ivory,w*(.5-i*.25),0,(h+1.01)*.5,.242,h+1.01,.273)
   }
   for(const y of [.48,.992])b(dark,0,0,top*.5+y,length+.1,.112,.132,0,0,-slope)
   return
 }
 const n=Math.ceil(w/2.39)
 for(let i=0;i<=n;i++)b(ivory,w*(i/n-.5),0,top+.51,.24,1.048,.252)
 for(const y of [.42,.986])b(dark,0,0,top+y,w,.104,.114)
}

function fence(view,{p,type,w}){
 const {b,t}=kit(view,p)
 if(type==='wall'){
   b(slate,0,0,1.161,w,2.512,.227)
   b('#777677',0,0,2.444,w+.1,.063,.259)
 }else if(type==='wire'){
   b(slate,0,0,.182,w,.494,.174)
   b('#e4dfce',0,0,1.156,w,1.536,.047)
   const n=Math.ceil(w/3.89)
   for(let i=0;i<=n;i++){
     const x=w*(i/n-.5)
     t('#426259',x,0,1.171,.036,2.381,.036)
     if(i<n)b('#656253',x+w/n*.5,.035,1.933,w/n,.026,.026)
   }
 }else if(type==='barrier'){
   const n=Math.ceil(w/.151)
   for(let j=0;j<n;j++)b(ink,w*(j/n-.5),0,.613,.026,1.164,.018)
   for(const y of [.1,1.2])b(ink,0,0,y,w,.052,.054)
 }else{
   const n=Math.ceil(w/.148)
   b(wood,0,0,1.075,w,2.218,.066)
   for(let i=0;i<n;i++){
     const h=2.18+.197*Math.sin(i*.735)+.19*i/n
     t([reed,wood,'#c7ab82',stone][i%4],w*((i+.5)/n-.5),0,h*.5,.078,h,.078)
   }
   for(const y of [.461,1.82])b(wood,0,.073,y,w,.045,.024)
 }
}

function garden(view,{p,type,j}){
 const {t,b,o,seto}=kit(view,p)
 if(type==='palm'){
   const h=[7.3,9.73,6.77,5.13,8.85,7.43,5.93][j]
   view.palm(p[0],p[1],h,j===1?.79:.961,random(371+j))
   t(stone,0,0,.134,.717,.242,.717)
   t(wood,0,0,.267,.651,.036,.651)
   for(let k=0;k<8;k++)o(k%2?leaf:lime,.48*Math.sin(k*.785),.349*Math.cos(k*.785),.379,.195,.214,.18)
 }else if(type==='tree'){
   t(wood,0,0,1.78,.153,3.646,.153)
   const h=4.4+.79*Math.sin(j*4)
   seto('#859575',0,0,3.63,1.81,h*1.071,1.52)
   seto('#879d70',0,0,5.691,1.17,h*.939,.927)
 }else if(type==='cactus'){
   b(slate,0,0,.451,1.14,.912,1.181)
   for(let i=0;i<9;i++){
     const h=1.1+(i*1.35%1.76),x=.37*Math.sin(i*2.6),z=.345*Math.cos(i*2.6)
     t(i%2?leaf:'#436b4b',x,z,.88+h*.5,.093,h,.093,0,0,-x*.59)
     o(leaf,x+h*x*.284,z,.882+h*.949,.092,.146,.094)
   }
 }else{
   b(ink,0,0,.391,1.115,.79,.799)
   for(let j=0;j<17;j++){
     const a=j*2.4
     o(j%3?leaf:lime,.42*Math.sin(a),.24*Math.cos(a),.947+.137*Math.sin(j),.105,.478,.094,a,.68)
   }
 }
}

function ticket(view,{type,p},bricks){
 const f=kit(view,p),{b,sign,point}=f
 const lay=bricks.at(f)
 if(type==='stone'){
   lay(0,0,1.369,.48,2.77,.52)
   b(ivory,0,0,2.763,.55,.09,.59)
   return
 }
 lay(1.65,.21,1.416,.49,2.87,.58)
 lay(-1.64,.21,1.416,.49,2.87,.58)
 b(ink,0,-.644,1.196,3.98,2.47,.208)
 b(slate,0,.086,.582,3.85,1.16,1.432)
 b('#d5c7ac',0,.104,1.18,4.039,.124,1.532)
 b(ink,0,.81,.659,3.631,.84,.042)
 sign('Buddha',0,.848,.65,2.11,.578,ink,ivory)
 b(ink,0,-.021,1.44,.472,.427,.291,0,-.228)
 b('#7ac1ca',0,.127,1.49,.365,.239,.032,0,-.228)
 for(let j=0;j<12;j++)for(let k=0;k<4;k++){
   b('#68798d',.272*(j-5.5),-.527,1.445+k*.28,.056,.129,.025,0,0,-.62)
 }
 b(wood,-1.521,.045,2.926,8.15,.169,2.18,0,0,.062)
 for(let j=0;j<28;j++)b(stone,-5.529+j*.296,.049,2.83+j*.018,.137,.093,2.352)
 for(const x of [-3.76,0])view.lights.push([...point(x,.28,2.647,true),'terrace'])
}

function counter(view,{p,w,type}){
 const {t,b,sign,point}=kit(view,p),second=type==='bar'
 b(wood,0,.019,.576,w,1.17,.838)
 const n=Math.floor(w/.105)
 for(let j=0;j<n;j++)b([reed,dark,gold][j%3],w*((j+.5)/n-.5),.448,.565,.073,1.046,.062)
 for(const h of [.14,1.113])b(ink,0,.468,h,w,.077,.051)
 b(ivory,0,0,1.212,w+.068,.121,1.081)
 for(const u of [-.39,-.06,.312]){
   const x=u*w
   b(slate,x,-.186,1.296,.71,.037,.396)
   for(let j=0;j<3;j++){
     const a=x+(j-1)*.172,c=[wine,leaf,gold][j]
     t(c,a,-.19,1.478,.064,.286,.063)
     t(ivory,a,-.19,1.469,.065,.114,.065)
     t(c,a,-.19,1.657,.029,.104,.029)
   }
 }
 if(!second)return
 // Long back bar against the perimeter, looking onto the dance floor.
 b(ink,0,-1.036,1.529,w,3.121,.178)
 b(dark,0,-.61,3.058,w+.2,.23,3.078)
 for(const u of [-.482,-.247,.247,.482]){
   b(dark,w*u,.783,1.466,.124,3.11,.121)
   b(ink,w*u,.489,2.709,.258,.409,.231)
   view.lights.push([...point(w*u,.493,2.39,true),'terrace'])
 }
 for(let j=0;j<3;j++){
   const h=1.228+j*.444
   b(wood,0,-.878,h,w,.052,.316)
   for(let i=0;i<27;i++){
     if(i>9&&i<17)continue
     const x=(i-13)*.385
     t([wine,'#378879',gold,metal][(j+i)%4],x,-.834,h+.159,.076,.273,.076)
     t(gold,x,-.834,h+.345,.037,.121,.037)
   }
 }
 sign('Buddha',0,-.872,1.966,2.369,.793,ink,ivory)
}

function booth(view,{type,p,w}){
 const {b,t,o,point}=kit(view,p)
 if(type==='speaker'){
   b(ink,0,0,1.084,.841,2.19,.842)
   b(slate,0,.426,1.091,.783,2.05,.03)
   for(const y of [.435,1.16,1.852]){
     const r=y>1.5?.176:.319
     t(ink,0,.45,y,r,.065,r,0,half)
     t(granite,0,.489,y,r*.896,.036,r*.896,0,half)
     o(ink,0,.512,y,r*.437,r*.437,.041)
   }
   t(ink,0,0,2.84,.06,1.41,.06)
   for(const k of [-1,1]){
     b(ink,k*.215,0,3.394,.342,.379,.451,0,.46)
     t(k>0?amber:wine,k*.215,.244,3.286,.147,.079,.147,0,half+.46)
     view.lights.push(point(k*.215,.29,3.263,true))
   }
   return
 }
 b(ink,0,0,.551,w,1.092,.879)
 b(wood,0,0,1.109,w+.053,.095,1.105)
 for(let j=0;j<32;j++)b(j%3?slate:gold,(j-15.5)*.107,.457,.551,.063,.87,.082)
 for(const x of [-.736,.736]){
   b(slate,x,0,1.227,.709,.136,.735)
   t(ink,x,0,1.315,.286,.05,.286)
   t(metal,x,0,1.345,.229,.025,.229)
   t(ink,x,0,1.387,.196,.062,.196)
   t(wine,x,0,1.425,.072,.022,.072)
   b(ivory,x+.256,-.154,1.33,.028,.05,.365,.281)
 }
 b(ink,0,.036,1.226,.62,.129,.515)
 for(let i=0;i<7;i++)for(let j=0;j<4;j++)b(j===1?amber:metal,.075*(i-3),j*.104-.15,1.309,.034,.057,.039)
}

export function salaView(input,plan){
 const view=streetFrame(input),bricks=brickwork(view,salaBase,'#c9b188')
 courtyard(view)
 upperDeck(view,bricks)
 for(const item of plan.items){
   const {p,type,j}=item
   if(type==='figure'){
     const {b,t,point}=kit(view,p)
     b(ink,0,0,.38,6.889,.766,4.533)
     b(granite,0,0,.805,6.911,.134,4.561)
     b(gold,0,2.269,.541,6.874,.043,.027)
     for(const x of [-2.919,-1.27,1.27,2.919]){
       t(ink,x,2.009,.916,.161,.1,.161)
       view.lights.push([...point(x,2.014,.99,true),'terrace'])
     }
     monument(view,p)
   }else if(type==='post'){
     const {b}=kit(view,p)
     b(dark,0,0,2.06,.174,4.17,.176)
   }else if(type==='ticket'||type==='stone')ticket(view,item,bricks)
   else if(type==='palm'||type==='tree'||type==='pot'||type==='cactus')garden(view,item)
   else if(type==='bar'||type==='counter')counter(view,item)
   else if(type==='speaker'||type==='desk')booth(view,item)
   else if(type==='upper'||type==='handrail')railing(view,item)
   else if(type==='above'||type==='seat'){
     const y=type==='above'?terrace.top:0
     const raised=(origin,shape,c,x,z,h,...rest)=>view.local(origin,shape,c,x,z,h+.025+y,...rest)
     cafeSet(raised,p,wood,j%2?ivory:slate,ink,.601,true)
     const {t,o}=kit(view,p)
     t(gold,0,0,.869+y,.068,.142,.068)
     o('#ffdf9a',0,0,.952+y,.041,.067,.041)
   }else fence(view,item)
 }
 bricks.finish()
}
