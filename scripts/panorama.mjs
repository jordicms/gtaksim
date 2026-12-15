import {execFileSync} from 'node:child_process'
import {bearing,lineX,clamp,collides} from '../src/geo.js'

// The chart is a single low-frequency underlay for the view from the plane.
// Keep the pools, roads and parcel edges of the 3D foreground authoritative.
// Fade the source at the sea and outside the footprint of the aerial survey.
// Obra derivada de PNOA MA · CC BY 4.0 scne.es
export function bakeCoast(map,rgb,records){
 const width=2048,height=4096,scale=3
 const data=Buffer.alloc(width*height*4)
 const c=Math.cos(bearing),s=Math.sin(bearing)
 for(let row=0;row<height;row++){
   const z=(row+.5)*scale-3992,shore=lineX(map.shore,z)
   for(let col=0;col<width;col++){
     const x=(col+.5)*scale-3664
     if(z<4370&&x>shore+12)continue
     const e=x*c-z*s,n=-x*s-z*c
     let r=0,g=0,b=0,k=0
     for(const a of [-.72,.72])for(const q of [-.72,.72]){
       const p=rgb(e+a,n+q)
       if(!p)continue
       r+=p>>16;g+=(p>>8)&255;b+=p&255;k++
     }
     if(!k)continue
     r/=k;g/=k;b/=k
     const l=r*.33+g*.55+b*.12
     const i=4*(row*width+col)
     // Photo shadows should not remain black after the game lights the land.
     const value=v=>clamp(Math.round(.91*v+(v-l)*.31+25),0,255)
     data[i]=value(r);data[i+1]=value(g);data[i+2]=value(b)
     const coast=z<4370?clamp((shore-x-6)/28,0,1):1
     data[i+3]=Math.round(250*coast)
   }
 }
 // Remove the displaced upper edges of high-rise buildings. A photograph
 // projected straight on the ground would otherwise create a second tower.
 for(const {b,fit} of records){
   if(b.h<7.5)continue
   const dx=fit.du*c-fit.dv*s,dz=-fit.du*s-fit.dv*c
   const xs=b.p.map(p=>p[0]),zs=b.p.map(p=>p[1])
   const span=Math.ceil(Math.hypot(dx,dz)/3)+1
   const x0=Math.floor((Math.min(...xs)+Math.min(dx,0)+3664-2)/scale)
   const z0=Math.floor((Math.min(...zs)+Math.min(dz,0)+3992-2)/scale)
   const x1=Math.ceil((Math.max(...xs)+Math.max(dx,0)+3664+2)/scale)
   const z1=Math.ceil((Math.max(...zs)+Math.max(dz,0)+3992+2)/scale)
   for(let row=Math.max(0,z0);row<Math.min(z1,height);row++)for(let col=Math.max(0,x0);col<Math.min(x1,width);col++){
     const x=(col+.5)*scale-3664,z=(row+.5)*scale-3992
     for(let step=0;step<=span;step++){
       if(!collides(b.p,x-dx*step/span,z-dz*step/span,1.3))continue
       const i=4*(row*width+col)+3
       data[i]=Math.min(data[i],42)
       break
     }
   }
 }
 const png=execFileSync('magick',['-size',width+'x'+height,'-depth','8','rgba:-','png:-'],{input:data,maxBuffer:64*1024*1024})
 execFileSync('cwebp',['-quiet','-q','73','-alpha_q','68','-m','6','-o','assets/huerta.webp','--','-'],{input:png})
}
