import {cone} from './art.js'
import {random} from './geo.js'
import {kit,ivory,wood,sand,white} from './hotelGardens.js'
import {cafeSet} from './coastProps.js'

const iron='#302e2a',moss='#527149',lime='#9dac65',earth='#604437',brick='#ab5737',
 limestone='#d6be97',peach='#ecdbbc',blue='#34547b'

function pot({b,t,o},{type,j,lift:y}){
 const urn=type==='urn'
 if(urn){
   const h=y+1.12
   b(limestone,0,0,(h-.1)/2,.39,h+.1,.39)
   b(ivory,0,0,h,.438,.073,.437)
   if(!j)return
   t(white,0,0,h+.075,.135,.117,.135)
   o(white,0,0,h+.211,.183,.162,.183)
   t(white,0,0,h+.304,.184,.053,.184)
   t(earth,0,0,h+.33,.158,.019,.158)
   for(let i=0;i<8;i++){
     const a=i*2.39
     o(i%2?lime:moss,.1*Math.sin(a),.1*Math.cos(a),h+.398,.034,.143,.047,a,.83)
   }
   return
 }
 const clay=j===1?brick:sand
 if(j===0){
   b('#e2d6c1',0,0,y+.397,.743,.779,.739)
   b(earth,0,0,y+.797,.668,.021,.67)
   for(const [x,z,h,turn] of [[-.16,.062,1.56,.082],[.126,0,2.13,-.049],[.003,-.194,1.95,.067],[-.046,.23,1.008,-.36]]){
     const shade=h>2?'#587752':'#648156'
     t(shade,x,z,y+.797+h*.5,.094,h,.091,0,0,turn)
     o(shade,x-h*.5*Math.sin(turn),z,y+.797+h*.985,.095,.134,.094)
     const k=turn>0?-1:1,elbow=x-h*.05*Math.sin(turn)
     t(shade,elbow+k*.129,z,y+.792+h*.51,.066,.32,.067,0,0,-1.16*k)
     t(shade,elbow+k*.272,z,y+.858+h*.64,.071,h*.28,.074)
     o(shade,elbow+k*.272,z,y+.858+h*.78,.072,.089,.073)
   }
   return
 }
 t(clay,0,0,y+.279,.267,.545,.27)
 t(clay,0,0,y+.529,.309,.122,.307)
 t(earth,0,0,y+.593,.267,.016,.268)
 for(let i=0;i<13;i++){
   const a=2.4*i,r=.099+i%4*.036,h=j===1?.37:.16
   const x=r*Math.sin(a),z=r*Math.cos(a)
   o(i%2?'#699465':moss,x,z,y+.58+h*.43,.065,h,.075,a,.42+r*2)
   if(j===2)o(i%3?'#d1414c':'#af2d48',x*1.52,z*1.52,y+.803+Math.sin(i)*.041,.083,.061,.084)
 }
}

function tree(view,{p,type,j,lift:y}){
 const {t,o,seto,instance}=kit(view,p)
 if(type==='pine'){
   const h=j*8.46
   instance(view.props.Pino,0xffffff,0,0,-.17,h*.98,h,h*.95,j*5.7)
   return
 }
 if(type==='palm'){
   view.palm(p[0],p[1],j*7.69,.95,random(Math.round(Math.abs(p[0]))))
   return
 }
 if(type==='oleander'){
   for(let i=0;i<5;i++){
     const x=(i-2)*.49*j,z=.19*Math.cos(i*2.4),h=(1.41+.153*Math.cos(i))*j
     t(wood,x,z,h*.42,.056,h,.053)
     seto('#94a76f',x,z,h,.978,1.957,1.207,1.1*i)
     for(let k=0;k<8;k++){
       const a=2.43*k+i
       o(k%2?'#ca5259':'#e88183',x+.399*Math.sin(a),z+.463*Math.cos(a),h+.27+.48*Math.sin(k*1.8),.112,.132,.108)
     }
   }
   return
 }
 t(earth,0,0,y+1.62*j,.164,3.37*j,.151)
 for(let i=0;i<7;i++){
   const a=i*2.396,h=j*(4.48+.358*Math.cos(4*i))
   t(wood,.55*Math.sin(a),.55*Math.cos(a),y+3.173,.076,2.388,.079,a,.766)
   seto(i%2?'#9aae77':'#778e5e',1.33*Math.sin(a),1.36*Math.cos(a),y+h,3.31,2.71,2.97,a)
 }
 seto('#91a473',0,0,y+5.51*j,3.87,2.57,3.86)
}

function furniture(view,{type,p,w,d,j,lift:y}){
 const {t,b,o,instance}=kit(view,p)
 const cane='#b18b5f',teak='#875537',linen='#e2d1af'
 if(type==='seat'){
   const raised=(origin,shape,c,x,z,h,...args)=>view.local(origin,shape,c,x,z,y+h,...args)
   cafeSet(raised,p,j===2?white:cane,j===2?ivory:j===1?teak:linen,j===2?iron:teak,.601,true)
   if(j===1)t('#c7975e',0,0,y+.783,.509,.065,.509)
   const top=y+(j===1?.817:.779),bottle=j===1?'#6a4b35':'#417060'
   for(const k of [-1,1]){
     t(white,k*.187,0,top+.011,.115,.019,.115)
     t('#d9ddd9',k*.134,k*.231,top+.076,.048,.154,.048)
   }
   t(bottle,0,-.148,top+.121,.047,.231,.046)
   t(bottle,0,-.148,top+.252,.029,.057,.032)
 }else if(type==='open'||type==='closed'){
   t(iron,0,0,.056,type==='closed'?.29:.21,.114,type==='closed'?.29:.21)
   t(cane,0,0,1.38,.037,2.77,.037)
   if(type==='closed'){
     for(let k=0;k<7;k++){
       const a=k*.8976
       instance(cone,k%2?linen:ivory,.075*Math.sin(a),.075*Math.cos(a),1.93,.155,1.591,.157,a,-.11)
     }
     t(teak,0,0,1.682,.179,.061,.179)
   }else{
     instance(cone,ivory,0,0,2.489,1.59,.589,1.59)
     t(inkCloth,0,0,2.143,1.59,.125,1.59)
     for(let k=0;k<10;k++){
       const a=k*Math.PI/5
       t(teak,.754*Math.sin(a),.754*Math.cos(a),2.393,.017,1.68,.016,a,-1.198)
     }
   }
   o(wood,0,0,2.831,.048,.086,.049)
 }else if(type==='sofa'||type==='bench'||type==='lounger'){
   const seat=type==='bench'?brick:teak
   for(const x of [-w*.42,w*.42])b(seat,x,0,.172,.078,.35,d*.93)
   b(seat,0,0,.313,w,.16,d)
   b(seat,0,-d*.43,.647,w,.681,.09,0,-.121)
   if(type==='bench'){
     for(let i=-1;i<=1;i++)b(peach,0,-.27,.703+i*.152,w,.108,.086)
   }else if(type==='sofa'){
     const n=Math.round(w/.889)
     for(let i=0;i<n;i++){
       const x=w*((i+.5)/n-.5)
       b(linen,x,.071,.456,w/n-.018,.135,d*.81)
       b(i===1?'#e1c493':ivory,x,-.247,.74,w/n-.022,.536,.155,0,-.144)
     }
   }else{
     for(let k=-3;k<=3;k++)b(cane,k*.117,-d*.363,.659,.084,.646,.061,0,-.121)
     for(let k=-2;k<=2;k++)b(cane,0,k*.148,.411,.96,.04,.119)
   }
   for(const x of [-w*.475,w*.475]){
     b(seat,x,.22,.533,.072,.42,.092)
     b(seat,x,-.023,.718,.084,.076,d*.913)
   }
 }else if(type==='tea'){
   for(const x of [-.47,.47])for(const z of [-.215,.215])b(teak,x,z,.245,.051,.502,.058)
   b(cane,0,0,.503,w,.079,d)
   t(ivory,-.181,.119,.581,.084,.111,.084)
   t(ivory,.274,-.11,.581,.084,.111,.084)
 }else if(type==='bar'){
   b(wood,0,0,y+.542,w,.98,d)
   b(peach,0,0,y+1.052,w+.17,.084,d+.21)
   for(let i=0;i<10;i++)t(i%2?white:blue,0,(i-4.5)*.291,y+1.209,.061,.25,.061)
 }
}
const inkCloth='#dbc19a'

export function patioProps(view,item){
 const {p,type}=item
 if(type==='urn'||type==='pot')pot(kit(view,p),item)
 else if(['tree','pine','palm','oleander'].includes(type))tree(view,item)
 else if(['seat','open','closed','bench','sofa','lounger','tea','bar'].includes(type))furniture(view,item)
 else return false
 return true
}
