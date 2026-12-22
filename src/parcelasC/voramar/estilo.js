import {hueco} from './obra.js'

export const cal='#fbf9f3',crema='#f1e6cf',ferro='#33383a',nogal='#6b4430',teja='#d79a68',turquesa='#2f9f94'
const f3=v=>Math.round(v*1000)/1000
// One storey of an open gallery behind the front line. `slots` are the
// openings of its back wall [t, width, sill, height, piece, colour, rail]
// and `n` posts split the front, both ends included.
export function porche(l,floor,d,slots,{n=0,w=l-.36,t=.5,post=.16,guard=floor?1.02:0,to=floor,...rest}={}){
 return {t,w,d,from:floor,to,walkIn:floor===0||undefined,wall:floor?.13:.05,soffit:.27,guard,relative:true,slots,
   posts:n?Array.from({length:n},(_,j)=>[f3(post/w*.6+(1-1.2*post/w)*j/(n-1)),post]):undefined,...rest}
}
export const puerta=(t,w=1,c='#ffffff',m='portal',h=2.35)=>hueco(t,w,m,.06,h,c)
export const lama=(t,w=1.1,s=.9,h=2.25,c='#8a5a3c')=>hueco(t,w,'mallorquina',s,h,c)
export const persiana=(t,w=1.3,s=.9,h=2.25,c='#fbfaf5')=>hueco(t,w,'persiana',s,h,c)
export const vidrio=(t,w=1.3,s=.9,h=2.25,c='#ffffff')=>hueco(t,w,'media',s,h,c)
export const reja=(t,w=1.2,s=.8,h=2.3,c='#3a3d3f')=>hueco(t,w,'media',s,h,'#ffffff',c)
export const garaje=(t,w=2.7,c='#e9e6dd',h=2.4)=>hueco(t,w,'persiana',.05,h,c)
// Balconies and terraces repeated on every floor of a block.
export const terraza=(t,w,d,o={})=>({t,w,d,wall:.12,soffit:.22,guard:1.02,kind:'barras',rail:'#e9ebea',lining:cal,inside:cal,blind:'galeria',...o})
export const repetir=(n,f)=>Array.from({length:n},(_,j)=>f(f3((j+.5)/n),j))
