import {blank,outline,pane} from '../parcelasB3/casas.js'

export const chalk='#fbf8ef',iron='#363537',clay='#b8724c'
export const door=(x,w,c=chalk,pattern='portal',head=2.477)=>pane(x,w,pattern,.06,head,c)
export const shade=(x,w,c=chalk,b=.938,h=2.364)=>pane(x,w,'persiana',b,h,c)
export const grill=(x,w,c=iron,y=.84,h=2.381)=>pane(x,w,'media',y,h,'#ece8dc',c)
export const rail=(x,w,d,c=iron,kind='barras',lo,hi)=>[x,w,d,kind,c,lo,hi]

// All rings keep their original, signed BU edge. Only verified houses
// without businesses may suppress the inferred house fronts as a whole.
export function house(whole,tone,storeys,align,front={},rest=blank(tone)){
 return {...outline(whole,tone,align,storeys,{...rest,domestic:true}),...front}
}
// Contiguous collinear BU edges across one lintel can share a profile.
// privateGround uses exactly the same polygon for the corresponding solid.
export function joined(whole,tone,storeys,align,ring,patches,flat=true,{keepCourts=false}={}){
 const faces=Object.fromEntries(ring.map((_,i)=>[i,{...blank(tone),...patches[i],lightJoinery:true}]))
 return {...house(whole,tone,storeys,align),envelope:{ring,faces,flat,keepCourts,domestic:true}}
}
