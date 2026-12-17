import {box,Surface,tau} from './art.js'

const white='#fbfaf3',cream='#f8efd6',gold='#ffd050'

export function summerShade(accent=gold){
 const top=new Surface()
 const point=(k,r,y)=>[Math.cos(tau*k/12)*r,y,Math.sin(tau*k/12)*r]
 for(let i=0;i<12;i++){
   const c=i%2?white:accent
   const middle=point(i,.56,.27),next=point(i+1,.56,.27)
   const a=point(i,1,0),b=point(i+1,1,0)
   top.tri([0,.42,0],next,middle,c)
   top.quad(middle,next,b,a,c)
   top.quad(a,b,point(i+1,1,-.068),point(i,1,-.068),c)
   top.tri(point(i,1,-.068),point(i+1,1,-.068),point(i+.5,.969,-.098),c)
 }
 return top.geometry()
}
// The canvas, cushion and inclined backrest have the same dimensions
// on the coast and beside a pool. Emit into the host instance batches.
export function sunbed(add,cloth,z=0){
 for(const x of [-.57,.82])add(box,white,x,z,.141,.082,.29,.675)
 add(box,white,.356,z,.285,1.47,.092,.742)
 add(box,cloth,.351,z,.34,1.411,.038,.625)
 add(box,white,-.62,z,.501,.754,.084,.742,0,0,-.619)
 add(box,cloth,-.596,z,.549,.705,.034,.624,0,0,-.619)
 add(box,cream,-.793,z,.742,.134,.041,.591,0,0,-.619)
}
