import {blank,pane} from '../../parcelasB3/casas.js'
import {house} from '../casas.js'

// Shared by the west cells only. A flight is a separate BU that the
// cadastre surveys around the projecting storeys of the main building.
export const hidden={continuation:true,ground:[],upper:[]}
// The first row of a suspended BU is already an upper storey.
export const floors=(...slots)=>({ground:slots,upper:slots})
export const flight=(whole,tone,levels,step,align,j,front,rest=blank(tone))=>
 house(whole,tone,[levels,levels*step],align,{cantilever:[step,j],...front},rest)
export const mouth=(t,w,c,h=2.52,m='persiana')=>pane(t,w,m,.06,h,c)
export const vent=(t,w,y=2.62,h=2.98,c='#55565a')=>pane(t,w,'lamas',y,h,c)
export const every=(n,step,row)=>Array.from({length:n},(_,j)=>row(j*step,j))
// A recessed entrance cuts the wall at street level; loggias cut the wall
// above. Neither cutter knows the other, so put them on separate skins.
// `lower` repaints the ground storey. The plinth keeps a level top and
// grows downhill, like the masonry it stands for.
export function storied({loggias,finish,upper,rows,lower,...f}){
 const {tone,trim,plain,frame,belt,ground}=f
 return {...f,belt:undefined,tone:lower??tone,wallFinish:lower?undefined:finish,recesses:f.recesses??(ground?.length?[[0,.124]]:undefined),
   bays:[[0,0,{tone,trim,plain,frame,belt,loggias,finish,upper,rows}]]}
}
// Some blocks mix surveyed homes with inferred ones, or already own shop
// panels. Sign the visible edges one by one and leave the rest untouched.
export const edges=(rows,align,storeys)=>rows.map(([id,i,key,source,spec])=>
 [id,i,key,source,{...spec,align,storeys,commonFloors:true}])
// A storefront ends at its own lintel, level with the lowest pavement.
// Start the homes at the first slab and carry the cladding down to `low`,
// so neither the loggias nor the masonry overlap the shop panels.
export function aboveShop({loggias,finish,upper,rows,...f},low,length,level){
 const {tone,trim,plain,frame}=f
 return {...f,patches:[...(f.patches??[]),...(finish&&level-low>.06?[[.5,length-.008,low+.004,level-low,tone,finish]]:[])],
   bays:[[0,0,{tone,trim,plain,frame,loggias,finish,upper,rows}]]}
}
// Roofs over a rectangular footprint. The box is [depth, extra width to
// the left, extra width to the right, length] behind the signed edge.
export const fourPitch=([d,l,r,w],rise,tint,eave=.413)=>[d,rise,eave,l,r,undefined,Math.min(d,w+l+r)/2+eave,tint]
export const twoPitch=([d,l,r],rise,tint,eave=.337,apex=d/2)=>[d,rise,apex,eave,tint,undefined,l,r]
