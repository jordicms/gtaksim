import {gate,parkBays,parkPoint} from './parque.js'
import {kit} from './hotelGardens.js'
import {brickwork} from './brickwork.js'
import {random} from './geo.js'

const white='#fbfaf3',cream='#e7e4d4',stone='#b19678',dark='#343e45',clay='#a95238',
 mint='#c2d0b4',green='#668b71',glass='#476276',blue='#315a9f',orange='#f4a739',
 iron='#383d3c',leaf='#55713b',lime='#85a844'
const pi=Math.PI

function canopy({b},x,z,w,y){
 b(green,x,z,y,w,.125,1.31,0,.24)
 for(let i=0;i<32;i++)b(mint,x+((i+.5)/32-.5)*w,z,y+.074,.076,.067,1.32,0,.24)
 b(iron,x,z+.641,y-.141,w,.078,.073)
}

// The brick office shares its diffuse and normal map with Ferrocarril.
// The other counter is part of the continuous shopping frontage. Join
// them only at the height of the gallery to preserve a clear passage.
function arcade(view,panel){
 const frame=kit(view,gate),{b,t}=frame
 const bricks=brickwork(view,gate,'#ba5f43'),brick=bricks.at(frame)
 brick(-8.827,-4.24,1.729,7.124,3.54,8.483)
 brick(0,-4.21,4.809,24.78,2.52,8.612)
 // Stone plinth, ticket window, counter and display on the street.
 for(let i=0;i<10;i++)for(let j=0;j<3;j++)
   b([stone,'#c7af91','#a38871','#ac896a'][(j+i*3)%4],-12.032+i*.714,.071,.165+j*.33,.698,.312,.174)
 b(white,-8.97,.087,1.629,4.91,1.28,.153)
 b(glass,-8.97,.177,1.63,4.75,1.142,.068)
 for(let j=0;j<=5;j++)b(cream,-11.32+j*.94,.219,1.63,.045,1.18,.052)
 b(white,-8.97,.202,1.026,5.04,.12,.476)
 for(const x of [-10.81,-7.16]){
   b(white,x,.234,1.63,.515,.781,.049)
   b(blue,x,.262,1.924,.502,.185,.021)
   for(let j=0;j<5;j++)b(stone,x,.263,1.75-j*.086,.341,.031,.023)
 }
 panel(gate,'office',-8.97,.256,2.386,3.14,.47)
 canopy(frame,-8.93,.643,6.42,2.925)
 for(const k of [-1,1]){
   const x=k*8.784
   b(stone,x,-8.474,.453,7.22,1.09,.179)
   b(dark,x,-8.51,1.363,1.57,2.727,.084)
   b(green,x,-8.578,1.32,1.43,2.581,.089)
   for(const a of [-1,1]){
     b(cream,x+2.035*a,-8.517,1.929,1.86,1.35,.143)
     b(glass,x+2.035*a,-8.591,1.929,1.715,1.21,.042)
     for(let j=-4;j<=4;j++)b(iron,x+2.035*a+j*.19,-8.65,1.939,.03,1.23,.04)
   }
 }
 b(white,0,-4.27,3.534,25.08,.41,9.52)
 for(const k of [-1,1]){
   const z=k>0?.528:-8.936
   b('#e9e9df',0,z,3.814,25.15,1.32,.236)
   b(white,0,z+k*.109,4.479,25.2,.081,.27)
   b('#9a997f',0,z+k*.15,3.164,25.07,.052,.056)
   // Long ribbon of windows. Three panels and one wider opening per bay.
   b(cream,0,z-k*.311,5.15,22.4,1.421,.176)
   for(let j=-7;j<=7;j++){
     const x=j*1.467
     b(j%3?'#596560':'#405667',x,z-k*.165,5.167,j%3?1.372:1.074,1.161,.118)
     if(j%3===0)for(const d of [-.22,.211])b(white,x+d,z-k*.082,5.166,.053,1.2,.094)
     b('#7b9389',x,z-k*.094,5.57,j%3?1.37:1.07,.218,.071)
     b(white,x+.714,z-k*.071,5.161,.086,1.34,.19)
   }
   for(const end of [-1,1])b(clay,end*11.843,z-k*.462,5.169,1.43,1.433,.27)
 }
 // Clerestory and shallow ribbed roof, visible from the other car park.
 b(green,0,-4.227,5.931,25.8,.279,10.036)
 for(const k of [-1,1]){
   const a=k*.277,z=-4.235+k*2.52
   b('#e1e4c9',0,z,6.63,25.93,.152,5.32,0,a)
   for(let j=-46;j<=46;j++)b(j%3?mint:'#a1b99d',j*.279,z,6.714,.086,.084,5.334,0,a)
   b('#9aac93',0,-4.235+k*5.088,5.914,26.01,.161,.129)
   for(let j=0;j<15;j++)b(clay,k*12.193,-4.22,6.024+j*.088,.33,.111,8.52-j*.56)
 }
 t(green,0,-4.23,7.423,.125,25.913,.125,0,0,pi/2)
 panel(gate,'name',.031,.917,3.989,8.86,2.043)
 panel(gate,'exit',.051,-9.173,3.797,3.82,.64,pi)
 b('#bab6a5',0,-4.258,3.224,10.46,.258,8.6)
 for(const x of [-3.44,0,3.44]){
   b(dark,x,-4.29,3.057,.325,.075,2.28)
   b('#ffeb9c',x,-4.29,3.019,.25,.056,2.1)
 }
 for(const x of [-5.1,5.1]){
   b('#beaa89',x,-4.21,.502,.14,1.18,7.63)
   for(const z of [-2.27,-6.61]){
     b(cream,x,z,1.86,.228,1.011,.852)
     for(let j=0;j<4;j++)b(dark,x,z,2.144-j*.167,.244,.034,.626)
   }
 }
 bricks.finish()
}

function parking(view){
 const {strip,paint}=view
 const {floor}=kit(view,gate)
 // Closed central concrete apron. The loop road is laid over the edge
 // of the paving, with the cycle of bays kept outside both traffic lanes.
 floor('#beb49d',0,-4.12,35.65,14.61,.029)
 floor('#c4bcb0',0,8.81,35.87,14.94,.014)
 floor('#d2bda6',0,-3.18,10.53,11.86,.049,'#dbc7ad')
 floor('#b5b3aa',-52.6,-5.75,61.87,29.03,.019)
 floor('#b8b2a7',71.88,-8.03,76.8,31.43,.017)
 floor('#bab2a6',25.91,2.46,18.5,13.43,.023)
 for(const [j,p] of parkBays.entries()){
   const {q,floor}=kit(view,p),access=j<3,w=access?3.86:j<25?2.67:j<38?2.71:3.08
   if(access){
     floor('#70a9cb',-.37,.03,2.94,4.88,.047)
     for(let i=0;i<9;i++)strip(paint,q(1.11,-2.14+i*.51),q(1.85,-1.7+i*.51),.111,0,.068,white)
     strip(paint,q(-.47,-1.27),q(-.47,1.31),.154,0,.071,white)
     strip(paint,q(-.47,-1.24),q(.48,-1.24),.146,0,.071,white)
     strip(paint,q(.47,-1.31),q(.47,-.07),.13,0,.071,white)
     strip(paint,q(-.5,-.073),q(.48,-.073),.156,0,.071,white)
   }
   for(const k of [-1,1])strip(paint,q(k*w*.499,-2.53),q(k*w*.499,2.53),.063,0,.061,white)
   strip(paint,q(-w/2,-2.51),q(w/2,-2.51),.079,0,.06,white)
 }
 for(let j=-3;j<=3;j++)strip(paint,parkPoint(j*.812,3.38),parkPoint(j*.812,8.42),.407,0,.083,white)
}

const entryItems=new Set(['pier','reader','rope','oleander','hedge','fence','box','mast','tree','arrow','map','rocks'])
function fixtures(view,{p,type,w,j},panel){
 if(!entryItems.has(type))return
 const {b,t,o,seto,instance}=kit(view,p)
 if(type==='pier'){
   b('#b0987f',0,0,1.574,.457,3.18,.48)
   for(let i=0;i<10;i++)b(i%2?'#8f7462':'#a78972',0,0,.198+i*.309,.473,.272,.498)
   for(const y of [.14,3.01])b(stone,0,0,y,.582,.31,.601)
 }else if(type==='reader'||type==='rope'){
   const rope=type==='rope'
   const l=rope?1.17:.66
   for(const k of [-l,l])t(iron,0,k,.596,.059,1.17,.059)
   for(const y of [.347,.965])b(iron,0,0,y,.068,.071,2*l)
   if(rope)return
   b('#97aaa9',0,0,.634,.24,.89,1.33)
   b(dark,0,.53,1.046,.241,.124,.366,0,.235)
   b('#57ef98',0,.53,1.116,.156,.016,.136,0,.235)
   b(blue,0,.676,.718,.203,.541,.052)
 }else if(type==='oleander'||type==='hedge'){
   const rng=random(Math.abs(p[0]*273)|0)
   const hedge=type==='hedge',count=Math.ceil(w/1.49)
   b('#807658',0,0,.117,w,.32,hedge?.78:1.28)
   for(let k=0;k<count;k++){
     const x=((k+.5)/count-.5)*w
     const h=hedge?.626:1.12+rng()*.653
     seto(k%3?leaf:lime,x,0,h*.54+.22,2.021,h,hedge?.833:1.44,.13*k)
     if(!hedge)for(let f=0;f<6;f++)o(f%3?'#d6415f':'#eb9ca0',x+rng()*1.28-.64,.619*rng(),h+.042-.23*rng(),.108,.102,.127)
   }
 }else if(type==='fence'){
   b(stone,0,0,.156,w,.61,.233)
   for(const y of [.728,1.628])b(iron,0,0,y,w,.041,.045)
   const n=Math.ceil(w/.233)
   for(let k=0;k<=n;k++)b(iron,(k/n-.5)*w,0,1.078,.026,1.34,.033)
 }else if(type==='box'){
   t(orange,0,0,.88,.084,1.68,.084)
   b(orange,0,0,1.718,.478,.406,.372)
   b(blue,0,.201,1.755,.38,.234,.046)
   o(white,0,.233,1.75,.058,.053,.021)
   b(iron,0,-.214,1.726,.23,.26,.083)
 }else if(type==='mast'){
   t(white,0,0,4,.052,8.24,.052);o('#cfb469',0,0,8.16,.093,.092,.093)
 }else if(type==='tree'){
   t('#795740',0,0,1.52,.118,3.14,.118)
   for(let i=0;i<6;i++)seto(i%2?leaf:lime,1.02*Math.sin(i),1.02*Math.cos(i),3.29+i*.161,2.91,2.6,2.77,j*2.39+i)
   instance(view.stamp,0xffffff,0,0,.038,4,1,4)
 }else if(type==='arrow'){
   t(orange,0,0,2.07,.104,4.33,.104)
   for(let i=0;i<4;i++){
     const u=i%2?-.426:.342,v=2.21+i*.382
     b(orange,u,0,v,2.36,.391,.121)
     panel(p,'way'+i,u,.067,v,2.31,.389)
     panel(p,'way'+i,u,-.068,v,2.31,.389,pi)
   }
   b(blue,0,0,4.174,1.07,1.04,.136)
   o('#ffd545',0,.054,4.16,.392,.412,.09)
   for(const k of [-1,1])o(iron,k*.149,.154,4.226,.112,.115,.031)
 }else if(type==='map'){
   for(const x of [-1.04,1.04])t(green,x,0,1.41,.066,2.86,.066)
   b(green,0,0,1.792,2.462,1.861,.161)
   panel(p,'map',0,.087,1.792,2.36,1.754)
   canopy(kit(view,p),0,.285,2.754,2.92)
 }else if(type==='rocks'){
   for(let i=0;i<18;i++){
     const a=i*2.399
     o(i%2?'#b7926e':'#8c7157',Math.sin(a)*2.12,Math.cos(a)*.78,.348+i%4*.129,.44+i%3*.143,.63,.621,a)
   }
   for(let i=0;i<11;i++)seto(i%3?leaf:lime,1.763*Math.cos(i*2.4),.47*Math.sin(i*2.4),.979+i%3*.232,.59,1.18,.53,i*2.39,.246)
 }
}

export function parkEntry(view,items,panel){
 parking(view)
 arcade(view,panel)
 for(const item of items)fixtures(view,item,panel)
 const p=parkPoint(28.91,-2.37)
 const {b,t}=kit(view,p)
 t(iron,0,0,1.323,.052,2.63,.052)
 b(blue,0,0,2.619,1.32,.768,.08)
 panel(p,'access',0,.047,2.619,1.293,.739)
}
