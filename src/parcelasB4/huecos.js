import {gate} from '../parcelasA/lindes.js'

// On a grade the leaf extends down to the lower jamb. Its top stays level.
// Widths are clear openings. A car-sized leaf is not a public dropped kerb.
export const leaf=(u,w,h,c,pattern='lisa',options={})=>
 gate(u,w,h,c,pattern,options.recess??.086,{scribed:true,...options})
export const walkIn=(u,w)=>({u,w})
export const bed=(c,l,r,d,t)=>[c,[l,d],[r,d],[r,t],[l,t]]
export const post=(u,w,h,c,cap)=>[u,w,h,c,cap]
export function jambs(e,w,h,c,cap){
 return [-1,1].map(s=>post(e.u+s*(e.w+w)/2,w,h,c,cap))
}
