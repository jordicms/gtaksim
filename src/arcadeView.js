import {box,tube,ball,cone} from './art.js'
import {apron} from './arcades.js'
import {offset} from './ratlla.js'
import {terraceTable} from './beachBusinessView.js'

const white='#fbfaf3',cream='#ead8ba',green='#4a7159',ink='#30373b',ocean='#175482'
const brick='#b56e4d',leaf='#557338',pink='#c44d7b'
const half=Math.PI/2

// Court fittings are dimensioned from the same level as the steps, even
// when the road falls noticeably from one end of the arcade to the other.
export function courtFrame(v,c){
 const {batch,height,letter}=v
 const {datum,origin}=c
 const add=(q,shape,color,x,z,y,w,h,d,r=0,rx=0,rz=0)=>{
   const [px,pz,a]=offset(q,x,z)
   batch.add(shape,color,px,datum+y,pz,w,h,d,a+r,rx,rz)
 }
 const b=(...args)=>add(origin,box,...args)
 const sign=(text,q,y,w,h,bg,fg)=>letter(text,q,datum+y-height(...q),w,h,half,bg,fg)
 return {...v,c,add,b,sign}
}

export function courtStone({b,c,paving,height,add}){
 const {origin:o,lo,hi,depth,floor,datum,plans,number}=c
 const tile=number===138?'#e1ba95':number===140?'#e1c4a4':'#e6d3bc'
 const vertex=([x,z])=>[x,datum+floor,z]
 for(const p of plans){
   for(let j=2;j<p.length;j++)paving.tri(vertex(p[0]),vertex(p[j]),vertex(p[j-1]),tile)
 }
 // Infill the varying distance from the back of the pavement to the
 // straight retaining wall. Treads meet it on the same height line.
 const last=c.corner?.[2][1]??hi
 const pt=(t,d,h)=>{
   const [x,z]=offset(o,d,t)
   return [x,height(x,z)+h,z]
 }
 for(let u=lo;u<last;u+=1.2){
   const t=Math.min(last,u+1.2)
   const x=apron(number,u),z=apron(number,t)
   paving.quad(pt(u,0,.123),pt(t,0,.123),pt(t,z,.123),pt(u,x,.123),'#e6c6b0')
   if(number===140&&u>16){
     paving.quad(pt(u,x,-.224),pt(u,x,.123),pt(t,z,.123),pt(t,z,-.224),'#b89178')
   }
 }
 const n=Math.round((hi-lo)/2.26)
 for(let i=1;i<n;i++){
   const u=lo+(hi-lo)*i/n
   b('#bc8d6a',-depth/2,u,floor+.003,depth,.009,.039)
 }
 for(const x of [-depth+.355,-depth+.484,-1.6])b('#bb8668',x,(lo+hi)/2,floor+.004,.043,.009,hi-lo)
 for(const {q,l,w,style} of c.walls){
   const k=c.rail?cream:number===124?white:number===138?'#b68672':'#c3ac72'
   const col=c.rail||(number===124?white:green),span=style==='street'
   const count=Math.ceil(l/1.53)
   for(let j=0;j<count;j++){
     const edge=l/count,t=(j+.5-count/2)*edge,[x,z,a]=offset(q,0,t)
     const high=height(x,z)-datum+(span?(c.rail?.309:.86):1.04)
     const bar=(color,u,v,y,w,h,d)=>add([x,z,a],box,color,u,v,y,w,h,d)
     bar(k,0,0,(high+floor-.12)*.5,w,high-floor+.12,edge+.016)
     bar(cream,0,0,high,w+.093,.104,edge+.021)
     if(!span||number===140&&q[1]>2044)continue
     const h=c.rail?.831:.457
     bar(col,0,-edge/2,high+h/2,.055,h,.053)
     for(const y of c.rail?[.28,.55,.813]:[.189,.434])bar(col,0,0,high+y,.068,.058,edge+.019)
     if(number===124){
       for(let s=0;s<7;s++)bar(white,0,edge*((s+.5)/7-.5),high+.232,.074,.471,.038)
     }
   }
 }
}

export function stairFlights({c,b,add}){
 const {floor,number,origin:o}=c
 const hand=c.rail||(number===124?white:green)
 for(const {u,w,run,n,y,end,up,to,curb} of c.steps){
   const d=run/n
   for(let j=0;j<n;j++){
     const height=y(j),x=-(j+.5)*d
     b('#d5b698',x,u,(height+floor-.158)/2,d+.005,height-floor+.158,w)
     b('#f0d7b2',x,u,height-.031,d+.012,.062,w+.004)
     b('#a98062',x+d*.37,u,height+.003,.029,.009,w-.057)
   }
   if(up){
     b(cream,-(end+run)/2,u,(to+floor-.06)*.5,end-run+.02,to-floor+.06,w)
     b(white,-(end+run)/2,u,to-.023,end-run,.046,w+.1)
   }
   for(const k of [-1,1]){
     const z=u+w*.5*k
     // The top edge is raked. A newel keeps the lower end legible.
     const bar=(a,d,y,h)=>{
       const length=Math.hypot(d-a,h-y)
       b(hand,-(a+d)/2,z,(y+h)/2,length,.073,.065,0,0,Math.atan2(y-h,d-a))
     }
     for(const h of [.46,.91])bar(0,run,curb+h,to+h)
     if(up)for(const h of [.46,.91])bar(run,end,to+h,to+h)
     const count=Math.ceil(run/1.18)
     for(let i=0;i<=count;i++){
       const t=i/count,top=curb+(to-curb)*t
       add(o,tube,hand,-t*run,z,top+.392,.032,1.05,.032)
     }
     b(cream,-.108,z,curb*.5+floor*.5+.196,.257,curb-floor+.524,.232)
     if(up)for(const t of [(run+end)/2,end])b(hand,-t,z,to+.453,.067,.916,.073)
   }
 }
}

function planters({add,plants,c}){
 const {floor:y,number}=c
 for(const [j,{q,r}] of c.planters.entries()){
   const h=number===124?1.57:1.26
   add(q,tube,number===124?white:'#b86e4e',0,0,y+h/2,r,h,r)
   add(q,tube,cream,0,0,y+h,r+.07,.142,r+.07)
   add(q,tube,'#846350',0,0,y+h+.073,r-.057,.087,r-.057)
   for(let i=0;i<9;i++){
     const a=i*2.39,x=Math.cos(a)*r*.642,z=Math.sin(a)*r*.642
     if(number===124&&!j){
       const length=3.012+(i%4)*.38-i*.176
       add(q,tube,'#61824b',x*.66,z*.66,y+h+length*.5,.135,length,.135,a,.079)
       for(let s=0;s<3;s++)add(q,ball,s===1?'#91a148':leaf,x,z,y+h+length-.17+s*.144,.174,.26,.177,a)
     }else{
       add(q,plants.Seto,i%3?'#68934c':'#86944b',x,z,y+h+.48,.784,.97+(i%3)*.466,.83,a)
       if(number===124||j)for(let k=0;k<4;k++)
         add(q,ball,k%2?pink:'#dd668a',x*1.35,z*1.35,y+h+.75+k*.139,.134,.149,.124,a)
     }
   }
 }
}

function serviceBays({c,add,sign}){
 const {floor,deck,number}=c
 for(const {q,w,id,side,d} of c.units){
   if(id)continue
   const atm=number===124,inside=number===140&&!side
   const fascia=atm?'24 H':inside?'140':q[1]>2054?'Bahía':'La Goldonera'
   const trim=atm?'#384950':inside?'#365d56':fascia==='Bahía'?ink:'#26775e'
   const width=w-.135
   const piece=(...args)=>add(q,box,...args)
   piece(white,-d*.5,0,(floor+deck)/2,d,deck-floor,w)
   piece(trim,.046,0,deck-.479,.081,.71,width)
   sign(fascia,offset(q,.092,0),deck-.459,Math.min(width,5.21),.652,trim,atm?'#edb445':white)
   if(atm){
     for(const k of [-1,1]){
       piece('#343a42',.126,k*.814,floor+1.234,.324,2.24,1.421)
       piece('#151b23',.296,k*.814,floor+1.342,.038,1.63,1.186)
       for(let i=0;i<5;i++){
         piece('#b1b1a3',.31,k*.814,floor+.712+i*.294,.037,.021,1.179)
         for(let j=0;j<6;j++)piece([ocean,brick,'#bbad52','#cc6551'][j%4],.322,k*.814+(j-2.5)*.177,floor+.82+i*.294,.046,.197,.129)
       }
     }
   }else{
     piece('#354949',.053,0,floor+1.16,.093,2.32,width*.96)
     for(let i=0;i<17;i++)piece('#71817b',.127,0,floor+.098+i*.131,.046,.051,width*.962)
     for(let i=0;i<14;i++)piece('#b6b9b1',.163,(i-6.5)*width/15,floor+1.142,.042,2.26,.027)
   }
 }
}
function upperGallery(v){
 const {c,add,b,sign}=v
 const {origin:o,number,depth,deck:y,hi,lo}=c
 const four=number===124,ben=number===138
 const front=four?-4.64:ben?-4.95:-4.68
 const span=four?10.64:ben?2.45:3.34
 const center=four?-1.51:ben?-18.3:3.93
 // Stepped overhang over the passage, with a higher canopy where it
 // meets the landing. Sight lines stay open just above the lower signs.
 if(four||ben)b('#f3e4cc',-depth+.431,(lo+hi)/2,y-.057,.912,.134,hi-lo+.05)
 const deep=depth+front+(four?1.99:ben?.33:9.06)
 b('#eee3d5',front-deep/2,center,y-.109,deep,.219,span*2)
 b(white,front,center,y-.091,.186,.265,span*2+.119)
 const parapet=(x,u,d)=>{
   for(const h of [.22,.59,.97])b(white,x,u,y+h,.081,.069,d+.037)
   const n=Math.ceil(d/1.76)
   for(let j=0;j<=n;j++)b(white,x,u+(j/n-.5)*d,y+.497,.063,1.027,.073)
 }
 if(!ben)for(const k of [-1,1]){
   const gap=four?1.57:2.196
   parapet(front-.077,center+k*(span+gap)*.5,span-gap)
   b(white,front-deep/2,center+k*span,y+.501,deep,1.04,.124)
 }
 if(four){
   for(const k of [-1,1]){
     for(let j=0;j<2;j++){
       const z=center+k*(3.52+j*3.35)
       add(o,tube,white,-6.947,z,y+.416,.061,.828,.061)
       b('#e9d8b8',-6.947,z,y+.817,.995,.098,.872)
       for(const side of [-.78,.78]){
         b(white,-6.947,z+side,y+.43,.53,.077,.517)
         b(white,-6.947,z+side*1.315,y+.612,.479,.655,.063)
         for(const s of [-1,1])b(white,-6.947+s*.2,z+side,y+.231,.056,.447,.39)
       }
     }
     b(white,-5.27,center+k*8.46,y+1.566,.169,3.126,.165)
     b(white,-7.67,center+k*8.46,y+3.066,5.251,.186,.19)
     b('#e4e6d9',-7.63,center+k*5.58,y+3.161,5.337,.107,5.948,0,0,-.071)
     for(let i=0;i<6;i++)b(white,-7.63,center+k*(2.66+i*1.156),y+3.045,5.333,.137,.083,0,0,-.071)
   }
   b(white,-5.035,center,y+2.989,.184,.174,17.254)
   sign('PIZZERIA',offset(o,-4.567,center+5.73),y+.576,4.498,.693,white,ocean)
   sign('RESTAURANT',offset(o,-4.567,center-5.73),y+.576,4.958,.693,white,ocean)
 }
 if(ben){
   // Hipped red roof and a little blue-and-burgundy projecting sign.
   const z=lo+3.99
   for(const k of [-1,1]){
     const x=-depth-3.04+k*1.688
     b('#bf6945',x,z,y+3.946,3.711,.169,8.732,0,0,-k*.278)
     for(let j=0;j<41;j++)b(j%3?'#d47a52':'#b95d3b',x,z+(j-20)*.212,y+4.067,3.596,.132,.122,0,0,-k*.278)
   }
   b(white,-depth-3.06,z,y+3.415,7.348,.185,8.647)
   b('#94704b',-5.607,-20.465,y+2.067,.058,4.18,.087)
   for(const [bg,y1,title] of [['#8a2421',3.7,'TABACOS'],['#195185',3.1,'LOTERÍAS']]){
     b(bg,-5.617,-20.037,y+y1,.073,.587,.966)
     sign(title,offset(o,-5.568,-20.037),y+y1,.945,.561,bg,white)
   }
 }
 if(number===140){
   for(const x of [-5.281,-13.528,-19.3])for(const k of [-1,1]){
     b('#39504a',x,center+k*2.83,y+1.652,.241,3.283,.208)
     for(let j=0;j<6;j++)b(green,x,center+k*2.83,y+.22+j*.543,.366,.133,.443)
   }
   b(white,-12.97,center,y+3.274,17.16,.268,6.884)
   b(white,-4.429,center,y+3.242,.119,.626,6.929)
   sign('AMBASSADOR   140',offset(o,-4.351,center),y+3.246,5.767,.576,white,'#314641')
   b(ink,-20.61,center,y+1.491,.223,3.421,6.851)
   for(const k of [-1,1])b('#a3b6af',-20.456,center+k*1.216,y+1.539,.101,2.788,2.28)
 }
 if(ben){
   for(const [a,end] of [[lo+7.98,-6.208],[5.17,hi]]){
     const u=(a+end)*.5
     b(brick,-depth+.521,u,y-.072,1.124,.126,end-a,0,0,-.238)
     const n=Math.ceil((end-a)/.239)
     for(let i=0;i<n;i++)b(i%4?'#d17a4c':'#ac5a38',-depth+.536,a+(i+.5)*(end-a)/n,
       y+.018,1.125,.132,.167,0,0,-.238)
     parapet(-depth-.042,u,end-a)
   }
 }
}

function refreshments(v){
 const {c,add,height}=v
 const {seats,number,land,floor,origin:o}=c
 for(const [j,q] of seats.entries()){
   const bright=number===140&&j>1,clr=bright?ocean:white
   const frame=number===138?'#899590':clr
   terraceTable(v,q,0,0,land-height(...q),[clr,frame,bright?'#d8bc92':cream])
   add(q,tube,'#c6af8a',0,.19,floor+.929,.068,.208,.068)
   add(q,ball,leaf,0,.19,floor+1.066,.084,.093,.122)
 }
 if(number===140){
   for(const [x,z] of [[-4.94,17.89],[-4.94,21.13],[-4.94,24.32],[-12.02,28.27],[-15,30.05]]){
     add(o,tube,white,x,z,floor+1.676,.033,2.037,.033)
     add(o,cone,'#fffced',x,z,floor+2.722,1.617,.468,1.621)
     add(o,tube,'#efe8d8',x,z,floor+2.473,1.621,.111,1.621)
     add(o,ball,cream,x,z,floor+2.967,.083,.061,.086)
   }
 }
}
export function arcadeView(view){
 for(const court of view.plan.courts){
   const v=courtFrame(view,court)
   courtStone(v)
   stairFlights(v)
   planters(v)
   serviceBays(v)
   upperGallery(v)
   refreshments(v)
 }
}
