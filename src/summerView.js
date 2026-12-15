import {box,tube,ball,contactPatch,Surface,tau} from './art.js'
import {deckTexture} from './boardwalks.js'
import {ribbon} from './ribbon.js'
import {streetFrame} from './coastProps.js'
import {watchtower} from './senillar.js'
import {offset} from './ratlla.js'
import {beachBusinessView} from './beachBusinessView.js'
import {hawaiView} from './hawaiView.js'
import {estateView} from './estateView.js'

const white='#fbfaf3',cream='#f8efd6',blue='#116196',teal='#14828a',ink='#29454d'
const chestnut='#956544',steel='#b1c2c3',gold='#ffd050'
const half=Math.PI/2

function walks({height,scene,plan}){
 const boards=new Map(),texture=deckTexture()
 for(const {t,w,p,length} of plan.paths){
   const key=Math.floor(t/180)
   if(!boards.has(key))boards.set(key,new Surface())
   const surface=boards.get(key)
   const pos=([x,z])=>[x,height(x,z)+.099,z]
   ribbon(p,w,2.38,(q,j)=>{
     const end=t===3077.5&&j>=(length-17)/2.38
     surface.quad(pos(q(0,1)),pos(q(1,1)),pos(q(1,-1)),pos(q(0,-1)),
       end?'#4baddb':j%7?'#fff8e6':'#f1e7df',1,w/2.5)
   })
 }
 for(const s of boards.values())s.flush(scene,texture)
}

function summerShade(accent=gold){
 const top=new Surface()
 const point=(k,r,y)=>[Math.cos(tau*k/12)*r,y,Math.sin(tau*k/12)*r]
 for(let i=0;i<12;i++){
   const c=i%2?white:accent
   const middle=point(i,.56,.27),next=point(i+1,.56,.27)
   const a=point(i,1,0),b=point(i+1,1,0)
   top.tri([0,.42,0],next,middle,c)
   top.quad(middle,next,b,a,c)
   top.quad(a,b,point(i+1,1,-.068),point(i,1,-.068),c)
   top.tri(point(i,1,-.068),point(i+1,1,-.068),point(i+.5,.969,-.098),c)
 }
 return top.geometry()
}
function loungers({plan,local,letter,shadow}){
 const cover=summerShade()
 for(const {hut,parasols} of plan.shade){
   const b=(...args)=>local(hut,box,...args)
   b('#e5d8bb',0,0,.108,4,.265,4)
   b(white,-.85,0,1.14,2.18,2.42,3.8)
   b(blue,.256,0,1.47,.05,.97,2.98)
   b('#32454b',.302,0,1.49,.07,.84,2.83)
   b(chestnut,.49,0,1,.62,.129,3.27)
   for(const z of [-1.76,1.76])b(white,1.78,z,1.26,.092,2.55,.092)
   for(let j=0;j<16;j++)b(j%2?gold:white,0,(j-7.5)/4,2.5,4,.131,.255)
   letter('Hamacas',offset(hut,1.99,0),2.27,2.74,.395,half,blue)
   for(const [i,p] of parasols.entries()){
     local(p,shadow,0xffffff,0,0,.04,4.52,1,4.73)
     local(p,tube,cream,-.36,0,1.13,.037,2.36,.037)
     local(p,cover,0xffffff,-.36,0,1.92,1.53,1.15,1.53,i*.119)
     for(const k of [-1,1]){
       const z=k*.799
       const cloth=i%7===1?'#23a2a3':'#347abb'
       for(const x of [-.57,.82])local(p,box,white,x,z,.141,.082,.29,.675)
       local(p,box,white,.356,z,.285,1.47,.092,.742)
       local(p,box,cloth,.351,z,.34,1.411,.038,.625)
       local(p,box,white,-.62,z,.501,.754,.084,.742,0,0,-.619)
       local(p,box,cloth,-.596,z,.549,.705,.034,.624,0,0,-.619)
       local(p,box,cream,-.793,z,.742,.134,.041,.591,0,0,-.619)
     }
   }
 }
}
function privateBeaches({plan,local,shadow}){
 const fabric=['#f17857','#58b6bc','#d8516c','#466fa8']
 const covers=fabric.map(color=>summerShade(color))
 for(const [i,{p,two,colour}] of plan.picnics.entries()){
   local(p,shadow,0xffffff,0,0,.033,2.652,1,3.294)
   local(p,tube,'#f1deb2',0,0,.898,.027,1.874,.027)
   local(p,covers[colour],0xffffff,0,0,1.65,1.195,.786,1.195,i*.273)
   for(const k of two?[-1,1]:[1]){
     const z=.625*k
     const color=fabric[(i+2+k)%4]
     local(p,box,color,.305,z,.028,1.83,.031,.841)
     for(const edge of [-1,1]){
       for(let j=0;j<3;j++)local(p,box,white,.305+edge*(.714+j*.064),z,.046,j===0?.054:.026,.011,.833)
     }
     if(i%4===0)local(p,ball,cream,-.342,z,.117,.164,.113,.349)
   }
   if(i%3===0){
     local(p,box,teal,-1.123,.438,.194,.48,.372,.345)
     local(p,box,white,-1.123,.438,.403,.499,.094,.36)
   }else if(i%4===1){
     local(p,ball,gold,-.732,-1.12,.149,.158,.158,.158)
     local(p,tube,white,-.732,-1.12,.149,.162,.076,.162,.554,.769)
   }
 }
}

function reading({plan,local,letter,palm,shadow}){
 const {base:p,seats,grove}=plan.books
 const b=(...args)=>local(p,box,...args)
 for(const {p:q,h} of grove){
   palm(q[0],q[1],h)
   local(q,shadow,0xffffff,0,0,.038,3.8,1,3.8)
 }
 // The public counter is part of the retail atlas. The gabled cap, the
 // blue window trim and the shaded reading patio use the same local datum.
 for(const k of [-1,1]){
   b('#b35c43',k*1.31,0,3.877,2.86,.187,7.372,0,0,-k*.363)
   for(let i=-21;i<=21;i++)b(i%4?'#d57c52':'#c06a4e',k*1.309,i*.169,3.976,2.86,.081,.082,0,0,-k*.363)
   b(blue,k*2.35,0,3.354,.185,.126,7.128)
   for(let i=0;i<9;i++)b(white,0,k*3.318,3.495+i*.1,4.58-.491*i,.125,.095)
   for(const x of [-2.26,2.26])b(blue,x,k*3.261,1.646,.194,3.38,.191)
   b(blue,0,k*3.34,1.97,2.91,1.64,.104)
   b('#5d878a',0,k*3.405,1.99,2.734,1.47,.051)
   for(const x of [-.71,0,.71])b(white,x,k*3.449,1.97,.043,1.55,.044)
 }
 b('#984635',0,0,4.514,.177,.177,7.48)
 b(blue,2.354,0,1.75,.096,2.92,2.27);b('#305457',2.416,0,1.63,.068,2.66,1.97)
 for(let i=0;i<45;i++)b(i%3?'#bd986d':'#cbad81',2.21+i*.154,0,.037,.15,.145,8.52)
 for(const x of [2.41,8.92]){
   for(const z of [-4.16,4.16])b(chestnut,x,z,1.453,.139,2.964,.139)
   b(chestnut,x,0,2.878,.16,.241,8.684)
 }
 for(let i=-9;i<=9;i++)b('#ad8055',5.65,i*.476,2.987,7.07,.154,.095)
 for(let i=-8;i<=8;i++)b(i%2?'#eadaae':cream,5.63,i*.485,2.905,6.51,.045,.477)
 letter('LECTURA',offset(p,8.999,0),2.692,2.48,.438,half,blue)
 for(const q of seats){
   for(const k of [-1,1]){
     local(q,box,white,0,k*.875,.358,.55,.49,.5)
     local(q,box,blue,0,k*1.109,.801,.55,.527,.072)
   }
   local(q,tube,ink,0,0,.463,.074,.742,.074)
   local(q,box,cream,0,0,.87,1.1,.089,1.09)
   for(const k of [-1,1]){
     local(q,box,k>0?blue:'#b9764e',k*.17,k*.19,.943,.259,.055,.359,.36)
     local(q,box,'#f9f2d5',k*.17,k*.19,.974,.236,.015,.33,.36)
   }
 }
}

function amenities(v){
 const {plan,local,letter}=v
 for(const {p} of plan.showers){
   for(let j=-5;j<=5;j++)local(p,box,j%2?'#d1b186':'#c3a576',j*.204,0,.034,.2,.08,2.26)
   local(p,tube,steel,0,0,1.196,.128,2.322,.128)
   local(p,tube,blue,0,0,2.368,.159,.119,.159)
   for(const k of [-1,1]){
     local(p,box,steel,0,k*.253,2.255,.124,.092,.489)
     local(p,tube,steel,0,k*.469,2.192,.146,.072,.146)
     local(p,box,teal,0,k*.141,1.249,.097,.122,.062)
     local(p,box,steel,0,k*.206,.529,.116,.093,.203)
   }
 }
 for(const [,p] of plan.toilets){
   local(p,box,white,0,0,1.31,1.96,2.64,2.414)
   for(const k of [-1,1]){
     local(p,box,blue,-.989,k*.563,1.331,.042,2.26,1.056)
     local(p,box,steel,-1.025,k*.248,1.134,.08,.063,.151)
     local(p,box,teal,0,k*1.211,.44,1.94,.449,.037)
     for(let j=-4;j<=4;j++)local(p,box,blue,j*.174,k*1.23,1.82,.076,1.421,.048)
     letter('WC',offset(p,-1.019,k*.563),1.947,.55,.321,-half,blue)
   }
   local(p,box,white,0,0,2.71,2.183,.153,2.554)
   local(p,box,teal,0,0,2.778,2.229,.099,2.594)
 }
 for(const p of plan.towers)watchtower(v,p)
 const a=plan.awning,s=plan.shed
 local(a,box,'#d7c6a9',0,1.38,.024,10.22,.171,8.06)
 for(const x of [-5,0,5])for(const z of [-2.5,2.5])local(a,tube,white,x,z,1.5,.071,3,.071)
 for(let i=0;i<20;i++)local(a,box,i%2?white:teal,(i-9.5)*.51,0,2.947,.519,.102,5.22)
 for(const z of [-2.5,2.5])local(a,box,teal,0,z,2.836,10.258,.256,.139)
 for(const z of [-1.843,1.843]){
   local(a,box,white,0,z,.54,8.27,.079,.541)
   for(const x of [-3.5,0,3.5])local(a,box,steel,x,z,.31,.146,.499,.455)
 }
 local(s,box,white,0,0,1.398,4,2.9,5)
 local(s,box,blue,0,0,2.856,4.29,.214,5.17)
 for(const z of [-1.59,0,1.59])local(s,box,teal,-2.012,z,1.283,.061,2.486,1.275)
 letter('Platja accessible',offset(s,-2.164,0),2.702,4.06,.554,-half,blue)
}
function sports({plan:{ball:p,goal:q},local}){
 for(const k of [-1,1]){
   local(p,tube,white,0,k*4.81,1.355,.087,2.91,.087)
   local(p,tube,gold,0,k*4.81,.676,.136,1.374,.136)
   local(p,box,gold,0,0,1.92+.492*k,.06,.073,9.61)
   local(p,box,'#4980cf',8*k,0,.036,.106,.045,8.06)
   local(p,box,'#4980cf',0,k*4,.037,16,.049,.107)
   for(const u of [-1,1]){
     local(q,tube,white,u*2.74,k*11.39,1.106,.072,2.294,.072)
     local(q,box,white,u*2.74,k*11.99,1.125,.094,2.53,.1,0,-k*.489)
   }
   local(q,box,white,0,k*11.39,2.216,5.546,.141,.136)
   local(q,box,white,0,k*12.586,.095,5.546,.133,.129)
   for(let j=-9;j<=9;j++)local(q,box,cream,j*.296,k*11.99,1.143,.016,2.393,.017,0,-k*.489)
   for(let j=-4;j<=4;j++)local(q,box,cream,0,k*(11.97-.123*j),1.156+j*.22,5.425,.025,.025)
 }
 for(let i=-27;i<=27;i++)local(p,box,ink,0,i*.169,1.929,.011,.975,.015)
 for(let i=0;i<5;i++)local(p,box,ink,0,0,1.61+i*.155,.018,.016,9.29)
 local(p,ball,gold,2.18,1.6,.139,.135,.135,.135)
}

function inflatable({plan:{waterPark:p,locker:s},letter,local}){
 local(s,box,cream,0,0,1.248,3.16,2.621,5.76)
 local(s,box,blue,-1.595,0,1.687,.064,1.255,5.221)
 for(let i=-3;i<=3;i++)local(s,box,teal,-1.665,i*.72,.76,.093,1.191,.615)
 local(s,box,gold,0,0,2.64,3.58,.133,5.99)
 letter('PARC AQUÀTIC',offset(s,-1.79,0),2.424,4.204,.527,-half,blue)
 const b=(...args)=>local(p,box,...args)
 const blueSea='#2277b8',lime='#a6d837'
 // The park floats at sea level, independently of the changing inland grade.
 for(const x of [-8,0,8]){
   for(let i=-4;i<=4;i++)b(i%2?blueSea:white,x,i*4.01,.185,2.56,.55,4.065)
   for(const z of [-16,-1,16])b(blueSea,x,z,.251,5.315,.676,5.201)
 }
 for(const z of [-16,-1,16])for(const x of [-4,4])b(lime,x,z,.136,4.62,.415,2.035)
 for(const k of [-1,1]){
   b(lime,k*8,-7,1.966,3.657,.657,8.49,0,-.407*k)
   for(const side of [-1,1])b(blueSea,k*8+side*1.877,-7,2.215,.442,1.134,8.545,0,-.407*k)
   for(let i=0;i<7;i++)local(p,tube,i%2?white:lime,k*8,3+i*1.668,1.197,.444,1.9,.444)
   for(let i=0;i<5;i++)b(i%2?blueSea:white,k*8,-7+k*(4.687+i*.681),3.28-i*.63,3.468,.752,.968)
 }
 for(let i=0;i<5;i++)b(i%2?lime:blueSea,0,0,1.01+i*.752,6-i*.923,.83,6-i*.923)
 for(let i=-2;i<=2;i++)local(p,tube,gold,0,7+i*2.3,.798,.487,3,.49,0,0,half)
 for(const k of [-1,1])for(let i=-3;i<=3;i++){
   local(p,ball,gold,k*12.47,i*6.62,.103,.293,.311,.293)
   if(Math.abs(i)<3)local(p,ball,gold,i*4.16,k*19.86,.103,.293,.311,.293)
 }
}
export function summerView(view){
 const v=streetFrame({...view,at:view.plan.at,shadow:contactPatch()})
 walks(v)
 loungers(v)
 privateBeaches(v)
 reading(v)
 amenities(v)
 sports(v)
 inflatable(v)
 hawaiView(v)
 beachBusinessView(v)
 estateView(v)
}
