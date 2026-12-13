// Plan-view body envelopes in metres, excluding wing mirrors. The traffic
// seed selects the same model as litoral.js. Mass estimates are in tonnes.
const gt=[2.27,.94,1.49]
const cars=[[2.056,.88,1.14],[2.326,.96,1.62],[2.446,.98,2.1]]
const body=v=>cars[v.seed<.43?0:v.seed<.79?1:2]
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]
const axes=a=>[[Math.sin(a),-Math.cos(a)],[Math.cos(a),Math.sin(a)]]
function radius(n,axes,size){
 return Math.abs(dot(n,axes[0]))*size[0]+Math.abs(dot(n,axes[1]))*size[1]
}
export function overlap(p,a,v){
 const delta=[v.p[0]-p[0],v.p[1]-p[1]]
 if(dot(delta,delta)>27)return
 const us=axes(a),them=axes(v.a),size=body(v)
 let depth=Infinity,normal
 for(const n of [...us,...them]){
   const gap=dot(n,delta)
   const d=radius(n,us,gt)+radius(n,them,size)-Math.abs(gap)
   if(d<=0)return
   if(d<depth){
     depth=d
     normal=gap>=0?n:[-n[0],-n[1]]
   }
 }
 return {depth,normal,us,them,size}
}

// Inelastic impulse along the contact normal, projected onto each vehicle's
// permitted direction. Correct penetration separately from changes in speed.
export function contacts(s,safe){
 const parked=!!s.foot
 const angle=parked?s.parkAngle:s.angle
 for(const group of [s.traffic,s.parked])for(const v of group){
   if(Math.abs(s.car[0]-v.p[0])>5.2||Math.abs(s.car[1]-v.p[1])>5.2)continue
   const c=overlap(s.car,angle,v)
   if(!c)continue
   const {normal:n,us,them,size}=c
   const immobile=v.parked||v.waiting
   const u=parked?0:dot(n,us[0]),w=immobile?0:dot(n,them[0])
   const closing=(parked?0:s.speed)*u-(v.v||0)*w
   if(closing>0){
     const impulse=closing/Math.max(.18,u*u/gt[2]+w*w/size[2])
     const forward=s.speed-impulse*u/gt[2]
     // The traffic AI never reverses along a one-way edge. Stop both
     // vehicles at a head-on impact instead of engaging reverse gear.
     if(!parked){
       s.speed=s.speed<0?Math.min(0,forward):Math.max(0,forward)
       s.speed=Math.abs(s.speed)<.001?0:Math.max(-10,Math.min(42,s.speed))
       if(closing>1.3)s.crash=Math.max(s.crash,Math.min(1,(closing-1.3)/15))
     }
     if(!immobile)v.v=Math.max(0,Math.min(42,v.v+impulse*w/size[2]))
     if(u>.8&&w<-.8){s.speed=0;v.v=0}
   }
   const shift=(p,d)=>[p[0]+n[0]*d,p[1]+n[1]*d]
   const depth=c.depth+.0005
   // Keep the leading vehicle in its lane. Corrections can move either
   // participant, but must never teleport a parked car or enter a wall.
   const q=shift(s.car,-depth),r=shift(v.p,depth)
   const canMove=!parked&&safe(q,1.12)
   if(!immobile&&(!canMove||u*s.speed<0||Math.abs(u)<.45)&&safe(r,.84))v.p=r
   else if(canMove)s.car=q
 }
}
