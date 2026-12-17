import {Surface} from './art.js'
import {kit,ivory,white,wood} from './hotelGardens.js'
import {loggia} from './montornes.js'

const lime='#f3eadc',cream='#e5d7c3',stone='#b79b7e',iron='#453b34',leaf='#55713a',clay='#b35a37'

// The arches spring almost at floor level. Model their intrados, not
// a dark arch painted over glazing. The viewing angle changes sharply
// as you turn out of Costa de les Perdius into Carrer Ample.
function arc(surface,f,x,z,w){
 const {point,b}=f
 const at=(u,h,depth=0)=>point(x+u,z+depth,h,true)
 const rise=u=>.35+2.434*(1-Math.pow(Math.abs(u),1.81))
 const span=w*.451
 let a=-span
 for(let i=1;i<=18;i++){
   const d=(i/9-1)*span,y=rise(a/span),h=rise(d/span)
   surface.quad(at(a,y),at(d,h),at(d,3.126),at(a,3.126),lime)
   surface.quad(at(a,y,-.235),at(d,h,-.235),at(d,h),at(a,y),stone)
   surface.quad(at(a,3.126,-.235),at(d,3.126,-.235),at(d,h,-.235),at(a,y,-.235),cream)
   a=d
 }
 for(const i of [-1,1])b(lime,x+i*w*.4749,z-.117,1.643,w*.051,2.98,.236)
 b(lime,x,z-.094,.161,w,.339,.271)
 b(iron,x,z-.704,1.603,w,2.964,.145)
 b('#39555d',x,z-.611,1.615,w-.086,2.775,.068)
 for(let i=-3;i<=3;i++){
   const u=x+i*w*.144
   b(i%2?white:cream,u,z-.546,1.561,.065,2.853,.079)
   b('#658188',u+.075,z-.572,1.621,.09,2.688,.022)
 }
 for(const y of [.429,2.493])b(white,x,z-.549,y,w,.067,.067)
 b(white,x,z-.543,1.463,.086,2.382,.133)
}

function shutters({b},x,z,w=1.5){
 b('#8c715c',x,z,4.889,w+.227,1.387,.128)
 b(iron,x,z+.061,4.887,w,1.24,.104)
 for(let i=0;i<14;i++)b('#674e40',x,z+.126,4.317+i*.086,w,.074,.061)
 b(cream,x,z+.144,4.181,w+.318,.099,.321)
}

function column({b},x,z){
 b(stone,x,z,4.824,.784,3.39,.742)
 for(let j=0;j<10;j++)for(let i=0;i<2;i++){
   const w=.265+.066*((j*3+1)%5)
   const dim=i?.767-w:w,dx=i?.384-dim/2:w/2-.382
   b((j+i)%2?'#c5ad91':'#d6b898',x+dx,z+.376,3.338+j*.319,dim-.013,.307,.034)
 }
}

function pot({b,seto,o},x,z,s){
 b(cream,x,z,.488,1.475,.122,.614)
 for(const k of [-1,1])b(iron,x+k*.517,z-.143,.324,.078,.323,.127)
 b(clay,x,z,.762,1.29,.456,.443)
 b('#cd7952',x,z,.964,1.369,.091,.488)
 b('#4f3924',x,z,1.006,1.266,.034,.359)
 for(let j=-2;j<=2;j++){
   const h=Math.sin(s+j)*.084
   seto(leaf,x+j*.245,z,1.14+h,.429,.612,.441,.739*j)
   o('#ceb06b',x+j*.237,z+.138,1.265+h,.065,.044,.061)
 }
}

export function arcos(view,tiles){
 const f=kit(view,loggia),{b,q,y0,t}=f,face=new Surface()
 for(const [x,z,n,w,back] of [[.023,3.15,3,4.374,0],[13.17,4.881,2,5.318,2.076]]){
   const width=w*n,c=x+width*.5
   b(cream,c,(z+back)/2,.049,width,.422,z-back+.005)
   b(lime,c,(z+back)/2,3.065,width,.205,z-back+.078)
   b(white,c,z+.011,3.101,width+.168,.107,.232)
   b(cream,c,back+.151,6.439,width+.174,.153,.796)
   b(white,c,back+.431,6.494,width+.247,.114,.273)
   const p=q(c,(z+back)*.5)
   tiles.lean(p,width+.198,z-back+.389,3.144+y0-view.height(...p.slice(0,2)),.813)
   for(let j=0;j<n;j++){
     arc(face,f,x+w*(j+.5),z,w)
     for(let i=0;i<13;i++)b(i%3?'#ad5639':'#b96245',x+w*(j+(i+.5)/13),z+.155,3.171,w/13-.015,.085,.112)
   }
   for(const side of [-1,1])b(lime,c+side*(width/2-.096),(back+z)/2,1.617,.19,2.88,z-back)
 }
 for(const x of [1.731,4.416,8.446,11.06])shutters(f,x,.09)
 column(f,.385,.142)
 column(f,13.43,2.218)
 column(f,23.12,2.263)
 shutters(f,20.56,2.168,1.376)
 shutters(f,22.26,2.179,.48)
 // Recessed balcony beyond the fourth arch.
 b('#4e3228',16.32,2.222,4.828,3.314,2.557,.092)
 b('#343e40',16.32,2.276,4.781,2.587,2.263,.048)
 b(wood,16.387,2.313,4.869,.083,2.38,.096)
 b(wood,16.624,2.965,4.975,1.214,2.51,.115,-1.23)
 b(cream,16.55,3.157,3.994,6.047,.149,2.257)
 b(lime,16.55,4.124,4.251,6.157,.517,.181)
 b(iron,16.497,4.16,4.805,6.171,.056,.056)
 b(white,16.55,3.18,6.316,6.019,.18,2.536)
 for(const x of [13.63,16.385,19.5])b(iron,x,4.16,4.67,.048,.347,.042)
 for(const x of [14.387,18.783]){
   b(iron,x,2.484,4.992,.078,.115,.39)
   t(iron,x,2.661,5.095,.128,.083,.127)
   t(ivory,x,2.662,4.986,.081,.217,.089)
 }
 // Planters on the narrow ledge inside the iron railing.
 for(const [i,x] of [1.66,4.11,6.226,9.079,11.195,14.53,18.21].entries())
   pot(f,x,x<13?3.645:5.261,i*3.1)
 face.flush(view.scene,null,true)
}
