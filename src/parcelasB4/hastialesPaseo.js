import {tile} from '../parcelasA/piezas.js'

// The change in slope is in the FRONT screen, not the roof over
// the whole dwelling. Local zero lies at the join with the veranda.
// Keep the two-storey cutout, its deep jambs and the upper rake in
// the skyline. No extra block, window grid or skin under the cutout.
export function rake(walls,{point,length,height},spec,low,tiles){
 const {projection,opening:[l,r,s,h],vent:[x,w,y,t],rise,slope,recess,tone}=spec
 const quad=(c,...p)=>walls.quad(...p,c,0,0)
 const p=(u,v,d=0)=>point(u-length/2,v,.042-d)
 const plane=(a,b,u,v,d,c=tone)=>{
   if(b>a&&v>u)quad(c,p(a,u,d),p(b,u,d),p(b,v,d),p(a,v,d))
 }
 const side=(a,u,v,d,c=tone)=>quad(c,p(a,u),p(a,v),p(a,v,d),p(a,u,d))
 const over=(a,b,y,d)=>quad(tone,p(a,y),p(b,y),p(b,y,d),p(a,y,d))
 const finish=(a,b,u,v,d)=>{
   const q=[p(a,u,d),p(b,u,d),p(b,v,d),p(a,v,d)]
   if(tiles)tile(tiles,'carbon',...q,'#adbdcb')
   else quad('#3d515c',...q)
 }
 const a=-projection,b=length,k=a+slope*(b-a),back=.228,H=height
 plane(a,l,low,H,0)
 plane(l,r,low,s,0)
 plane(l,r,h,H,0)
 plane(r,x,low,H,0)
 plane(x,x+w,low,y,0)
 plane(x,x+w,t,H,0)
 plane(x+w,b,low,H,0)
 const opening=(u,v,y,h,d)=>{
   for(const z of [u,v])side(z,y,h,d,'#eee8df')
   over(u,v,y,d)
   over(u,v,h,d)
 }
 side(a,low,H,back)
 // The white return remains visible from the pool.
 plane(a,l,low,H,back)
 plane(l,r,low,s,back)
 plane(l,r,h,H,back)
 if(r<0)plane(r,0,low,H,back)
 if(l<r)opening(l,r,s,h,recess)
 if(spec.split){
   finish(l,r,s,2.526,recess)
   plane(l,r,2.526,3.376,recess,'#585a5d')
   finish(l,r,3.376,h,recess)
 }else if(l<r)finish(l,r,s,h,recess)
 opening(x,x+w,y,t,.229)
 finish(x,x+w,y,t,.228)
 if(tiles)plane(x-.057,x+w+.057,y-.05,y+.006,-.079,'#7c7c75')
 // The two returns of the sloped coping must meet the side plane.
 const summit=H+rise
 for(const d of [0,back])walls.tri(p(a,H,d),p(k,H,d),p(k,summit,d),tone)
 quad(tone,p(a,H),p(k,summit),p(k,summit,back),p(a,H,back))
 for(const d of [0,back])plane(k,b,H,summit,d)
 over(k,b,summit,back)
 side(b,H,summit,back)
 side(b,low,H,.043)
 if(spec.solar){
   // Inclined collector against the tall return, seen from the road.
   const cell=(u,d)=>p(b+1.467-u*1.391,3.178+u*2.293,d)
   const far=3.869,near=1.632
   quad('#465161',cell(0,near),cell(0,far),cell(1,far),cell(1,near))
   if(tiles)for(let k=0;k<6;k++){
     const d=near+(far-near)*k/6
     quad('#788693',cell(0,d),cell(0,d+.042),cell(1,d+.042),cell(1,d))
   }
 }
}
