import {TorusGeometry} from 'three'
import {box,tube,ball,gable} from './art.js'
import {kit} from './hotelGardens.js'
import {kartBase} from './kartTrack.js'

const wheel=new TorusGeometry(.141,.018,5,13)
const white='#fbfaf3',iron='#363b40',rubber='#24252b',steel='#b1b8b8',black='#14171c',
 yellow='#ffbd21',orange='#ef6825',red='#bc3a2f',blue='#225594'
const half=Math.PI*.5

// The same little tube chassis faces forward along -Z. It is just
// under 1.9 m long, so it fits the racks two abreast under the canopy.
export function kartBody(add,color=orange){
 const b=(...args)=>add(box,...args)
 const t=(...args)=>add(tube,...args)
 for(const i of [-1,1]){
   for(const j of [-1,1]){
     const z=j<0?-.556:.553
     t(rubber,.488*i,z,.136,.142,.179,.142,0,0,half)
     t(steel,.579*i,z,.136,.087,.015,.087,0,0,half)
     t(iron,.589*i,z,.136,.047,.024,.047,0,0,half)
   }
   b(black,.608*i,0,.148,.085,.124,1.43)
   b(color,.563*i,0,.121,.113,.055,1.21)
   b(color,i*.479,.015,.217,.207,.19,.694,0,0,.123*i)
   b(white,i*.584,-.059,.234,.015,.048,.329,.017)
   for(const j of [-1,1])b(rubber,i*.534,.782*j,.149,.27,.12,.099,i*j*.819)
   b(rubber,0,.878*i,.152,.937,.127,.107)
   t(steel,0,.56*i,.144,.037,.917,.037,0,0,half)
 }
 b(black,0,.026,.148,1.041,.079,1.443)
 b(color,0,-.653,.232,.861,.101,.312)
 b(color,0,-.527,.319,.399,.108,.547,0,-.298)
 b(white,0,-.526,.378,.155,.019,.437,0,-.298)
 b(iron,0,-.531,.394,.087,.015,.298,0,-.298)
 b(rubber,0,.169,.258,.437,.116,.476)
 b(black,0,.375,.511,.451,.525,.096,0,.255)
 for(const i of [-1,1])b(iron,.225*i,.269,.367,.048,.239,.277,0,.402,.29*i)
 b(black,0,.429,.793,.239,.102,.069,0,.238)
 b(color,0,.51,.616,.335,.164,.066,0,.255)
 b(iron,.333,.523,.317,.231,.251,.26)
 for(let i=0;i<4;i++)b(steel,.33,.447+.046*i,.452,.2,.031,.024)
 t(steel,0,-.325,.437,.027,.41,.026,0,.48)
 add(wheel,black,0,-.219,.606,1,1,1,0,-.53)
 b(iron,0,-.214,.602,.273,.035,.034)
 add(ball,steel,0,-.207,.608,.047,.041,.045)
}

export function pitLane(view,panel){
 const {q,b,t,instance,floor}=kit(view,kartBase)
 // Red apron, yellow edge, white chevrons. The canopy leaves a clear
 // pedestrian strip on the service side and faces the return straight.
 floor('#beb39f',18.36,-16.316,38.116,7.708,.044)
 floor(red,19.01,-20.71,42.85,6.69,.06,'#ba4436')
 floor(red,-2.36,-11.89,4.24,21.85,.068)
 floor(white,21.56,-23.94,37.49,.129,.086)
 floor(yellow,21.56,-23.57,37.5,.26,.081)
 for(let i=0;i<7;i++)for(const k of [-1,1]){
   const u=kit(view,q(7.5+i*4.86,-23.13+.157*k,.671*k))
   u.floor(white,0,0,.576,.117,.094)
 }
 const x0=22.05,z=-21.05,w=32.82
 for(const k of [-1,1]){
   b(yellow,x0,z+k*1.287,3.669,w,.093,2.683,0,k*.25)
   b('#e97825',x0,z+k*2.554,3.256,w,.288,.061)
   b(white,x0,z+k*2.554,3.061,w,.128,.081)
   const u=x0+k*(w/2-.022)
   instance(gable,orange,u,z,3.302,5.225,.693,1.12,k*half)
 }
 for(let j=0;j<=7;j++){
   const x=x0+w*(j/7-.5)
   for(const k of [-1,1]){
     t(white,x,z+2.436*k,1.615,.078,3.302,.078)
     b(white,x,z+2*k,2.883,.083,.086,1.157,0,k*-.791)
     b(white,x,z+1.273*k,3.591,.114,.104,2.611,0,k*.25)
     b(orange,x+.057,z+1.287*k,3.717,.068,.018,2.658,0,k*.25)
   }
   b(white,x,z,3.169,.101,.125,4.994)
 }
 panel(kartBase,'boxes',x0,z-2.614,3.216,5.219,.971,Math.PI)
 // Service booth beside the mural, with a window facing the exit.
 b(white,1.64,-20.56,1.639,6.87,3.259,4.25)
 b(blue,1.64,-20.56,3.251,7.23,.206,4.45)
 for(const x of [.082,3.24]){
   b(iron,x,-22.72,1.493,2.326,2.698,.112)
   for(let j=0;j<9;j++)b('#d9d9cf',x,-22.79,.215+j*.217,2.228,.207,.058)
   b(blue,x,-22.81,.223,2.228,.156,.051)
 }
 panel(kartBase,'exit',.082,-22.811,2.582,2.265,.579,Math.PI)
 panel(kartBase,'changing',3.24,-22.811,2.582,2.265,.579,Math.PI)
 b(iron,-1.822,-20.62,1.713,.105,1.321,2.573)
 b('#456477',-1.885,-20.62,1.706,.049,1.136,2.387)
 b(iron,-2.008,-20.62,1.094,.491,.094,2.61)
 panel(kartBase,'fares',-1.948,-20.59,2.779,1.644,.721,-half)
 view.lights.push(...[9.03,16.79,27.23,35.81].map(x=>[q(x,-21)[0],view.height(kartBase[0],kartBase[1])+3.095,q(x,-21)[1]]))
}

export function pitRows(view,{p,w,j}){
 const {q}=kit(view,p)
 for(let i=0;i<7;i++)for(const k of [-1,1]){
   const x=w*(i-3)/6.64+k*1.049
   const ref=q(x,0,half+.044*Math.sin(i*4.2))
   const {instance}=kit(view,ref)
   instance(view.stamp,0xffffff,0,0,.097,1.916,1,2.46)
   kartBody((shape,c,u,v,y,...rest)=>instance(shape,c,u,v,y+.077,...rest),j===1&&i===5?yellow:orange)
 }
}
