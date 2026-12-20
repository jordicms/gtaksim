// Utility for a boundary which changes fabric within a single surveyed
// edge. Distances are measured along that edge, from the spectator's left.
// Only the counter is shared. Each span owns its finish, doors and returns.
export function runs(id,plot,source,a,b,spans){
 const length=Math.hypot(b[0]-a[0],b[1]-a[1])
 const at=d=>a.map((v,k)=>v+(b[k]-v)*d/length)
 let start=a
 return spans.map(([end,spec],j)=>{
   const next=j+1===spans.length?b:at(end)
   const part={plot,source,id:id+'-'+j,a:start,b:next,...spec}
   start=next
   return part
 })
}
export const pier=(u,w,h,c,cap)=>[u,w,h,c,cap]
export function posts(l,r,n,w,h,c,cap){
 return Array.from({length:n+1},(_,i)=>pier(l+(r-l)*i/n,w,h,c,cap))
}
export function planks(l,r,lo,n,rise,thick,c,d=.046,depth=.068){
 return Array.from({length:n},(_,i)=>[l,r,lo+i*rise,thick,c,d,depth])
}
export const gate=(u,w,h,c,leaf,recess=.138,rest)=>({u,w,h,c,leaf,recess,...rest})
export const rods=(u,w,h,c,rest)=>gate(u,w,h,c,'calada',.107,{iron:'varillas',...rest})

// Lateral screens behind the street gates. A continuous clipped hedge
// uses just the two faces, top and ends, without the individual tufts of
// the street close-up. The solid uses the exact same depth as the foliage.
export function hedge(id,plot,source,a,b,h,width=.56,tint){
 const length=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {id,plot,source,a,b,wall:[0,width,'#456335'],rooted:true,plainHedge:true,
   clipped:[[0,length,0,h,width,-.14,tint]],solids:[[0,length,0,width]]}
}
