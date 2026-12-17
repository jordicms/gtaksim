import {texture} from './art.js'

// Only the public entrance numbers listed for these rows in Catastro AD.
// Ramón y Cajal has a single reference for the group, not nine numbers.
const even=Array.from({length:16},(_,i)=>2*i+2)
const odd=[125,127,129,131,133,135]
const numbers=[...even,...odd]
const columns=6,rows=4
let sheet

export function portalNumber({site,order}){
 if(site==='turina')return even[15-order]
 if(site==='machado')return even[11-order]
 if(site==='ferro')return odd[order]
}

export function enamel({t,height,slab,tiles},u,y){
 const number=portalNumber(t.home)
 if(!tiles||!number)return
 const i=numbers.indexOf(number)
 const w=number>99?.244:.216,h=.14
 slab('#938264',u,y,.173,w+.016,h+.016,.027)
 const edge=(x,k)=>{
   const [a,b]=t.point(u+x*w,.19)
   return [a,height(...t.point(u,.19))+y+k*h,b]
 }
 const uv=(a,b)=>[(i%columns+a)/columns,1-(Math.floor(i/columns)+b)/rows]
 const a=edge(-.5,-.5),b=edge(.5,-.5),c=edge(.5,.5),d=edge(-.5,.5)
 const A=uv(.033,.963),B=uv(.967,.963),C=uv(.967,.037),D=uv(.033,.037)
 tiles.tri(a,b,c,0xffffff,[A,B,C])
 tiles.tri(a,c,d,0xffffff,[A,C,D])
}

// A single tile sheet, including the overscan around each number. Only
// allocate it in sectors with an identified gate. No names or mailboxes.
export function numberTiles(surface,root){
 if(!surface?.p.length)return
 sheet??=texture((c,w,h)=>{
   const a=w/columns,b=h/rows
   c.fillStyle='#fffbec';c.fillRect(0,0,w,h)
   c.strokeStyle=c.fillStyle='#193e62'
   c.lineWidth=2
   c.textAlign='center'
   c.font='bold 54px Georgia, serif'
   for(const [i,n] of numbers.entries()){
     const x=i%columns*a,y=Math.floor(i/columns)*b
     c.strokeRect(x+8,y+7,a-16,b-14)
     c.fillText(String(n),x+a/2,y+59,a-29)
   }
 },columns*128,rows*80)
 const mesh=surface.flush(root,sheet)
 mesh.name='Patios · números'
}
