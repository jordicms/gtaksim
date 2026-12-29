import {streetFrame,cafeSet} from './coastProps.js'
import {cone} from './art.js'
import {random} from './geo.js'
import {kit} from './hotelGardens.js'
import {paths,gate} from './parque.js'
import {parkEntry} from './parqueEntry.js'
import {aquaticPlay} from './parquePlay.js'
import {slidesView} from './toboganesView.js'
import {parkSigns} from './parqueSigns.js'

const white='#fbfaf3',yellow='#f8c64b',clay='#b66742',wood='#75513a',green='#537c61',
 sand='#e7d2a7',pale='#e8cc8d',blue='#257db1',red='#cb503d',stone='#b69a7a'
const pi=Math.PI

function terraces(view,plan){
 const {strip,paving,paint}=view
 const apron=kit(view,gate)
 apron.floor('#d2bda6',0,-14.59,29.03,13.47,.038)
 // Paired shop runs fan out from the gate towards the long pool.
 for(const k of [-1,1]){
   const p=apron.q(k*23.97,-26.91,-k*.786)
   const {floor}=kit(view,p)
   floor('#d2b89e',0,0,9.42,33.85,.044)
 }
 for(const [w,...points] of paths){
   for(let j=1;j<points.length;j++){
     const a=points[j-1],b=points[j]
     strip(paving,a,b,w,0,.052,'#d3b297',w*.26)
     for(const k of [-1,1])strip(paint,a,b,.196,k*w*.471,.067,'#efe0c3',.221)
   }
 }
 // The patterned apron comes to the very edge of each basin. The
 // local poolFloor keeps its water and coping above the bathers' deck.
 for(const basin of plan.basins)for(const [i,p] of basin.entries())
   strip(paving,p,basin[(i+1)%basin.length],3.87,0,.043,sand,.51)
 const areas=[
   [-1047.26,1123.7,-.15,23.36,27.54],[-1011.4,1129.65,-.13,52.91,31.29],
   [-1018.76,1072.72,-.16,28.31,9.62],[-999.6,1090.9,-.08,32.13,30.39],
   [-969.86,1108.63,.02,16.04,81.29],[-976.37,1161.9,-.1,21.08,26.99],
   [-949.42,1201.04,-.05,29.79,37.27],[-935.7,1223.94,-.01,40.31,13.36],
   [-915.23,1207.76,-.07,12.74,36.73],[-860.8,1173.85,.725,14.01,15.46],
   [-990.21,1206.24,-.14,15.64,17.29],[-1003.7,1179.36,-.105,9.33,9.33],
   [-981.96,1163.19,-.12,12.76,31.61],[-990.24,1095.7,-.17,25.9,23.41],
   [-862.87,1191.56,-.834,11.38,6.52]
 ]
 for(const [x,z,a,w,d] of areas)kit(view,[x,z,a]).floor(sand,0,0,w,d,.031,'#ebd7b3')
}

function shelter(view,{p,type,j},panel){
 const {b,t,o,instance,floor}=kit(view,p)
 if(type==='bed'){
   const canvas=j%7?blue:'#48a6bb'
   b(canvas,0,.276,.353,.663,.07,1.31)
   b(canvas,0,-.669,.549,.66,.067,.711,0,.609)
   for(const k of [-1,1]){
     b(white,k*.337,.272,.342,.053,.077,1.365)
     b(white,k*.337,-.665,.554,.061,.084,.79,0,.609)
     for(const end of [-1,1])b(white,k*.298,end*.708,.171,.071,.377,.108,0,-end*.185)
     b(canvas,k*.311,-.06,.536,.06,.053,.662)
   }
   if(j%4===0){
     b(j%3?yellow:red,0,.544,.397,.589,.021,.598)
     for(let k=0;k<4;k++)b(white,0,.283+k*.066,.413,.59,.011,.04)
   }
   instance(view.stamp,0xffffff,0,0,.058,1.22,1,2.54)
 }else if(type==='straw'){
   t(wood,0,0,1.346,.077,2.73,.077)
   t('#b59669',0,0,2.065,1.539,.112,1.539)
   instance(cone,j%3?'#d2ad71':'#dbbd8c',0,0,2.394,1.67,.837,1.67,.376*j)
   instance(cone,pale,0,0,2.532,1.147,.652,1.147,.376*j)
   o(wood,0,0,2.882,.115,.184,.115)
   for(let k=0;k<21;k++){
     const a=k*2*pi/21
     b(k%2?'#b18d5a':'#d6b376',Math.sin(a)*1.431,Math.cos(a)*1.431,2.06,.38,k%3?.174:.223,.317,a,.32)
   }
   instance(view.stamp,0xffffff,0,0,.053,3.8,1,3.8)
 }else if(type==='picnic'){
   floor('#d7bb8c',0,0,5.47,4.07,.062)
   for(const k of [-1,1]){
     for(const end of [-1,1]){
       b(wood,2.031*k,end*.97,1.423,.168,2.86,.162)
       b(wood,1.47*k,end*.63,.36,.158,.697,.15,0,end*.331)
     }
     b(wood,0,k*.911,.491,3.882,.112,.398)
     b(green,0,k*1.052,2.984,5.345,.166,2.237,0,k*.291)
   }
   for(let i=-2;i<=2;i++)b(clay,0,i*.213,.841,3.84,.113,.2)
 }else if(type==='kiosk'){
   const color=[clay,green,red,'#bf743f'][j]
   floor(stone,0,0,7.77,6.51,.053)
   b(color,0,0,1.289,5.486,2.584,3.812)
   b('#382b2c',0,1.923,1.644,4.58,1.369,.111)
   for(let i=-9;i<=9;i++){
     b(white,i*.207,2,1.17,.142,.318,.138)
     b([red,yellow,blue,green][(i+9)%4],i*.207,2,1.213,.153,.151,.149)
   }
   for(const k of [-1,1]){
     b(green,0,k*1.257,2.902,6.344,.17,2.678,0,k*.287)
     b(white,k*2.235,2.06,1.62,.166,1.67,.165)
     t(wood,k*2.47,2.87,1.183,.072,2.43,.072)
   }
   b(white,0,2.127,1.018,5.018,.132,.529)
   for(let i=-7;i<=7;i++)b(i%2?white:color,i*.399,2.294,2.693,.398,.129,1.73,0,.255)
   panel(p,'food'+j,0,2.114,3.063,3.412,1.074)
 }
}

function boundary(view,{p,w,j}){
 const {q,b,seto,y0}=kit(view,p)
 const height=x=>view.height(...q(x,0).slice(0,2))-y0
 const start=height(-w/2),end=height(w/2),roll=Math.atan2(end-start,w)
 const span=Math.hypot(w,end-start)+.031
 const bar=(c,h,t,d)=>b(c,0,0,(start+end)/2+h,span,t,d,0,0,roll)
 bar('#b99977',.162,.618,.245)
 bar(white,.436,.079,.261)
 for(const h of [.625,1.58])bar('#33524c',h,.063,.071)
 for(let i=0;i<5;i++){
   const x=(i/5-.5)*w
   b('#395d50',x,0,height(x)+(i?.972:.83),i?.052:.109,i?1.439:1.723,.092)
   if(i%2||!(j%4))continue
   const c=['#516f38','#567b37','#789841'][(i+j)%3]
   seto(c,x,-.36,height(x)+.819,2.52,1.49+.167*(j%3),1.377,.042*i)
 }
}

function planting(view,plan){
 for(const {p,type,j} of plan.items){
   if(type==='pine')view.local(p,view.props.Pino,0xffffff,0,0,-.13,j,j*1.13,j,.69*j)
   if(type!=='palm')continue
   const short=j===1
   const h=short?2.45:5.71+j%5*1.133
   view.palm(p[0],p[1],h,short?.56:.91,random(3178+j))
   const {t,seto}=kit(view,p)
   t(stone,0,0,.117,.702,.272,.702)
   t(wood,0,0,.25,.615,.023,.615)
   for(let k=0;k<4;k++)seto(k%2?'#789344':'#55703c',Math.sin(k*1.571)*.432,Math.cos(k*1.571)*.432,.437,.48,.452,.667,k*2.39)
 }
}

export function parqueView(input,plan){
 const view=streetFrame(input),signs=parkSigns(view,plan),{panel}=signs
 terraces(view,plan)
 parkEntry(view,plan.items,panel)
 slidesView(view,plan)
 aquaticPlay(view,plan.items,panel)
 for(const item of plan.items){
   if(item.type==='screen')boundary(view,item)
   else if(item.type==='table')cafeSet(view.local,item.p,white,item.j%2?white:green,wood,.597,true)
   else if(['bed','straw','picnic','kiosk'].includes(item.type))shelter(view,item,panel)
 }
 for(const {id,p,w,d,top} of plan.platforms){
   const key=id==='dunas2'?'dunes':id==='salto'?'wild':id==='wow'?'wow':null
   if(key)panel(p,key,0,d*.5+.018,view.height(-988,1205)+top+2.03-view.height(p[0],p[1]),w-.43,.618)
 }
 planting(view,plan)
 signs.finish()
}
