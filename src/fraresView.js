import {cone} from './art.js'
import {brickwork} from './brickwork.js'
import {kit} from './hotelGardens.js'
import {brickPiers,enclosures,frontLine,plantings} from './fraresHomes.js'

const chalk='#fff9ed',stone='#efe4ce',brown='#805945',green='#364f45',
 iron='#3d4140',gold='#d5ac69',ash='#a5a198',sand='#d4b68f',cedar='#4a693c'

function lantern(view,p){
 const {t,b,instance,point}=kit(view,p)
 b(chalk,0,0,1.058,.28,2.154,.27)
 b(stone,0,0,2.16,.313,.064,.312)
 t(chalk,0,0,2.252,.058,.155,.058)
 b('#eee5be',0,0,2.456,.184,.302,.183)
 for(const i of [-1,1])for(const j of [-1,1])b(chalk,i*.089,j*.089,2.454,.013,.32,.014)
 instance(cone,chalk,0,0,2.678,.197,.166,.197)
 t(chalk,0,0,2.773,.019,.082,.019)
 view.lights.push(point(0,0,2.491,true))
}

// The same curved cut-out holds a white picket, an opaque green
// screen or a clipped hedge. Keep the low plaster lip on all three.
function wallRun(view,k,width,kind,bricks){
 const {b,o}=k
 const plain=kind==='wall'||kind==='brick'
 const frame=kind==='pair'||kind==='picket'||kind==='hedge'
 if(plain){
   if(kind==='brick')bricks.at(k)(0,0,.994,width,2.09,.216)
   else b(stone,0,0,1.134,width,2.302,.22)
   b(chalk,0,0,kind==='brick'?2.068:2.319,width,.075,.254)
   return
 }
 const dark=kind==='pair'||kind==='green'||kind==='leaf'
 const color=dark?green:kind==='walnut'?brown:chalk
 const n=kind==='pair'?2:kind==='hedge'&&width>4?5:1
 const w=width/n-.202
 for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*width/n
   if(frame){
     b(stone,x,0,.473,w+.206,1.012,.22)
     if(kind!=='hedge')b(kind==='picket'?'#514c42':color,x,.051,1.389,w+.02,.855,.069)
     b(chalk,x,-.018,.963,w,.046,.221)
     for(const side of [-1,1]){
       b(stone,x+side*(w+.099)/2,0,1.356,.203,1.018,.22)
       const radius=Math.min(.363,w*.391)
       for(let i=0;i<9;i++){
         const h=radius*(1-Math.sqrt(1-((i+.5)/9)**2))
         b(stone,x+side*(w/2-radius*(8.5-i)/9),-.019,.967+h/2,radius/9+.003,h+.019,.222)
       }
     }
     if(kind==='picket'){
       const num=Math.floor(w/.15)
       for(const y of [1.124,1.574])b(chalk,x,-.046,y,w,.061,.041)
       for(let i=0;i<num;i++){
         const v=x+((i+.5)/num-.5)*w
         b(chalk,v,-.012,1.406,w/num-.017,.823,.051)
         for(const y of [1.124,1.574])o(iron,v,-.074,y,.012,.014,.011)
         if(i%4===0)b(iron,v,-.051,1.344,.021,.335,.021)
       }
     }else if(kind==='pair'){
       for(const s of [-1,1])b('#567260',x+s*(w*.5-.043),-.006,1.517,.048,.604,.046)
       b('#57705e',x,-.008,1.779,w,.046,.047)
     }
   }else{
     b(color,x,0,.989,w,1.882,.081)
     for(const s of [-1,1])b(stone,x+s*(w+.098)/2,0,.951,.195,2,.232)
     const rows=dark?4:kind==='garage'?19:10
     for(let i=0;i<rows;i++)b(dark?'#52675a':'#d5cebf',x,-.049,.154+i*1.798/rows,w,dark?.034:.015,.022)
     if(w>2.42){
       b(dark?iron:ash,x,-.058,.974,.039,1.866,.035)
       for(const k of [-1,1]){
         b(iron,x+k*.093,-.074,.985,.035,.232,.063)
         for(const y of [.26,1.537])b(ash,x+k*w*.479,-.062,y,.037,.086,.051)
       }
     }
     else{
       b(iron,x+w*.35,-.091,1.012,.134,.05,.077)
       b(ash,x-w*.63,-.135,1.301,.144,.271,.045)
       b(iron,x-w*.63,-.162,1.34,.104,.083,.012)
     }
   }
 }
}

export function chaletGardens(view,roofs){
 const bricks=brickwork(view,[-333,1038,0],'#aa7253')
 for(const [x0,x1,type] of enclosures){
   const x=(x0+x1)/2
   wallRun(view,kit(view,[x,frontLine(x),.00795]),x1-x0,type,bricks)
 }
 for(const x of [-339.49,-338.25,-335.19,-333.85])
   lantern(view,[x,frontLine(x),0])
 const k=kit(view,[-333.2,1039.46,0])
 const {b,t,q,floor}=k
 floor('#d3c7b1',.88,-4.187,45.64,1.546,.036)
 floor('#f4e3cb',.88,-4.915,45.64,.148,.055)
 for(let i=0;i<39;i++)floor(ash,-21.89+i*1.168,-4.196,.021,1.441,.045)
 for(const [x,z,w,d] of [[-349.55,1047.96,5.3,10.7],[-341.3,1048,5.2,10.7],[-328.72,1048.04,5.27,10.7],[-317.96,1044.05,10.7,5.3],[-317.99,1052.11,10.56,5.25]]){
   const p=[x,z,0]
   const {b}=kit(view,p)
   b(chalk,0,0,6.53,w+.65,.169,d+.734)
   roofs.hip(p,w+.796,d+.924,6.621,.949)
 }
 // Timber joists over the light garage and a continuous roof over
 // the brick pillars on the next plot.
 for(const x of [-345.19,-342.39])b(brown,x+333.2,.441,1.38,.136,2.685,.14)
 for(let j=0;j<7;j++)b(sand,-12.206+.472*j,3.83,2.738,.094,.164,7.372)
 b(brown,-10.567,.441,2.589,3.522,.154,.173)
 for(const x of brickPiers)bricks.at(k)(x+333.2,0,1.362,.266,2.799,.27)
 // Five glazed dishes between the timber door and the window.
 for(const [u,y,r] of [[-.439,2.01,.135],[0,2.11,.146],[.439,2.01,.132],[-.217,1.542,.137],[.229,1.542,.138]]){
   t(sand,4.496+u,3.18,y,r,.076,r,0,Math.PI/2)
   t(chalk,4.496+u,3.129,y,r*.849,.029,r*.849,0,Math.PI/2)
   t(u>0?'#588292':'#8c9972',4.496+u,3.11,y,r*.435,.019,r*.435,0,Math.PI/2)
 }
 b(brown,3.062,0,2.73,8.805,.188,.181)
 b('#b7875f',3.062,1.607,2.966,8.755,.17,3.94,0,-.153)
 roofs.lean(q(3.062,1.607,Math.PI),8.833,4.059,2.806,.65)
 for(const [x,w] of [[-343.77,3.36],[-327.83,3.3],[-334.52,1.38],[-318.92,1.274]])
   floor('#d0b596',x+333.2,.838,w,8.516,.044)
 for(const [x,z,w,d,type] of plantings){
   const {seto,t,o,instance}=kit(view,[x,z,0])
   if(type==='bush'){
     seto('#385533',0,0,1.66,w,3.31,d)
     for(let j=0;j<Math.ceil(w);j++)
       seto(cedar,w*((j+.5)/Math.ceil(w)-.5),-.179,2.866,1.22,1.012,d)
     if(w<4)for(let j=0;j<9;j++)o('#bd454a',Math.cos(j)*.164,-.971,3.01+j*.031,.067,.078,.073)
   }else{
     const small=type==='lemon',h=small?1.92:2.871
     t(brown,0,0,h*.53,.146,h,.147)
     instance(view.stamp,0xffffff,0,0,.063,3.79,1,3.79)
     for(let i=0;i<7;i++){
       const a=i*2.39,r=small?.666:1.168
       seto(i%2?cedar:'#6e873e',Math.sin(a)*r,Math.cos(a)*r,h+.581+(i%3)*.417,2*r,1.69,2*r,a)
       if(small)o(gold,Math.sin(a)*r,-.937,h+.378+i*.156,.059,.068,.063)
     }
   }
 }
 bricks.finish()
}
