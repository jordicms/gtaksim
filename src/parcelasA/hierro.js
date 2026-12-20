// Ironwork between masonry piers. Units are metres and the same aperture
// is used by the solid gate. The sign of D is positive into the garden.
export function ironwork(gate,{at,grade,face,block}){
 const {u,w,h,recess:d=0,iron,c,strut=c,bow=0}=gate
 const y=grade(u,d),l=u-w/2
 const p=(a,b,t=0)=>at(l+a,y+b,d-t)
 const bar=(a,b,x,z,r=.013,t=.034,paint=strut)=>{
   const m=r*.5/Math.hypot(x-a,z-b)
   const dx=(b-z)*m,dy=(x-a)*m
   face(paint,null,p(a-dx,b-dy,t),p(a+dx,b+dy,t),p(x+dx,z+dy,t),p(x-dx,z-dy,t))
 }
 const flat=(x,r,y,z,tint,t=.026)=>face(tint,null,p(x,y,t),p(r,y,t),p(r,z,t),p(x,z,t))
 const crown=i=>h+bow*4*i*(1-i)
 if(iron==='tableros'){
   const [n,hue,rise=.33]=gate.boards
   for(let j=0;j<n;j++){
     const v=h-(j+1)*rise
     flat(0,w,v+.018,v+rise,j%2?hue:c)
     bar(0,v,w,v,.018,.037)
   }
   for(const a of [.026,w/2,w-.026])bar(a,0,a,h,.029,.045)
   return
 }
 if(iron==='bastidor'){
   const split=w*.323
   for(const z of [.054,.475,.963,1.465,h-.025])bar(0,z,w,z,.048,.035)
   bar(split,0,split,h,.08,.047)
   flat(0,w,.055,.466,c,.019)
   return
 }
 if(iron==='dosTramos'){
   const n=Math.floor(w/.183)
   bar(0,h*.708,w,h*.708,.055,.041)
   for(let j=1;j<n;j++)bar(w*j/n,.076,w*j/n,h*.708,.039,.037)
   for(let j=1;j<3*n;j++)bar(w*j/(3*n),h*.708,w*j/(3*n),h-.042,.01,.036)
   return
 }
 if(iron==='diamantes'){
   const n=Math.max(1,Math.round(w/.153))
   for(let j=1;j<n;j++)bar(w*j/n,.076,w*j/n,h-.045,.019,.016)
   for(const z of [.076,h-.053])bar(0,z,w,z,.039,.037)
   for(let j=0;j<2;j++){
     const x=w*(.25+j*.5)
     for(const side of [-1,1])for(const z of [.129,h-.109])
       bar(x+side*(w*.25-.082),h*.5,x,z,.038,.046)
   }
   return
 }
 if(iron==='filigrana'){
   for(let j=1;j<8;j++){
     const x=w*j/8
     for(const [a,b]of [[.037,.781],[.913,h-.027]]){
       bar(x,a,x,b,.018)
       flat(x-.022,x+.022,(a+b)*.5-.029,(a+b)*.5+.029,c,.043)
     }
   }
   for(const y of [.781,.906])bar(.012,y,w-.012,y,.017)
   for(const side of [-1,1])for(const s of [-1,1]){
     const v=k=>[w*(.5+side*.263)+s*(.214*k+.026*Math.sin(k*6.28)),.786+.079*Math.sin(k*4.912)**2]
     for(let k=0;k<11;k++)bar(...v(k/11),...v((k+1)/11),.014)
   }
   return
 }
 if(iron==='tablas'){
   const [step,thick,cross=.114,hinge=false]=gate.laths
   const n=Math.max(2,Math.round(w/step))
   for(let i=0;i<n;i++){
     const x=l+w*(i+.5)/n
     const start=gate.apron?.[0]??.045
     block(c,x,y+(h+start)/2,d,thick,h-start,.049)
   }
   for(const a of [.125,h-cross])block(c,u,y+a,d+.04,w,.048,.045)
   if(hinge)block(c,u,y+h*.492,d+.029,w,.052,.044)
   return
 }
 if(iron==='varillas'||iron==='parejas'){
   const n=Math.max(4,Math.round(w/(iron==='parejas'?.228:.144)))
   for(let j=0;j<=n;j++){
     const x=w*j/n
     bar(x,.059,x,h,.024)
     if(j===n||iron!=='parejas')continue
     const m=x+w/n/2
     for(const side of [-1,1]){
       let a=[m,h-.113]
       for(let k=1;k<=15;k++){
         const t=k*.357,r=.066*(1-k/23)
         const b=[m+side*(.053-r*Math.cos(t)),h-.174+.079*Math.cos(t)+.027*Math.sin(t)]
         bar(...a,...b,.016,.039)
         a=b
       }
     }
   }
   for(const a of [.097,h-.042])bar(0,a,w,a,.037,.039)
   if(bow){
     for(let j=0;j<20;j++)bar(w*j/20,crown(j/20),w*(j+1)/20,crown((j+1)/20),.034,.041)
     for(const s of [-1,1]){
       const rod=t=>[w/2+s*bow*.48*(1-.914*Math.cos(t)),h+bow*(.491-.42*Math.sin(t))]
       for(let j=1;j<=16;j++)bar(...rod((j-1)*Math.PI/8),...rod(j*Math.PI/8),.025,.043)
     }
   }
   return
 }
 if(iron==='ventilada'){
   flat(w*.115,w*.885,h-.624,h-.167,'#65635f')
   for(let j=0;j<8;j++){
     const a=h-.22-.056*j
     flat(w*.117,w*.883,a,a+.043,c,.043)
   }
   for(const u of [.11,.89])bar(w*u,h-.642,w*u,h-.149,.034,.051)
   return
 }
 if(iron==='listones'){
   flat(0,w,.018,.968,c)
   for(let j=1;j<=7;j++){
     const x=w*j/8
     bar(x,.897,x,h,.046,.039)
     bar(x,.036,x,.921,.009,.041,'#cbc6bb')
   }
   bar(0,.944,w,.944,.059)
   return
 }
 if(iron==='punzones'){
   // The small leaf on Torre and the sliding garage share the same
   // fluted cladding, raised studs and narrow lance heads.
   const n=Math.max(4,Math.round(w/.213))
   for(let j=1;j<n;j++){
     const x=w*j/n
     bar(x,.419,x,h-.019,.031,.047)
     bar(x+.012,.42,x+.012,h-.053,.011,.053,'#979da1')
     for(const z of [.721,1.291])block(strut,u+x-w/2,y+z,d-.066,.041,.046,.032,true)
     bar(x,h,x,h+.078,.017)
     face(c,null,p(x-.031,h+.091,.027),p(x,h+.154,.027),p(x+.031,h+.091,.027),p(x,h+.057,.027))
   }
   bar(0,.419,w,.419,.038)
   if(w<2)bar(w*.689,0,w*.689,h,.063,.078)
   return
 }
 if(iron==='lancetas'){
   // Portillo del 14. Two tapering flowers and a double arch of
   // wrought iron in front of the fine mesh. No solid panel above.
   const arch=t=>h+.513*Math.sin(t*Math.PI)**.64
   const loop=(u,y,r,v)=>{
     const pt=t=>[u+r*Math.cos(t*Math.PI/6),y+v*Math.sin(t*Math.PI/6)]
     for(let i=0;i<12;i++)bar(...pt(i),...pt(i+1),.012,.045)
   }
   for(let i=0;i<22;i++){
     const a=i/22,b=(i+1)/22
     for(const z of [0,.061])bar(w*a,arch(a)+z,w*b,arch(b)+z,.019,.053)
   }
   for(let j=1;j<=7;j++){
     const x=w*j/8,y=arch(j/8)
     bar(x,y,x,y+.188,.017)
     face(c,null,p(x-.029,y+.167,.039),p(x,y+.239,.039),p(x+.029,y+.167,.039),p(x,y+.132,.039))
   }
   for(const s of [-1,1]){
     const x=w*(.5+s*.214),y=.457
     for(const side of [-1,1]){
       bar(x,y,x+side*.155,y+.381,.018,.056)
       bar(x,y+.773,x+side*.155,y+.381,.018,.056)
       bar(x+side*.16,.357,x+side*.16,h,.031,.053)
       for(const v of [.337,.446])loop(x+side*.045,y+v,.039,.037)
     }
     bar(x,y,x,y+.766,.019)
     bar(w*.5,h+.232,w*(.5+s*.336),h+.064,.021)
     loop(w*(.5+s*.082),h+.091,.062,.051)
     loop(w*(.5+s*.359),h+.125,.038,.045)
   }
   bar(w/2,h,w/2,h+.339,.019)
   return
 }
 if(iron==='espejo'){
   // Pressed leaves, repeated in grey, green, black and the two-leaf
   // corner entrance. One wicket has a fan instead of spearheads.
   const n=gate.sections===2?2:1,span=w/n,top=h*.713
   for(let j=0;j<n;j++){
     const x=(j+.5)*span
     for(let i=1;i<8;i++){
       const a=x+span*(i/8-.5)
       if(i!==4)bar(a,.07,a,top,.033)
       if(!bow||n===2){
         bar(a,h,a,h+.144,.014)
         face(c,null,p(a-.026,h+.088,.018),p(a,h+.191,.018),p(a+.026,h+.088,.018),p(a,h+.047,.018))
       }
     }
     for(const z of [top,h*.881])bar(x-span/2,z,x+span/2,z,.046)
     for(const s of [-1,1]){
       let edge=[x,top*.303]
       for(let i=1;i<=16;i++){
         const a=i/16,v=[x+s*span*.087*Math.sin(2*Math.PI*a),top*(.303+.445*a)]
         bar(...edge,...v,.016);edge=v
       }
       bar(x,top,x+.161*s,top+.077,.021)
       bar(x+.161*s,top+.077,x+.243*s,top,.021)
     }
   }
   if(!bow)return
   if(n===2){
     const y=t=>crown(t)+.449
     for(let j=0;j<20;j++){
       const a=j/20,b=(j+1)/20
       for(const off of [0,.126])bar(w*a,y(a)+off,w*b,y(b)+off,.039)
       if(j%2===0)bar(w*a,y(a),w*a,y(a)+.126,.016)
     }
     for(const t of [0,.09,.91,1])bar(w*t,.05,w*t,y(t)+.11,.039)
   }else{
     const pt=t=>[w*.5*(1+Math.cos(Math.PI*t)),h+bow*Math.sin(Math.PI*t)]
     for(let j=0;j<20;j++){
       bar(...pt(j/20),...pt((j+1)/20),.034)
       if(j%4===2){
         const [x,y]=pt(j/20)
         bar(w/2,h,x,y,.022)
         for(let k=0;k<8;k++){
           const p=i=>[x*.802+w*.099+.047*Math.sin(i*.785),h+(y-h)*.806+.044*Math.cos(i*.785)]
           bar(...p(k),...p(k+1),.012,.041)
         }
       }
     }
   }
   return
 }
 if(iron==='tablones'){
   const n=Math.max(7,Math.round(w/.156))
   for(let j=0;j<n;j++){
     const a=w*j/n,r=w*(j+1)/n,top=crown((j+.5)/n)
     flat(a,r-.008,h-.106,top,c)
     flat(a,a+.011,.024,top,'#382b27',.039)
     if(j%2)continue
     const x=(a+r)*.5
     bar(x,top-.021,x,top+.141,.021,.044)
     face(strut,null,p(x-.04,top+.091,.039),p(x,top+.215,.039),
       p(x+.04,top+.091,.039),p(x,top+.049,.039))
   }
   if(w>2)flat(w/2-.022,w/2+.022,.067,h+bow,strut,.046)
   return
 }
 if(iron==='flor'){
   const n=Math.max(3,Math.round(w/.371)),m=n*2
   for(let i=0;i<=m;i++){
     const x=i*w/m
     bar(x,.024,x,h,.024)
   }
   for(let i=0;i<n;i++){
     const x=w*(i+.5)/n
     for(const [z,r] of [[.147,.074],[h/2,.132],[h-.147,.074]]){
       const point=j=>{
         const a=j*Math.PI/10,rad=r*(.771+.229*Math.cos(a*4))
         return [x+rad*Math.sin(a),z+1.58*rad*Math.cos(a)]
       }
       for(let j=0;j<20;j++)bar(...point(j),...point(j+1),.012,.045)
     }
   }
   return
 }
 if(iron==='anillas'||iron==='granada'||iron==='rombo'){
   const grate=iron==='anillas',curled=iron==='granada'
   const n=grate?w>2?8:3:Math.round(w/(curled?.169:.211))
   const circle=(x,y,r,dz,t=.014)=>{
     const v=i=>[x+Math.sin(i*Math.PI/6)*r,y+Math.cos(i*Math.PI/6)*dz]
     for(let j=0;j<12;j++)bar(...v(j),...v(j+1),t,.055)
   }
   for(let j=0;j<=n;j++){
     const x=w*j/n,y=crown(j/n)
     bar(x,.011,x,grate||curled?y:h,grate?.019:.021,.034)
     if(curled){
       const spike=(dx,t)=>p(x+dx,y+t,.042)
       face(c,null,spike(-.041,.011),spike(0,.134),spike(.041,.011),spike(0,-.071))
     }
     if(j===n)continue
     const r=w*(j+1)/n,m=(x+r)/2,b=crown((j+1)/n)
     bar(x,y,r,b,grate?.028:.019,.038)
     if(grate){
       for(let k=0;k<6;k++){
         const z=.104+k*(h-.109)/6
         const width=Math.min(.094,(r-x)*.442)
         circle(m,z,width,.083,.018)
         flat(m-.017,m+.017,z+.062,z+.177,c)
       }
     }else if(curled){
       for(const y of [.365,h-.081])circle(m,y,(r-x)*.39,.054,.012)
     }else{
       for(const z of [.34,.93]){
         bar(x,z,m,z+.27,.018,.036)
         bar(r,z,m,z+.27,.018,.036)
         bar(m,z+.27,x,z+.591,.018,.036)
         bar(m,z+.27,r,z+.591,.018,.036)
       }
     }
   }
   if(!grate&&!curled&&bow>0){
     bar(w*.5,h,w*.5,h+bow,.024,.044)
     circle(w*.5,h+bow/2,.143,bow*.461,.016)
     for(const side of [-1,1]){
       bar(w/2,h,w/2+side*.126,h+bow*.5)
       bar(w/2,h+bow,w/2+side*.126,h+bow*.5)
     }
   }
   return
 }
 if(iron==='rosetas'){
   const n=w>2?3:1,m=n*6
   for(let j=0;j<=m;j++){
     const x=w*j/m
     bar(x,.026,x,h-.035,.027,.039)
   }
   for(const z of [.099,.512,.929])bar(0,h*z,w,h*z,.063,.036)
   for(let i=0;i<n;i++)for(const z of [.294,.727]){
     const x=(i+.5)*w/n
     const petal=j=>{
       const a=j*Math.PI/12,r=.128+.056*Math.cos(4*a)
       return [x+r*Math.cos(a),z*h+1.261*r*Math.sin(a)]
     }
     for(let j=0;j<24;j++)bar(...petal(j),...petal(j+1),.027,.058)
     flat(x-.042,x+.042,z*h-.053,z*h+.053,'#5d574e',.064)
   }
   return
 }
 if(iron==='escalones'){
   const n=Math.max(5,Math.round(w/.137))
   for(let j=0;j<n;j++){
     const a=j*w/n,b=a+w/n-.009
     const top=crown((j+.5)/n)
     flat(a,b,h-.072,top,c)
     flat(a,a+.016,.052,top,strut)
   }
   for(let k=1;k<7;k++)flat(.021,w-.021,.064*k,.064*k+.005,strut)
   return
 }
 if(iron==='volutas'){
   for(let j=0;j<=4;j++){
     const x=w*j/4
     if(j>0&&j<4)bar(x,h,x,h+.19*Math.sin(Math.PI*j/4),.02,.051)
     if(j===4)break
     bar(x,h+.173*Math.sin(Math.PI*j/4),x+w/4,h+.173*Math.sin(Math.PI*(j+1)/4),.019,.051)
   }
   for(let j=1;j<=3;j++)for(const s of [-1,1])for(let i=0;i<10;i++){
     const at=i=>[w*j/4+s*(.069-.068*Math.cos(i*.674)),h+.073+.058*Math.sin(i*.674)]
     bar(...at(i),...at(i+1),.019,.047)
   }
   bar(w/2,h,w/2,h+.217,.023,.046)
   return
 }
 if(iron==='abanico'){
   for(let j=0;j<20;j++){
     const l=j*w/20,r=(j+1)*w/20,a=crown(j/20),b=crown((j+1)/20)
     face(c,null,p(l,h-.004),p(r,h-.004),p(r,b),p(l,a))
     bar(l,a,r,b,.033,.007)
   }
   for(let j=1;j<=7;j++)bar(w/2,h,w*j/8,crown(j/8),.025,.014)
   block(strut,u,y+h+bow+.053,d,.022,.111,.022,true)
   block(strut,u,y+h+bow+.091,d,.057,.057,.057,true,Math.PI/4)
 }
 const green=iron==='lazos'
 const n=Math.max(3,Math.round(w/(green?.179:.192)))
 const lo=green?.203:.174,hi=h-(green?.082:.057),mid=h*(green?.627:.552)
 const light=green?'#c5dba0':strut
 for(let j=0;j<=n;j++){
   const x=j*w/n
   bar(x,lo,x,hi,.022,.021)
   if(j===n)continue
   const v=(j+1)*w/n,m=(x+v)/2
   if(green){
     for(const [a,b] of [[x,v],[v,x]])bar(a,lo,b,mid+.06,.019,.03,light)
     for(const y of [lo,hi-.07]){
       bar(x,y,m,y-.064,.015,.03,light)
       bar(v,y,m,y-.064,.015,.03,light)
     }
   }else if(j%2){
     const y=iron==='abanico'?mid-.064:h*.587
     for(const s of [-1,1])for(let i=0;i<8;i++){
       const f=i=>[m+s*(1-Math.cos(i*.726))*.032,y+.061*Math.sin(i*.726)]
       bar(...f(i),...f(i+1),.012,.03)
     }
     if(iron==='lira')for(const s of [-1,1])bar(m,y,m+s*.057,y-.221,.016,.03)
   }
 }
 bar(0,lo,w,lo,.042,.034)
 if(iron==='abanico')bar(0,mid,w,mid,.037,.034)
}

// The green tiles at the head of the entrance are half-round. A flat
// box would hide the row of light-coloured ends visible along the street.
export function tiledHead([l,r,h,depth,tint,edge='#e9d8b8'],{at,grade,face,block}){
 const y=grade((l+r)*.5)+h
 block(edge,(l+r)*.5,y-.029,depth*.5,r-l,.115,depth)
 const k=Math.round((r-l)/.212),pitch=(r-l)/k
 const vertex=(x,t,d,dy=0)=>at(x+t*pitch,y+dy+.081*Math.sin(Math.PI*t)+.385*d,d)
 for(let j=0;j<k;j++){
   const x=l+j*pitch
   for(let i=0;i<4;i++){
     const a=i/4,b=(i+1)/4
     face(tint,null,vertex(x,a,0),vertex(x,b,0),vertex(x,b,depth),vertex(x,a,depth))
     face(edge,null,vertex(x,b,0,-.021),vertex(x,a,0,-.021),vertex(x,a,0),vertex(x,b,0))
   }
 }
 face(edge,null,at(l,y,depth),at(r,y,depth),at(r,y+.385*depth,depth),at(l,y+.385*depth,depth))
 for(const x of [l,r])face(edge,null,at(x,y,0),at(x,y,depth),at(x,y+.385*depth,depth),at(x,y,0))
}
