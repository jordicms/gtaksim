// La Corte, 52. Axes of the slab from the two northern corners in BU.
// u runs towards the sea, v towards the pool. Heights refer to the
// north-west corner, not to the garden beneath each individual pier.
export const origin=[-250.1,-163.8],span=Math.hypot(29.9,1.9),depth=16.23
const c=29.9/span,s=1.9/span
export const xy=(u,v)=>[origin[0]+c*u-s*v,origin[1]+s*u+c*v]
const uv=(x,z)=>[c*(x-origin[0])+s*(z-origin[1]),c*(z-origin[1])-s*(x-origin[0])]
export const deck=.839
export const lobby=[7.962,12.763,4.041,11.967]
export const piers=[]
for(const u of [1.095,6.324,12.186,17.687,23.455,28.621])for(const v of [1.491,5.854,10.891,14.843]){
 if(u===12.186&&v>4&&v<12)continue
 piers.push([u-.215,u+.215,v-.238,v+.238])
}
// The garden slopes down from the walking deck towards the gate.
// The break facing the swimming pool is independent of the ramp
// between the columns and the public car park.
const left=-24.59,right=30.137,back=1.032,edge=16.864
const gate=41.035,mouth=15.222,foot=15.137,land=5.103,limit=8.186,lower=22.276
const rails=[
 [left,back,right,back],[left,back,left,edge],[left,edge,land,edge],
 [limit,edge,right,edge],[right,back,right,foot],[right,edge,gate,edge],
 [right,foot,gate,mouth],[land,edge,land,lower],[limit,edge,limit,lower]
]
const benches=[[-12.331,-10.492,7.468,7.9],[-8.37,-6.531,10.732,11.164]]
const box=([a,b,d,f])=>[xy(a,d),xy(b,d),xy(b,f),xy(a,f)]
export const posts52=()=>[...piers,lobby].map(box)
const guard=([u,v,x,z])=>{
 const l=Math.hypot(x-u,z-v),a=.064*(z-v)/l,b=-.064*(x-u)/l
 return [xy(u+a,v+b),xy(x+a,z+b),xy(x-a,z-b),xy(u-a,v-b)]
}
export function paseo52(height){
 const base=height(...origin)
 const ramp=height(...xy(gate,(mouth+edge)*.5))+.026-base
 const low=height(...xy((land+limit)*.5,lower))+.031-base
 const level=(u,v)=>deck+(u>right?(ramp-deck)*(u-right)/(gate-right):
   v>edge?(low-deck)*(v-edge)/(lower-edge):0)
 function elevation(x,z){
   const [u,v]=uv(x,z)
   if(u<left||v<back||u>gate||v>lower)return
   if(u>right&&v<foot||v>edge&&(u<land||u>limit))return
   return level(u,v)
 }
 return {origin,length:gate-left,run:lower-back,elevation,level}
}
export const kerbs52=()=>[...rails.map(guard),...benches.map(box)]

export function drawDeck(height,{face,block}){
 const {level}=paseo52(height),base=height(...origin)
 const at=(u,v,h=0)=>{
   const [x,z]=xy(u,v)
   return [x,base+level(u,v)+h,z]
 }
 const slab=(a,b,d,f,h,c)=>face(c,null,at(a,d,h),at(a,f,h),at(b,f,h),at(b,d,h))
 const cement='#b8b2a7',metal='#414241',pale='#efeadf'
 slab(left,right,back,edge,0,cement)
 slab(land,limit,edge,lower,0,cement)
 face(cement,null,at(right,edge),at(gate,edge),at(gate,mouth),at(right,foot))
 for(const [a,b] of [[-22.98,-13.761],[-12.826,-5.474],[-2.989,6.993],[21.866,29.757]]){
   for(const [j,z] of [2.148,3.862,5.529,9.259,12.451,13.773].entries()){
     if(a< -20&&j<3||j===3&&a<0&&a> -10)continue
     const u=a+(j%3)*1.246
     slab(u,b-j%2*.77,z,z+.431,.014,'#537333')
   }
 }
 for(const v of [7.782,8.398,9.009])slab(-23.037,6.006,v,v+.031,.009,'#8e8a82')
 // Risers, the slender black guard and the retaining wall are coincident.
 for(const [u,v,x,z] of rails){
   const len=Math.hypot(x-u,z-v),n=Math.ceil(len/2.39),a=.074*(z-v)/len,b=-.074*(x-u)/len
   const p=(j,offset,h)=>at(u+(x-u)*j/n+a*offset,v+(z-v)*j/n+b*offset,h)
   const top=v===back||u===left?.784:u>=right&&v<=edge?.277:.32
   for(const side of [-1,1])face('#adaaa4',null,p(0,side,-1.712),p(n,side,-1.712),p(n,side,.079),p(0,side,.079))
   face(pale,null,p(0,-1,.081),p(n,-1,.081),p(n,1,.081),p(0,1,.081))
   for(const h of [.112,top])face(metal,null,p(0,0,h),p(n,0,h),p(n,0,h+.033),p(0,0,h+.033))
   for(let j=0;j<=n;j++){
     const px=u+(x-u)*j/n,pz=v+(z-v)*j/n
     const [a,b]=xy(px,pz)
     block(metal,a,base+level(px,pz)+top*.5+.068,b,.042,top+.036,.049)
   }
 }
 for(const [a,b,d,f] of benches){
   for(const [u,v,w,h] of [[(a+b)/2,.441,b-a,.095],[a+.08,.225,.147,.45],[b-.08,.225,.147,.45]]){
     const [x,z]=xy(u,(d+f)*.5)
     block(pale,x,base+deck+v,z,w,h,f-d,-Math.atan2(s,c))
   }
 }
}
