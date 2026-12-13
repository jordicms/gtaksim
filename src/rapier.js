import R from '@dimforge/rapier3d-compat'
import {gt,body,dent} from './contact.js'
import {dist,clamp} from './geo.js'

export async function initialize(){
 await R.init()
 return createTrial
}

const vector=(x,z)=>({x,y:0,z})
const rotation=a=>({x:0,y:-Math.sin(a/2),z:0,w:Math.cos(a/2)})
const heading=(b,previous)=>{
 const {y,w}=b.rotation()
 const delta=-2*Math.atan2(y,w)-previous
 return previous+Math.atan2(Math.sin(delta),Math.cos(delta))
}
const forward=(v,a)=>v.x*Math.sin(a)-v.z*Math.cos(a)
const lateral=(v,a)=>v.x*Math.cos(a)+v.z*Math.sin(a)
const velocity=(a,s,r)=>vector(Math.sin(a)*s+Math.cos(a)*r,-Math.cos(a)*s+Math.sin(a)*r)

// Local coordinates retain centimetre precision. The road surface still sets
// the rendered elevation, so constrain the trial to XZ and rotation about Y.
function createTrial(s,lab){
 const origin=lab.start,target=lab.target
 const world=new R.World(vector(0,0)),events=new R.EventQueue(true)
 const walls=new Map()
 const toMap=({x,z})=>[x+origin[0],z+origin[1]]
 const local=([x,z])=>[x-origin[0],z-origin[1]]
 function vehicle(p,a,[length,width,mass]){
   const [x,z]=local(p)
   const chassis=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,.72,z).setRotation(rotation(a))
    .enabledTranslations(true,false,true).enabledRotations(false,true,false).setCcdEnabled(true))
   const shape=world.createCollider(R.ColliderDesc.cuboid(width,.64,length).setMass(mass*1000).setContactSkin(.003)
    .setFriction(.37).setRestitution(0).setActiveEvents(R.ActiveEvents.COLLISION_EVENTS),chassis)
   return {chassis,id:shape.handle}
 }
 const player=vehicle(s.car,s.angle,gt),other=vehicle(target.p,target.a,body(target))
 const car=player.chassis,npc=other.chassis
 const nearby=lab.walls.filter(w=>dist(origin,w.p[0])<155)
 function refresh(){
   for(const w of nearby){
     const [a,b,c,d]=w.p
     const gap=Math.min(dist(a,s.car),dist(a,target.p))
     if(gap>48&&walls.has(w)){
       world.removeRigidBody(walls.get(w));walls.delete(w)
     }
     if(gap>40||walls.has(w))continue
     const [x,z]=local([(a[0]+c[0])/2,(a[1]+c[1])/2])
     const angle=Math.atan2(d[0]-a[0],a[1]-d[1])
     const wall=world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,.85,z).setRotation(rotation(angle)))
     world.createCollider(R.ColliderDesc.cuboid(dist(a,b)/2,.85,dist(a,d)/2).setFriction(.32),wall)
     walls.set(w,wall)
   }
 }
 refresh()
 let remaining=0
 function step(dt,turn,grip){
   if((remaining-=dt)<=0){refresh();remaining=.2}
   world.timestep=dt
   // Throttle and steering are shared with the classic controller. Retain
   // lateral and angular momentum from the previous solver step.
   const side=lateral(car.linvel(),s.angle)*Math.exp(-5*grip*dt)
   const incoming=velocity(s.angle,s.speed,side)
   car.setLinvel(incoming,true)
   car.setAngvel({x:0,y:car.angvel().y*Math.exp(-6*dt)-turn*(1-Math.exp(-6*dt)),z:0},true)
   const v=npc.linvel(),speed=Math.hypot(v.x,v.z)
   if(speed>.001||Math.abs(npc.angvel().y)>.001){
     const brake=Math.max(0,1-7.4*dt/Math.max(.001,speed))
     npc.setLinvel(velocity(target.a,forward(v,target.a)*brake,lateral(v,target.a)*brake*Math.exp(-2*dt)),true)
     npc.setAngvel({x:0,y:npc.angvel().y*Math.exp(-1.9*dt),z:0},true)
   }
   world.step(events)
   events.drainCollisionEvents((a,b,started)=>{
     if(!started)return
     const own=a===player.id||b===player.id,hit=a===other.id||b===other.id
     const self=own?car:npc,vel=own?incoming:v,angle=own?s.angle:target.a
     const after=self.linvel()
     const dv=vector(vel.x-after.x,vel.z-after.z)
     const change=Math.hypot(dv.x,dv.z)
     if(change<.01)return
     const closing=change*(own&&hit?1+gt[2]/body(target)[2]:1)
     const side=lateral(dv,angle)/change,front=forward(dv,angle)/change
     if(own){
       s.crash=Math.max(s.crash,clamp((closing-1.3)/15,0,1))
       dent(s,closing,side,-front)
     }
     if(own&&hit){
       lab.impact??=Math.abs(s.speed)
       dent(target,closing,-lateral(dv,target.a)/change,forward(dv,target.a)/change)
     }else if(hit)dent(target,closing,side,-front)
   })
   const pos=toMap(car.translation()),q=toMap(npc.translation())
   const a=heading(car,s.angle),next=car.linvel()
   if(![...pos,...q,a,next.x,next.z].every(Number.isFinite))throw Error('Estado físico inválido')
   s.car=pos;s.angle=a
   // Absorb small solver rebounds without switching into reverse.
   const along=forward(next,a)
   s.speed=s.speed>=0?clamp(along,0,42):clamp(along,-10,0)
   target.travelled=(target.travelled||0)+dist(q,target.p)
   target.p=q;target.a=heading(npc,target.a)
   const drift=npc.linvel()
   target.v=forward(drift,target.a)
   target.slide=Math.hypot(drift.x,drift.z)>.1?[drift.x,drift.z]:null
 }
 return {step,debug:()=>world.debugRender().vertices,count:()=>walls.size+2,
   dispose(){events.free();world.free()}}
}
