import {dist} from './geo.js'
import {tube,ball} from './art.js'
import {parterre,planters} from './town.js'

// Local coordinates along the actual edge. Positive depth faces the viewer.
// Keep the coloured stone, reflected panes and trim in the centre batches.
function facade(batch,glass,letters,a,b,base){
 const w=dist(a,b),dx=(b[0]-a[0])/w,dz=(b[1]-a[1])/w,yaw=-Math.atan2(dz,dx)
 const p=(u,y,v)=>[a[0]+dx*u-dz*v,y+base,a[1]+dz*u+dx*v]
 const slab=(c,u,y,v,l,h,d,rx=0)=>batch.block(c,...p(u,y,v),l,h,d,yaw,rx)
 const pane=(u,y,v,l,h,c='#30414c')=>{
   const at=(i,j)=>p(u+i*l*.5,y+j*h*.5,v)
   glass.quad(at(-1,-1),at(1,-1),at(1,1),at(-1,1),c)
 }
 const label=(title,u,y,v,l,h,bg,fg)=>letters(title,...p(u,y,v),yaw,l,h,bg,fg)
 return {p,w,slab,pane,label}
}
const ivory='#f9f4e9',metal='#43505a',sand='#e2ceac'
function theatre({batch,glass,letters,height,lights,square}){
 const wall=(a,b)=>facade(batch,glass,letters,a,b,height(-916.1,-271.5))
 const stage=wall([-941.7,-271],[-923.2,-266.3])
 const {slab,pane,label,p}=wall([-922,-271.5],[-915.5,-271.5])
 // Pale stone fly tower and horizontal louvres to the left of the lobby.
 const blades=wall([-923.2,-266.3],[-922,-271.5])
 for(const f of [stage,blades]){
   f.slab('#f2f1e9',f.w/2,8.29,.072,f.w+.02,16.3,.19)
   for(let i=1;i<f.w;i+=1.13)f.slab('#cdcac5',i,8.35,.17,.025,16,.018)
   f.slab(ivory,f.w/2,16.46,.128,f.w+.22,.15,.41)
 }
 blades.pane(2.69,10.05,.206,4.14,9.74)
 for(let i=0;i<54;i++)blades.slab(i%5?'#b0b3b0':'#939eaa',2.69,5.25+.18*i,.28,4.23,.078,.2,-.25)
 for(const x of [.55,2.69,4.83])blades.slab('#edeae3',x,10.03,.355,.046,9.89,.142)
 stage.slab('#b9b8b6',stage.w*.5,4.79,.205,stage.w,.084,.085)
 stage.label('TEATRE    MUNICIPAL',9.49,4.03,.265,11.88,1.08,null,'#293943')
 stage.label('FRANCESC   TÀRREGA',9.49,3.15,.264,7.23,.69,null,'#404a52')
 for(let j=0;j<3;j++){
   const x=6.9+2.55*j
   stage.slab(metal,x,1.76,.216,1.52,1.94,.118)
   stage.slab(['#bc5038','#20434d','#274c72'][j],x,1.76,.29,1.37,1.79,.04)
   for(let i=0;i<6;i++)stage.slab(i%2?'#f8c763':'#eee7c2',x-.49+i*.2,1.88,.324,.115,.39+.54*Math.sin(.63*i),.029)
   stage.label(['ESCENA','CINEMA','MÚSICA'][j],x,1.25,.354,1.16,.22,null,ivory)
 }
 slab('#eeeae0',3.24,9.06,.08,6.52,13.2,.23)
 slab('#f5f2ea',3.28,12.64,.455,6.49,5.21,.68)
 slab('#f6f3eb',5.49,8.13,.492,2.12,3.92,.74)
 for(let j=1;j<=8;j++)slab('#d6d4d0',3.26,10.13+j*.55,.799,6.49,.018,.02)
 slab('#555358',3.23,15.77,.35,6.85,.89,1.55)
 slab('#2e3033',3.23,15.31,.45,6.92,.127,1.56)
 for(let j=0;j<33;j++)slab('#676567',.04+.2*j,15.79,1.135,.031,.87,.044)
 for(const [x,y,z,w,h] of [[2.74,7.72,.24,1.83,2.74],[2.74,5.28,.24,.92,2.07],[5.41,8.14,.91,.94,3.18],
   [3.1,11.99,.84,.96,2.35],[4.09,11.43,.84,.97,1.22]]){
   slab(metal,x,y,z,w+.14,h+.14,.087)
   pane(x,y,z+.06,w,h,'#233441')
 }
 slab('#282f39',3.47,1.1,.03,5.9,3.01,.102)
 for(let j=0;j<6;j++){
   const x=1.03+j*.98
   pane(x,1.05,.129,.884,2.79,'#182630')
   slab(metal,x,1.48,.174,.913,.084,.065)
   if(j===2||j===3)slab('#bda977',3.48+(j-2.5)*.24,1.22,.209,.037,.77,.038)
 }
 for(const x of [.49,3.46,6.41])batch.add(tube,ivory,...p(x,1.22,.285),.15,2.96,.15)
 slab(ivory,3.47,2.73,.411,6.08,.22,1.16)
 label('TEATRE',5.34,4.92,.251,1.76,.52,'#294462',ivory)
 lights.push(p(3.43,2.42,1.11))
 const side=wall([-911.4,-275.4],[-912.5,-289.8])
 for(let j=0;j<5;j++){
   side.slab('#d5cdbf',1.72+j*2.7,5.76,.088,1.85,4.51,.21)
   side.pane(1.72+j*2.7,5.8,.207,1.54,4.15)
   side.slab('#f8f6f0',1.72+j*2.7,5.65,.31,1.98,.17,.46)
 }
 square([-939.1,-268.4],[-918.8,-263.2],5.5,'#e1ddcf')
 square([-918.5,-271.5],[-917.4,-256.7],9.3,'#e9dfce')
}

function townHall({batch,glass,letters,height,lights,palm,square,plants}){
 const base=height(-1032.8,-282.85),ochre='#c7ae87'
 // A recessed ground floor under two glazed storeys. The curtain wall
 // continues over the step in the original three-part cadastral profile.
 // The Catastro photo shows the same bands turning the corner; the spacing
 // on the sides and the back is estimated from the front.
 const ring=[[-1042.7,-287],[-1022.9,-278.7],[-1013.2,-301.8],[-1032.9,-310.1]]
 const [front]=ring.map((a,side)=>{
   const f=facade(batch,glass,letters,a,ring[(side+1)%4],base),{w,pane,slab}=f,mid=w*.5
   const bays=side?Math.round((w-1.88)/4.9)*3:12
   slab(sand,mid,6.45,.055,w+.07,6.39,.24)
   slab(ochre,mid,1.31,.025,w,4.24,.148)
   for(let row=0;row<3;row++){
     const y=1.94+row*3.01
     for(let j=0;j<bays;j++){
       const x=.94+j*(w-1.88)/(bays-1)
       pane(x,y,.205,1.61,row?1.87:2.79,row?'#455663':'#283a42')
       slab(ivory,x,y,.245,.044,row?1.93:2.91,.083)
       slab('#d7bc91',x,y+(row?1:0),.32,1.73,row?.193:.07,.49)
     }
     for(let j=0;j<=bays;j++){
       const x=.033+j*(w-.066)/bays,large=j%3===0
       slab(large?sand:ochre,x,y,.35,large?.32:.173,3.05,large?.68:.49)
     }
     slab(sand,mid,y+1.41,.379,w+.41,.87,.82)
     slab('#ad9369',mid,y+1.01,.433,w+.46,.083,.9)
   }
   slab('#735f4a',mid,9.92,-.17,w+1,.24,2.77)
   slab(ivory,mid,10.05,-.17,w+1.18,.106,2.94)
   return f
 })
 const {w,p,label,slab}=front,mid=w*.5
 slab('#dcc39a',mid,3.44,.94,7.53,.61,1.11)
 label('AJUNTAMENT',mid,3.42,1.519,5.63,.69,null,'#3b3b37')
 for(const k of [-1,1]){
   slab('#dbceb1',mid+.13*k,1.4,.267,.049,.65,.082)
   lights.push(p(mid+k*2.35,2.97,1.02))
 }
 square([-1043.6,-281.7],[-1024.1,-273.44],8.87,'#e5dbc6')
 square([-1034.1,-278.8],[-1033.5,-270.7],5.69,'#e6deca')
 for(const [i,[x,z]] of parterre.entries()){
   palm(x,z,7.83+(i%3)*1.21)
   const y=height(x,z)
   batch.add(tube,'#c4b598',x,y+.089,z,.68,.197,.68)
   batch.add(tube,'#836a48',x,y+.185,z,.56,.054,.56)
   for(let j=0;j<4;j++)batch.add(plants.Seto,'#a5bf81',x+Math.sin(j*1.57)*.37,y+.31,z+Math.cos(j*1.57)*.37,.39,.33,.36,j)
 }
}
function warehouse({batch,glass,letters,height,roof,square}){
 const {p,w,slab,label}=facade(batch,glass,letters,[-811.5,-131.7],[-809.2,-104.2],height(-807.5,-104.4))
 const mid=w/2,rose='#dd9e75',wood='#ac8056',cream='#f3d9ad'
 slab(rose,mid,4.09,-4.55,w,2.23,9.12)
 for(const side of [-1,1]){
   const z=-4.55+side*4.59
   slab('#bdab91',mid,.52,z,w+.14,2.03,.16)
   slab('#f4dec6',mid,1.48,z,w+.21,.16,.29)
   slab('#c68351',mid,1.91,z,w+.04,.64,.108)
   for(let j=0;j<5;j++){
     const x=2.3+j*4.27
     slab(wood,x,3.42,z+side*.075,1.91,1.46,.159)
     for(const k of [-1,1]){
       slab(cream,x+k*.425,3.43,z+side*.177,.809,1.27,.087)
       for(let n=0;n<3;n++)slab('#e5c494',x+k*.425+.21*(n-1),3.43,z+side*.23,.019,1.24,.025)
     }
     slab('#f2d5a5',x,2.66,z+side*.19,2.04,.122,.29)
   }
   slab(cream,w-4.1,2.94,z+side*.036,3.35,3.12,.241)
   for(let i=0;i<14;i++)slab(i%2?'#ddd5bf':'#eee8d7',w-5.451+i*.208,2.93,z+side*.189,.198,2.63,.093)
   slab('#d4c197',mid,5.13,z+side*.55,w+.95,.21,.43)
   for(let i=0;i<=10;i++)slab(wood,2.72*i+.16,4.97,z+side*.42,.18,.31,1.6)
   // Double pitched roof with terracotta seams and overhanging rafters.
   const tilt=.239*side
   slab('#b56742',mid,5.96,-4.55+side*2.82,w+1.15,.152,5.85,tilt)
   for(let i=0;i<76;i++)slab(i%3?'#c8764d':'#cb8359',i*.38-.43,6.03,-4.55+side*2.82,.145,.081,5.85,tilt)
 }
 for(const u of [0,w]){
   roof.tri(p(u,5.13,.01),p(u,6.69,-4.55),p(u,5.13,-9.11),rose)
   slab(cream,u,3.13,-4.55,.19,4.07,.26)
 }
 label('MOLL DEL RAÏM',w-4.1,3.03,.301,2.62,.49,'#ecd285','#493426')
 square([-812.85,-131.7],[-810.55,-104.2],3.71,'#ebd7b3')
}
export function civicCentre(context){
 theatre(context);townHall(context);warehouse(context)
 const {batch,height,plants}=context
 for(const [x,z] of planters){
   const y=height(x,z)
   batch.block('#d4c7b0',x,y+.245,z,.85,.53,.85)
   batch.block('#90816e',x,y+.52,z,.74,.042,.74)
   batch.add(plants.Seto,'#82a253',x,y+.81,z,.74,.61,.74)
   for(let j=0;j<8;j++)batch.add(ball,j%2?'#c73269':'#b14676',x+Math.sin(j*2.4)*.36,y+.93+.08*Math.sin(j),z+Math.cos(j*2.4)*.36,.129,.114,.157)
 }
}
