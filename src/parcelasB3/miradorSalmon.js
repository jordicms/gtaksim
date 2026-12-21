import {tile} from '../parcelasA/piezas.js'

const stone='#f6edd6',iron='#514438',milk='#f9f8ee'
const segments=10
// Local distance along the entire edge, looking from Amèrica.
// Repeat the very same chords in the footprint for the player.
export function bayPlan(length,[t,w,d]){
 const arc=[]
 for(let j=0;j<=segments;j++){
   const a=j*Math.PI/segments
   arc.push([length*t-Math.cos(a)*w*.5,j===0||j===segments?0:d*Math.sin(a)])
 }
 return arc
}
export function glazedBay({quad},{point,length,level},tiles,spec){
 const arc=bayPlan(length,spec)
 const p=(j,y,v=0)=>point(arc[j][0]-length/2,y,arc[j][1]+v)
 for(let j=0;j<segments;j++){
   const skin=(y,h,c,name,v=0)=>{
     const pts=[p(j,y,v),p(j+1,y,v),p(j+1,h,v),p(j,h,v)]
     if(tiles&&name)tile(tiles,name,...pts,c)
     else quad(c,...pts)
   }
   skin(-1.379,.42,stone)
   skin(.42,level-.382,tiles?milk:'#778b93','galeria')
   if(tiles)skin(.295,level-.279,iron,'barras',.052)
   skin(level-.382,level+.134,stone)
   skin(level-.224,level-.064,'#ecdcb8','diente',.067)
   skin(level+.134,level+.969,tiles?milk:'#c6beae','balaustre')
   skin(level+.969,level+1.073,stone)
   const rear=k=>point(arc[k][0]-length/2,level+.131,0)
   quad('#cebba2',rear(j),rear(j+1),p(j+1,level+.131),p(j,level+.131))
   const rim=(k,h)=>p(k,level+h,-.121)
   quad(milk,rim(j,1.073),rim(j+1,1.073),p(j+1,level+1.073),p(j,level+1.073))
   quad(stone,rim(j,.974),rim(j+1,.974),rim(j+1,1.073),rim(j,1.073))
 }
}

// Alternating triangular and round heads above the shutters.
export function pediment({quad,slab},{at,point},[t,w,y]){
 const x=at(t)
 slab(stone,x,y-.107,w+.221,.107,.166)
 for(const s of [-1,1]){
   const p=(u,v,d)=>point(x+s*u*w/2,y+.358*(1-u)+v,d)
   quad(stone,p(0,0,.14),p(1,0,.14),p(1,.086,.14),p(0,.086,.14))
   quad(milk,p(0,.086,.14),p(1,.086,.14),p(1,.086,0),p(0,.086,0))
   quad('#a58d79',p(0,0,0),p(1,0,0),p(1,0,.14),p(0,0,.14))
 }
}

// Pale round posts, two dark joints over the salmon plinth. The
// footing has the same width as the pier in the ground plan.
export function ringPost({face,at,block},u,y,w,h,c){
 const d=w/2,n=7
 block(c,u,y+.091,d,w,.814,w)
 const p=(j,y0,r)=>at(u+r*Math.sin(2*Math.PI*j/n),y+y0,d+r*Math.cos(2*Math.PI*j/n))
 for(let i=0;i<n;i++){
   const strip=(lo,hi,r,paint)=>face(paint,null,p(i,lo,r),p(i+1,lo,r),p(i+1,hi,r),p(i,hi,r))
   strip(.47,h,d*.832,c)
   for(const v of [.644,h-.39])strip(v,v+.047,d*.874,'#847369')
   face('#efe4cf',null,p(i,h,d*.832),p(i+1,h,d*.832),at(u,y+h,d),at(u,y+h,d))
 }
}
