import * as T from 'three'
import {random} from '../../geo.js'
import {texture} from '../../art.js'

// One alpha-tested branch, native to the species and shared by the whole
// crown. The cards curve in 3D. A shadow uses the same cutout and wind.
export function sprig(kind){
 const r=random(75321)
 const pine=kind==='pine',olive=kind==='olive',spire=kind==='cypress'
 const map=texture((c,size)=>{
   c.scale(size/512,size/512)
   c.lineCap='round'
   const {cos,sin,PI}=Math
   const twig=(x,y,u,v,width,color)=>{
     c.lineWidth=width;c.strokeStyle=color
     c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
   }
   function blade(x,y,angle,length,width,hue,sat,light){
     const u=cos(angle)*length,v=sin(angle)*length
     const w=-sin(angle)*width,d=cos(angle)*width
     c.fillStyle='hsl('+hue+' '+sat+'% '+light+'%)'
     c.beginPath();c.moveTo(x,y)
     c.bezierCurveTo(x+.26*u+w,y+.26*v+d,x+.77*u+w,y+.77*v+d,x+u,y+v)
     c.bezierCurveTo(x+.75*u-w,y+.75*v-d,x+.26*u-w,y+.26*v-d,x,y)
     c.fill()
     if(width>6)twig(x,y,x+u*.82,y+v*.82,width*.085,'#f8eab263')
   }
   const wood=olive?'#847055':pine?'#79573d':'#685f3b'
   const bend=u=>247+18*sin(5*u+.6)
   const n=pine?14:spire?20:13
   for(let i=0;i<n;i++){
     const v=i/n,w=(i+1)/n
     const x=bend(v),y=509-v*418
     twig(x,y,bend(w),509-w*418,8-5.7*v,wood)
     const side=i%2?1:-1
     const reach=(pine?153:167)*(1-v*.57)*(.75+r()*.48)
     const dx=side*reach,dy=-Math.min(y-55,(pine?120:spire?187:143)*(.61+r()*.54))
     const angle=Math.atan2(dy,dx)
     twig(x,y,x+dx,y+dy,4.6-v*2,wood)
     const steps=olive?12:pine?11:spire?17:12
     for(let j=0;j<steps;j++){
       const t=.14+j/steps*.91
       const px=x+dx*t,py=y+dy*t
       const a=angle+(j%2?1:-1)*(.35+r()*.77)*(1-.37*t)
       const light=24+(1-py/496)*14+t*7+r()*16
       if(pine){
         const len=23+48*r()
         twig(px,py,px+cos(a)*len*.6,py+sin(a)*len*.6,4,'#586431')
         for(let l=-6;l<=6;l++){
           const th=a+l*.086+r()*.07
           const h=len*(.69+r()*.61)
           const col='hsl('+(74+29*r())+' 34% '+(light-8+16*r())+'%)'
           twig(px,py,px+cos(th)*h,py+sin(th)*h,1.9+r()*2,col)
         }
       }else if(spire){
         for(let l=-3;l<=3;l++){
           const th=a+l*.175
           blade(px,py,th,21+r()*31,4+4*r(),101+r()*22,23+10*r(),light-14+r()*13)
         }
       }else{
         const pale=olive&&r()<.32
         for(let k=0;k<2;k++){
           const th=a+k*.73
           blade(px,py,th,olive?29+r()*32:29+r()*37,olive?5+r()*6:12+r()*9,
             olive?79+26*r():69+35*r(),olive?(pale?10:21):31+r()*16,light+(pale?11:0))
         }
       }
     }
   }
   for(let i=0;i<14;i++){
     const u=i/14
     blade(bend(1),91,-PI*.91+u*2.7,40+42*r(),pine?3:spire?6:11,
       (spire?104:74)+21*r(),olive?19:31,(spire?29:41)+21*r())
   }
 },256)
 map.name='Ramilla · '+kind
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 return map
}
