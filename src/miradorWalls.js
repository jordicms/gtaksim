import {TorusGeometry} from 'three'
import {cone} from './art.js'
import {kit,ivory,wood,white,ink} from './hotelGardens.js'
import {patio} from './miradores.js'

const iron='#302e2a',limestone='#d4ba91',straw='#bc9668',silver='#a7a493',blue='#34547b',
 border='#935237',enamel='#254f3d'
const oval=new TorusGeometry(1,.154,4,12)

function lamp(f,c,h){
 const {t,instance}=f
 t(c,0,0,h,.157,.068,.157)
 t('#fff5cc',0,0,h+.155,.122,.27,.12)
 for(let i=0;i<4;i++)t(c,.134*Math.sin(i*1.571),.134*Math.cos(i*1.571),h+.151,.012,.279,.012)
 instance(cone,c,0,0,h+.363,.211,.208,.217)
 t(c,0,0,h+.446,.024,.185,.024)
}

function slope(view,f,{w,d,type}){
 const {q,y0,b,instance}=f
 const lookout=type==='lookout',canes=type==='reeds',wire=type==='chain'
 const cap=lookout?.539:canes?.459:wire?.69:.87
 const n=Math.ceil(w/2.34),span=w/n
 const ground=x=>{
   const p=q(x,0)
   return view.height(p[0],p[1])-y0
 }
 const pierY=canes?1.38:wire?1.53:.618
 for(let i=0;i<n;i++){
   const x0=-w/2+i*span,x=x0+span/2
   const y=ground(x0),end=ground(x0+span)
   const level=(y+end)*.5,slope=Math.atan2(end-y,span)
   const length=Math.hypot(end-y,span)+.014
   const row=(c,h,t,width=d,z=0)=>b(c,x,z,level+h,length,t,width,0,0,slope)
   row(i%2?'#bba384':'#c3ab8b',cap*.5-.266,cap+.527)
   row('#eedbb9',cap,.082,d+.079)
   for(let j=1;j<=2;j++)row('#a48a6b',cap*j/3,.022,d+.016)
   if(type==='stone')continue
   if(canes){
     row('#835c3b',cap+.722,1.56,.078,-.048)
     for(const z of [.018,-.115])for(const h of [.433,1.22])row('#704e34',cap+h,.033,.024,z)
   }
   const paint=wire?enamel:white
   for(const h of [.075,pierY])row(paint,cap+h,.061,.092,.068)
   b(paint,x0,.068,y+cap+pierY*.5,.087,pierY+.137,.079)
   if(i===n-1)b(paint,x0+span,.068,end+cap+pierY*.5,.087,pierY+.137,.079)
   if(wire){
     for(const k of [-1,1])for(let j=0;j<7;j++){
       const x=x0+(j+.5)*span/7,h=y+(end-y)*(j+.5)/7
       b(enamel,x,.064,cap+h+.762,.012,1.64,.018,0,0,.291*k)
     }
   }else{
     const total=Math.ceil(span/(canes?.13:.196))
     for(let j=1;j<total;j++){
       const x=x0+j*span/total,h=y+(end-y)*j/total
       if(canes)b(j%3?'#ac7f50':straw,x,-.048,h+cap+.703,.079,1.66+.079*Math.cos(j),.119)
       if(!canes||j%2===1)b(paint,x,.068,cap+h+pierY*.5,.027,pierY,.031)
     }
     if(canes)instance(oval,white,x,.094,cap+level+.963,.193,.139,.108,0,0,slope)
   }
 }
}

function balustrade(f,{w,d,j}){
 const {b,instance}=f
 const low=j?.37:.55,edge=patio.top+low
 b(limestone,0,0,(edge-.24)*.5,w,edge+.24,d)
 for(let i=1;i<=5;i++)b('#b89b72',0,0,edge*i/6,w,.027,d+.012)
 for(let i=0;i<Math.ceil(w/.46);i++){
   const x=(i+.343)*.46-w/2
   for(let k=1;k<6;k++){
     if(x+.122*(k%2)>w/2)continue
     b('#ad906d',x+.122*(k%2),0,edge*(k-.5)/6,.018,edge/6,d+.017)
   }
 }
 b(ivory,0,0,edge,w+.035,.084,.307)
 b(white,0,0,edge+.471,w+.024,.073,.237)
 const n=Math.ceil(w/.288)
 for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5)
   instance(oval,white,x,0,edge+.24,w/n*.425,.192,.401)
   b(white,x-w/n/2,0,edge+.232,.028,.431,.129)
 }
}

function gate(f,{type,j,w,d}){
 const {b,o,t,instance}=f
 // La verja de la bajada al convento no lleva pilares: un poste pardo y otro a franjas.
 if(type==='pier'&&j>2){
   if(j===3)b('#7d5a44',0,0,.9,w,1.8,d)
   else for(let k=0;k<8;k++)b(k%2?white:enamel,0,0,.12+k*.22,w,.22,d)
   return
 }
 if(type==='pier'){
   const h=j===2?1.68:2.26
   b('#b69771',0,0,h/2-.157,w,h+.315,d)
   for(let k=0;k<8;k++)b('#d2b58e',0,0,k*h/8,w+.018,.031,d+.019)
   b(ivory,0,0,h,w+.036,.09,d+.049)
   if(j!==2)lamp(f,j?iron:white,h+.091)
   return
 }
 const outside=type==='slider',black=type==='leaf'
 const rail=black?iron:j===1?enamel:ivory
 const h=black?1.73:j===1?1.79:2.09
 for(const x of [-w*.49,w*.49])b(rail,x,0,h*.5+.143,.051,h+.114,.083)
 for(const y of [.18,.52,h-.35,h])b(rail,0,0,y,w,.058,.081)
 if(outside){
   if(!j)for(const [i,c] of [blue,white,border].entries())b(c,0,.043,.258+i*.173,w,.177,.084)
   else if(j===1)b(enamel,0,0,.346,w,.404,.072)
 }
 const n=Math.floor(w/.127)
 for(let i=1;i<n;i++){
   const x=w*(i/n-.5),y=h+.096*Math.cos(x*3)
   const c=j===1?white:rail
   b(c,x,0,y/2+.116,.028,y-.089,.047)
   if(black||i%2===1)instance(cone,c,x,0,y+.112,.054,.136,.047)
   if(black||i%3===2)instance(oval,rail,x,.018,h-.17,black?.06:.102,.135,.09)
 }
 if(j===1){
   t('#f4f3ea',.26,.072,1.17,.239,.062,.239,0,Math.PI/2)
   instance(oval,'#c5302c',.26,.114,1.17,.194,.194,.115)
   b('#c5302c',.26,.143,1.17,.365,.039,.034,0,0,-.725)
 }else if(black)o('#c89348',w*.35,0,1.13,.061,.057,.086)
}

function lighting(f,{type,lift:y,j}){
 const {b,t,o,instance,sign}=f
 if(type==='beacon'){
   b(wood,0,0,.791,.137,1.77,.142)
   b('#81482b',0,0,1.52,2.52,.796,.122)
   sign('Restaurante',0,.073,1.52,2.41,.701,'#70442e',ivory)
 }else if(type==='lantern'||type==='lamp'){
   const h=type==='lantern'?5.57:6.48
   t(silver,0,0,h*.5,.073,h,.074)
   t(ink,0,0,.48,.138,.96,.138)
   for(let i=0;i<7;i++){
     const a=(i+.5)*Math.PI/14
     t(silver,.96*(1-Math.cos(a)),0,h+.96*Math.sin(a),.048,.227,.048,0,0,-a)
   }
   o(ink,1.13,0,h+.932,.48,.14,.164)
   o('#fdedcc',1.18,0,h+.855,.33,.083,.15)
 }else if(type==='flag'){
   const h=j?4.7:5.11
   t(iron,0,0,y+h*.5,.028,h,.028)
   o('#d5b04e',0,0,y+h,.071,.071,.071)
   const bands=j?['#cb4736','#f4be30','#cb4736','#f4be30','#cb4736','#f4be30','#cb4736','#f4be30','#cb4736']:['#c73629','#f5be2e','#f5be2e','#c73629']
   for(let i=0;i<7;i++)for(const [k,c] of bands.entries()){
     const u=(i+.5)/7
     b(c,-u*1.27,.125*Math.sin(u*6),y+h-.14-.864*(k+.5)/bands.length-.142*u,.223,.879/bands.length,.016,.471*Math.cos(u*6),0,.115)
   }
   if(j)b(blue,-.141,.089,y+h-.586,.279,.879,.031,.326,0,.119)
   else b('#b64c34',-.447,.122,y+h-.543,.15,.197,.025,-.122)
 }else if(type==='awning'){
   t(white,0,0,y+1.411,.063,2.84,.067)
   t(white,0,0,y+.119,.088,.212,.088)
 }else if(type==='frame')b(iron,0,0,1.605,.101,3.211,.101)
}

export function fittings(view,item){
 const {p,type,w}=item,f=kit(view,p)
 if(type==='glass'){
   f.instance(view.glass,'#a8c8c0',0,0,1.427,w,2.81,.03)
   for(const h of [.162,1.04,2.824])f.b(iron,0,0,h,w,.066,.071)
   for(let j=1;j<w;j++)f.b(iron,j-w/2,0,1.421,.028,2.84,.049)
 }else if(['stone','lookout','reeds','chain'].includes(type))slope(view,f,item)
 else if(type==='lace')balustrade(f,item)
 else if(['leaf','pier','slider'].includes(type))gate(f,item)
 else lighting(f,item)
}
