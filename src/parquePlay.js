import {cone} from './art.js'
import {kit} from './hotelGardens.js'
import {tower} from './parque.js'
import {offset} from './ratlla.js'

const white='#fbfaf3',yellow='#ffd039',red='#d94632',teal='#1cafa5',blue='#2661a7',sky='#68c3de',
 navy='#234176',steel='#8eaaaa',iron='#304759',clay='#b9754b',wood='#864c2f',ink='#24252b'
const pi=Math.PI

function gondola(view,p){
 const {t}=kit(view,p)
 for(const y of [.689,1.02])t(y===.689?navy:yellow,0,0,y,2.788,.318,2.788)
 for(let j=0;j<3;j++){
   const angle=j*pi*2/3,q=[p[0],p[1],p[2]+angle]
   const {b,t,o}=kit(view,q)
   b(navy,0,1.623,1.92,3.669,1.679,.429)
   for(let i=0;i<4;i++){
     const x=(i-1.5)*.873
     b(red,x,1.91,2.051,.778,1.27,.313,0,-.076)
     o(ink,x,2.067,2.409,.255,.308,.112)
     b(blue,x,2.098,1.513,.71,.18,.534)
     for(const k of [-1,1]){
       t(yellow,x+k*.281,2.239,2.115,.057,.72,.057,0,-.151,k*.106)
       b(yellow,x+k*.281,2.058,2.438,.122,.128,.419)
     }
     b(yellow,x,2.312,1.791,.583,.104,.144)
   }
 }
}

function launch(view,panel){
 const {t,b,floor}=kit(view,tower)
 floor('#e3d8b8',0,0,12.41,12.16,.057)
 b(white,0,0,.24,8.29,.462,8.08)
 for(let j=0;j<3;j++){
   const p=[tower[0],tower[1],tower[2]+j*pi*2/3]
   const {b,t}=kit(view,p),edge=Math.sqrt(3)*.863
   t(blue,0,-1.726,30.23,.193,59.64,.193)
   t(white,0,-1.926,30.23,.089,59.64,.089)
   for(let k=0;k<23;k++){
     const y=.48+k*2.52
     b(white,0,.861,y,edge*2,.136,.154)
     b(k%3?white:'#90b5d7',0,.86,y+1.26,Math.hypot(edge*2,2.52),.149,.148,0,0,(k%2?1:-1)*Math.atan2(2.52,edge*2))
   }
   for(const k of [-1,1])t(iron,k*1.52,1.11,29.88,.054,58.8,.054)
   b(yellow,0,1.64,58.58,4.21,2.12,.423)
   panel(p,'space',0,1.865,58.56,4.06,1.54)
   t(white,0,-1.523,60.44,.076,4.56,.076)
   t(red,0,-1.523,62.76,.136,.33,.136)
 }
 t(yellow,0,0,57.44,2.76,.4,2.76)
 t(white,0,0,59.74,2.784,.38,2.784)
 t(navy,0,0,60.03,2.21,.224,2.21)
 for(let j=0;j<4;j++){
   const q=[tower[0],tower[1],tower[2]+j*pi/2],{t,b}=kit(view,q)
   for(let i=0;i<=12;i++){
     if(j===3&&i>=5&&i<=7)continue
     t(blue,(i-6)*.673,3.98,1.04,.049,1.223,.049)
   }
   for(const y of [.792,1.584]){
     if(j===3)for(const k of [-1,1])b(white,k*2.716,3.98,y,2.691,.084,.093)
     else b(white,0,3.98,y,8.108,.084,.093)
   }
 }
 for(let i=0;i<3;i++)b(white,-4.213-.285*i,0,.254-i*.079,.34,.401-i*.137,2.41)
 gondola(view,tower)
}

// Short, straight chutes on the play islands. Their banks and floors
// are tilted as a unit so the lower edge meets the water.
function ramp(view,p,x,z,y,d,w,a,color){
 const q=offset(p,x,z)
 q[2]+=a
 const {b,y0}=kit(view,q)
 const drop=y-.246+view.height(p[0],p[1])-y0,angle=Math.atan2(drop,d)
 const length=Math.hypot(d,drop)
 b(color,0,d*.5,.221+drop/2,w,.151,length,0,angle)
 b(sky,0,d*.5,.299+drop/2,w*.81,.052,length,0,angle)
 for(const k of [-1,1])b(color,k*w*.49,d*.5,.393+drop/2,.116,.42,length,0,angle)
}
function pirate(view,p,panel){
 const {b,t,instance,o}=kit(view,p)
 for(let i=0;i<5;i++){
   const w=3.46+.33*i
   b(i%2?wood:clay,0,0,.347+i*.278,w,.286,8.8+i*.494)
   for(const k of [-1,1])b(wood,0,k*(4.41+i*.24),.32+i*.28,w*.78,.282,w*.78,pi/4)
 }
 for(let j=-3;j<=3;j++)for(const k of [-1,1]){
   t(white,k*2.277,j*1.46,2.06,.067,1.09,.067)
   if(j%2)o(iron,k*2.422,j*1.46,1.055,.084,.306,.306)
 }
 for(const k of [-1,1]){
   b(yellow,k*2.277,0,2.597,.136,.123,8.86)
   t(wood,0,k*2.593,4.31,.172,7.77,.172)
   b(wood,0,k*2.593,7.521,4.733,.134,.17)
   for(let j=0;j<8;j++){
     const x=(j-3.5)*.522,z=k*2.593+.28-.013*j
     b(j%2?'#e85643':white,x,z,6.531,.529,1.91,.068,0,.231)
     b(j%2?'#de4738':white,x,z+.061,4.758,.529,1.714,.068,0,-.201)
   }
   instance(cone,yellow,0,k*2.593,8.283,.21,.422,.21)
 }
 t(wood,0,0,5.587,.187,10.628,.187)
 b(ink,1.186,0,10.03,2.396,1.489,.083,0,.08,-.021)
 o(white,1.21,.095,10.12,.424,.396,.071)
 for(const k of [-1,1]){
   o(ink,1.21+.171*k,.156,10.191,.094,.108,.038)
   b(white,1.208,.114,9.689,1.42,.09,.071,0,0,.244*k)
 }
 b(white,1.21,.088,9.837,.497,.287,.085)
 b(wood,0,5.694,2.026,3.92,1.6,.184)
 panel(p,'pirate',0,5.801,2.026,3.76,1.454)
 for(const k of [-1,1])ramp(view,p,k*2.12,-.78,1.65,4.14,1.33,k*pi/2,k===-1?yellow:red)
}

function buckets(view,p){
 const {b,t,o}=kit(view,p)
 for(const [j,color] of [blue,red,yellow,teal].entries()){
   const z=(j-1.5)*2.787,h=3.11+j%2*1.544+.29*j
   for(const x of [-.792,.792]){
     t(color,x,z,h*.5,.127,h,.127)
     t(white,x,z,h*.667,.13,.255,.13)
     o(color,x,z,h,.181,.18,.181)
   }
   b(iron,0,z,h,1.778,.079,.077)
   const a=j===1?-.938:.152*(j-1)
   t(color,0,z,h,.666,1.072,.666,a*.147,a,.091)
   t(white,0,z+.49*Math.sin(a),h+.49*Math.cos(a),.712,.082,.712,0,a,.091)
   t(sky,0,z+.53*Math.sin(a),h+.53*Math.cos(a),.613,.052,.613,0,a,.091)
   if(j===1)for(let k=0;k<8;k++){
     const x=(k-3.5)*.106
     t(k%3?sky:white,x,z-1.169+k*.057,h*.48,.049,h*.957,.049,0,.033)
   }
 }
}

function breakers(view,p){
 const {b,t}=kit(view,p)
 b('#d5b370',0,-.098,.593,17.92,1.25,1.17)
 b(white,0,-.109,1.274,18.05,.184,1.353)
 for(let i=-5;i<=5;i++){
   b('#296b8e',i*1.552,.497,.691,1.371,.889,.058)
   for(let j=-3;j<=3;j++)t(white,i*1.552+j*.165,.545,.697,.023,.92,.023)
   b(i%2?yellow:blue,i*1.552,-.1,1.66,1.52,.692,.344)
 }
 // Small patches of foam below the wave machine.
 for(let i=0;i<77;i++){
   const x=(i%21-10)*.744,z=1.03+.383*(i%13)+.477*Math.sin(x*1.383)
   t(i%3?'#a1ece5':'#e5f6ef',x,z,.149,.158+i%4*.069,.013,.067,.56*Math.sin(i))
 }
}

function kraken(view,p){
 const {t,o}=kit(view,p)
 const pink='#be517b',violet='#71479a'
 t(yellow,0,0,.52,2.35,.914,2.35)
 o(pink,0,0,2.937,2.466,2.502,2.279)
 for(const k of [-1,1]){
   o(white,k*.843,1.885,3.422,.73,.754,.371)
   o(ink,k*.72,2.166,3.38,.29,.395,.158)
   o(white,k*.72-.091,2.296,3.545,.092,.102,.056)
 }
 for(let i=0;i<8;i++){
   const a=i*pi/4
   for(let j=0;j<8;j++){
     const x=(1.74+.47*j)*Math.sin(a+.081*j),z=(1.74+.47*j)*Math.cos(a+.081*j)
     o(i%2?pink:violet,x,z,.764+.662*Math.cos(j*.713),.65-j*.038,.623-j*.034,.683-j*.029,a)
   }
 }
 for(const k of [-1,1])ramp(view,p,k,1.34,1.37,3.151,.91,k*.449,teal)
}

function little(view,p){
 const {b,t,o,instance}=kit(view,p)
 t(white,0,0,.063,3.412,.224,6.026)
 t('#59bdcd',0,0,.106,3.236,.167,5.78)
 for(let i=0;i<3;i++){
   const x=[-.84,.963,.212][i],z=[-3.38,-1.408,3.62][i],c=[red,yellow,blue][i]
   t(blue,x,z,1.12,.082,2.17,.082)
   instance(cone,c,x,z,2.52,1.13,.77,1.13)
   o(white,x,z,2.948,.164,.174,.163)
   for(let j=0;j<7;j++){
     const a=j*pi*2/7
     t(white,x+.99*Math.cos(a),z+.99*Math.sin(a),1.2,.018,1.867,.018)
   }
 }
 b(teal,-.47,.56,.667,2.98,1.096,1.07)
 for(const k of [-1,1])ramp(view,p,-.47+k*.788,.71,1.21,2.231,1.291,k*.11,k===1?yellow:red)
}

function boa(view,p){
 const {o,t}=kit(view,p)
 for(let j=0;j<17;j++){
   const x=Math.sin(j*.52)*1.12,z=-4.62+j*.482
   o(j%3?'#73b944':yellow,x,z,.451+.341*Math.cos(j*.63),.491,.494,.542)
 }
 t(teal,0,2.01,1.35,.49,2.51,.49,0,.36)
 o('#73b944',0,2.52,2.361,1.271,1.109,1.24)
 o(ink,0,3.444,2.046,.836,.494,.338)
 for(const k of [-1,1]){
   o(white,k*.523,3.312,2.906,.365,.37,.229)
   o(ink,k*.553,3.512,2.921,.168,.187,.091)
 }
}

export function aquaticPlay(view,items,panel){
 launch(view,panel)
 for(const {type,p} of items){
   if(type==='pirate')pirate(view,p,panel)
   else if(type==='buckets')buckets(view,p)
   else if(type==='kraken')kraken(view,p)
   else if(type==='little')little(view,p)
   else if(type==='boa')boa(view,p)
   else if(type==='breakers')breakers(view,p)
   else if(type==='clock'){
     const {b,t}=kit(view,p)
     t(iron,0,0,1.336,.106,2.754,.106)
     b(navy,0,0,2.478,1.62,.912,.251)
     panel(p,'space',0,.132,2.48,1.591,.797)
   }
 }
}
