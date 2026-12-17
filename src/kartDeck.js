import {brickwork} from './brickwork.js'
import {kit} from './hotelGardens.js'
import {cafeSet} from './coastProps.js'
import {kartBase} from './kartTrack.js'
import {steps,landings,stepHeight,deckHeight as top} from './kart.js'

const white='#fbfaf3',stone='#e2ded1',sand='#e2c29d',iron='#35333a',slate='#343f4c',clay='#b76644',
 blue='#2352a7',sky='#5087cf',red='#bc4437',wood='#bb8552',black='#1e1f26',metal='#aaaca7'
const half=Math.PI/2

// A shadow line under each nosing keeps the steps readable from the
// street even in the flat illumination of the economy renderer.
function stairs(view,panel){
 const {b,point}=kit(view,kartBase)
 const tile=brickwork(view,kartBase,'#c27a54'),lay=tile.at(kit(view,kartBase))
 const landing=stepHeight*6
 for(const [x,z,w,d,i] of steps){
   const h=i*stepHeight
   b(i%2?clay:'#b96d50',x,z,h/2,w,h,d)
   b(sand,x,z,h-.019,w+.034,.038,d+.034)
   if(i<7)b('#754831',x,z+d*.5,h-.047,w,.019,.012)
   else b('#784634',x-w*.5,z,h-.047,.013,.019,d)
 }
 for(const [x0,x1,z0,z1,n] of landings){
   const y=stepHeight*n,w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2
   // Leave the workshop doors uncovered below the rear balcony.
   if(z1< -10)b(white,x,z,y-.155,w,.269,d)
   else b(white,x,z,y*.5-.056,w,y-.037,d)
   lay(x,z,y-.036,w,.072,d)
 }
 tile.finish()
 for(const x of [13.69,15.81]){
   for(let i=0;i<6;i++)b(white,x,4.192-(i+.5)*.312,.48+stepHeight*.5*(i+1),.213,.96+stepHeight*(i+1),.315)
   const pitch=Math.atan(stepHeight/.312)
   b(stone,x,3.256,1.091+landing*.5,.249,.127,2.214,0,pitch)
   b(white,x,4.197,.578,.238,1.209,.208)
   // Square steel entrance portal and the name plate between the palms.
   b(black,x,4.246,1.411,.075,2.92,.099)
   b(black,x,3.938,2.771,.054,.049,.731,0,-.483)
 }
 b(black,14.75,4.246,2.896,2.234,.091,.11)
 b(white,14.75,4.262,2.676,1.448,.38,.108)
 for(const k of [-1,1]){
   const x=14.75+k*1.325
   for(let i=-2;i<=2;i++)b(iron,x+i*.119,4.223,1.018,.024,2.016,.036)
   for(const y of [.072,1.986])b(black,x,4.223,y,.614,.056,.075)
 }
 panel(kartBase,'gate',14.75,4.328,2.676,1.426,.369)
 b(white,13.69,1.195,landing+.385,.222,.994,2.27)
 b(stone,13.69,1.195,landing+.896,.252,.073,2.326)
 for(let i=0;i<14;i++){
   const h=landing+(i+1)*stepHeight+.927
   b(white,15.81+(i+.5)*.324,2.32,h*.5,.326,h,.217)
 }
 b(stone,18.078,2.32,landing+1.049+(top-landing)/2,5.288,.114,.254,0,0,Math.atan(stepHeight/.324))
 b(white,14.75,.104,landing+.083,2.14,.229,.173)
 b(iron,17.953,.158,landing+.758+(top-landing)/2,5.396,.065,.081,0,0,.499)
 b(iron,14.75,.158,landing+.799,2.144,.049,.064)
 for(const x of [13.86,15.42])b(iron,x,.134,landing+.424,.048,.722,.047)
 // Checkerboard tiles on the small roof under the sign.
 b(red,30.885,-8.27,top+.011,12.784,.033,13.24)
 const size=1.434
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   b((i+j)%2?'#38393c':white,30.885+(i-3.5)*size,-8.27+(j-3.5)*size,top+.031,size,.017,size)
 }
 // Upper east wall over the low annexe. Its lower storey is a party
 // wall, so this row of windows deliberately has no ground-floor shop.
 for(const z of [-4.06,-8.16,-11.02]){
   b(stone,20.722,z,5.015,.15,1.694,1.786)
   b(slate,20.807,z,5.028,.051,1.473,1.56)
   for(let i=-5;i<=5;i++)b(black,20.851,z+i*.141,5.028,.027,1.469,.021)
   b(white,20.833,z,4.245,.24,.122,1.773)
 }
 // Lower facade around the recreational court.
 for(const x of [29.566,32.611,35.656]){
   b(iron,x,-1.558,1.56,2.684,2.855,.128)
   b('#496172',x,-1.478,1.55,2.5,2.674,.041)
   for(let j=0;j<4;j++)b(white,x+(j-1.5)*.632,-1.438,1.568,.049,2.693,.061)
   b(stone,x,-1.44,.574,2.566,.995,.071)
 }
 for(const z of [-3.61,-6.743,-9.873,-13.003]){
   b(stone,37.329,z,1.65,.083,3.135,2.823)
   b(slate,37.388,z,2.07,.049,1.219,2.522)
   for(let j=0;j<12;j++)b(iron,37.423,z+(j-5.5)*.211,2.08,.031,1.233,.024)
 }
 view.lights.push(point(14.75,4.183,2.519,true),point(25.9,-1.39,4.06,true))
}

// Folded canvas above the six tables. The low edge is made up of
// narrow alternating ribs, visible from both ends of the pit lane.
function shade(view,panel){
 const {b,o,point}=kit(view,kartBase)
 for(let j=0;j<9;j++){
   const x=.146+j*2.983
   b(white,x,-17.157,4.995,.083,3.09,.092)
   b(white,x,-15.155,6.389,.067,.093,4.26,0,.111)
   b(white,x,-16.829,5.956,.056,.076,.941,0,.686)
   b(white,x,-17.103,1.734,.231,3.46,.225)
   b(stone,x,-17.123,.067,.364,.161,.365)
 }
 for(let i=0;i<48;i++){
   const x=.146+(i+.5)*2.983/6
   b(i%6===5?sky:blue,x,-15.1,6.389,.507,.064,4.924,0,-.106)
   b(i%6===5?sky:blue,x,-17.548,5.975,.508,.354,.058)
   o(blue,x,-17.549,5.791,.254,.067,.041)
 }
 b(white,12.078,-17.347,6.104,24.126,.095,.113)
 for(let i=0;i<4;i++){
   const x=2.85+5.644*i
   b(white,x,-14.549,6.274,.687,.059,.067)
   view.lights.push(point(x,-14.58,6.185,true))
 }
 // White parapet, ridged chimney and two rows of roof panels.
 b(white,10.241,-6.291,6.535,21.126,.199,12.954)
 for(const x of [-.181,20.665])b(stone,x,-6.291,6.798,.179,.47,12.97)
 for(const z of [.118,-12.678])b(white,10.241,z,6.78,21.103,.517,.181)
 for(const x of [4.87,14.68]){
   b(white,x,-.793,6.972,.936,.915,1.011)
   b(slate,x,-.793,7.456,.833,.134,.881)
   b(white,x,-.793,7.563,1.218,.111,1.245)
 }
 for(let i=0;i<10;i++)for(let j=0;j<3;j++){
   const x=1.42+1.94*i,z=-3.64-j*2.64
   b(metal,x,z,6.954,1.918,.069,2.304,0,.185)
   b('#344f69',x,z,6.995,1.862,.027,2.22,0,.185)
   b('#59798e',x,z,7.013,.028,.021,2.224,0,.185)
 }
 // A fourth upstairs window spans the party wall of the service hut.
 b(stone,2.104,.057,4.981,1.856,1.537,.107)
 b('#667074',2.104,.123,4.989,1.685,1.388,.075)
 for(let i=0;i<13;i++)b(iron,1.335+i*.128,.173,4.989,.019,1.412,.031)
 b(iron,2.104,.179,4.982,1.716,.029,.032)
 b(white,2.104,.168,4.251,1.914,.091,.224)
 for(const x of [.4,5.974,14.52,20.33]){
   b(iron,x,.119,7.04,.036,.774,.049)
   b(black,x,.241,7.376,.43,.308,.162,0,.353)
   b('#e5dfc3',x,.32,7.341,.335,.216,.038,0,.353)
 }
 // Dish and aerial stand between the roof units.
 o(metal,4.93,-1.088,7.734,.419,.072,.326,.298,.42)
 b(iron,9.124,-.746,7.314,.035,1.48,.034)
 for(let i=0;i<9;i++)b(iron,8.744+.083*i,-.746,7.968,.011,.014,.457)
 // The high sign is read from the N-340. The five posts are recessed
 // so they do not obscure the lettering when approaching by road.
 for(let i=0;i<5;i++){
   const z=-2.56-2.861*i
   b(white,37.136,z,5.885,.129,4.705,.124)
   b(white,36.355,z,4.446,.122,2.332,.115,0,0,-.692)
 }
 for(const y of [4.525,5.452,6.895,8.107])b(white,37.157,-8.273,y,.135,.09,12.331)
 panel(kartBase,'high',37.266,-8.273,6.751,12.703,3.461,half)
}

function railing(view,{p,type,w},panel){
 const {b}=kit(view,p),n=Math.ceil(w/2.5),spacing=w/n,main=type==='lookout'
 b(white,0,0,top+.125,w,.291,.187)
 b(iron,0,0,top+1.085,w+.057,.062,.083)
 for(let i=0;i<=n;i++)b(white,i*spacing-w*.5,0,top+.606,.143,1.016,.138)
 if(!main){
   for(const v of [.454,.657,.864])b(iron,0,0,top+v,w,.023,.026)
   return
 }
 for(let i=0;i<n;i++)panel(p,'rail',spacing*(i+.5)-w*.5,0,top+.671,spacing-.118,.762)
}

function furniture(view,{p,type,j}){
 const {b,t,o}=kit(view,p)
 if(type==='toy'){
   // Red and yellow coin-operated train and its glass sweet dispenser.
   b(iron,0,0,top+.131,1.173,.243,.629)
   b(red,.225,0,top+.42,.697,.386,.534)
   b(blue,-.309,0,top+.514,.396,.411,.54)
   b(blue,-.525,0,top+.764,.084,.722,.53)
   t(black,.358,0,top+.792,.081,.419,.087)
   t(iron,.358,0,top+.962,.124,.139,.121)
   for(const k of [-1,1]){
     for(const x of [-.316,.064,.43])t('#f5bc23',x,.294*k,top+.381,.143,.073,.143,0,half)
     b('#e5b72d',-.454,.217*k,top+1.027,.058,.914,.058)
     b('#e5b72d',-.035,.217*k,top+1.027,.058,.914,.058)
   }
   b(red,-.268,0,top+1.418,.691,.099,.722)
   t(red,.614,.066,top+.472,.122,.834,.108)
   o('#e5c7ac',.614,.066,top+1.094,.222,.228,.222)
   t(red,.614,.066,top+1.287,.167,.089,.165)
   for(let i=0;i<14;i++)o([blue,red,'#f1cb3d'][i%3],.614+.19*Math.cos(i*2.39),.066+.19*Math.sin(i*2.39),top+1.006+i*.01,.05,.058,.056)
   return
 }
 const raised=type==='seat',h=raised?top:.056
 const lift=(p,shape,c,x,z,y,...args)=>view.local(p,shape,c,x,z,y+h,...args)
 cafeSet(lift,p,raised?wood:stone,raised?iron:white,raised?black:white,raised?.649:.588,true)
 if(raised)for(const k of [-1,1]){
   b('#644c3b',k*.859,0,h+.767,.024,.219,.345,0,0,-k*.168)
   for(let j=0;j<4;j++)b('#ab8055',k*.88,0,h+.681+j*.049,.013,.013,.332)
 }
 for(const i of [-1,1]){
   const x=i*.165,z=(j%3-1)*.056+i*.065
   t(white,x,z,h+.794,.095,.013,.095)
   t(i<0?white:'#548f89',x,z,h+.86,.052,.117,.052)
   t('#632f1c',x,z,h+.921,.047,.006,.047)
 }
}

export function clubhouse(view,items,panel){
 stairs(view,panel)
 shade(view,panel)
 for(const item of items){
   if(item.type==='walk'&&item.j||item.type==='lookout')railing(view,item,panel)
   else if(['toy','seat','patio'].includes(item.type))furniture(view,item)
 }
}
