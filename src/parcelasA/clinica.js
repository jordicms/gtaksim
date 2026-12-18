// The gate, two rails and stone plinth are solids in plazaPlan. Its
// coordinates face the road. Diminishing d walks towards the two doors.
export const clinicSite=[-389.05,-86.45,6.2270645]
const cos=Math.cos(clinicSite[2]),sin=Math.sin(clinicSite[2])
const left=-3.407,middle=-1.955,right=.809,end=11.076,limit=1.317
const landing=3.276,tread=.349,start=10.195,foot=landing+3*tread,rise=.357
const base=.065
const ramp=d=>base+rise*Math.max(0,Math.min(1,(start-d)/(start-landing)))
const flight=d=>base+rise/3*Math.max(0,Math.min(3,Math.ceil((foot-d)/tread)))
export function clinicLevel(x,z){
 const X=x-clinicSite[0],Z=z-clinicSite[1]
 if(Z<-.231||Z>end+.14||X<left-.69||X>limit+.03)return
 const u=X*cos-Z*sin,d=Z*cos+X*sin
 if(d<0||d>end||u<left||u>limit)return
 return u<middle?ramp(d):flight(d)
}

export function approachClinic({paving},{point,b,y0,sign,floor}){
 const step='#c6aa90',face='#957f6c',rail='#969998',gray='#c5c6bf',white='#fffcf3'
 const quad=(c,p,q,r,s)=>paving.quad(p,q,r,s,c)
 const piece=(l,r,s,t,h,k,c)=>quad(c,point(l,s,h),point(l,t,k),point(r,t,k),point(r,s,h))
 const edge=(x,a,d,lo,hi,c)=>quad(c,point(x,a,0),point(x,d,0),point(x,d,hi),point(x,a,lo))
 for(const [l,r,n]of [[left,middle,2],[middle,right,3],[right,limit,1]]){
   const stops=r<=middle?[.002,landing,foot,6.33,8.2,start,end]:[.002,landing,landing+tread,landing+2*tread,foot,6.33,8.2,start,end]
   for(let j=1;j<stops.length;j++){
     const a=stops[j-1],d=stops[j]
     const h=r<=middle?ramp(a):flight((a+d)/2),k=r<=middle?ramp(d):h
     for(let i=0;i<n;i++)piece(l+(r-l)*i/n,l+(r-l)*(i+1)/n,a,d,h,k,(j+i)%3?'#c7ab90':'#c3a78a')
     if(r<=middle||l===right)edge(r,a,d,h,k,face)
     if(l===left)edge(left,a,d,h,k,face)
   }
 }
 piece(left,limit,end,end,base,-.094,face)
 for(let i=0;i<3;i++){
   const d=foot-i*tread,y=base+(i+1)*rise/3
   piece(middle,limit,d,d,y,y-rise/3-.013,face)
   piece(middle,limit,d-.062,d,y+.003,y+.003,step)
 }
 floor('#c2a789',4.569,6.697,6.487,8.59,.047,'#bba181')
 const y=(x,d)=>point(x,d,0)[1]-y0
 // Thin steel handrail on the ramp. The white screen on the right
 // separates the walk from the parking strip underneath the sign.
 for(const x of [middle,right]){
   const h=d=>y(x,d)+(x===middle?ramp(d):flight(d))
   const stops=x===middle?[3.033,landing,5.51,7.877,start]:[3.033,landing,foot,6.217,8.251,start]
   for(const [i,d]of stops.entries()){
     b(rail,x,d,h(d)+.447,.05,.937,.054)
     if(!i)continue
     const a=stops[i-1],delta=h(a)-h(d)
     const bar=(c,t,thick,w)=>b(c,x,(d+a)*.5,t+.5*(h(a)+h(d)),w,thick,Math.hypot(d-a,delta),0,Math.atan2(delta,d-a))
     bar(x===right?white:rail,.936,.057,.063)
     if(x===middle)bar(gray,.854,.017,.024)
     else for(let j=1;j<=7;j++)bar(white,j*.115,.105,.051)
   }
 }
 const yGate=y(4.585,10.94)
 for(let j=0;j<12;j++)b(white,4.585,10.94,yGate+j*.111+.109,6.57,.097,.097)
 for(const x of [1.357,3.456,5.526,7.712])b(white,x,10.904,yGate+.737,.064,1.479,.143)
 b(white,4.585,10.94,yGate+1.406,6.587,.061,.142)
 const plum='#754884'
 b(white,7.79,6.056,3.34,.173,.743,10.245)
 sign('maría pardo',7.884,9.081,3.34,4.043,.741,plum,white,Math.PI/2)
 sign('Centro Veterinario · Peluquería Canina',7.884,3.942,3.34,6.24,.741,white,plum,Math.PI/2)
}
