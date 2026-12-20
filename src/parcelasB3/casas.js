// A complete footprint is only used on a house or outbuilding whose
// edge count AND separated survey vertices were checked. No inferred
// commercial corner is transferred to a different address.
export const blank=tone=>({tone,ground:[],upper:[],plain:true,roofTone:tone})
export function outline(whole,tone,align,storeys,rest=blank(tone)){
 return {...blank(tone),whole,domestic:true,rest,align,storeys}
}
export const ivory='#f9f4e3',clay='#b77459',tile='#d89d6a',peach='#e0aa88'
export const pane=(t,w,m='media',s=.911,h=2.374,c=ivory,bars)=>[t,w,m,s,h,c,bars]
export const blind=(t,w,s=.837,h=2.396)=>pane(t,w,'persiana',s,h,'#fdfbf4')
export const grille=(t,w,s=.97,h=2.257)=>pane(t,w,'vidrio',s,h,'#94a29f',ivory)
export const canopy=(t,w,d=.381,y=2.48,c=clay)=>[t,w,y,.126,d,c]
