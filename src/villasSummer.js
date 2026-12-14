import {box,tube,ball} from './art.js'
import {offset} from './ratlla.js'
const white='#fbf6e8',blue='#397ca7',teal='#287f85',iron='#425957',wood='#956344'
const half=Math.PI/2

// A small striped ticket hut, tied-down dinghies and two facing summer
// terraces. Everything is built from shared primitives, including Eco.
export function summer({local,letter,shadow,plants,plan},kind,p){
 const draw=(...args)=>local(p,...args)
 const b=(...args)=>draw(box,...args)
 const rod=(c,x,z,y,r,h)=>draw(tube,c,x,z,y,r,h,r)
 const sign=(text,x,z,y,w,h,rot,color)=>{
   if(typeof document!=='undefined')letter(text,offset(p,x,z),y,w,h,rot,color)
 }
 const shade=(w,d)=>draw(shadow,0xffffff,0,0,.052,w,1,d)
 if(kind==='hut'){
   const booth=p[1]> -200
   b(white,0,0,1.14,2.553,2.41,3.54)
   for(const k of [-1,1]){
     for(let i=0;i<5;i++)b(blue,k*1.287,(i-2)*.73,1.128,.049,2.41,.365)
     for(let i=0;i<4;i++)b(blue,(i-1.5)*.696,k*1.78,1.128,.356,2.41,.052)
     b(white,.682*k,0,2.548,1.487,.135,3.85,0,0,-k*.214)
     b(white,0,k*1.826,2.28,2.72,.121,.155)
   }
   if(booth){
     b('#224958',1.32,0,1.736,.087,1.203,2.92)
     for(const z of [-1.46,0,1.46])b(white,1.39,z,1.737,.094,1.21,.089)
     b(white,1.44,0,1.109,.54,.092,3.22)
     for(let j=0;j<7;j++){
       const z=(j-3)*.441,c=j%2?white:'#cb5345'
       b(c,1.68,z,2.37,1.04,.082,.443,0,0,-.108)
       b(c,2.185,z,2.23,.064,.175,.44)
     }
     sign('GELATS',0,1.88,2.294,1.99,.471,0,teal)
   }else{
     b('#305973',-1.31,0,1.067,.079,2.121,1.016)
     for(let j=0;j<7;j++)b(white,-1.37,0,1.56+j*.061,.046,.039,.84)
   }
   shade(4.51,5.16)
 }else if(kind==='terrace'){
   const side=Math.sign(p[0]-plan.road(p[1]))
   const panel=side>0?'#ead5b1':'#c47e51'
   for(let j=0;j<48;j++)b(j%3?'#ae815a':'#aa7b51',0,-9.02+j*.383,.048,4.55,.118,.374)
   for(let j=0;j<=4;j++){
     const z=-9.08+j*4.54
     for(const s of [-1,1])rod(wood,2.17*s,z,1.61,.083,3.112)
     b(iron,0,z,3.119,4.59,.131,.12)
   }
   for(let j=0;j<44;j++){
     const z=-9.105+j*.424
     b(panel,0,z,3.238,4.89,.093,.43,0,0,side*.065)
     b(j%2?white:panel,-2.433*side,z,2.964,.066,.288,.427)
     rod(j%3?wood:'#b1845a',2.219*side,z,1.053,.168,1.921)
   }
   for(let j=-2;j<=2;j++){
     const z=3.46*j
     rod('#e3d2b1',-.15*side,z,.857,.654,.07)
     rod(iron,-.15*side,z,.488,.067,.742)
     for(const k of [-1,1]){
       b(teal,-.15*side,z+k*.968,.559,.676,.16,.568)
       b(wood,-.15*side,z+k*.968,.342,.54,.331,.442)
       b(teal,-.15*side,z+k*1.221,.812,.656,.573,.082)
     }
     rod('#ca774c',-.15*side,z,.992,.085,.224)
     draw(plants.Flor,white,-.15*side,z,1.084,.34,.368,.328)
   }
   for(const k of [-1,1]){
     rod(white,-1.69*side,8.35*k,.519,.41,.812)
     draw(plants.Seto,'#91aa6e',-1.69*side,8.35*k,1.21,.966,1.115,1.14)
   }
   sign(side>0?'TERRASSA':'VILLA SOFÍA',0,9.24,2.895,3.53,.563,0,side>0?teal:'#97472e')
   shade(7.21,21.46)
 }else if(kind==='post'){
   rod(white,0,0,1.265,.065,2.66)
   if(p[0]-plan.road(p[1])<24){
     b(white,4.5,0,2.438,9,.081,.082)
     for(let i=0;i<5;i++)b(iron,4.5,0,1.537+.185*i,9,.017,.024)
     for(let i=1;i<45;i++)b(iron,i*.2,0,1.973,.013,.88,.014)
   }
 }else if(kind==='sail'){
   const color=p[1]>-1446?teal:p[1]> -1450?'#d57f43':blue
   for(const k of [-1,1]){
     draw(ball,white,k*.843,0,.39,.244,.315,2.47)
     draw(ball,color,k*.843,0,.293,.255,.211,2.511)
     b(iron,0,k*.962,.558,1.854,.097,.083)
   }
   b('#e9c559',0,0,.575,1.49,.044,1.948)
   rod(white,0,.95,3.366,.042,6.12)
   shade(3.21,6.139)
 }else if(kind==='pot'){
   rod(white,0,0,.305,.508,.736)
   rod('#655142',0,0,.681,.469,.052)
   draw(plants.Seto,'#7b964f',0,0,.933,.919,.748,.939)
 }else if(kind==='panel'){
   for(const k of [-1,1])rod(iron,0,k*1.17,1.58,.058,3.117)
   b(blue,0,0,2.437,.121,1.476,2.873)
   for(let j=0;j<5;j++){
     b(white,-.078,(j-2)*.522,2.173,.068,.459,.436)
     b(teal,-.116,(j-2)*.522,2.156,.03,.234,.207,0,.2*j)
   }
   sign('PLATJA VORAMAR',-.079,0,2.752,2.572,.422,-half,blue)
 }else if(kind==='rack'){
   for(let j=0;j<10;j++){
     const z=(j-4.5)*.298
     for(const k of [-1,1])rod(iron,.334*k,z,.249,.027,.461)
     b(iron,0,z,.473,.705,.058,.053)
   }
 }
}
