import {enamel} from './enamel.js'
import {bark,plume} from './materials.js'
import {box,tube,ball} from './art.js'
import {offset} from './ratlla.js'
import {gardenScreen} from './patioView.js'
import {species} from './forest.js'

const lime='#f9f4e6',cream='#eee2c9',ivory='#fffcf4',cap='#dcc8aa',iron='#353e3c'
const greens=['#617943','#567136','#46642e','#577933']
const pink=['#c94449','#c24276','#df5155']
const stone='#ffdabf',sand='#fff0c1'

function ramp(view){
 const {t,surface,height,detail,b}=view
 const {head,foot,entry,garage}=t.ramp
 const curb=height(...t.point(t.gate,-.245))-.052
 const bottom=height(...garage.datum)-1.12
 const at=([x,z],y)=>[x,y,z]
 const end=s=>at(foot(s,-.173),bottom)
 const start=s=>at(head(s,-.118),curb)
 const lerp=(a,b,f)=>a.map((v,k)=>v+f*(b[k]-v))
 const point=(u,f)=>lerp(start(u),end(u),f)
 const plus=([x,y,z],h)=>[x,y+h,z]
 const slab=(a,b,c,d,shade)=>surface.quad(a,b,c,d,shade,0,0)
 const railing=(a,b,c,d,batch=detail)=>{
   const [x,y,z]=lerp(a,b,.5)
   const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1],l=Math.hypot(dx,dz)
   batch.add(box,c,x,y,z,Math.hypot(l,dy)+.038,d,d,-Math.atan2(dz,dx),0,Math.atan2(dy,l))
 }
 // A real drop in the continuous ground. Keep the drive wider than the
 // hole in the terrain to avoid a hairline at either diagonal edge.
 slab(point(-1.06,0),point(1.06,0),point(1.06,1),point(-1.06,1),'#aba599')
 for(let j=1;j<25;j++){
   const k=j/25
   slab(plus(point(-1,k),.009),plus(point(1,k),.009),plus(point(1,k+.007),.009),plus(point(-1,k+.007),.009),'#888579')
 }
 for(const s of [-1,1]){
   const top=t=>{
     const [x,,z]=point(s,t)
     return [x,height(x,z)+.412,z]
   }
   for(let j=0;j<4;j++){
     const a=j/4,b=(j+1)/4
     slab(plus(point(s,a),-.13),plus(point(s,b),-.13),top(b),top(a),lime)
     const outer=n=>[point(s*1.14,n)[0],top(n)[1],point(s*1.14,n)[2]]
     slab(outer(a),outer(b),plus(outer(b),-.89),plus(outer(a),-.89),cream)
     slab(top(a),top(b),outer(b),outer(a),ivory)
     railing(top(a),top(b),cap,.071)
     railing(plus(top(a),.483),plus(top(b),.483),iron,.036)
     for(const f of [a,(a+b)*.5])railing(top(f),plus(top(f),.499),iron,.033)
   }
 }
 const {frame,datum}=entry,upper=height(...datum)+1.085
 const stairs=(batch,c,u,y,v,w,h,d)=>{
   const [x,z,a]=offset(frame,u,v)
   batch.add(box,c,x,y,z,w,h,d,a)
 }
 const top=(u,n)=>at(offset(frame,u,.435+n*.255),upper-(n+.5)*.164)
 const low=height(...offset(frame,0,2.1))-.329
 stairs(b,'#dfd2bd',0,(upper+low)*.5,.268,1.56,upper-low,.652)
 for(let j=0;j<7;j++){
   const y=upper-.156*(j+1),v=.714+j*.272
   stairs(b,'#d7c6ad',0,(low+y)/2,v,1.496,y-low,.295)
   stairs(detail,'#c89471',0,y+.016,v,1.527,.043,.298)
 }
 for(const s of [-1,1]){
   const a=plus(top(s*.709,0),.91),c=plus(top(s*.709,7.8),.91)
   railing(a,c,iron,.052)
   for(let j=0;j<=11;j++){
     const rail=lerp(a,c,j/11)
     railing(rail,plus(rail,-1.02),iron,.028)
   }
 }
 const [x,z,a]=offset(frame,.52,.414)
 detail.add(tube,'#ad6244',x,upper+.136,z,.156,.272,.156,a)
 detail.add(view.props.Seto,greens[t.home.order%4],x,upper+.49,z,.449,.473,.44,a)
}

// Keep the stone courses a fixed size on broad spans and gateposts.
export function masonry({t,height,stonework},l,r,h,depth,tone){
 if(!stonework||r-l<.128)return
 const p=(u,y)=>{
   const [x,z]=t.point(u,depth+.019)
   return [x,height(x,z)+y,z]
 }
 const uv=(u,y)=>[u*.475+t.seed%19*.057,y*.475+t.seed%7*.111]
 const a=p(l,-.187),b=p(r,-.187),c=p(r,h),d=p(l,h)
 const A=uv(l,-.187),B=uv(r,-.187),C=uv(r,h),D=uv(l,h)
 stonework.tri(a,b,c,tone,[A,B,C])
 stonework.tri(a,c,d,tone,[A,C,D])
}

function door(view,u,w,h,c,style,pedestrian=false){
 const {slab,trim}=view
 const n=pedestrian?1:2
 const split=w/n
 for(let j=0;j<n;j++){
   const x=u+split*(j+.5-n/2)
   slab(c,x,h/2,.016,split-.008,h-.034,.086)
   const frame=style==='green'?'#41534e':style==='dark'?'#344446':'#e4dfd5'
   for(const s of [-1,1]){
     trim(frame,x+s*(split*.5-.043),h/2,.084,.061,h-.012,.048)
     trim(frame,x,h/2+s*(h*.5-.075),.089,split-.041,.071,.061)
   }
   if(style==='panel'){
     const count=split>1.17?3:2
     for(let k=0;k<count;k++)for(let row=0;row<3;row++){
       const width=(split-.28)/count,high=(h-.315)/3
       const a=x+(k+.5-count/2)*width,y=h/2+(row-1)*high
       trim('#c9c4bb',a,y,.066,width-.049,high-.051,.023)
       trim(ivory,a+.012,y+.017,.083,width-.105,high-.102,.018)
     }
   }else if(style==='green'||style==='dark'){
     const bars=Math.round(h/.139)
     for(let i=1;i<bars;i++)trim('#283636',x,h*i/bars,.062,split-.144,.02,.026)
     if(style==='green'){
       for(let i=0;i<4;i++){
         const a=x+(i-1.5)*(split-.31)/4,d=(split-.31)/4
         trim('#b6beba',a,h-.351,.082,d-.027,.212,.048)
         trim('#40565c',a,h-.35,.11,d-.071,.173,.027)
       }
     }
   }else{
     const bars=Math.ceil(split/.106)
     for(let i=1;i<bars;i++)trim('#a7aca6',x+split*(i/bars-.5),h*.5,.062,.015,h-.187,.023)
   }
 }
 const x=pedestrian?u+w*.306:u-.108
 trim(iron,x,.839,.142,.066,.247,.057)
 trim('#ccaa78',x-.061,.918,.186,.155,.029,.039)
}

const portillo=site=>site==='cajal'?1.133:site==='ferro'?1.274:site==='turina'?1.125:1.18

function face(view){
 const {t,detail,slab,trim,add}=view
 const {w,gate,width,home:{site,order,mirror:s}}=t
 const turina=site==='turina',ferro=site==='ferro',cajal=site==='cajal',machado=site==='machado'
 const bush=machado&&[1,3,4,7,10].includes(order)
 const masonry14=machado&&order===5
 const gateTone=turina||cajal||machado&&order%4===2?ivory:ferro?'#405852':order%3?'#293833':'#525959'
 const wall=cajal?'#f4eee3':ferro?'#efd7b0':masonry14?ivory:'#c2ac8f'
 const high=cajal?1.68:ferro?1.768:turina?1.487:1.75
 const post=cajal?.235:ferro?.363:.299
 const pier=(x,y,gatepost=false)=>{
   const tint=cajal&&gatepost?'#ce935e':turina?'#ba916f':ferro?'#dbb58c':wall
   slab(tint,x,y/2-.121,0,post,y+.242,.286)
   if(turina)masonry(view,x-post*.5,x+post*.5,y,.143,stone)
   slab(cream,x,y+.015,0,post+.077,.076,.358)
   slab(ivory,x,y+.079,0,post+.054,.065,.331)
 }
 const split=portillo(site)
 const walk=gate-s*(width*.5+split*.5)
 const gateEdge=gate+s*width*.5,pedEdge=walk-s*split*.5
 const lamp=ferro||turina&&order%3===0||machado&&order%3===1
 const style=turina?'panel':ferro?'green':cajal||gateTone===ivory?'boards':'dark'
 const arch=machado&&order%4===2
 door(view,gate,width-post+.024,high,gateTone,style)
 if(arch)for(let k=0;k<23;k++){
   const h=Math.sin((k+.5)/23*Math.PI)*.246+.025
   trim(ivory,gate+(width-post)*((k+.5)/23-.5),high+h/2-.034,.016,.124,h+.038,.082)
 }
 door(view,walk,split-post+.043,high+.033,gateTone,style,true)
 for(const x of [gateEdge,gate-s*width*.5,pedEdge])pier(x,high+.167,true)
 enamel(view,pedEdge,turina?1.505:1.591)
 trim(iron,pedEdge,1.25,.163,.186,.279,.046)
 trim(cream,pedEdge,1.303,.19,.124,.063,.029)
 trim(iron,pedEdge,.857,.162,.204,.049,.043)
 if(lamp){
   const y=high+.298
   add(detail,tube,iron,pedEdge,y+.066,0,.088,.157,.088)
   if(ferro){
     add(detail,tube,'#f1deb6',pedEdge,y+.206,0,.128,.241,.128)
     for(const i of [-1,1])trim(iron,pedEdge+i*.108,y+.21,.06,.022,.265,.022)
     add(detail,tube,iron,pedEdge,y+.343,0,.165,.045,.165)
     add(detail,ball,iron,pedEdge,y+.411,0,.074,.075,.074)
   }else add(detail,ball,'#f5ecd7',pedEdge,y+.26,0,.169,.186,.169)
 }
 for(const sign of [-1,1]){
   const end=sign*w/2,start=sign===s?gateEdge:pedEdge
   const x=(start+end)/2,l=Math.abs(end-start)
   if(l<.053)continue
   const base=turina?.655:ferro?.954:cajal?1.337:bush?.934:1.74
   slab(wall,x,base/2-.123,0,l+.012,base+.246,.226)
   slab(turina||cajal?ivory:cap,x,base+.015,0,l+.024,.082,.268)
   if(!masonry14&&(turina||machado))masonry(view,x-l*.5,x+l*.5,base,.113,turina?stone:sand)
   if(sign===1||!order)pier(end-sign*.092,ferro?1.74:turina?1.511:base+.184)
   if(l<.383)continue
   const panels=Math.ceil(l/3.78),step=l/panels
   for(let k=0;k<panels;k++){
     const u=x+step*(k+.5-panels*.5),len=step-.183
     if(k)pier(u-step*.5,ferro?1.74:turina?1.51:base+.076)
     if(turina){
       const n=Math.max(1,Math.round(len/.259)),d=len/n
       slab(ivory,u,1.43,0,step,.126,.225)
       const reed=order===12||order===7||order===1
       if(reed){
         slab('#aa9263',u,1.031,-.135,len,.713,.029)
         for(let j=0;j<len/.081;j++)trim('#846f43',u-len/2+j*.081,1.041,-.111,.026,.713,.028)
       }
       for(let j=0;j<n;j++)add(detail,gardenScreen('delibes'),ivory,u+d*(j+.5-n/2),1.027,0,d,.715,d)
     }else if(ferro){
       const n=Math.max(1,Math.round(len/.262)),d=len/n
       slab(cream,u,1.762,0,step,.092,.225)
       for(let j=0;j<n;j++){
         const f=(j+.5)/n,a=u+len*(f-.5),wave=.264*Math.pow(Math.cos(f*Math.PI),2)
         trim('#e0b67f',a,.724+wave*.5,.128,d+.006,.432-wave,.042)
         trim(ivory,a,.498+wave,.166,d+.003,.078,.073)
         for(let i=0;i<3;i++)
           add(detail,gardenScreen(k%2?'cruz':'roseta'),ivory,a,1.1+i*.25,0,d,.251,.124)
       }
     }else if(cajal){
       slab(iron,u,1.724,0,step,.046,.048)
       for(let j=0;j<Math.ceil(len/.148);j++)trim(iron,u-len/2+j*.148,1.56,0,.032,.372,.042)
     }
   }
 }
}

let trunk,frond
function planting(view){
 const {t,height,forest,solid,pool,props,slab,add,b,detail}=view
 const {home:{site,order},point,seed,width,gate,w,depth}=t
 const side=gate>0?-1:1,span=w/2+Math.abs(gate)-width/2-1.177
 const center=side*(w-span)/2
 const bush=(u,v,h,len,leaves=true)=>{
   if(len<.17)return
   const target=greens[order%4]
   slab(target,u,h*.48,v,len,h*.92,.714)
   const n=Math.ceil(len/.672)
   for(let i=0;i<n;i++){
     const x=u+len*((i+.5)/n-.5)
     add(detail,props.Seto,greens[(seed+i)%4],x,h-.074,v,.753,.663,.981)
     if(leaves&&i%3!==2)for(let k=0;k<8;k++){
       const y=h-.143+Math.cos(i+k*2.83)*.219
       add(detail,ball,pink[(k+order)%3],x+.252*Math.sin(k*2.11),y,v+.334,.086,.074,.071)
     }
   }
 }
 function palm(u,v,h,scale){
   const [x,z]=point(u,v)
   if(pool(x,z,.35)||solid(x,z,.39))return
   if(!trunk){trunk=bark();frond=plume();frond.userData.sway=true}
   const a=t.p[2]
   const y=height(x,z)
   b.add(trunk,0xffffff,x,y+h*.5-.127,z,.192,h+.254,.192,a)
   b.add(ball,'#65432a',x,y+h-.161,z,.478,.66,.478,a)
   for(let i=0;i<16;i++){
     const radius=scale*(.86+.125*Math.sin(i*1.711+order))
     b.add(frond,greens[(i+seed)%4],x,y+h,z,radius,radius,radius,i*2.4+a,0,i/15*1.56-.55)
   }
 }
 function tree(u,v,kind,h,s=.802){
   const [x,z]=point(u,v),r=species[kind].radius*h*s
   if(r>depth+v-.08||r> -v-.091||r>w/2-Math.abs(u)-.09||
     r>Math.abs(gate-u)-.21||solid(x,z,r+.119)||pool(x,z,r+.1))return
   forest.add(x,height(x,z)-.068,z,h,kind,s)
 }
 function cactus(u,v){
   for(let i=0;i<9;i++){
     const y=.42+i*.18,x=u+Math.sin(i*1.21)*.35
     add(detail,ball,i%3?'#4c7248':'#78884b',x,y,v,.198,.362,.118)
   }
 }
 if(site==='machado'){
   if(order===5){
     for(const [x,z,h] of [[-3.703,-2.74,7.88],[-1.88,-3.94,8.35],[-.203,-3.26,6.65]])
       tree(x,z,'cypress',h,.709)
     bush(-2.39,-.867,1.722,4.495,false)
   }else if(order===4){
     bush(center,-.577,2.073,span-.33)
     palm(.393,-2.65,7.887,.797)
     palm(2.363,-3.1,8.818,.88)
     tree(3.661,-4.872,'cypress',4.71,.681)
   }else{
     if([1,3,7,10].includes(order))bush(center,-.837,1.948+.12*(order%3),span-.46)
     if(order%2)tree(center,-depth*.571,'orchard',3.65,.646)
     else tree(center,-depth*.52,'cypress',5.56,.75)
   }
 }
 if(site==='turina'){
   bush(center,-.811,1.24+(order%4)*.248,span-.322,true)
   if([1,6,9,12,15].includes(order))palm(center,-depth*.633,order===12?6.39:5.786,.685)
   else if(order%3)tree(side*(w*.5-1.171),-depth*.594,'cypress',4.28,.721)
   else tree(center,-depth*.66,'orchard',2.93,.624)
   bush(side*(w/2-.881),-depth*.816,1.65,1.248,true)
 }
 if(site==='ferro'){
   bush(center,-.879,1.336+(order%3)*.131,span-.346,false)
   tree(center,-3.43,'orchard',3.34,.784)
   if(order%2===0)tree(center+2.146,-4.884,'orchard',2.627,.617)
   else tree(center-1.893,-4.92,'cypress',6.26,.714)
   if(order===2)cactus(2.857,-6.11)
   if(order%2)bush(center-.233,-5.623,1.511,2.02,true)
 }
}

function party(view){
 const {t,b,detail,height}=view
 const {sides,point,p:[,,angle],home:{site}}=t
 for(const {u,length} of sides){
   const parts=Math.ceil(length/2.87),step=length/parts
   for(let j=0;j<parts;j++){
     const v=-step*(j+.5),[x,z]=point(u,v)
     const rise=(height(...point(u,v-step/2))-height(...point(u,v+step/2)))/step
     const y=height(x,z)
     const high=site==='cajal'?1.095:1.291+.206*j
     b.add(box,site==='ferro'?cream:lime,x,y+high*.5-.13,z,step+.012,high+.26,.148,angle+Math.PI/2,0,Math.atan(rise))
     b.add(box,ivory,x,y+high+.019,z,step+.016,.086,.193,angle+Math.PI/2,0,Math.atan(rise))
     if(site==='turina'&&j){
       const n=Math.ceil(step/.392)
       for(let k=0;k<n;k++){
         const [a,c]=point(u,v+step*((k+.5)/n-.5))
         detail.add(gardenScreen('cremaller'),ivory,a,height(a,c)+high+.217,c,step/n,.365,.13,angle+Math.PI/2)
       }
     }
   }
 }
}

function turn({t,b,detail,props,height,stonework}){
 const {corner,seed}=t
 const {point,w,gate,width,p}=corner
 function add(batch,color,u,y,v,l,h,d){
   const [x,z]=point(u,v)
   batch.add(box,color,x,height(x,z)+y,z,l,h,d,p[2])
 }
 const slab=(...args)=>add(b,...args),trim=(...args)=>add(detail,...args)
 door({slab,trim},gate,width-.174,1.63,'#445348','dark',true)
 for(const s of [-1,1]){
   const start=gate+s*width/2,end=s*w/2
   const n=Math.ceil(Math.abs(end-start)/3.17)
   for(let j=0;j<n;j++){
     const l=(end-start)/n,u=start+(j+.5)*l,len=Math.abs(l)
     slab('#d7ba97',u,.378,0,len+.012,1.232,.224)
     slab(cream,u,1.017,0,len+.018,.081,.276)
     masonry({t:{...corner,seed},stonework,height},u-len/2,u+len/2,.987,.112,sand)
     const x=start+j*l
     slab(cap,x,.754,0,.224,1.889,.265)
     slab(cream,x,1.707,0,.275,.064,.313)
     slab('#547039',u,1.167,-.519,len,.945,.759)
     for(let k=0;k<4;k++){
       const [x,z]=point(u+len*((k+.5)/4-.5),-.591)
       detail.add(props.Seto,greens[k],x,height(x,z)+1.597,z,.967,.568,.828,p[2])
     }
   }
 }
}

// Pavement is built from the same gate centre as the physical wall.
// A shoulder of lawn between two wheel tracks keeps the hedge clear.
function paving({t,height,surface}){
 const {home:{site,order,mirror},point,gate,width,depth,ramp}=t
 const walk=gate-mirror*(width+portillo(site))/2
 const tiled=site==='ferro'||site==='machado'&&order%2===1
 const seams=['#b49579','#c5a68b','#d7b597','#caad91']
 function run(origin,end,width,n,clay){
   const A=t.point(origin,-.125)
   const dx=Math.cos(t.p[2]),dz=-Math.sin(t.p[2])
   const at=(s,v,up=0)=>{
     const x=A[0]+v*(end[0]-A[0])+dx*s*width*.5
     const z=A[1]+v*(end[1]-A[1])+dz*s*width*.5
     return [x,height(x,z)-.089+up,z]
   }
   for(let j=0;j<n;j++){
     const a=j/n,c=(j+1)/n
     const tone=clay?seams[(order+j)%4]:j%2?'#d1c5ae':'#c6b8a2'
     surface.quad(at(-1,a),at(1,a),at(1,c),at(-1,c),tone)
     surface.quad(at(-1,a,.017),at(1,a,.017),
       at(1,a+.027/n,.017),at(-1,a+.027/n,.017),'#817268')
   }
 }
 const end=ramp?offset(ramp.entry.frame,0,2.125):point(walk,-depth-.54)
 run(walk,end,site==='cajal'?1.032:1.123,Math.ceil(depth/.646),tiled)
 if(ramp)return
 if(tiled)run(gate,point(gate,-depth),width-.269,Math.ceil(depth/.82),false)
 else for(const s of [-1,1]){
   const x=gate+s*.791
   run(x,point(x,-depth),.513,Math.ceil(depth/.743),false)
 }
}

export function porchGarden(view){
 face(view)
 if(view.t.corner)turn(view)
 paving(view)
 party(view)
 if(view.t.ramp)ramp(view)
 else planting(view)
}
