const centre=1.562,w=1.542,back=-6.62,end=.018,side=.14
const left=centre-w/2,right=left+w

// The height sampler uses this same flight. End the guards against the
// existing ground-floor solid. No ramp, pad or collision in the street.
export const escalinata={
 id:'romerets-escalera',plot:5695,source:'F5695',wall:[0,.017],poolFlight:true,
 a:[-694.2,141.8],b:[-687.6,130.7],steps:[centre,w,back,.282,20,.17482,end],
 solids:[[left-side,left,back,end],[right,right+side,back,end]]}

export function marbleSteps({steps},{grade,at,face}){
 const [x,width,start,tread,n,rise,stop]=steps
 const base=grade(x,start)+.024,z=start+(n-1)*tread
 const pt=(u,d,y)=>at(u,base+y,d)
 const quad=(c,...p)=>face(c,null,...p.map(q=>pt(...q)))
 for(let j=0;j<n;j++){
   const a=start+tread*j,b=j===n-1?stop:a+tread,y=rise*(j+1)
   const l=x-width/2,r=l+width
   quad('#ded4bd',[l,a,y],[r,a,y],[r,b,y],[l,b,y])
   const y0=j?y-rise:-.173
   quad('#eadac4',[l,a,y0],[r,a,y0],[r,a,y],[l,a,y])
 }
 // Two solid rendered balustrades, not a series of full-height boxes.
 // Outside faces go to grade. Inside faces meet the stepped marble.
 for(const s of [-1,1]){
   const l=x+s*width/2,r=l+s*side
   const c='#fcf9eb',guard=(a,b,h,k)=>{
     quad(c,[l,a,h-.993],[l,b,k-.993],[l,b,k],[l,a,h])
     quad(c,[r,b,-.214],[r,a,-.214],[r,a,h],[r,b,k])
     quad('#ebe5cf',[r,a,h],[l,a,h],[l,b,k],[r,b,k])
   }
   guard(start,z,.985,n*rise+.81)
   guard(z,stop,n*rise+.81,n*rise+.81)
   quad(c,[r,start,-.21],[l,start,-.21],[l,start,.985],[r,start,.985])
 }
}
