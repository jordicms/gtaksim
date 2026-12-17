import {dist,move,yaw,diff,segment,clamp} from './geo.js'
import {body,overlap,parkedAt} from './contact.js'

// A short two-way link can be narrower than the turning circle at its
// entrance. If both cars have stopped across the centre line, back into
// the correct lane on the same link. Never enter a junction in reverse.
function path(v,s){
 const {e,from,to}=v
 if(!e||e.r.one||e.r.w>=5.4||!v.offset||v.pass||v.recover||v.trial)return
 const a=yaw(from.p,to.p),d=segment(...v.p,from.p,to.p).t*e.l
 const x=Math.cos(a),z=Math.sin(a)
 const side=(v.p[0]-from.p[0])*x+(v.p[1]-from.p[1])*z
 const delta=v.offset-side
 if(delta<-.18||delta>1.8||Math.cos(v.a-a)<.85)return
 let other=s.traffic.find(u=>{
   if(u===v||u.e!==e||u.to!==from||u.slide||u.waiting||u.damage>=1||u.v>.4)return false
   const gap=(u.p[0]-v.p[0])*z-(u.p[1]-v.p[1])*x
   const lateral=Math.abs((u.p[0]-v.p[0])*x+(u.p[1]-v.p[1])*z)
   const [l,w]=body(v),[length,width]=body(u)
   // Steering through the bend can put the noses alongside each other
   // before both cars have stopped. The car still off line can retreat.
   return gap>1&&gap<l+length+2.6&&lateral<w+width+.25
 })
 // A player turning in from a side street can be nose-to-nose with
 // a driver already on this link. The player has no graph edge. Check
 // their projection, orientation and speed before offering any space.
 let peerSize
 if(!other&&!s.foot&&!s.lab&&Math.abs(s.speed)<.35&&Math.cos(s.angle-a)<-.82&&
    dist(s.car,to.p)<4&&!s.bridge?.different(v,s)){
   const dx=s.car[0]-v.p[0],dz=s.car[1]-v.p[1]
   const gap=dx*z-dz*x,lateral=Math.abs(dx*x+dz*z)
   const [length,width]=body(v),size=s.vehicle.size
   if(gap>1&&gap<length+size[0]+2.6&&lateral<width+size[1]+.25){
     other={p:s.car,offset:v.offset}
     peerSize=size
   }
 }
 if(!other)return
 // A car just emerging from the junction has no room behind it. The
 // oncoming driver already in lane can retreat straight to make room.
 const peer=(other.p[0]-from.p[0])*x+(other.p[1]-from.p[1])*z
 const entering=peer>=.12-other.offset&&dist(other.p,to.p)<=4
 if((peerSize||delta<.045)&&!entering)return
 // Small lateral corrections still need a full car's nose of clearance.
 // Reserve enough longitudinal space even if we are almost centred.
 const run=4.25*Math.sqrt(Math.max(0,delta))+.3
 const length=Math.min(d-.6,4.7,Math.max(entering?3.5:1.75,run))
 if(length<Math.max(1.25,delta*2.85))return
 const slope=clamp(Math.tan(diff(a,v.a)),-.26,.26)
 // With neighbouring front corners almost level, steering immediately
 // can swing the nose into the other car. Back straight until clear.
 const gap=(other.p[0]-v.p[0])*z-(other.p[1]-v.p[1])*x
 const space=body(v)[0]+(peerSize||body(other))[0]-gap
 const lead=space>.35?Math.max(0,Math.min(space+.16,d-.6-length,4.7-length)):0
 return {start:v.p,delta,a,length:length+lead,slope,lead,at:0,seed:v.seed}
}
function pose(m,d){
 const straight=Math.min(d,m.lead),bend=m.length-m.lead
 const t=(d-straight)/bend,k=1-t,delta=m.delta-straight*m.slope
 const y=straight*m.slope+t*t*(1+2*k)*delta+m.slope*(d-straight)*k*k
 const dy=6*k*t*delta/bend+m.slope*k*(1-3*t)
 return {p:move(m.start,m.a,-d,y),a:m.a-Math.atan(dy),seed:m.seed}
}
function room(v,q,s,walkers){
 const [length,width]=body(v)
 for(const tip of [width-length,0,length-width]){
   if(!s.safe(move(q.p,q.a,tip),width+.06))return false
 }
 if(overlap(s.car,s.foot?s.parkAngle:s.angle,q,s.vehicle.size))return false
 for(const u of s.traffic)if(u!==v){
   const next=overlap(u.p,u.a,q,body(u))
   if(!next)continue
   // Two turning body envelopes may already touch. Only allow a
   // retreat if the contact strictly decreases at every step.
   const old=overlap(u.p,u.a,v,body(u))
   if(!old||next.depth>=old.depth||dist(q.p,u.p)<=dist(v.p,u.p))return false
 }
 for(const p of walkers)if(parkedAt(q,...p,.8))return false
 for(const w of s.extras)if(parkedAt(q,...w.p,.8))return false
 return true
}
export function giveWay(v,s,dt,walkers){
 if(!v.backing){
   if(!(v.held>.4)||v.nextYield>s.t)return false
   v.nextYield=s.t+.4
   const m=path(v,s)
   if(!m)return false
   const steps=Math.ceil(m.length/.24)
   for(let i=1;i<=steps;i++)if(!room(v,pose(m,m.length*i/steps),s,walkers))return false
   v.backing=m;v.claim=null
 }
 const m=v.backing
 const speed=Math.min(1.45,Math.abs(v.v)+2.6*dt,Math.sqrt((m.length-m.at)*6))
 const after=Math.min(m.length,m.at+speed*dt)
 const q=pose(m,after)
 v.blink=1;v.braking=true
 if(!room(v,q,s,walkers)){
   v.v=0;m.wait=(m.wait||0)+dt
   if(m.wait>=4){v.backing=null;v.held=v.blink=0;v.nextYield=s.t+1}
   return true
 }
 m.wait=0
 v.travelled=(v.travelled||0)-dist(q.p,v.p)
 v.p=q.p;v.a=q.a;v.v=-speed;m.at=after
 if(after>=m.length){v.v=0;v.held=0;v.backing=null;v.blink=0;v.nextYield=s.t+5}
 return true
}
