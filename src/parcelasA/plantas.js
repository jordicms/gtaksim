import {random} from '../geo.js'

// Small groups that determine a particular silhouette. Draw into the
// existing garden surfaces, never add a material or one draw per plant.
const tau=2*Math.PI
function twig(face,a,b,r,t,c='#655142',n=5){
 const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2]
 const l=Math.hypot(x,z)||1,m=Math.hypot(x,y,z)
 if(m<.01)return
 const u=x||z?[z/l,0,-x/l]:[1,0,0]
 const v=[y*u[2],z*u[0]-x*u[2],-y*u[0]].map(x=>x/m)
 const p=(a,r,j)=>a.map((x,k)=>x+r*(Math.cos(j*tau/n)*u[k]+Math.sin(j*tau/n)*v[k]))
 for(let j=0;j<n;j++)face(c,null,p(a,r,j),p(b,t,j),p(b,t,j+1),p(a,r,j+1))
 if(t>.026)for(let j=0;j<n;j++)face('#978063',null,p(b,t,j),p(b,t,j+1),b,b)
}

// Una nube de hojas: láminas tendidas sobre un óvalo, que asoman un poco por el
// borde. Miran hacia fuera, así que el sol las modela como un volumen.
export function nubeDeHojas(face,punto,[x,y,z],[rx,ry,rz],tonos,semilla=0,n=14){
 for(let i=0;i<n;i++){
   const v=.94-1.66*(i+.5)/n,a=semilla+i*2.39996,s=Math.sqrt(1-v*v),c=Math.cos(a),q=Math.sin(a)
   const ancho=.62+.1*Math.sin(5*i+semilla),alto=.6+.09*Math.cos(3*i+semilla)
   // Tangente que sube por la ladera del óvalo, algo abierta hacia fuera.
   const sube=[-v*c*.8+c*s*.42,s*.95+.1,-v*q*.8+q*s*.42],gira=.5*Math.sin(7*i+semilla)
   const p=(u,t)=>{
     const w=u*ancho+gira*t*.4
     return punto(x+rx*(c*s*.86-q*w+sube[0]*t*alto),y+ry*(v*.86+sube[1]*t*alto),z+rz*(q*s*.86+c*w+sube[2]*t*alto))
   }
   face(tonos[i%tonos.length],'brotes',p(-1,-.9),p(1,-.9),p(1,1),p(-1,1))
 }
}

function leafFan(face,pt,h,rng,wide){
 const count=wide?10:48
 for(let j=0;j<count;j++){
   const k=j/count,a=j*2.39+rng()*.52
   const c=Math.cos(a),s=Math.sin(a)
   const size=h*(.79+.31*rng())
   const rad=(wide?.049+.49*k:.026+.193*Math.sin(k*2.63))*size
   const peak=(wide?.675-.41*k:.231*Math.cos(k*2.337))*size
   const colour=wide?['#78984b','#92a555','#607d39','#557832'][j%4]:
     ['#74863b','#526930','#64753a','#a7aa53'][j%4]
   const p=(v,w,dy=0)=>[pt[0]+c*rad*v-s*w,pt[1]+peak*v+dy,pt[2]+s*rad*v+c*w]
   if(!wide){
     const u=size*.012,tip=p(1,0,-.074*k*size)
     face(k>.83?'#9c7d52':colour,null,pt,p(.29,u),tip,p(.36,-u))
     continue
   }
   const start=p(.38,0)
   twig(face,pt,start,.023,.014,'#738248',3)
   const blade=(i,d)=>{
     const v=i/7,breadth=(.031+.15*Math.sin(v*Math.PI))*.449*size
     return p(.38+v*.726,d*breadth,(.116*Math.sin(v*Math.PI)-.084*v*v-.07*Math.abs(d)*breadth)*size)
   }
   for(let i=0;i<7;i++)for(const d of [1,-1]){
     const dy=i===3&&j%2&&d>0?.46:1
     face(d>0?colour:'#67823a',null,blade(i,0),blade(i,d*dy),blade(i+1,d),blade(i+1,0))
   }
 }
}

function tree([u,d,h,kind,r=1.84],{at,grade,face}){
 const rng=random(Math.abs(Math.round(u*16873+h*51)))
 const y=grade(u,d),point=(x,a,z)=>at(u+x,y+a,d+z)
 const foot=point(0,-.32,0)
 // Cloud-pruned trunk at the yellow villa, with splayed, flattened
 // branches. The topiary between the two doors is clipped to an egg.
 if(kind==='bandejas'||kind==='huevo'||kind==='bola'){
   const round=kind==='bola',egg=kind==='huevo'||round
   const joint=point(-.123,round?h-r*.86:h*.487,.032)
   twig(face,foot,joint,egg?.111:.331,egg?.079:.234,'#796650',7)
   const crown=(x,y,z,rx,ry,rz,tint)=>{
     const p=(j,k)=>{
       const a=j*tau/10,s=Math.sin(k*Math.PI/6)*(1+.052*Math.sin(5.3*k+6*j))
       return point(x+rx*s*Math.cos(a),y+ry*Math.cos(k*Math.PI/6),z+rz*s*Math.sin(a))
     }
     for(let j=0;j<10;j++)for(let k=0;k<6;k++)face(tint,'cipres',p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1))
   }
   if(round)crown(0,h-r*.773,0,r,.789*r,.978*r,'#def08b')
   else if(egg)crown(0,.587*h,0,r,.413*h,.949*r,'#f9f8b1')
   else for(let j=0;j<9;j++){
     const a=j*2.39,b=j===8?0:(.395+.617*rng())*r,x=b*Math.cos(a),z=b*Math.sin(a)
     const y=h*(.632+.039*j)
     const node=point(x*.616,y-.417,z*.741)
     twig(face,joint,node,.104,.073,'#7f7060')
     twig(face,node,point(x,y,z),.066,.046,'#716255')
     crown(x,y,z,.87+.4*rng(),.214+.162*rng(),.635+rng()*.49,j%3?'#98bfbc':'#a0bba9')
   }
   return
 }
 if(kind==='suelta'||kind==='ciruelo'){
   const fork=point(-.164,.415*h,.082)
   twig(face,foot,fork,.161,.111,'#73675b')
   for(let j=0;j<6;j++){
     const a=j*2.39,rho=r*(.532+rng()*.329),x=rho*Math.sin(a),z=rho*Math.cos(a)
     const mid=point(x*.582,h*(.587+j*.027),z*.645)
     twig(face,fork,mid,.102,.061,'#786a5d')
     for(let k=0;k<3;k++){
       const w=.686+.251*k,v=.618+.299*rng(),m=point(x*w,h*v,z*w)
       twig(face,mid,m,.045,.02,'#6f665a')
       const width=(.221+rng()*.141)*r
       nubeDeHojas(face,point,[x*w,h*v,z*w],[width*1.1,width*.74,width*1.1],kind==='ciruelo'?['#d278ae','#ff90d4','#b9608f']:['#c4cf97','#e9e2a8','#a9b884'],3.45*k+j,12)
       for(let i=0;i<6;i++){
         const c=kind==='ciruelo'?(i%3?'#d278ae':'#ff90d4'):i%3?'#d1dca2':'#fff6b8'
         if(i%2)continue
         const spray=(n,d)=>point(x*w+Math.cos(i)*width*d-Math.sin(i)*n*.535,h*v+.172+d*.683+.077*n,z*w+Math.sin(i)*width*d+Math.cos(i)*n*.535)
         face(c,'brotes',spray(-1,.334),spray(1,.334),spray(1,1.128),spray(-1,1.128))
       }
     }
   }
   return
 }
 if(kind==='olivo'){
   // An open, silvery canopy above a short, forked trunk. The leaves
   // turn up at the end of the branches, clear of the arch of the gate.
   const fork=point(-.211,.361*h,.094)
   twig(face,foot,fork,.341,.28,'#7a7063',8)
   twig(face,point(.208,-.259,0),fork,.202,.171,'#857767',6)
   for(let j=0;j<7;j++){
     const a=j*2.39,rho=r*(.712+rng()*.345),x=rho*Math.sin(a),z=rho*Math.cos(a)
     const mid=point(x*.408,h*.482,z*.498)
     twig(face,fork,mid,.161,.122,'#6f665a')
     for(let k=0;k<3;k++){
       const w=.567+.329*k,v=.71+.159*rng(),m=point(x*w,h*v,z*w)
       twig(face,mid,m,.072,.036,'#65564b')
       nubeDeHojas(face,point,[x*w,h*v+.06,z*w],[1.02,.5,.88],['#a9c4bb','#c3cabc','#8fb0a4'],3.45*k+j,13)
       for(let i=0;i<7;i++){
         const c=i%3?'#98c6ba':'#c3cabc'
         const spray=(n,d)=>point(x*w+Math.cos(i)*(.831+.251*d)-Math.sin(i)*n*.384,
           h*v+.163+d*.486+.072*n,z*w+Math.sin(i)*(.743+.079*d)+Math.cos(i)*n*.364)
         face(c,'brotes',spray(-1,0),spray(1,0),spray(1,1),spray(-1,1))
       }
     }
   }
   return
 }
 if(kind==='candelabro'){
   const green=['#475e2e','#5c7034','#394722','#6a7d3b']
   twig(face,foot,point(.14,.46*h,0),.243,.191,'#62623e')
   for(let i=0;i<34;i++){
     const a=2.4*i,x=r*Math.sin(a),z=r*Math.cos(a)
     const extent=.118+1.018*rng(),v=.313+.308*rng()
     const b=point(x*.697*extent,v*h,z*.659*extent),colour=green[i%4]
     const c=point(x*extent,(.754+.217*rng())*h,z*extent)
     twig(face,point(.079,.167*h,0),b,.083,.128,colour,6)
     twig(face,b,c,.129,.114,colour,6)
     twig(face,c,[c[0],c[1]+.135,c[2]],.115,.033,colour,6)
   }
   return
 }
 if(kind==='pala'){
   leafFan(face,point(0,.61*h,0),h,rng,true)
   twig(face,foot,point(0,h*.633,0),.179,.093,'#968454')
   return
 }
 if(kind==='yuca'){
   const fork=point(-.123,h*.384,.085)
   twig(face,foot,fork,.144,.123)
   for(let j=0;j<3;j++){
     const a=j*2.25+u,n=point(.59*Math.cos(a),h*(.636+.084*j),.511*Math.sin(a))
     twig(face,fork,n,.115,.086,'#806146')
     leafFan(face,n,h*.914,rng,false)
   }
   return
 }
 const poll=kind==='poda',cube=kind==='copa'
 const centre=point(.03,h*(cube?.402:poll?.503:.327),0)
 twig(face,foot,centre,poll||cube?.194:.088,poll?.145:.084)
 const n=poll?4:5
 for(let j=0;j<n;j++){
   const a=j*tau/n+.372*rng(),s=Math.sin(a),c=Math.cos(a)
   const node=point(s*r*.46,h*(cube?.68:poll?.716:.65),c*r*.46)
   twig(face,centre,node,poll?.112:.063,poll?.094:.035)
   if(cube)continue
   for(let i=-1;i<=1;i++){
     const b=a+i*.691,v=r*(.827+.189*rng())
     const q=point(Math.sin(b)*v,h*(.791+.156*rng()),Math.cos(b)*v)
     twig(face,node,q,poll?.081:.028,poll?.064:.011)
     if(poll){
       const cut=q.map((x,j)=>j===1?x+.138:x)
       twig(face,q,cut,.073,.092,'#705440')
       for(let k=-1;k<=1;k++){
         const t=point(Math.sin(b+.15*k)*v*1.056,cut[1]-y+.069+rng()*.159,Math.cos(b+.15*k)*v*1.047)
         twig(face,cut,t,.046,.035,'#887161',4)
       }
     }else for(let k=0;k<3;k++){
       const t=point(Math.sin(b+.163*k)*v,h*(.98+.07*rng()),Math.cos(b-.084*k)*v)
       twig(face,q,t,.012,.004,'#7c6957',4)
     }
   }
 }
 if(!cube)return
 const count=16
 const edge=(j,i)=>{
   const a=j*tau/count,t=[.868,1,.987,.842][i]
   return point(r*t*Math.sin(a),h*[.491,.534,.946,.993][i],r*t*.814*Math.cos(a))
 }
 for(let j=0;j<count;j++){
   for(let i=0;i<3;i++)face('#fffbdd','cipres',edge(j,i),edge(j+1,i),edge(j+1,i+1),edge(j,i+1))
   for(const i of [0,3]){
     const middle=point(0,h*(i===0?.479:1),0)
     face('#f4ebde','cipres',edge(j,i),edge(j+1,i),middle,middle)
   }
 }
}

export function planting(row,painter){
 for(const spec of row.specimens||[])tree(spec,painter)
 // The vine is trained horizontally, tied to the outside of a white
 // cane screen. Let it cross the uprights without covering the doorway.
 const {at,grade,face}=painter
 for(const [a,end,h] of row.climbers||[]){
   const n=Math.ceil((end-a)/.33)
   const pt=(u,y,d=-.027)=>at(u,grade(u)+y,d)
   for(let i=0;i<n;i++){
     const step=(end-a)/n
     const x=a+i*step
     const v=t=>h+.211*Math.sin(t*.739)+.091*Math.cos(t*2.564)
     const p=pt(x,v(i)),q=pt(x+step,v(i+1))
     twig(face,p,q,.022,.021,'#6d4c37',4)
     for(let k=0;k<2;k++){
       const yy=v(i)+Math.cos(i*3.1+k*.832)*.188
       const m=x+.107+k*.137
       const r=(j,t)=>pt(m+j*.211,yy+t*.254,-.062+j*.053+t*.045)
       if(!k)twig(face,p,r(0,0),.018,.012,'#8a6e53',4)
       face(k?'#468039':'#87a246','flores',r(-1,-1),r(1,-1),r(1,1),r(-1,1))
     }
   }
 }
}
