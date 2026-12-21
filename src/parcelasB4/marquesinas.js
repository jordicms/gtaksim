import {dist} from '../geo.js'
import {tile} from '../parcelasA/piezas.js'

// The reference is the left end of one signed BU face. Depth is
// positive into the garden. Posts and infill both use their actual
// rectangles in the ground plan. The slab above them is walkable below.
function grid(ring,i){
 const b=ring[i],a=ring[(Number(i)+1)%ring.length],span=dist(a,b)
 const u=(b[0]-a[0])/span,v=(b[1]-a[1])/span
 return (x,z)=>[a[0]+x*u+z*v,a[1]+x*v-z*u]
}
const corners=(xy,[l,r,a,b])=>[xy(l,a),xy(r,a),xy(r,b),xy(l,b)]
export const frameFeet=(ring,i,{feet,barriers=[]})=>{
 const xy=grid(ring,i)
 return feet.concat(barriers).map(piece=>corners(xy,piece))
}
export function frame({feet,plates=[],panes=[],barriers}){
 return {rest:{continuation:true},enclosed:true,flatPatio:{feet,plates,panes,barriers}}
}
export const post=(x,z,w,top,c)=>[x-w/2,x+w/2,z-w/2,z+w/2,top,c]

export function flatPatio({quad},{base,p},i,spec,tiles){
 const xy=grid(p,i)
 const pt=([x,z],h)=>[x,base+h,z]
 const at=(x,z,h)=>pt(xy(x,z),h)
 function box(material,rect,lo,hi,omit){
   const q=corners(xy,rect)
   for(let j=0;j<4;j++){
     if(omit?.includes(j))continue
     const a=q[j],b=q[(j+1)%4]
     quad(material,pt(a,lo),pt(b,lo),pt(b,hi),pt(a,hi))
   }
   if(lo>0){
     if(!omit?.includes(4))quad(material,...q.map(v=>pt(v,hi)))
     if(!omit?.includes(5))quad(material,...q.reverse().map(v=>pt(v,lo)))
   }
 }
 // The flush faces between attached volumes and the buried and
 // supported ends of a column are never sent to either detail level.
 for(const part of spec.feet)box(part[5],part,-1.558,part[4],part[6])
 for(const part of spec.plates)box(part[6],part,part[4],part[5],part[7])
 for(const [a,b,x,z,lo,hi,c,pattern,near] of spec.panes){
   if(!tiles&&near)continue
   const l=at(a,b,lo),r=at(x,z,lo),u=at(x,z,hi),v=at(a,b,hi)
   if(tiles&&pattern)tile(tiles,pattern,l,r,u,v,c)
   else quad(c,l,r,u,v)
 }
}
