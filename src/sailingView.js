import {Batch,Surface,ball,box,tube,contactPatch} from './art.js'
import {random,lineX,buildingIndex} from './geo.js'
import {beachStrip,offset} from './ratlla.js'
import {ribbon} from './ribbon.js'
import {deckTexture} from './boardwalks.js'
import {streetFrame} from './coastProps.js'
import {tarima,vestir} from './costa/playa.js'

const white='#fbfaf1',iron='#42524f',steel='#bbc1b7',teal='#1e676e'

export function schoolBeach(surface,map,height){
 const plan=(map.street||map.inland)?.school
 if(!plan)return
 const back=plan.outline.map(([x,z])=>[x-2.37,z])
 const rows=[]
 for(let z=405;z<=1045;z+=2)rows.push([lineX(back,z),z])
 beachStrip(surface,rows,map,height)
}

function deck({scene,batch,plan,height,paving}){
 const boards=new Map(),texture=deckTexture()
 for(const {p,w,wood,id} of plan.paths){
   const h=wood?.074:.043
   const pt=([x,z])=>[x,height(x,z)+h,z]
   ribbon(p,w,2.4,(q,j)=>{
     if(!wood){
       paving.quad(pt(q(0,-1)),pt(q(0,1)),pt(q(1,1)),pt(q(1,-1)),j%3?'#dacbb8':'#e5d6c5')
       return
     }
     const key=Math.floor(q(0,0)[1]/150)
     if(!boards.has(key))boards.set(key,new Surface())
     const board=boards.get(key)
     board.quad(pt(q(0,1)),pt(q(1,1)),pt(q(1,-1)),pt(q(0,-1)),j%5?'#fffaf4':'#f1e7dc',1,w/2.5)
     if(id!==34437785&&id!==228076086)return
     for(const side of [-1,1]){
       const p=q(0,side),n=q(1,side)
       const x=(p[0]+n[0])*.5,z=(p[1]+n[1])*.5
       const a=Math.atan2(n[0]-p[0],n[1]-p[1])
       const l=Math.hypot(n[0]-p[0],n[1]-p[1])
       const y1=height(...p),y2=height(...n)
       batch.add(box,'#886345',x,(y1+y2)*.5-.011,z,.096,.197,l+.02,a,Math.atan2(y1-y2,l))
     }
   })
 }
 for(const s of boards.values())tarima(s.flush(scene,texture))
}

function schoolGate({map,local,letter,plants,palm,lights,height}){
 const street=map.street
 if(!street)return
 // The vehicle crossing and beach path are separate. The blades of the
 // fence stop at either side of the player's walk to the wood-plank ramp.
 const z=556,p=[...street.pos(z,7.59),-street.angle(z)]
 const b=(...args)=>local(p,box,...args)
 for(const dz of [-5.47,-2.62,2.62,7.7])b('#a7aca1',0,dz,.97,.18,2.03,.18)
 for(const [x,l] of [[-4.03,2.74],[5.16,4.91]]){
   b('#e5d9bb',0,x,.12,.17,.28,l)
   b(steel,0,x,1.803,.087,.089,l)
   const n=Math.floor(l/.174)
   for(let j=0;j<n;j++)b('#858f89',0,x+l*((j+.5)/n-.5),1,.075,1.67,.084)
 }
 b('#473941',-.064,5.156,.922,.19,1.905,4.84)
 letter('ESCOLES DE LA MAR',offset(p,-.165,5.156),1.28,4.44,.523,-Math.PI/2,'#483941','#f7dec5')
 letter('BENICÀSSIM',offset(p,-.165,5.16),.792,2.32,.292,-Math.PI/2,'#483941','#efe4cf')
 for(const sign of [-1,1]){
   const dz=sign*3.86
   b('#92a34e',5.04,dz,.088,7.52,.092,2.11)
   for(const dx of [2.4,6.11]){
     b(iron,dx,dz,1.52,.094,3.04,.094)
     b(iron,dx,dz-.321*sign,3.043,.093,.092,.725)
     b(white,dx,dz-.59*sign,2.974,.15,.062,.28)
     const [x,t]=offset(p,dx,dz-.59*sign)
     lights.push([x,height(x,t)+2.93,t])
   }
   for(let i=0;i<5;i++)local(p,plants.Seto,'#617c39',2+i*1.28,dz+.95*sign,.38,1.63,.65,.82)
 }
 // Shade trees in the courtyard opposite the school.
 for(const [x,t,h] of [[-199,549,8.35],[-197,541,9.43],[-192,563,8.03],[-209,554,7.43]])palm(x,t,h)
}

function fleet({plan,local,shadow,batch,height}){
 const blue='#317fab',navy='#13567d',colors=[teal,blue,navy,'#e0693a','#d7ad47']
 const rng=random(354)
 for(const [i,p] of plan.boats.entries()){
   const draw=(shape,...args)=>local(p,shape,...args)
   const color=colors[i%colors.length]
   const b=(...args)=>draw(box,...args)
   const twin=i%4!==1
   const r=twin?.228:.79
   for(const x of twin?[-.866,.866]:[0]){
     draw(ball,color,x,0,.343,r,.246,2.388)
     draw(ball,white,x,0,.47,r+.014,.202,2.403)
     b(white,x,0,.571,r*1.65,.054,3.51)
     b(iron,x,2.194,.388,.087,.354,.267)
   }
   if(twin)for(const dz of [-1.12,1.1])b(iron,0,dz,.575,1.837,.12,.095)
   b(i%3?color:'#e4ddc4',0,0,.618,twin?1.67:1.04,.076,2.127)
   b(twin?'#d4d7cc':'#ceebf3',0,.12,.707,.16,.11,3.693)
   const h=4.05+rng()*1.7
   draw(tube,white,0,-.974,.657+h/2,.045,h,.045)
   b('#94a5a9',0,.267,1.368,.055,.074,2.5)
   for(const sign of [-1,1]){
     const angle=Math.atan2(.974,h)*sign
     b(iron,sign*.487,-.974,.61+h/2,.016,Math.hypot(h,.974),.016,0,0,angle)
   }
   b(color,-.034,-.64,h+.579,.037,.248,.72,0,-.14)
   for(const dz of [-1.42,1.32])b('#98724f',0,dz,.115,2.1,.2,.17)
   batch.add(shadow,0xffffff,p[0],height(p[0],p[1])+.007,p[1],3.4,1,6.42,p[2])
 }
}

function umbrellas({plan,local,shadow}){
 // Broad, slightly scalloped cotton shades. Reuse one mesh for every
 // canopy, with two faces so it is also visible from the chairs below.
 const canopy=new Surface(),radius=1.69
 const p=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r]
 const top=[0,.47,0],cotton='#faf5e8'
 for(let i=0;i<12;i++){
   const a=Math.PI*i/6,b=Math.PI*(i+1)/6,tint=i%2?cotton:'#fffef7'
   const l=p(a,radius,0),r=p(b,radius,0),u=p(a,radius,-.17),v=p(b,radius,-.17)
   canopy.tri(top,r,l,tint);canopy.tri(top,l,r,'#ecdfcb')
   canopy.quad(l,r,v,u,tint);canopy.quad(u,v,r,l,cotton)
   canopy.quad(p(a,radius+.004,-.11),p(b,radius+.004,-.11),p(b,radius+.004,-.135),p(a,radius+.004,-.135),'#77a4a4')
 }
 const cloth=canopy.geometry()
 for(const origin of plan.parasols){
   const draw=(shape,...args)=>local(origin,shape,...args)
   const b=(...args)=>draw(box,...args)
   // Each board rests on the local sand. The low perimeter hides the
   // change in level at the seaward end and leaves the centre aisle open.
   b('#a8805f',0,0,-.013,3.8,.164,3.92)
   for(let j=0;j<20;j++)b(j%3?'#dfc99e':'#d7bb93',0,-1.862+j*.196,.073,3.81,.026,.186)
   draw(shadow,0xffffff,0,0,.089,3.36,1,3.36)
   draw(cloth,0xffffff,0,0,2.38,1,1,1,.18)
   draw(tube,white,0,0,1.467,.036,2.793,.036)
   draw(ball,white,0,0,2.85,.074,.07,.074)
   draw(tube,iron,0,0,.52,.109,.8,.109)
   draw(tube,white,0,0,.831,.588,.088,.588)
   draw(tube,teal,0,0,.803,.591,.027,.591)
   for(let i=0;i<4;i++){
     const a=i*Math.PI/2+.24
     const chair=(c,x,d,y,w,h,l,tilt=0)=>b(c,x*Math.cos(a)+d*Math.sin(a),d*Math.cos(a)-x*Math.sin(a),y,w,h,l,a,tilt)
     chair(white,0,.93,.549,.477,.076,.481)
     chair(white,0,1.142,.747,.489,.479,.054,.084)
     for(const side of [-1,1]){
       chair(white,side*.207,.963,.735,.042,.04,.383)
       for(const d of [.753,1.121])chair(white,side*.188,d,.385,.048,.571,.045)
     }
     for(const y of [.76,.83,.9])chair('#7fa2a1',0,1.172,y,.342,.023,.022,.084)
     draw(tube,i%2?teal:'#eeb069',.347*Math.sin(a),.347*Math.cos(a),.963,.048,.179,.048)
   }
 }
}

function garden({palm,plants,local,shadow}){
 // Frame the veranda between the palm trunks. The paths to the
 // restaurant and the youth hostel pass through the gaps between beds.
 for(const p of [[-201.9,567.21,-.14],[-199.7,579.21,-.14],[-153,841.96,-.07],[-154.22,847.64,-.08],[-155.57,857.46,-.08]]){
   const [x,z]=p
   const hotel=z<600
   const w=hotel?5.27:3.85
   local(p,shadow,0xffffff,0,0,.015,w+1,1,2.13)
   local(p,box,'#c6af8b',0,0,.145,w,.32,1.19)
   local(p,box,'#e1d4b8',0,0,.313,w+.058,.065,1.25)
   for(let i=-3;i<=3;i++){
     const u=i*w/7
     local(p,plants.Seto,i%2?'#587231':'#769339',u,0,.566,w/4.64,.72,1.14,.23*i)
     if(i%2!==0)for(let j=0;j<6;j++){
       const a=j*2.39
       local(p,ball,hotel?'#ca4874':'#f3d171',u+.289*Math.cos(a),.295*Math.sin(a),.794+.045*(j%3),.119,.09,.127)
     }
   }
   if(hotel)palm(x,z,7.44)
 }
}

function sand({plan,plants,local,shadow,map,props}){
 const rng=random(9812)
 const solid=buildingIndex(map.buildings.filter(row=>row.p.some(([x,z])=>x>-151&&z>390&&z<1050)))
 for(const [u,z] of [[-121,461],[-112,496],[-96,640],[-79,867],[-62,897],[-58,954],[-57,1006]]){
   for(let i=0;i<56;i++){
     const x=u+(rng()-.5)*11,t=z+(rng()-.5)*29,p=[x,t,rng()*Math.PI]
     if(solid(x,t,1.8)||plan.near(p,1.46)||x>lineX(map.shore,t)-14.5)continue
     const w=.48+rng()*1.15
     local(p,shadow,0xffffff,0,0,-.01,w*1.52,1,w*1.29)
     local(p,plants.Seto,['#83864a','#819357','#a69c5c','#86934a','#a7aa65'][i%5],0,0,-.07,w,w*(.43+.38*rng()),w*.74)
   }
 }
 for(const [x,z,a] of [[-136.9,473,.08],[-111.7,603,.06],[-109.4,676,.08],[-104,756,.17],[-93,812,.128],[-79,885,.31]]){
   const p=[x,z,a]
   if(plan.near(p,.68)||solid(x,z,1.52))continue
   local(p,props.Banco,0xffffff,0,0,.03,1,1,1,Math.PI/2)
 }
}
export function schoolView(view){
 const {scene,map}=view,plan=(map.street||map.inland)?.school
 if(!plan)return
 const batch=new Batch(scene,172)
 const frame=streetFrame({...view,batch,shadow:contactPatch(),plan})
 frame.local=vestir(frame.local)
 deck(frame)
 schoolGate(frame)
 fleet(frame)
 garden(frame)
 umbrellas(frame)
 sand(frame)
 batch.flush()
}
