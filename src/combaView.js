import {box} from './art.js'
import {random} from './geo.js'
import {deck,foot} from './oliveresPass.js'

const sides=[-1,1],chalk='#fffbe7',blue='#2c657e',beamEdge=6.12

// A straight street under a skew deck. Both faces meet the same plane
// as the kerb, even where one abutment projects further than the other.
export function combaBridge(pass,height,{asphalt,paint},batch,cliff,shell){
 const {comba:c,station,road,raised}=pass
 const at=([x,z],h)=>[x,height(x,z)+h,z]
 const local=(u,y,h)=>at(c.at(u,y),h)
 const face=(d,y,h)=>at(c.jamb(d,y),h)
 const high=(d,y,h=0)=>{
   const p=c.jamb(d,y)
   return at(p,raised(station(...p))+h)
 }
 function bar(p,q,w,h,color){
   const x=q[0]-p[0],z=q[2]-p[2],y=q[1]-p[1],l=Math.hypot(x,z)
   batch.add(box,color,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,
     Math.hypot(l,y)+.007,h,w,-Math.atan2(z,x),0,Math.atan2(y,l))
 }
 const rng=random(196)
 const [start,end]=c.lower.p.map(p=>c.along(...p))
 const width=c.width(0)
 // The same mesh carries the narrow pavements and the painted kerb.
 // Subdivide along the street to follow the local slope beneath the deck.
 for(let i=0;i<32;i++){
   const a=start-.12+(end-start+.24)*i/32,b=start-.12+(end-start+.24)*(i+1)/32
   const strip=(target,x,y,h,color)=>target.quad(local(a,x,h),local(b,x,h),local(b,y,h),local(a,y,h),color,(b-a)/6,1)
   const dim=Math.abs((a+b)*.5)<5.9
   strip(asphalt,-3.3,3.3,.001,dim?'#b0a9a0':'#fffdf5')
   strip(paint,-.073,.073,.028,dim?'#b9b29f':chalk)
   for(const k of sides){
     const x=3.29*k
     // The return splays out beyond the beam. Carry the paving under it.
     const edge=u=>local(u,k*(5.07+Math.min(1.11,Math.max(0,Math.abs(c.offset(c.at(u,k*width)))-beamEdge)*.263)),.128)
     shell.quad(local(a,x,.128),local(b,x,.128),edge(b),edge(a),dim?'#a69988':'#dfcebb')
     shell.quad(local(a,x,-.036),local(b,x,-.036),local(b,x,.131),local(a,x,.131),'#d59132')
     strip(paint,x,x+.128*k,.141,'#ffb32f')
     bar(local(b,x,.129),edge(b),.014,.009,dim?'#746e65':'#988e7f')
     for(const edge of [3.51,4.28])bar(local(a,edge*k,.13),local(b,edge*k,.13),.012,.009,'#9b8e7c')
   }
 }
 // Through arrows, with a second branch towards the right at the square.
 for(const k of sides){
   const tip=(u,y)=>local(k*(u-12.72),k*(1.55+y),.034)
   paint.quad(tip(-2.51,-.103),tip(.05,-.103),tip(.05,.103),tip(-2.51,.103),chalk)
   paint.tri(tip(-.19,-.43),tip(1.43,0),tip(-.19,.43),chalk)
   if(k>0){
     paint.quad(tip(-1.85,0),tip(-1.02,.745),tip(-.764,.745),tip(-1.59,0),chalk)
     paint.tri(tip(-1.375,.67),tip(-.89,1.236),tip(-.411,.67),chalk)
   }
 }
 // A slightly darker intrados between the transverse ribs.
 const n=7
 for(let i=0;i<=n;i++){
   const d=(2*i/n-1)*(beamEdge-.206),a=d-.206,b=d+.206
   const edge=i===0||i===n
   const lo=edge?-1.127:-1.051
   shell.quad(high(a,-width,lo),high(a,width,lo),high(b,width,lo),high(b,-width,lo),'#afa798')
   for(const x of [a,b]){
     shell.quad(high(x,-width,lo),high(x,width,lo),high(x,width,-.33),high(x,-width,-.33),
       edge?'#ddd3bf':'#8c877f')
     bar(high(x,-width,lo+.034),high(x,width,lo+.034),.034,.063,edge?'#a59a83':'#797671')
   }
   if(i<n){
     const next=a+2*(beamEdge-.206)/n
     shell.quad(high(b,-width,-.342),high(next,-width,-.342),high(next,width,-.342),high(b,width,-.342),'#888581')
   }
 }
 for(const k of sides){
   const outer=k*beamEdge
   // The blue tubular railing sits outside the concrete road barrier.
   const lip=(y,h)=>high(outer,y,h)
   shell.quad(lip(-width,-.34),lip(width,-.34),lip(width,.18),lip(-width,.18),'#e8e0cd')
   shell.quad(lip(-width,.18),lip(width,.18),high(deck*k,width),high(deck*k,-width),'#b2aa95')
   for(const y of [-.3,-.069,.15])bar(lip(-width,y),lip(width,y),.116,.061,y===.15?'#f0e5d2':'#918a7f')
   for(const y of [.56,1.09])bar(lip(-width,y),lip(width,y),.079,.081,blue)
   for(let j=0;j<=32;j++){
     const y=(j/16-1)*width
     batch.add(box,blue,...lip(y,.622),.058,.936,j%4?.039:.094,-pass.angle)
   }
   // A symbolic clearance sign. The photographs do not give a reliable
   // measurement, so the game does not advertise an invented limit.
   const sign=(x,h,d)=>high(outer+k*d,x,h-.692)
   for(let j=0;j<20;j++){
     const a=j*Math.PI/10,b=a+Math.PI/10
     const rim=(t,r,d)=>sign(r*Math.cos(t),r*Math.sin(t),d)
     paint.tri(sign(0,0,.052),rim(a,.331,.052),rim(b,.331,.052),chalk)
     paint.quad(rim(a,.279,.062),rim(b,.279,.062),rim(b,.331,.062),rim(a,.331,.062),'#be352e')
   }
   for(const j of sides)paint.tri(sign(-.086,.092*j,.075),sign(.086,.092*j,.075),sign(0,.229*j,.075),'#353636')
   paint.quad(sign(-.021,-.11,.075),sign(.021,-.11,.075),sign(.021,.11,.075),sign(-.021,.11,.075),'#353636')
   // Recesses, form joints and rain streaks on each side under the deck.
   const wall=(d,h,inset=0)=>face(d,k*(width-inset),h)
   for(let j=0;j<12;j++){
     const a=beamEdge*(j/6-1),b=beamEdge*((j+1)/6-1)
     const lit=Math.min(j,11-j)
     const shade=['#f0eada','#d5d0c0','#c7c0b0','#a8a397','#9b968b','#908c85'][lit]
     shell.quad(wall(a,-.08),wall(b,-.08),wall(b,4.52),wall(a,4.52),shade)
     shell.quad(wall(a,.13,.017),wall(b,.13,.017),wall(b,.53,.017),wall(a,.53,.017),lit<2?'#a39c8b':'#757369')
     bar(wall(a,.546,.026),wall(b,.546,.026),.043,.056,'#8a806e')
     bar(wall(a,3.51,.091),wall(b,3.51,.091),.202,.32,lit<2?'#cac1ae':'#817c74')
     for(let q=0;q<4;q++){
       const x=a+rng()*.91,w=.036+rng()*.127,y=2.49+rng()*.795
       shell.quad(wall(x,3.44,.01),wall(x+w,3.44,.01),wall(x+w*.6,y,.01),wall(x,y-.07,.01),lit<2?'#c3baaa':'#827f75')
     }
   }
   // Fan each return into the stone plinth at the foot of the bank.
   for(const j of sides){
     const t=c.t+j*10,far=foot(t)*k
     const edge=(d,h)=>face(d,j*c.width(d),h)
     const shoulder=at(road(t,k*deck),raised(t))
     const low=at(road(t,far),-.21),cap=at(road(t,far),.78)
     const end=h=>edge(far,h),nose=h=>edge(outer,h)
     const crest=nose(5.03)
     shell.quad(nose(-.21),end(-.21),end(1.07),crest,'#eee8d8')
     shell.quad(nose(-.16),edge(outer-k*.164,-.16),edge(outer-k*.164,5.03),crest,'#c7bfad')
     bar(crest,end(1.07),.294,.126,'#dad0bb')
     bar(nose(.512),end(.512),.077,.092,'#a6987e')
     bar(nose(3.64),edge(outer-.27*k,3.64),.436,.327,'#e1d5bf')
     cliff.quad(low,cap,end(1.07),end(-.21),'#bc9c76')
     cliff.tri(shoulder,cap,crest,'#948256')
     cliff.tri(crest,cap,end(1.07),'#97885d')
     cliff.tri(crest,shoulder,high(deck*k,j*width),'#938357')
   }
 }
}
