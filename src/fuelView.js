import {box,tube,PI,texture} from './art.js'
import {offset} from './ratlla.js'
import {streetPlates} from './streetPlates.js'
import {stations} from './clot.js'

const white='#fbfaf3',linen='#ede7d7',silver='#aeb8b7',steel='#5b656b',ink='#1b252c',
 lime='#b8d741',grass='#6f9c38',green='#008259',pine='#0a513f',
 navy='#222840',apricot='#ee842b',tomato='#c24d2b',yellow='#f3cd4c',both=[-1,1]

// One sheet for roadside panels, carried on their own geometry. The
// painted symbols are still readable from the far side of the road.
export function clotSigns(view){
 const rects={}
 const map=texture(c=>{
   c.textAlign='center';c.textBaseline='middle'
   const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
   const card=(key,x,y,w,h,col)=>{
     rects[key]=[x,y,w,h]
     rect(col,x,y,w,h)
   }
   const text=(col,s,x,y,w,font)=>{c.fillStyle=col;c.font=font;c.fillText(s,x,y,w)}
   const disc=(color,x,y,a,b=a,rot=0)=>{
     c.fillStyle=color
     c.beginPath();c.ellipse(x,y,a,b,rot,0,2*PI);c.fill()
   }
   for(let j=0;j<2;j++){
     const a=j*128
     card(j?'bar':'garden',0,a,512,128,'#c69a68')
     for(let i=0;i<32;i++)rect(i%2?'#ffffff26':'#40281125',(i*167)%442,a+i*4,42+i*6,1+i%3)
     if(j)text('#54351d','Travesura',251,a+68,420,'italic bold 90px Georgia')
     else {
       text('#332e24','SANTA  RITA',256,46,449,'bold 52px Georgia')
       text('#332e24','E  R  M  I  T  A',256,94,301,'bold 29px Georgia')
     }
   }
   card('brand',0,256,512,128,navy)
   text(white,'REPSOL',256,324,472,'italic bold 113px Arial')
   card('stripe',0,384,512,128,green)
   text(white,'bp',61,440,103,'79px Arial')
   text(white,'Montecasim',307,451,342,'bold 55px Arial')
   rect(lime,0,494,512,11)
   card('meter',0,512,256,256,ink)
   for(let j=0;j<2;j++){
     rect('#c1cdb3',34,536+j*69,188,47)
     text(ink,j?'0.00   L':'0.00   €',127,562+j*69,150,'bold 33px monospace')
   }
   for(let i=0;i<4;i++)rect([grass,tomato,silver,apricot][i],31+i*52,699,38,34)
   card('fuels',256,512,256,256,pine)
   for(const [j,label] of ['95','98','Diesel','Ultimate'].entries()){
     rect('#293b36',264,520+j*60,240,54)
     text(j===3?white:yellow,label,384,550+j*60,184,'bold 41px Arial')
   }
   card('sun',512,0,256,256,white)
   for(const [color,d] of [[green,101],[grass,78],[lime,62],[yellow,41],[white,21]]){
     for(let i=0;i<18;i++){
       const a=i*PI/9+.0013*d
       disc(color,640+d*.68*Math.cos(a),128+d*.68*Math.sin(a),d*.39,d*.108,a)
     }
     disc(color,640,128,d*.75)
   }
   card('orange',512,256,256,256,navy)
   disc(tomato,640,384,93,102,.64)
   disc(apricot,640,354,89,71,.34)
   disc(white,640,384,113,24,-.115)
   card('pump',512,512,256,256,navy)
   for(let j=0;j<4;j++){
     rect([green,grass,apricot,tomato][j],530,535+j*56,212,44)
     text(white,['95','98','Diesel','Diesel +'][j],635,559+j*56,147,'bold 34px Arial')
   }
   card('tall',768,0,256,768,navy)
   c.save();c.translate(896,384);c.rotate(-PI/2)
   text(white,'REPSOL',0,5,669,'italic bold 168px Arial')
   c.restore()
 },1024,768)
 return streetPlates(view,map,key=>rects[key])
}

function apron(view,{p,id,apron:[start,end,back,front],bays}){
 const {strip,paving,paint}=view
 const lane=(a,b,z,w,c,y=.042,s=paving)=>strip(s,offset(p,a,z),offset(p,b,z),w,0,y,c,.016)
 const band=(x,z,u,w,col,y=.05)=>strip(paint,offset(p,x,z),offset(p,x,u),w,0,y,col)
 // Short bands follow the approach grades at both ends of each forecourt.
 const n=Math.ceil((front-back)/3.2)
 const width=(front-back)/n
 for(let j=0;j<n;j++)
   lane(start,end,back+(j+.5)*width,width+.011,'#c5bfb3')
 if(id==='repsol'){
   // Continue past the canopy to the detached shop and name pylon.
   for(let j=0;j<5;j++)lane(end,37.28,-9.821+3.023*j,3.027,'#c7c1b6')
   for(let x=end+3.3;x<37.13;x+=4.5)band(x,-11.31,3.67,.04,'#a7a295')
 }else{
   // Short flares join both ends of the service lane to the N-340.
   for(const k of both)for(let j=0;j<6;j++){
     const r=(k===1?end:start)+k*(j+.5)*1.84
     const z=id==='montecasim-i'?front:front-.63
     band(r,Math.min(z-1.11,-6.575+j*1.735),z,1.859,'#b8b3a5',.034)
   }
 }
 for(let x=start+2.7;x<end;x+=4.5)band(x,back,front,.032,'#9b948b')
 for(const k of both){
   for(const x of bays)lane(x-3.1,x+3.1,k*.725,.139,'#f1e8c5',.064,paint)
   for(const x of [start+3,end-3]){
     const z=k*2.88
     lane(x-1.11,x+1.11,z,.17,white,.071,paint)
     for(const i of both)strip(paint,offset(p,x+k*1.14,z),offset(p,x+k*.31,z+i*.472),.182,0,.074,white)
   }
 }
}
function roof(view,station){
 const {id,p,roof:[w,d,z]}=station
 const {local,panel,lights,height}=view
 const bp=id!=='repsol',long=id==='montecasim-i'
 const b=(...args)=>local(p,box,...args)
 const top=5.61,h=bp?.792:.933
 b(bp?white:navy,0,z,top,w,h,d)
 b(linen,0,z,top-h/2,w-.18,.119,d-.18)
 for(const i of both){
   const side=z+i*d*.5,angle=i===1?0:PI
   const x=i*(w*.5+.013)
   if(bp){
     for(const a of [-.268,-.067]){
       b(green,0,side,top+a,w,.096,.018)
       b(green,x,z,top+a,.031,.096,d)
     }
     const u=long?6.48:0
     b(white,u,side+i*.025,top,1.44,.975,.109)
     panel(p,'sun',u,side+i*.09,top,.97,.962,angle)
     panel(p,'sun',x+i*.031,z,top,.77,.77,i*PI/2)
   }else{
     const u=w*.5-2.36
     b(navy,u,side+i*.033,top,1.56,1.123,.131)
     panel(p,'orange',u,side+i*.106,top,1.34,1.116,angle)
     panel(p,'brand',x,z,top,5.62,.858,i*PI/2)
   }
   const n=long?10:4
   for(let j=0;j<n;j++){
     const u=w*((j+.5)/n-.5),t=z+i*(d*.5-1.52)
     b(silver,u,t,top-h/2-.078,1.49,.093,.374)
     b('#fff5cc',u,t,top-h/2-.127,1.366,.05,.334)
     if(j%2===0){
       const [x,v]=offset(p,u,t)
       lights.push([x,height(p[0],p[1])+4.98,v])
     }
   }
 }
}

function dispenser({local,panel,stamp,height},{p,bp,w,d,station}){
 const b=(...a)=>local(p,box,...a)
 const cyl=(...a)=>local(p,tube,...a)
 const color=bp?green:navy
 local(p,stamp,0xffffff,0,0,.059,6.11,1,1.871)
 b('#928f87',0,0,.107,w,.202,d)
 b(linen,0,0,.216,w-.121,.057,d-.082)
 b(color,0,0,.399,1.92,.351,.797)
 b(bp?white:silver,0,0,1.107,1.806,1.211,.761)
 b(color,0,0,1.744,1.93,.129,.791)
 for(const k of both){
   const x=k*1.99,a=k>0?0:PI
   const top=5.55+height(station[0],station[1])-height(p[0],p[1])
   b(bp?green:white,x,0,(top+.22)/2,.495,top-.22,.547)
   b(bp?white:navy,x,0,1.537,.526,2.603,.567)
   b(color,x,0,.345,.581,.229,.625)
   b(bp?lime:apricot,x,0,2.778,.533,.049,.584)
   // Paired bent guards at each end of the island.
   for(const side of both){
     const u=k*2.536,v=side*.382
     cyl(steel,u,v,.511,.048,.604,.048)
     cyl(silver,u,v,.648,.051,.172,.051)
     panel(p,bp?'fuels':'pump',x,side*.294,1.922,.49,.763,side>0?0:PI)
   }
   cyl(silver,k*2.536,0,.809,.048,.842,.048,0,PI/2)
   panel(p,'meter',0,k*.394,1.302,.679,.604,a)
   for(let j=0;j<4;j++){
     const u=(j-1.5)*.245
     b(ink,u,k*.421,.73,.081,.367,.065)
     b([green,grass,tomato,apricot][j],u,k*.475,.779,.075,.183,.156,0,-.214*k)
   }
   for(const side of both){
     const z=side*.297
     b(ink,k*.978,z,.917,.061,1.168,.064)
     b(ink,k*1.263,z,1.274,.064,1.81,.062)
     b(ink,k*1.123,z,.372,.345,.066,.081)
   }
 }
 if(bp){
   b(green,0,0,2.79,4.43,.414,.655)
   for(const k of both)panel(p,'stripe',0,k*.342,2.795,1.886,.396,k===1?0:PI)
 }
}
function signs({local,panel},{p,type}){
 const b=(...args)=>local(p,box,...args)
 if(type==='totem'){
   b(navy,0,0,4.184,2.515,8.36,.639)
   b(steel,-1.276,0,4.184,.079,8.36,.66)
   for(const k of both){
     const angle=k===1?0:PI
     panel(p,'orange',0,k*.336,7.19,2.21,2.17,angle)
     panel(p,'tall',0,k*.336,3.126,2.343,5.522,angle)
   }
 }else{
   b(white,0,0,2.84,1.42,5.572,.486)
   b(green,0,0,2.446,1.476,4.037,.501)
   b(pine,0,0,.257,1.523,.472,.557)
   for(const k of both){
     const angle=k===1?0:PI
     panel(p,'sun',0,k*.254,5.038,1,1,angle)
     panel(p,'fuels',0,k*.268,2.975,1.363,2.062,angle)
     panel(p,'stripe',0,k*.268,1.154,1.36,.411,angle)
   }
 }
}
function bank({local,height},item){
 const {p,type,w,d}=item
 const b=(...args)=>local(p,box,...args)
 if(type==='wall'){
   const n=Math.ceil(w/2.5),l=w/n
   for(let j=0;j<n;j++){
     const x=(j-(n-1)/2)*l,[u,v]=offset(p,x,0)
     const dy=height(u,v)-height(p[0],p[1])
     b(linen,x,0,.989+dy,l+.01,2.269,d)
     b('#b4ab96',x,0,2.134+dy,l+.018,.127,d+.084)
   }
 }else if(type==='sheds'){
   b(white,0,0,1.103,w,2.603,d)
   b(steel,0,0,2.437,w+.108,.124,d+.154)
   for(const k of both){
     b(navy,k*1.72,d/2,1.13,2.69,2.281,.073)
     b(silver,k*1.77,d/2+.065,1.13,.061,.36,.078)
   }
 }else{
   b(steel,0,0,.862,w,1.76,d)
   b(ink,0,d*.5,.879,w-.09,1.711,.049)
   for(const y of [.497,1.315]){
     b(steel,0,d*.5,y-.395,w,.057,.128)
     const n=Math.floor(w/.428)
     for(let j=0;j<n;j++){
       const x=(j-(n-1)*.5)*.428
       local(p,tube,apricot,x,d*.5-.076,y,.169,.587,.169)
       local(p,tube,tomato,x,d*.5-.076,y+.294,.091,.171,.091)
     }
     b(steel,0,d*.5+.116,y,w,.064,.05)
   }
   for(let j=0;j<=4;j++)b(ink,(j/4-.5)*w,d*.5+.119,.866,.06,1.756,.05)
 }
}
// Reuse the wind-shaped limestone from the mountain pass. The cut is
// continuous behind the smaller station. Mas dels Frares borders a dry
// field with a chain-link fence, scattered grasses and low olive trees.
function backdrop({local,plants,outcrop},{type,p,w}){
 const add=(...args)=>local(p,...args)
 if(type==='cut'){
   for(let j=0;j<20;j++){
     const x=(j-9.5)*2.831,u=Math.sin(j*3.764),a=Math.cos(j*2.03)
     const h=3.12+u*.88+a*.617
     add(outcrop,j%3?'#d4b28f':'#bd9b86',x,-.4,-.418,3.519,h*1.854,2.671,u*.53,-.213,a*.375)
     add(outcrop,'#b4977a',x+.701,1.739,-.246,2.226,2.233+u*.54,1.379,u)
     add(plants.Seto,j%3?'#7b9750':'#b0a761',x+.31,2.27,.665+u*.331,1.781,1.351,1.867,4*u)
     if(j%3!==0)add(plants.Seto,'#839660',x,-1.47,h*1.155,3.35,2.13,3.14,a)
     if(j%4===0){
       add(tube,'#604736',x,-3.76,h+1.192,.243,4.69,.193,u,.107)
       for(let i=0;i<3;i++)add(plants.Seto,i===1?'#658049':'#527243',x+Math.sin(2*i)*1.48,-3.46+Math.cos(i*2),h+3.757+i*.241,4.751,2.761,4.73,a+i)
     }
   }
 }else{
   for(let j=0;j<=22;j++){
     const x=w*(j/22-.5)
     add(tube,steel,x,0,.919,.046,2.124,.046)
     add(plants.Seto,j%2?'#b8a873':'#aba565',x,.04,.313,2.26,.826,1.214,j*2.22)
     if(j%5===1){
       add(tube,'#715a46',x,-.681,1.19,.15,2.746,.164,-.46,.19)
       add(plants.Seto,'#758356',x-.628,-.73,2.79,4.431,2.756,4.931)
       add(plants.Seto,'#919c6b',x+.859,-.311,2.673,2.462,2.739,3.269)
     }
   }
   for(let j=0;j<6;j++)add(box,'#878575',0,0,.369+.291*j,w,.018,.017)
 }
}

export function forecourts(view,items){
 for(const station of stations){
   apron(view,station)
   roof(view,station)
 }
 for(const item of items){
   const {p,type}=item
   if(type==='field'||type==='cut')backdrop(view,item)
   else if(type==='post'){
     view.local(p,tube,item.white?linen:green,0,0,.476,.074,.931,.074)
     view.local(p,tube,item.white?steel:white,0,0,.84,.078,.115,.078)
   }else if(type==='price'||type==='totem')signs(view,item)
   else if(type==='island')dispenser(view,item)
   else if(type==='wall'||type==='sheds'||type==='cages')bank(view,item)
 }
}
