import {vineOver} from '../parcelasB3/parra.js'

// The steel frames along the two approaches to Oceania sit on the
// garden side. Take the support heights from the actual sloping yard.
export function gardenFrame(row,{at,grade,face,block,solid}){
 const white='#fbfaf3'
 const post=(u,v,y,w,c)=>{
   const bottom=grade(u,v)-.203
   block(c,u,(y+bottom)/2,v,w,y-bottom,w)
 }
 for(const [x,z,top,d,c]of row.umbrellas||[]){
   const y=grade(x,z)+top
   const rib=(j,f=1,k=0)=>at(x+d*f*Math.cos(j*Math.PI/4),y-.344*f+k,z+d*f*Math.sin(j*Math.PI/4))
   post(x,z,y+.052,.055,'#64473a')
   for(let j=0;j<8;j++){
     face(j%2?c:white,null,rib(j,0),rib(j),rib(j+1),rib(j+1,0))
     face(c,null,rib(j),rib(j,1,-.101),rib(j+1,1,-.101),rib(j+1))
     face('#756659',null,rib(j,0,-.045),rib(j,1,-.028),rib(j),rib(j,0))
   }
 }
 for(const [x,z,width,depth,top,c=white,step=.427,covered]of row.trellises||[]){
   const l=x-width/2,r=x+width/2,a=z-depth/2,b=z+depth/2,y=grade(x,z)+top
   for(const u of [l,r]){
     for(const v of [a,b])post(u,v,y,.117,c)
     block(c,u,y,z,.139,.191,depth+.106)
   }
   for(const v of [a,b])block(c,x,y,v,width,.191,.132)
   const n=Math.max(2,Math.round(width/step))
   if(covered)vineOver(at,face,l,r,a,b,y)
   for(let j=1;j<n;j++)block(c,l+width*j/n,y+.021,z,.036,.091,depth+.039,true)
 }
 for(const [u,z,h,c='#585955']of row.crooks||[]){
   const y=grade(u,z)+h
   post(u,z,y,.069,c)
   const p=(j,k)=>at(u+.028*k,y+.226*j,z+.713*j)
   for(const side of [-1,1]){
     const a=j=>p(j,side),b=j=>a(j).map((v,i)=>i===1?v-.074:v)
     face(c,null,b(0),b(1),a(1),a(0))
   }
   face(c,null,p(0,-1),p(1,-1),p(1,1),p(0,1))
   block('#fff4ca',u,y+.104,z+.566,.057,.086,.181)
 }
 // Fabric barrel on the white garage and the translucent lean-to on
 // the other side of the open lot. The lower gutters run along the slope.
 for(const [x,z,width,depth,top,rise,material,paint]of row.carports||[]){
   const l=x-width/2,r=x+width/2,y=grade(x,z)+top
   const rain=material==='glass',poles=rain?'#c3c4b8':white
   const profile=(s,d,k=0)=>at(l+width*s,y+rise*(rain?d:4*s*(1-s))+k,z+d*depth)
   const n=rain?Math.ceil(width/.931):14
   for(let j=0;j<n;j++){
     const a=j/n,b=(j+1)/n
     face(paint,null,profile(a,0),profile(b,0),profile(b,1),profile(a,1))
     face(rain?poles:paint,null,profile(a,0,-.116),profile(b,0,-.116),profile(b,0),profile(a,0))
     if(!rain){
       face(paint,null,profile(a,0),profile(b,0),at(l+width*b,y-.101,z),at(l+width*a,y-.101,z))
       continue
     }
     face('#eeeee6',null,profile(a,0,.03),profile(a+.006,0,.03),profile(a+.006,1,.03),profile(a,1,.03))
     face('#aaaba4',null,profile(a,0),profile(a,1),profile(a,1,.043),profile(a,0,.043))
     for(const t of [.22,.684])face('#efead8',null,profile(a,t,.021),profile(b,t,.021),profile(b,t+.011,.021),profile(a,t+.011,.021))
   }
   for(const s of [0,1]){
     const u=s?r:l
     for(const d of [0,1])post(u,z+d*depth,y+(rain?d*rise:0),.071,poles)
     face(poles,null,profile(s,0),profile(s,1),profile(s,1,-.116),profile(s,0,-.116))
     if(!rain){
       for(let j=0;j<13;j++){
         const a=j/13,b=(j+1)/13,k=.192+.037*Math.sin(13*j+.617)
         face(paint,null,profile(s,a),profile(s,b),profile(s,b,-k),profile(s,a,-k))
       }
     }
   }
 }
 for(const [x,z,w,d,h]of row.huts||[]){
   const center=grade(x,z),y=center+h
   solid('#b57151',null,x-w/2,x+w/2,center-.43,y,z-d/2,d)
   for(let j=0;j<=11;j++)block('#83492f',x,center+h*j/11,z-d/2-.012,w,.016,.018,true)
   block('#a04b35',x,center+h*.432,z-d/2-.027,w*.498,h*.891,.037)
   for(const s of [-1,1]){
     block('#544d42',x+s*w*.117,center+h*.576,z-d/2-.048,w*.185,h*.419,.017)
     block('#e8b285',x+s*w*.117,center+h*.576,z-d/2-.061,w*.018,h*.418,.018,true)
     const p=(t,i)=>at(x+s*t*(.155+w*.5),y+.468-.465*t,z+(d*.5+.15)*i)
     face('#ce835e','tejas',p(0,-1),p(1,-1),p(1,1),p(0,1))
     for(const k of [-1,1])face('#a95234',null,p(0,k),p(1,k),at(x,y,z+(d*.5+.15)*k),p(0,k))
   }
 }
}

// Horizontal band of open cement rings in the stone wall at no. 4.
export function squareRings(row,l,r,{grade,solid}){
 const [bottom,h,tint]=row.squares
 const [high,d,base,finish]=row.wall,lo=grade(l),rise=grade(r)-lo
 solid(base,finish,l,r,lo-.54,lo+bottom,0,d,rise)
 const y=lo+bottom+h
 solid(base,null,l,r,y,lo+high,0,d,rise)
 const n=Math.round((r-l)/.354)
 const stroke=(x,w,a,b)=>{
   const from=l+(r-l)*x,to=from+w
   const z=lo+bottom+rise*x
   solid(tint,null,from,to,z+a,z+b,.019,.136,rise*w/(r-l))
 }
 for(let i=0;i<n;i++){
   const k=i%2?.227:.281,o=(i+.5)/n-k/2/(r-l),a=i%2?0:h-k
   const bottom=lo+rise*(i+.5)/n+row.squares[0]
   for(const v of [0,k-.041]){
     stroke(o+v/(r-l),.041,a,a+k)
     stroke(o,k,a+v,a+v+.041)
   }
   if(i+1<n){
     const x=l+(r-l)*(i+1)/n
     solid(tint,null,x-.067,x+.067,bottom+h*.39,bottom+h*.566,.025,.113)
   }
 }
}
