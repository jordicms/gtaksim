import {box,tube,ball} from './art.js'
import {offset} from './ratlla.js'
const white='#fbf6e8',blue='#397ca7',teal='#287f85',iron='#425957'
const half=Math.PI/2

// Seasonal huts, canoes and dinghies. Everything is built from shared primitives, including Eco.
export function summer({local,letter,shadow,plants,plan},kind,p,orden=0){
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
 }else if(kind==='aseo'){
   const azul='#2f6fc0',arena=p[0]-plan.road(p[1])>4
   const rotulo=(text,x,z,y,w,h,rot)=>typeof document!=='undefined'&&letter(text,offset(p,x,z),y,w,h,rot,white,azul)
   if(arena)for(let i=0;i<14;i++)b(i%3?'#9a7650':'#88663f',.1,(i-6.5)*.232,.06,2.6,.12,.21)
   b(white,0,0,1.29,1.86,2.46,2.16)
   b('#d9dcda',0,0,2.55,1.94,.09,2.24)
   for(const k of [-1,1]){
     // Rayas y escudo en los dos lados largos.
     for(const x of [-.74,-.25,.25,.74])b(azul,x,k*1.085,Math.abs(x)>.5?1.29:.72,.22,Math.abs(x)>.5?2.4:1.26,.03)
     draw(tube,azul,0,k*1.085,2.08,.21,.03,.21,0,half)
     rotulo('Benicàssim',0,k*1.11,1.62,.86,.2,k>0?0:Math.PI)
     b(azul,.935,k*.99,1.29,.03,2.4,.17)
     b(azul,-.935,k*.55,1.29,.03,2.4,.5)
   }
   // La puerta mira al paseo o al mar.
   b('#e9ebe8',.95,.28,1.1,.04,2.02,.98)
   for(const z of [-.22,.78])b('#b9bfbf',.965,z,1.1,.035,2.02,.025)
   b(iron,.99,-.12,1.04,.05,.05,.16)
   rotulo('LAVABOS PÚBLICS',.985,.28,1.72,.66,.2,half)
   b(azul,.945,-.58,1.29,.03,2.4,.44)
   b('#9fb4bd',.965,-.58,2.2,.03,.24,.36)
   draw(tube,white,.965,-.58,1.62,.17,.03,.17,0,0,half)
   shade(2.7,3)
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
 }else if(kind==='bandera'){
   const c=['#b8343c','#2c5fa5','#3f8f5a','#f2f1ea'][orden]
   rod(white,0,0,3.4,.045,7);draw(ball,white,0,0,6.92,.07,.07,.07)
   for(let i=0;i<4;i++)b(c,.03*Math.sin(i*1.7),.2+i*.33,6.28-.05*i,.022,.92,.34,.16*Math.cos(i*1.7))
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
