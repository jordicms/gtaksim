import {kit,white,ivory,wood,ink} from './hotelGardens.js'
import {club,clubGround} from './bancales.js'
import {basin,veranda,stair,lip,ramp,landingHeight as top} from './montornes.js'
import {floors} from './patioFloors.js'
import {cone} from './art.js'

const iron='#403e38',brown='#855339',earth='#af6745',stone='#918583'

// A short flight and a continuous ramp arrive at the same landing.
// The cut in the raised floor is as wide as the clear passage between
// the two handrails. All heights are measured from Costa de les Perdius.
function entrance(view,stoneFloor,tiles){
 const f=kit(view,club),{b,t,instance,o,q,floor}=f
 const paving=floors(view,f,stoneFloor)
 const left=ramp.x-ramp.w/2,right=ramp.x+ramp.w/2
 const land=(x1,z1,x2,z2)=>{
   paving.slab(x1,z1,x2,z2,top,'#dfcebb')
   b('#e9e1d3',(x1+x2)/2,(z1+z2)/2,top*.5-.087,x2-x1,top+.139,z2-z1)
 }
 land(-10.14,-16.35,8.91,ramp.end)
 land(-10.14,ramp.end,left,lip)
 land(right,ramp.end,8.91,lip)
 paving.build()
 floor('#d4cbbd',-1.09,-5.39,17.92,4.59,.033)
 const run=ramp.start-ramp.end,len=Math.hypot(run,top)
 b(earth,ramp.x,(ramp.end+ramp.start)*.5,top*.5-.059,ramp.w,.12,len,0,Math.atan2(top,run))
 for(let i=1;i<23;i++){
   const k=i/23
   b('#c98c6c',ramp.x,ramp.start-k*run,top*k+.007,ramp.w,.013,.014)
 }
 b(earth,ramp.x,(ramp.end-15.56)*.5,top+.005,ramp.w,.019,15.56+ramp.end)
 for(let j=0;j<stair.n;j++){
   const y=(j+1)*top/stair.n,z=stair.front-stair.run*(j+.5)
   b(stone,stair.x,z,(y-.083)/2,stair.w,y+.083,stair.run+.003)
   b('#b5a691',stair.x,z+stair.run*.5,y-.018,stair.w,.036,.038)
 }
 // Upper rails follow both inclines. Lower rails stop short of the
 // treads and leave the turn towards the mailbox wall open.
 for(const k of [-1,1]){
   const rail=(x,z0,z1,n)=>{
     const run=z0-z1,theta=Math.atan2(top,run)
     for(const h of [.46,.926])
       b(iron,x,(z0+z1)/2,top*.5+h,.046,.048,Math.hypot(run,top),0,theta)
     for(let i=0;i<=n;i++)t(iron,x,z0-run*i/n,top*i/n+.449,.028,.966,.028)
   }
   rail(ramp.x+k*ramp.w/2,ramp.start,ramp.end,5)
   rail(stair.x+k*stair.w/2,stair.front,lip,2)
   for(let j=0;j<stair.n;j++){
     const y=(j+1)*top/stair.n+.152
     b(white,stair.x+k*stair.w/2,stair.front-stair.run*(j+.5),y*.5-.054,.175,y+.108,stair.run+.009)
   }
 }
 // The small white gate opens inwards. It never spans the steps.
 for(const [x,z,a] of [[-1.373,-4.556,1.52],[1.545,-4.529,1.61],[-6.58,-4.68,1.58]]){
   const {b}=kit(view,q(x,z,a))
   for(let i=-6;i<=6;i++)b(white,i*.079,0,.645,.056,1.073,.043)
   for(const h of [.121,.691,1.176])b(white,0,0,h,1.091,.089,.056)
 }
 // Darkened glass below the tilted eave and a single wrought lantern
 // against the return of the front gable.
 const panel=q(-6.19,-15.937,-.118)
 const leftRoof=q(-6.44,-17.811,-.118-Math.PI/2)
 tiles.lean(leftRoof,4.86,6.695,3.98,1.064)
 const front=kit(view,panel)
 for(let j=0;j<19;j++){
   const x=(j-9)*.345,h=.981*(j+.5)/19
   front.b(white,x,0,4.11+h*.5,.35,h+.101,.145)
 }
 front.b('#ebe4d9',0,.412,4.491,6.81,.151,.199,0,0,.158)
 for(const x of [1.32,3.6]){
   const z=-10.454+(x-.49)*.13
   b('#e9e4d7',x,z+.047,4.441,.318,.24,.082,-.13)
   for(let i=-1;i<=1;i++)b('#736953',x+i*.075,z+.099+i*.009,4.437,.039,.127,.039,-.13)
 }
 b(ink,-3.381,-10.751,top+2.688,.092,.146,.426)
 t(ink,-3.381,-10.553,top+2.41,.138,.049,.137)
 o('#f6d69d',-3.381,-10.553,top+2.537,.128,.21,.128)
 instance(cone,ink,-3.381,-10.553,top+2.772,.182,.182,.182)
 b('#eee7d9',-7.897,-22.084,4.524,.46,1.873,.434)
 b(iron,-7.897,-22.084,5.455,.53,.244,.532)
 b('#dbb08b',-7.897,-22.084,5.622,.634,.084,.631)
}

function porch(view,mat){
 const f=kit(view,veranda),{b}=f
 const h=top+clubGround-f.y0
 const {slab,build}=floors(view,f,mat)
 slab(.009,-20.123,3.622,.426,h,'#cc8e68')
 build()
 b(ivory,1.787,-9.821,h-.118,3.644,.213,20.529)
 // Leave the lower wall visible between the supporting piers.
 for(let j=0;j<=8;j++){
   const z=.393-j*2.561
   b(iron,3.566,z,h+1.285,.108,2.52,.118)
   b(brown,1.847,z,h+2.704,4.012,.108,.104,0,0,-.153)
   if(!(j%2))b(white,3.475,z,h-1.744,.21,3.421,.252)
 }
 b(wood,3.755,-9.892,h+2.402,.126,.184,20.91)
 b(iron,1.85,-9.887,h+2.802,3.919,.089,20.953,0,0,-.153)
 for(let i=0;i<8;i++){
   const x=.223+i*.472
   b('#805542',x,-9.887,h+3.121-x*.154,.424,.093,20.832,0,0,-.153)
 }
 for(let i=0;i<7;i++)b(white,1.826,-20.094,h+.503+i*.145,3.29,.085,.064)
}

function swimming(view){
 const f=kit(view,basin),{t,b,floor}=f
 // Reserve the entire water polygon. The stone rim, ladders and
 // short path are outside the animated basin supplied by the map.
 for(const k of [-1,1]){
   floor('#d6c6a9',0,k*7.151,24.76,2.24,.037)
   floor('#decfb5',k*11.52,0,1.112,12.08,.04)
   b('#fcf6dc',k*11.056,0,.168,.321,.135,12.05)
   b('#f9efcf',0,k*6.04,.163,22.07,.116,.28)
   for(const i of [-1,1]){
     const x=k*7.91+i*.309,z=k*6.11
     t('#929593',x,z,.513,.032,.712,.032)
     for(let n=0;n<8;n++){
       const a=Math.PI*(n+.5)/8
       t('#c0c6c2',x,z+k*(Math.cos(a)-1)*.263,.868+Math.sin(a)*.263,.032,.119,.032,0,-a*k)
     }
     t('#929593',x,z-k*.527,.465,.032,.806,.032)
   }
   for(let j=0;j<3;j++){
     const x=k*(3.92+j*2.96)
     for(const i of [-1,1])b('#e1ded1',x+i*.331,k*7.207,.235,.061,.337,1.514)
     b('#f9f2da',x,k*7.215,.39,.799,.062,1.514)
     b(j===2?'#36789a':'#d7c6a2',x,k*7.255,.442,.608,.071,1.362)
     b(white,x,k*7.978,.656,.808,.079,.724,0,-.64*k)
   }
 }
 const {floor:apron}=kit(view,club)
 apron('#c8b699',-3.629,-39.55,22.411,13.366,.046,'#c6b598')
 apron('#c7b9a2',-13.83,-38.858,6.748,7.165,.051)
 for(let j=0;j<5;j++)apron('#eeeadc',3.09,-33.954-3.326*j,5.62,.107,.079)
}

export function clubhouse(view,material,tiles){
 entrance(view,material(false),tiles)
 porch(view,material(true))
 swimming(view)
}
