import {gate} from '../parcelasA/lindes.js'

// Shared by the B5 fences. Leaves follow the terrain at their lower edge
// and keep a level head, as in B4.
export const leaf=(u,w,h,c,pattern='lisa',options={})=>gate(u,w,h,c,pattern,options.recess??.113,{scribed:true,...options})
export const post=(u,w,h,c,cap,shape)=>[u,w,h,c,cap,shape]
export const range=(l,r,n,w,h,c,cap,shape)=>Array.from({length:n+1},(_,j)=>post(l+(r-l)*j/n,w,h,c,cap,shape))
// Map coordinates of something inside a plot, in the frame of its fence.
export function local(a,b){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l,z=(b[1]-a[1])/l
 return ([p,q])=>[(p-a[0])*x+(q-a[1])*z,(p-a[0])*z-(q-a[1])*x]
}
export const cut=(kind,id,seg,key,source)=>[kind,id,seg,key,0,1,source]
