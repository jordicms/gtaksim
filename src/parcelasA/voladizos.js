import {dist} from '../geo.js'
import {tile} from './piezas.js'

const ivory='#fffdf6',concrete='#c3ae99',edge='#dfdfd3'
const unit=(a,b)=>a.map((x,k)=>(b[k]-x)/dist(a,b))

// A continuous L, not two overlapping balconies with a hole at the
// corner. a and b are the lengths along the two surveyed edges. The
// width of the slab can differ on each edge. Glass is recorded by floor
// and fraction of the incoming and outgoing balustrades, respectively.
export function cornerSlab({quad},block,i,spec,tiles){
 const {p,levels,base,h}=block,step=h/levels
 const o=p[i],prev=p[(+i+p.length-1)%p.length],next=p[(+i+1)%p.length]
 const x=unit(o,prev),z=unit(o,next)
 const {size:[a,b]=[dist(o,prev),dist(o,next)],depth:[u,v],lip=.237,
  colour=ivory,rail=ivory,first=1,last=levels-1,covers={},awning=[],
  guard='barras',soffit=ivory,post,band=0}=spec
 const at=(s,t,y)=>[o[0]+x[0]*s+z[0]*t,base+y,o[1]+x[1]*s+z[1]*t]
 const face=(c,pattern,...q)=>{
   if(pattern&&tiles)tile(tiles,pattern,...q,c)
   else if(pattern!==guard)quad(pattern?'#98a8aa':c,...q)
 }
 const path=[[a,0],[a,-u],[-v,-u],[-v,b],[0,b]]
 function side(n,j){
   const [s,t]=path[j],[ds,dt]=path[j+1].map((x,k)=>x-path[j][k])
   const width=Math.hypot(ds,dt),y=n*step
   const pt=(f,z,d=0)=>at(s+ds*f+dt*d/width,t+dt*f-ds*d/width,y+z)
   const part=(c,lo,hi,d=0,texture,l=0,r=1,repeat=1)=>{
     for(let k=0;k<repeat;k++){
       const i=l+(r-l)*k/repeat,e=l+(r-l)*(k+1)/repeat
       face(c,texture,pt(i,lo,d),pt(e,lo,d),pt(e,hi,d),pt(i,hi,d))
     }
   }
   part(colour,-lip,.003)
   if(tiles)part(edge,-lip,-lip+.032,-.005)
   if(n>last)return
   if(band)part(colour,0,band)
   if(tiles)part(rail,band||0,.946,.027,guard,0,1,Math.ceil(width/1.94))
   part(rail,.928,.991)
   if(tiles)part(rail,.102,.136)
   const glass=covers[n]?.[j-1]
   if(glass){
     const [l,r,kind='galeria']=Array.isArray(glass)?glass:[0,1,glass]
     if(spec.sill)part(colour,0,spec.sill,-.038,null,l,r)
     part(ivory,spec.sill||band||.026,step-lip,.092,kind,l,r,tiles?Math.ceil(width*(r-l)/2.638):1)
     if(tiles)for(const e of [l,r]){
       const q=(d,z)=>pt(e,z,d)
       quad(ivory,q(.086,.004),q(.296,.004),q(.296,step-lip),q(.086,step-lip))
     }
   }
   for(const [which,k] of spec.mullions||[]){
     if(j===which)part(post,.003,step-lip,.012,null,k-.039/width,k+.039/width)
   }
   if(post&&j===2&&tiles){
     part(post,.022,step-lip,.063,null,0,.079/width)
   }
   if(!j||j===3)return
   // Stripe colours follow the building's own fabric, including the
   // short folded skirt and the overhanging rail.
   for(const [index,faceIndex,l,r,down,c] of awning){
     if(index!==n||j!==faceIndex)continue
     const y=step-lip-.022,k=tiles?Math.max(2,Math.round((r-l)*width/.937)):1
     for(let m=0;m<k;m++){
       const a=l+(r-l)*m/k,b=l+(r-l)*(m+1)/k
       const ink=c[0]==='#'?c:ivory,pattern=c[0]==='#'?null:c
       face(ink,pattern,pt(a,y-down,-.185),pt(b,y-down,-.185),pt(b,y,.057),pt(a,y,.057))
       face(ink,pattern,pt(a,y-down-.126,-.185),pt(b,y-down-.126,-.185),pt(b,y-down,-.185),pt(a,y-down,-.185))
     }
   }
 }
 for(let n=first;n<=last+1;n++){
   const y=n*step
   for(const [x0,x1,z0,z1]of [[-v,a,-u,0],[-v,0,0,b]]){
     const level=(z,c)=>quad(c,at(x0,z0,z),at(x0,z1,z),at(x1,z1,z),at(x1,z0,z))
     level(y-lip,soffit)
     level(y,n===last+1?ivory:concrete)
   }
   for(let j=0;j<4;j++)side(n,j)
 }
}
