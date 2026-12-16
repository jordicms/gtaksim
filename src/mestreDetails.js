import * as T from 'three'
import {box,tube,ball,cone} from './art.js'
import {streetCycles,bulevard} from './town.js'

// Two bicycles share wheels and tubing but differ in frame, basket and
// handlebar. They sit on the sloping pavement, with one contact per tyre.
const tyre=new T.TorusGeometry(.322,.029,5,21)
function bicycle(batch,height,stamp,[x,z,a,color,flowers]){
 const c=Math.cos(a),s=Math.sin(a)
 const xyz=u=>[x+u*c,z-u*s]
 const left=height(...xyz(-.538)),right=height(...xyz(.538))
 const slope=(right-left)/1.076
 const add=(g,col,u,y,v,w,h,d,r=0)=>batch.add(g,col,x+u*c+v*s,(left+right)*.5+y+u*slope,z-u*s+v*c,w,h,d,a,0,r)
 const bar=(col,x,y,q,t,w=.031,v=0)=>add(box,col,(x+q)/2,(y+t)/2,v,Math.hypot(q-x,t-y),w,w,Math.atan2(t-y,q-x))
 const steel='#abb3af',dark='#312e2c'
 for(const k of [-1,1]){
   const u=k*.538
   add(tyre,'#232121',u,.362,0,1,1,1)
   add(stamp,0xffffff,u,.033,0,.53,1,.29)
   for(let j=0;j<7;j++){
     const v=j*Math.PI/7,dx=.304*Math.cos(v),dy=.304*Math.sin(v)
     bar(steel,u-dx,.362-dy,u+dx,.362+dy,.009)
   }
   add(ball,steel,u,.362,0,.042,.042,.066)
   bar(dark,-.062,.314,-.062+k*.107,.314+k*.095,.022,k*.055)
   add(box,dark,-.062+k*.105,.314+k*.094,k*.109,.073,.02,.14)
 }
 bar(steel,-.538,.362,-.062,.314,.048,.045)
 bar(color,-.538,.362,-.246,.796)
 bar(color,-.062,.314,-.267,.91,.048)
 bar(color,-.062,.314,.34,.81,.05)
 bar(color,-.246,flowers?.55:.796,.34,.81,.038)
 bar(color,.538,.362,.313,.946,.039)
 bar(steel,.307,.929,.279,1.08)
 add(box,dark,.279,1.079,0,.049,.043,.491)
 add(box,flowers?'#79442b':dark,-.258,.925,0,.261,.064,.148)
 add(ball,steel,-.062,.314,.052,.098,.098,.025)
 if(!flowers)return
 bar(steel,.538,.362,.563,.797,.018)
 add(box,'#b67a46',.55,.864,0,.324,.219,.378)
 for(let j=0;j<4;j++)add(box,'#dab273',.55,.78+j*.058,0,.343,.023,.383)
 for(let j=0;j<13;j++){
   const k=j*2.39,x=.55+.149*Math.cos(k),z=.146*Math.sin(k)
   add(ball,'#578137',x,.995,z,.082,.084,.093)
   add(ball,j%2?'#b33158':'#fff0bd',x,1.057+(j%3)*.035,z,.063,.071,.061)
 }
}

function garden({batch,plants,height,stamp,paving,strip,letters,lights}){
 const {x,z,slope,left,right,opening}=bulevard,a=-Math.atan(slope)
 const at=(u,d)=>[x+u,z+slope*u+d]
 const put=(shape,col,u,y,d,w,h,b,ry=a,rx=0,rz=0)=>{
   const [px,pz]=at(u,d)
   batch.add(shape,col,px,height(px,pz)+y,pz,w,h,b,ry,rx,rz)
 }
 const iron='#555f61',wall='#bcb0a2',plant='#3f693f',cream='#eee6d8'
 // Follow the garden boundary. A low stone base carries welded mesh
 // on the hotel side, and a clipped hedge on the other side of the gate.
 for(const [u,v] of [[left,-opening],[opening,right]]){
   const n=Math.ceil((v-u)/2.16),w=(v-u)/n
   for(let j=0;j<n;j++){
     const t=u+(j+.5)*w
     const grade=Math.atan2(height(...at(t+w/2,0))-height(...at(t-w/2,0)),w)
     const bar=(col,y,h,d)=>put(box,col,t,y,0,w+.022,h,d,a,0,grade)
     bar(wall,.327,.82,.239);bar(cream,.735,.076,.287)
     if(t>0){
       put(box,plant,t,1.14,.11,w+.048,.817,.64)
       for(let j=0;j<3;j++)
         put(plants.Seto,'#91a06c',t+(j-1)*.66,1.455,.1,.94,.464,.681)
     }else{
       put(box,iron,t-w/2,1.076,0,.066,.671,.075)
       for(let h of [.851,1.076,1.312])bar('#7e8985',h,.021,.036)
       for(let i=0;i<6;i++)put(box,iron,t+w*(i/6-.5),1.062,0,.017,.599,.027)
     }
   }
 }
 // Open swing gates sit against the two sides of the paved path.
 const path=at(.1,0),end=at(-3.1,10.3)
 strip(paving,path,end,3.54,0,-.015,'#dbccc3',.063)
 strip(paving,at(-1.6,3.42),at(-10.4,6.145),2.27,0,-.011,'#d7c7b5',.076)
 for(let k of [-1,1]){
   const u=opening*k
   put(box,wall,u,1.358,0,.366,2.78,.709)
   put(box,cream,u,2.75,0,.46,.107,.792)
   put(box,iron,u,1.33,-.377,.19,.294,.091)
   put(box,'#ffecbc',u,1.352,-.428,.145,.164,.028)
   for(const h of [.187,1.213,1.87])put(box,iron,u, h,.96,.06,.062,1.44)
   for(let j=0;j<9;j++)put(box,iron,u,1.06,.274+j*.164,.031,1.78,.034)
 }
 const y=height(x,z)
 batch.block(cream,x,y+2.55,z,opening*2,.377,.641,a)
 for(let j=-4;j<=4;j++){
   const t=j*.11
   batch.block('#eee6dc',x+Math.sin(a)*t,y+2.846-.532*t*t,z+Math.cos(a)*t,opening*2+.405,.078,.144,a,Math.atan(t))
 }
 letters('Hotel Bulevard',x+.019,y+2.57,z-.344,a+Math.PI,2.25,.285,cream,'#3b3d3b')
 for(let k of [-1,1]){
   const [px,pz]=at(k*opening,-.5)
   lights.push([px,height(px,pz)+1.4,pz,'colon'])
 }
 // Candelabra cacti and yuccas stand behind the rail, in the setback.
 for(let u of [-31,-29.4,-24,-17.7,-15.86,-8.25,-3.49]){
   const h=1.27+.54*Math.sin(u)+.97*Math.abs(Math.cos(u))
   put(tube,'#456542',u,h*.5,1.62,.147,h,.147)
   put(ball,'#456542',u,h,1.62,.146,.173,.146)
   for(const k of [-1,1]){
     put(tube,plant,u+k*.174,h*.48,1.62,.097,.482,.097,a,0,-k*.96)
     put(tube,plant,u+k*.361,h*.695,1.62,.102,h*.437,.102)
     put(ball,plant,u+k*.361,h*.914,1.62,.103,.119,.103)
   }
   put(stamp,0xffffff,u,.032,1.62,1.6,1,1.52)
 }
 for(let u of [-27.41,-5.75,-4.37,7.23]){
   const h=3.12+Math.sin(u)
   put(tube,'#71543b',u,h/2,1.364,.164,h,.164)
   for(let i=0;i<19;i++){
     const k=i*2.4,r=i%2?.387:.629
     put(cone,i%2?'#49682d':'#7b8d40',u+Math.sin(k)*r,h+.53-i*.016,1.364+Math.cos(k)*r,.138,1.625,.119,k,.362+i*.065)
   }
   put(stamp,0xffffff,u,.034,1.364,2.48,1,2.48)
 }
 for(let i=0;i<19;i++)put(plants.Seto,i%2?'#809751':'#adc07a',-3.19-i*1.584,.441,.649,1.64,.927,.749)
}

export function mestreDetails(opts){
 const {batch,height,stamp,paving,strip}=opts
 for(const bike of streetCycles)bicycle(batch,height,stamp,bike)
 garden(opts)
 // Both café terraces fill the wedge between the two kerbs, where
 // a constant-width strip leaves a patch of lawn under the chairs.
 strip(paving,[-820.12,280],[-809.56,280.46],6.44,0,-.018,'#d9c7af')
 strip(paving,[-881.71,289.93],[-873.87,284.01],5.78,0,-.014,'#dcc8b3')
}
