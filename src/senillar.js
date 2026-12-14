import {box,tube,ball,Surface,tau} from './art.js'
import {lineX,random,buildingIndex,segment} from './geo.js'
import {accesses,beachBar,lookout,kayaks,offset,piruli,island} from './ratlla.js'

const white='#fbf4dd',wood='#956243',canvas='#e45a3d',teal='#207d82',ink='#294349'
const half=Math.PI/2
// A seasonal arrangement, based on the 2023 beach service plan. The
// terrace, signs, furniture and colours are original to the game.
function seasonal({at,local,letter,shadow}){
 const bar=at(...beachBar),booth=at(...lookout),boats=at(...kayaks)
 const draw=(...args)=>local(bar,...args)
 const b=(...args)=>draw(box,...args)
 const vertical=(x,z,h,c,r=.061)=>draw(tube,c,x,z,h*.5,r,h,r)
 // Deck and open corner counter. The clear aisle links both boardwalks.
 for(let i=0;i<34;i++)b(i%2?'#c79361':'#d2a372',-3.37,-4.76+i*.287,.072,11.76,.123,.278)
 b(wood,0,0,.62,3.98,1.11,4.96)
 for(const x of [-1.97,1.97])for(let i=0;i<28;i++)b(i%2?'#ebd3a6':white,x,i*.175-2.36,.63,.089,1.05,.17)
 for(const z of [-2.49,2.49])for(let i=0;i<22;i++)b(i%2?'#ebd3a6':white,i*.18-1.89,z,.63,.109*1.57,1.05,.10)
 for(const x of [-1.92,1.92])for(const z of [-2.43,0,2.43])b(teal,x,z,1.46,.159,2.87,.159)
 b('#d5b381',1.98,0,1.811,.146,1.47,4.79)
 for(const y of [1.36,1.87,2.26])b('#80452b',1.72,.05,y,.54,.085,4.06)
 for(let row=0;row<2;row++)for(let i=0;i<19;i++){
   const h=.231+(i%3)*.033,c=[teal,canvas,'#f3c367','#619250'][i%4]
   draw(tube,c,1.61,-1.92+i*.209,1.39+row*.5+h/2,.055,h,.055)
   draw(tube,c,1.61,-1.92+i*.209,1.416+row*.5+h,.026,.103,.026)
 }
 b('#814d34',-1.997,0,1.19,.67,.144,5.68)
 for(const z of [-2.51,2.51])b('#814d34',.159,z,1.19,3.85,.144,.664)
 b(teal,0,0,2.763,4.59,.396,5.54)
 b(white,0,0,3.01,4.73,.11,5.7)
 for(let i=0;i<17;i++){
   const c=i%2?white:canvas,z=-2.68+i*.335
   b(c,-2.962,z,2.558,1.49,.09,.338,0,0,.219)
   b(c,-3.67,z,2.293,.068,.25,.337)
 }
 letter('Quiosc',offset(bar,-2.328,0),2.86,2.93,.519,-half,teal)
 letter('Quiosc',offset(bar,0,-2.788),2.764,2.13,.377,Math.PI,teal)
 for(let i=0;i<4;i++){
   const z=-1.85+1.23*i
   vertical(-2.87,z,.86,ink)
   draw(tube,canvas,-2.87,z,.875,.23,.093,.23)
 }
 function parasol(x,z,c){
   const canopy=new Surface()
   const p=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r]
   for(let i=0;i<12;i++){
     const a=tau*i/12,e=tau*(i+1)/12
     const tint=i%2?white:c
     canopy.tri([0,.58,0],p(e,1.63,.068),p(a,1.63,.068),tint)
     canopy.quad(p(a,1.63,.068),p(e,1.63,.068),p(e,1.63,-.079),p(a,1.63,-.079),tint)
   }
   draw(canopy.geometry(),0xffffff,x,z,2.41,1,1,1,.04*z)
   vertical(x,z,2.984,wood,.038)
   draw(ball,white,x,z,3.018,.067,.067,.067)
   draw(tube,white,x,z,.82,.59,.071,.59)
   draw(tube,ink,x,z,.455,.093,.677,.093)
   draw(shadow,0xffffff,x,z,.151,2.25,1,2.25)
   for(let i=0;i<3;i++){
     const a=i*tau/3+.26,x0=x+.935*Math.sin(a),z0=z+.935*Math.cos(a)
     b(teal,x0,z0,.585,.455,.097,.475,a)
     b(teal,x0+.212*Math.sin(a),z0+.212*Math.cos(a),.857,.466,.477,.057,a,.092)
     for(const dx of [-.173,.173])for(const dz of [-.175,.175])
       b(white,x0+dx*Math.cos(a)+dz*Math.sin(a),z0+dz*Math.cos(a)-dx*Math.sin(a),.36,.039,.434,.039,a)
   }
 }
 parasol(-6.48,-2.55,teal)
 parasol(-6.48,1.698,canvas)
 watchtower({local,letter},booth)
 // A timber stand with three long hulls and recessed cockpits.
 for(const x of [-.63,.63])for(const z of [-1.42,1.42])local(boats,box,wood,x,z,.93,.131,1.92,.133)
 for(let i=0;i<3;i++){
   const y=.32+.598*i
   for(const z of [-1.4,1.4])local(boats,box,wood,0,z,y,1.65,.134,.116)
   local(boats,ball,[canvas,'#ffc136',teal][i],0,0,y+.183,.472,.194,2.178)
   local(boats,ball,ink,0,.123,y+.34,.273,.069,.535)
 }
 letter('Caiacs',offset(boats,-.81,0),1.983,1.78,.417,-half,teal)
}

export function watchtower({local,letter},booth){
 // Raised yellow observation cabin with a shaded lookout and inclined stair.
 const t=(...args)=>local(booth,box,...args)
 const gold='#f5b52b'
 for(const x of [-1.21,1.21])for(const z of [-1.02,1.02]){
   t(white,x,z,1.497,.176,3.29,.176)
   t(teal,x,z,.13,.282,.35,.282)
   t(white,x,z,4.24,.099,2.14,.099)
 }
 for(const z of [-1.02,1.02]){
   for(const k of [-1,1])t(white,0,z,1.5,.107,3.66,.102,0,0,k*.73)
   t(gold,0,z,3.647,2.52,1.058,.113)
   t(white,0,z,4.186,2.61,.12,.171)
 }
 for(const x of [-1.21,1.21])t(gold,x,0,3.654,.123,1.05,2.138)
 t(teal,0,0,3.1,3.16,.172,2.57)
 t(white,0,0,5.37,3.31,.148,2.86)
 t(gold,0,0,5.5,3.41,.138,2.97)
 for(const z of [-.39,.39])t(white,-2.17,z,1.54,.088,3.58,.075,0,0,-.52)
 for(let i=0;i<11;i++)t(wood,-2.97+i*.153,0,.14+i*.269,.26,.092,.807)
 local(booth,tube,white,1.11,1.02,6.11,.037,3.56,.037)
 t('#6ba04b',1.11,1.682,7.383,.036,.755,1.34,.056)
 letter('Vigilància',offset(booth,-1.29,0),3.7,1.744,.445,-half,teal)
}

export function beach(view){
 const {at,map,pole,place,sign,spot,palm,shadow}=view
 const b=(...args)=>place(box,...args)
 const rng=random(4631)
 for(const z of accesses){
   // Stop short of the wet sand, following the normal of each crossing.
   for(let d=12.43;d<95;d+=.294){
     const [x,t]=at(z,d)
     if(lineX(map.shore,t)-x<12)break
     const c=rng()<.5?'#c69464':'#d6a874'
     b(c,z,d,.058,.284,.133,1.93)
   }
   for(const side of [-1,1]){
     const t=z+1.49*side*Math.cos(at(z)[2])
     b('#b68a60',t,10.06,.143,4.52,.042,.216)
     b('#b88a69',t,12.58,.117,.591,.156,.188)
   }
   if(z===3974.7||z===4278.7)continue
   const c=z-2.67
   pole(c,13.71,2.38,.059,teal)
   sign('Heliòpolis',c,13.599,2.14,1.624,.39,-half,teal)
   b(white,c,13.73,1.429,.072,.937,1.34)
   for(let i=0;i<5;i++)b(i%2?teal:ink,c,13.68,1.722-i*.148,.023,.039,1.13)
   // Low shower platform, away from the access.
   b('#b28e63',z+4.4,16.86,.042,2.1,.105,2.14)
   for(let i=0;i<10;i++)b('#dcbe97',z+4.4,15.92+.209*i,.109,.183,.053,2.09)
   pole(z+4.4,16.86,2.35,.094,'#9bafb4')
   b('#aeb9b7',z+4.4,16.86,2.299,1,.083,.086)
   for(const s of [-1,1]){
     place(tube,'#839298',z+4.4,16.86+.44*s,2.259,.094,.069,.094,0,0,-s*.245)
     place(ball,teal,z+4.4,16.86+.082*s,1.143,.046,.069,.036)
   }
 }
 // Small clumps set back from the walkway at the widest parts.
 for(const z of [3738,3759,3812,3901,3992,4064,4139,4145,4218,4259]){
   for(let i=0;i<3;i++){
     const d=15.8+i*2.7+rng()*1.7,t=z+rng()*3
     place(shadow,0xffffff,t,d,.007,4,1,4)
     spot(palm,t,d,5.48+rng()*2.2)
   }
 }
 seasonal(view)
}
function monument(){
 // An oblique cap and a flared foot. Horizontal joints follow the taper
 // instead of stacking boxes with visible steps against the sky.
 const form=new Surface()
 const section=h=>{
   const base=1.09*Math.exp(-h*1.04)
   const w=.636+base-h*.0185,l=.54+base*.81-h*.0136
   const ring=[[-.8,-1],[.8,-1],[1,-.8],[1,.8],[.8,1],[-.8,1],[-1,.8],[-1,-.8]]
   return ring.map(([x,z])=>[x*w-.022*h,h+.644+(h>12?(h-12)*(.47*x-.13*z):0),z*l])
 }
 let prev=section(0)
 for(let j=1;j<=28;j++){
   const h=j*.488,ring=section(h)
   const seam=section(h-.021)
   for(let i=0;i<8;i++){
     const k=(i+1)%8
     form.quad(prev[i],seam[i],seam[k],prev[k],i%2?'#e1d4bb':j%3?'#cec2a6':'#d2c7af')
     form.quad(seam[i],ring[i],ring[k],seam[k],'#a49278')
   }
   prev=ring
 }
 for(let i=1;i<7;i++)form.tri(prev[0],prev[i+1],prev[i],'#efeada')
 return form.geometry()
}
// The extract stops collecting most buildings at the municipal limit.
// Keep a vegetated backdrop beyond the junction without inventing blocks
// of flats. Check the mapped ramps and paths before planting each patch.
function backdrop({map,local,plants,pine,palm}){
 const rng=random(9145),built=buildingIndex(map.buildings)
 const links=[]
 for(const {p,w} of map.roads)for(let i=1;i<p.length;i++){
   const a=p[i-1],b=p[i]
   if(Math.min(a[1],b[1])<4560&&Math.max(a[1],b[1])>4290&&Math.max(a[0],b[0])>660)links.push([a,b,w*.5])
 }
 function available(x,z,space){
   return !built(x,z,space)&&!links.some(([a,b,r])=>segment(x,z,a,b).d<space+r)
 }
 for(let i=0;i<88;i++){
   const x=681+rng()*224,z=4319+rng()*191
   if(!available(x,z,4.2))continue
   if(i%4)pine(x,z,4.52+rng()*3.8)
   for(let j=0;j<4;j++)local([x,z],plants.Seto,j%2?'#8f9b5b':'#718650',rng()*4-2,rng()*4-2,
     .47,1.93+rng()*2,.83+rng()*1.5,2.4,rng()*tau)
 }
 for(let z=4323;z<4540;z+=12.2){
   const x=lineX(map.shore,z)-43+rng()*7
   if(available(x,z,3.8))palm(x,z,6.08+rng()*3.4)
 }
}
export function roundabout(view){
 const {at,local,letter,lights,height,plants,palm,props}=view
 backdrop(view)
 const form=(...args)=>local(piruli,...args)
 const b=(...args)=>form(box,...args)
 b('#c5b39a',0,0,.316,3.65,.44,3.65)
 b(white,0,0,.568,3.57,.146,3.57)
 form(monument(),0xffffff,0,0,0,1,1,1)
 for(const k of [-1,1]){
   b('#e5e9e9',-.242+k*.33,-.066,12.306,3.48,.123,.36,0,0,k*.357)
   b('#bdc6c6',-.242+k*1.64,-.077,12.94,1.386,.112,.317,0,0,k*.897)
 }
 b('#847968',0,-1.839,.365,1.244,.236,.037)
 letter('El Pirulí',offset(piruli,0,-1.864),.36,1.186,.218,Math.PI,'#786954')
 // The circular garden follows the inscribed clearance of the OSM ring.
 const item=(...args)=>local(island,...args)
 item(tube,'#9f9a80',0,0,.032,6.37,.19,6.37)
 item(tube,'#82934c',0,0,.131,6.15,.16,6.15)
 const rng=random(284)
 for(let i=0;i<48;i++){
   const a=i*tau/48,x=Math.sin(a),z=Math.cos(a)
   item(box,i%2?white:'#394442',6.26*x,6.26*z,.138,.839,.32,.271,a)
   if(i%4===0){
     item(plants.Seto,i%8?'#96aa61':'#789544',4.47*x,4.47*z,.42,1.54,1.15,1.28,a)
     for(let j=0;j<9;j++){
       const t=tau*j/9
       item(ball,j%2?'#73915f':'#a3bb77',2.52*x+.33*Math.sin(t),2.52*z+.33*Math.cos(t),.67,.132,.57+rng()*.49,.067,t,.48+rng()*.65)
     }
   }
 }
 item(tube,'#b4b8af',0,0,6.51,.163,12.93,.163)
 item(tube,ink,0,0,.79,.27,1.52,.27)
 for(let i=0;i<4;i++){
   const a=i*half,x=Math.sin(a),z=Math.cos(a)
   item(box,'#829698',x*.411,z*.411,12.892,.24,.14,.95,a)
   item(box,ink,x*.982,z*.982,12.856,.712,.263,.93,a,.628)
   item(box,white,x*1.089,z*1.089,12.735,.591,.064,.781,a,.628)
   lights.push([island[0]+x*1.078,height(...island)+12.69,island[1]+z*1.078])
 }
 for(const p of [[918.24,4299.71],[921.38,4312.64],[914.75,4318.48]]){
   local(p,box,'#907854',0,0,.128,1.65,.093,1.65)
   palm(...p,6.61+rng()*2.07)
 }
 local([919.33,4316.15],props.Banco,0xffffff,0,0,.129,1,1,1,half)
 const guide=at(4274.22,10.69)
 for(const k of [-1,1]){
   local(guide,box,wood,0,k*1.06,1.279,.116,2.489,.117)
   local(guide,box,'#75412b',k*.31,0,2.531,.78,.107,2.76,0,0,-k*.439)
 }
 local(guide,box,white,0,0,1.49,.098,1.477,2.14)
 letter('Platja d’Heliòpolis',offset(guide,-.067,0),2.023,1.95,.292,-half,teal)
 for(let i=0;i<6;i++)local(guide,box,i%2?teal:'#97b3af',-.063,0,1.781-i*.147,.021,.063,1.81)
}
